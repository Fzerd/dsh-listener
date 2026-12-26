# Task Brief

**Talk the requirement through first, then let DSH build it.**

Task Brief is a voice-first requirement interview board. Pick a duration, and DSH acts as listener and questioner: it drills into the task layer by layer while a live requirement board fills in on the right. Conclusions unlock only when the time is up — and **only you decide when the interview ends**.

## How to use

1. Open **Task Brief** from the left sidebar and pick an interview duration (custom minutes allowed). To refine an existing task instead, open that conversation and click **Task Brief** in the header: the interview reads the current conversation, resumes the previous round in the same conversation, and sends the adjustment back there when finished.
2. Start talking with the mic (typing and file drops work too). Voice is optional: before first use, run `scripts/setup-voice.mjs` once (see [README](../README.md)) to download the local recognition and Piper models; without them the mic explains that voice is unavailable and typing keeps working. DSH probes one question at a time across goals, audience, deliverables, scope, constraints, quality bar, materials and timeline; decisions the downstream agent can make itself go into "default assumptions" instead of being asked back. A single recording is capped at **10 minutes** (the recorder strip shows `elapsed / 10:00`); at the cap it stops and sends automatically with a clear notice.
3. The 16-field requirement board updates after every turn; list items accumulate while open questions are refreshed as answers arrive; before the duration ends DSH keeps talking instead of wrapping up.
4. Once the duration is reached you can ask DSH for a conclusion draft — and keep chatting; the draft is just a draft.
5. Press **End interview** yourself. The end screen first streams a full 3,000–5,000-character requirement document (export and execution use it as the source of truth), then you can:
   - **Export brief** — download Markdown with the full document plus the interview transcript;
   - **Send to execute** — pick the default workspace, an existing project, or **create a new project**; a fresh DSH session is created in that project and executes the document item by item;
   - **Continue chatting** — jump back into the interview; ending is reversible;
   - **Conversation-sidebar mode** — the end screen offers **Send to this conversation** and **Another round**; no new session is created.

## AI reply voice and reply modes

Two reply modes are available from the **voice** panel next to the composer:

1. **Fast reply (default)** — local Piper synthesis, about 1 second to first sound; fixed built-in Chinese female voice. Good for listening while you talk.
2. **High-quality reply** — local OmniVoice with the selected voice:
   - Six built-in voices: auto / warm female / bright female (default) / steady male / sunny male / Northeast female;
   - **Voice design** — describe gender, age, pitch and dialect (e.g. Sichuan, Northeast); the description itself is the voice (no locked prompt, ~25 s for a short line instead of ~72 s);
   - **Reference clone** — upload a 2–30 s WAV clip (3–10 s of clear speech recommended) and a reference transcript (leave empty to auto-transcribe with local ASR); the voice prompt is locked and reused.
   - Every voice can be **auditioned**: click it and a short sample is synthesized and played; status shows while generating, and cached auditions play instantly.
3. In high-quality mode the text reply arrives first (3–5 s); speech is synthesized in the background and starts automatically when ready (CPU-only 8 cores: designed/auto voices ~20–45 s, cloned voices ~30–60 s first use and ~10–20 s afterwards). Repeated lines are cached and play instantly; synthesis can be cancelled. Switch back to Fast reply for instant sound.

Implementation and fallbacks:

- OmniVoice needs a local environment (default `~/.venvs/omnivoice/bin/python`) and model directory (default `~/.dsh/omnivoice-model`), overridable via `TASK_INTERVIEW_OMNIVOICE_PYTHON` and `TASK_INTERVIEW_OMNIVOICE_MODEL`; `TASK_INTERVIEW_OMNIVOICE_STEPS` sets inference steps (default 8, higher is slower); `TASK_INTERVIEW_TTS_PROVIDER=piper` forces Piper. If OmniVoice is unavailable, high-quality mode falls back to Piper or the browser voice.
- Voices and reference clips stay on this machine under `~/.dsh/task-interview/tts-voices/`; speech cache under `~/.dsh/task-interview/tts-cache/`.
- Model loading, the first audition and the first use of a cloned voice take noticeably longer; they run in the background and never block text chat.

## Principles

- **The user owns the ending.** The model is never allowed to end the interview; it may produce conclusions only after the chosen duration.
- **Live brief.** Requirements are merged incrementally and are visible while you talk, not written at the end.
- **Voice-first, never voice-only.** Speech input is transcribed on-device by SenseVoice (sherpa-onnx in a dedicated worker process with VAD segmentation; audio never leaves the machine). The models are optional and downloaded with `scripts/setup-voice.mjs`; when missing, the plugin falls back to typing. Recordings up to 10 minutes work (a 5-minute clip takes ~32 s, 10 minutes ~73 s; the UI shows elapsed recording and waiting time while transcribing and sends the transcript automatically). Replies speak one short natural line (≤25 chars, never the long document) — fast mode in ~1 s, or a high-quality voice, and read-aloud can be turned off at any time. Typing is always supported.

## Follow-up from the current conversation

1. Open the conversation you want to adjust and click **Task Brief** in its header (or use the guide card in the right sidebar).
2. The plugin reads the most recent user/assistant text (up to about 18,000 characters) and looks for the previous interview round linked to the same conversation; if there is none, it starts at round 1.
3. Talk or type this round's changes as usual; the end screen generates the requirements document.
4. **Send to this conversation** sends the adjustment back into the existing session through DSH's session service without creating a new one. **Another round** carries the previous brief forward.
5. The standalone mode (left sidebar **Task Brief**) remains available and can still send a document to a new session in a chosen workspace.

## Privacy

Audio stays on this machine (local SenseVoice; browser speech is not required). TTS is local by default and falls back to the browser voice when OmniVoice is unavailable. Interview conversation, context read from the current conversation, and text attachments are sent to the model provider configured in DSH; snapshots (including this round's context) and documents are kept locally for about 6 hours. In standalone mode requirement content does not enter a DSH session until you press Send to execute, which sends the full document to a new session. In conversation-sidebar mode the current session is untouched until you press Send to this conversation, which sends this round's adjustment into it.
