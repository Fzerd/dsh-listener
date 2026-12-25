#!/usr/bin/env python3
"""OmniVoice worker for the DSH task-interview plugin.

Line protocol (JSON per line, UTF-8):
  stdout -> {"type":"ready","ok":true,"sampleRate":24000,"device":"cpu"} once, then
           {"type":"result","id":<id>,"ok":true,...} or {"ok":false,"error":"..."}
  stdin  <- {"id":1,"action":"synthesize","text":"...","out":"/abs/out.wav",
             "voice":{"mode":"design","instruct":"女，青年，中音调",
                      "promptPath":"/abs/prompts/id.pt"},
             "language":"zh","numStep":16,"speed":1.0}
           {"id":2,"action":"prepare","voice":{...},"outPrompt":"/abs/prompts/id.pt"}
           {"id":3,"action":"ping"}

Voice modes:
  design  voice design from `instruct`; when `promptPath` is given the timbre is
          locked once (fixed reference sentence -> VoiceClonePrompt) and reused.
  clone   clone from `refAudio` + `refText`; cached as prompt at `promptPath`.
  auto    let the model pick a voice every time.

All logs go to stderr; stdout carries the protocol only.
"""
import argparse
import json
import os
import sys
import time
import traceback

os.environ.setdefault("HF_HUB_OFFLINE", "1")
os.environ.setdefault("TRANSFORMERS_OFFLINE", "1")
os.environ.setdefault("TOKENIZERS_PARALLELISM", "false")

LOCK_TEXT = "你好，我是你的任务布置助手，很高兴和你一起梳理需求。请告诉我这次任务的目标、时间安排和交付要求。"


def emit(obj):
    sys.stdout.write(json.dumps(obj, ensure_ascii=False) + "\n")
    sys.stdout.flush()


def log(msg):
    sys.stderr.write(f"[omnivoice-worker] {msg}\n")
    sys.stderr.flush()


def safe_stderr(func, *args, **kwargs):
    try:
        return func(*args, **kwargs)
    except Exception:
        traceback.print_exc(file=sys.stderr)
        sys.stderr.flush()
        raise


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--model", default=os.environ.get("TASK_INTERVIEW_OMNIVOICE_MODEL", ""))
    parser.add_argument("--prompts-dir", default="")
    parser.add_argument("--threads", type=int, default=int(os.environ.get("TASK_INTERVIEW_OMNIVOICE_THREADS", "0") or "0"))
    parser.add_argument("--steps", type=int, default=int(os.environ.get("TASK_INTERVIEW_OMNIVOICE_STEPS", "8") or "8"))
    parser.add_argument("--language", default=os.environ.get("TASK_INTERVIEW_OMNIVOICE_LANGUAGE", "auto") or "auto")
    args = parser.parse_args()

    try:
        import numpy as np  # noqa: F401
        import soundfile as sf
        import torch

        cpu_count = os.cpu_count() or 4
        threads = args.threads if args.threads > 0 else max(1, min(8, cpu_count or 4))
        torch.set_num_threads(threads)
        try:
            torch.set_num_interop_threads(1)
        except Exception:
            pass
        log(f"torch {torch.__version__} cuda={torch.cuda.is_available()} threads={threads}")

        from omnivoice import OmniVoice, VoiceClonePrompt

        if not args.model:
            raise RuntimeError("OmniVoice model directory not provided")
        if not os.path.isdir(args.model):
            raise RuntimeError(f"OmniVoice model directory not found: {args.model}")
        log(f"loading model from {args.model}")
        t0 = time.time()
        model = OmniVoice.from_pretrained(args.model, device_map="cpu", dtype=torch.float32)
        sr = int(model.sampling_rate)
        log(f"model loaded in {time.time() - t0:.1f}s, sample_rate={sr}")
    except Exception as exc:
        emit({"type": "ready", "ok": False, "error": f"{type(exc).__name__}: {exc}"})
        traceback.print_exc(file=sys.stderr)
        return 1

    emit({"type": "ready", "ok": True, "sampleRate": sr, "device": "cpu", "threads": threads})

    prompts = {}

    def load_prompt(path):
        if path in prompts:
            return prompts[path]
        prompt = VoiceClonePrompt.load(path, map_location="cpu")
        prompts[path] = prompt
        return prompt

    def save_prompt(prompt, path):
        os.makedirs(os.path.dirname(path), exist_ok=True)
        tmp = f"{path}.tmp.{os.getpid()}"
        prompt.save(tmp)
        os.replace(tmp, path)

    def resolve_prompt(voice, num_step=None):
        """Prepare the reusable VoiceClonePrompt for a voice descriptor."""
        steps = int(num_step) if num_step else args.steps
        mode = (voice or {}).get("mode") or "auto"
        if mode == "auto":
            return None, None
        if mode == "design":
            instruct = (voice.get("instruct") or "").strip()
            if not instruct:
                raise ValueError("voice design mode requires a non-empty instruct")
            # 设计音色直接以 instruct 条件合成：实测比加载锁定 prompt 快约 3 倍，也免去预生成耗时。
            return None, None
        if mode == "clone":
            prompt_path = voice.get("promptPath") or ""
            if prompt_path and os.path.exists(prompt_path):
                return load_prompt(prompt_path), prompt_path
            ref_audio = voice.get("refAudio") or ""
            ref_text = (voice.get("refText") or "").strip()
            if not ref_audio or not os.path.isfile(ref_audio):
                raise ValueError("voice clone mode requires refAudio file")
            if not ref_text:
                raise ValueError("voice clone mode requires refText (transcript)")
            if not prompt_path:
                raise ValueError("voice clone mode requires promptPath")
            log(f"building clone prompt from {ref_audio} -> {prompt_path}")
            prompt = model.create_voice_clone_prompt(ref_audio=ref_audio, ref_text=ref_text)
            save_prompt(prompt, prompt_path)
            prompts[prompt_path] = prompt
            return prompt, prompt_path
        raise ValueError(f"unsupported voice mode: {mode}")

    for raw in sys.stdin:
        line = raw.strip()
        if not line:
            continue
        req_id = None
        try:
            req = json.loads(line)
            req_id = req.get("id")
            action = req.get("action") or "synthesize"
            if action == "ping":
                emit({"type": "result", "id": req_id, "ok": True, "pong": True})
                continue
            if action == "prepare":
                voice = req.get("voice") or {}
                prompt_path = req.get("outPrompt") or voice.get("promptPath") or ""
                voice = dict(voice)
                voice["promptPath"] = prompt_path
                prepare_steps = int(req.get("numStep") or 0) or args.steps
                t0 = time.time()
                prompt, saved = resolve_prompt(voice, prepare_steps)
                emit({
                    "type": "result", "id": req_id, "ok": True,
                    "promptPath": saved, "promptReady": prompt is not None,
                    "durationMs": int((time.time() - t0) * 1000),
                })
                continue
            if action != "synthesize":
                raise ValueError(f"unknown action: {action}")
            text = (req.get("text") or "").strip()
            out = req.get("out") or ""
            if not text:
                raise ValueError("empty text")
            if not out:
                raise ValueError("empty out path")
            voice = req.get("voice") or {"mode": "auto"}
            language = (req.get("language") or "").strip()
            if not language:
                language = args.language
                if language == "auto":
                    language = "zh" if any("\u4e00" <= ch <= "\u9fff" for ch in text) else "en"
            num_step_requested = req.get("numStep") or 0
            num_step = int(num_step_requested) if num_step_requested else args.steps
            kwargs = {"text": text, "language": language, "num_step": num_step}
            if req.get("speed"):
                kwargs["speed"] = float(req["speed"])
            if req.get("guidanceScale"):
                kwargs["guidance_scale"] = float(req["guidanceScale"])
            mode = voice.get("mode") or "auto"
            t0 = time.time()
            prompt, _ = resolve_prompt(voice, num_step)
            if prompt is not None:
                kwargs["voice_clone_prompt"] = prompt
            elif mode == "design":
                kwargs["instruct"] = voice.get("instruct") or None
            with torch.inference_mode():
                audios = model.generate(**kwargs)
            audio = audios[0]
            os.makedirs(os.path.dirname(out), exist_ok=True)
            tmp = f"{out}.tmp.{os.getpid()}"
            sf.write(tmp, audio, sr, subtype="PCM_16", format="WAV")
            os.replace(tmp, out)
            duration_s = len(audio) / float(sr)
            emit({
                "type": "result", "id": req_id, "ok": True, "out": out,
                "sampleRate": sr, "durationSeconds": round(duration_s, 3),
                "durationMs": int((time.time() - t0) * 1000), "mode": mode,
            })
        except Exception as exc:
            log(f"request failed: {type(exc).__name__}: {exc}")
            traceback.print_exc(file=sys.stderr)
            emit({"type": "result", "id": req_id, "ok": False, "error": f"{type(exc).__name__}: {exc}"})
    return 0


if __name__ == "__main__":
    sys.exit(main())
