"""Download the Kokoro-82M ONNX model files into models/kokoro/."""

from __future__ import annotations

import sys
import urllib.request
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
DEST_DIR = BASE_DIR / "models" / "kokoro"
RELEASE_URL = (
    "https://github.com/thewh1teagle/kokoro-onnx/releases/download/"
    "model-files-v1.0"
)
FILES = {
    "kokoro-v1.0.onnx": f"{RELEASE_URL}/kokoro-v1.0.onnx",
    "voices-v1.0.bin": f"{RELEASE_URL}/voices-v1.0.bin",
}


def _download(url: str, target: Path) -> None:
    temporary = target.with_name(f".{target.name}.part")
    print(f"Downloading {target.name} ...")
    try:
        urllib.request.urlretrieve(url, temporary)
        temporary.replace(target)
    except Exception:
        temporary.unlink(missing_ok=True)
        raise


def main() -> int:
    DEST_DIR.mkdir(parents=True, exist_ok=True)
    for name, url in FILES.items():
        target = DEST_DIR / name
        if target.is_file() and target.stat().st_size > 0:
            print(f"Already downloaded: {target}")
            continue
        try:
            _download(url, target)
        except Exception as exc:  # noqa: BLE001
            print(f"Failed to download {name}: {exc}", file=sys.stderr)
            return 1
        print(f"Saved {target} ({target.stat().st_size / 1_000_000:.1f} MB)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
