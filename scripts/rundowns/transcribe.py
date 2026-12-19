"""Private ASR for publisher-supplied audio. Outputs cues to the parent only."""

import json
import math
import sys
from pathlib import Path

REVISION = "536b0662742c02347bc0e980a01041f333bce120"


def main():
    from faster_whisper import WhisperModel
    from huggingface_hub import snapshot_download

    install = sys.argv[1:] == ["--install-model"]
    snapshot = snapshot_download(
        "Systran/faster-whisper-small",
        revision=REVISION,
        local_files_only=not install,
        allow_patterns=["model.bin", "config.json", "tokenizer.json", "vocabulary.txt"],
    )
    if install:
        return

    media = Path(sys.argv[1])
    if not media.is_file() or not 0 < media.stat().st_size <= 96_000_000:
        raise ValueError("Invalid media")
    model = WhisperModel(
        snapshot,
        device="cpu",
        compute_type="int8",
        cpu_threads=4,
        local_files_only=True,
    )
    segments, info = model.transcribe(
        str(media),
        beam_size=2,
        vad_filter=True,
        condition_on_previous_text=False,
    )
    if not 30 <= info.duration <= 5400:
        raise ValueError("Unsupported duration")
    cues = []
    for part in segments:
        if part.no_speech_prob > 0.6 or part.avg_logprob < -1:
            continue
        text = part.text.strip()
        if text:
            cues.append([round(part.start, 2), round(part.end, 2), text])
    json.dump(
        {"duration": math.ceil(info.duration), "cues": cues},
        sys.stdout,
        ensure_ascii=False,
        allow_nan=False,
    )


if __name__ == "__main__":
    try:
        main()
    except Exception:  # noqa: BLE001 - prevent media paths and decoded text in workflow logs
        sys.exit("Audio unavailable or transcription incomplete")
