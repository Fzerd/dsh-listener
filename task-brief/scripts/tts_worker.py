#!/usr/bin/env python3
"""Persistent piper-tts worker for the 任务布置 plugin.

Reads one JSON request per line from stdin and writes one JSON response per line
to stdout. The voice model is loaded once at startup, so per-sentence synthesis
stays fast (~0.2-0.8s) instead of paying the model-load cost on every call.

Request:  {"id": "abc", "text": "你好", "out": "/path/to/file.wav"}
Response: {"id": "abc", "ok": true, "out": "/path/to/file.wav"}
          {"id": "abc", "ok": false, "error": "..."}
"""

import json
import os
import sys
import wave


def main() -> int:
    if len(sys.argv) < 2:
        print(json.dumps({"ready": False, "error": "missing model path"}), flush=True)
        return 2
    model_path = sys.argv[1]
    config_path = sys.argv[2] if len(sys.argv) > 2 else None

    try:
        from piper_tts import PiperVoice
    except ImportError:
        try:
            from piper import PiperVoice  # older package name
        except ImportError as error:
            print(json.dumps({"ready": False, "error": f"piper not installed: {error}"}), flush=True)
            return 3

    try:
        voice = PiperVoice.load(model_path, config_path=config_path)
    except Exception as error:  # noqa: BLE001 - report to the host instead of crashing silently
        print(json.dumps({"ready": False, "error": f"load failed: {error}"}), flush=True)
        return 4

    print(json.dumps({"ready": True}), flush=True)

    for line in sys.stdin:
        line = line.strip()
        if not line:
            continue
        try:
            request = json.loads(line)
        except json.JSONDecodeError:
            continue
        request_id = request.get("id")
        text = str(request.get("text") or "").strip()
        out_path = request.get("out")
        if not text or not out_path:
            print(json.dumps({"id": request_id, "ok": False, "error": "empty text or out path"}), flush=True)
            continue
        try:
            os.makedirs(os.path.dirname(out_path), exist_ok=True)
            temp_path = out_path + ".tmp"
            with wave.open(temp_path, "wb") as wav_file:
                voice.synthesize_wav(text, wav_file)
            os.replace(temp_path, out_path)
            print(json.dumps({"id": request_id, "ok": True, "out": out_path}), flush=True)
        except Exception as error:  # noqa: BLE001 - one bad request must not kill the worker
            print(json.dumps({"id": request_id, "ok": False, "error": str(error)}), flush=True)

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
