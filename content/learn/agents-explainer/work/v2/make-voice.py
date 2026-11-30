"""Generate the narration for the desk build, one MP3 per beat, with ElevenLabs.

usage: ELEVENLABS_API_KEY=... python3 make-voice.py <outDir> [--voice ID] [--model ID] [--speed 1.15] [--parts 1,2,3] [--only b01,b02] [--dry]

Reads beats.json beside this file (the "say" of each beat; the beat sheet is where it gets edited). Writes <outDir>/<id>.mp3 and <outDir>/<id>.json (character timings),
plus <outDir>/manifest.json with each clip's length. The key comes from the environment and is never printed.
Each call sends the lines before and after as context, so the voice carries across beats.
A clip is kept when its words and speed have not changed, and made again when they have, so after an edit to
beats.json only the edited beats are sent. This is a paid call, billed per character.
"""
import base64, json, os, sys, urllib.request, urllib.error
from pathlib import Path

HERE = Path(__file__).resolve().parent
HOST = os.environ.get("ELEVENLABS_HOST", "api.elevenlabs.io")
VOICE = "GkoZNlrN9a2TSs2tYZys"          # "Blake - Elevenlabs", the cloned voice on the account
MODEL = "eleven_multilingual_v2"


def arg(flag, default=None):
    return sys.argv[sys.argv.index(flag) + 1] if flag in sys.argv else default


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    out = Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)
    voice, model = arg("--voice", VOICE), arg("--model", MODEL)
    only = set((arg("--only") or "").split(",")) - {""}
    dry = "--dry" in sys.argv
    key = os.environ.get("ELEVENLABS_API_KEY", "")
    speed = float(arg("--speed", "1.0"))          # ElevenLabs takes 0.7 to 1.2
    parts = set((arg("--parts") or "").split(",")) - {""}
    beats = json.loads((HERE / "beats.json").read_text())
    if parts:
        beats = [b for b in beats if b["part"] in parts]
    spoken = [b for b in beats if b["say"]]
    chars = 0
    for i, b in enumerate(spoken):
        if only and b["id"] not in only:
            continue
        mp3 = out / f"{b['id']}.mp3"
        stamp = out / f"{b['id']}.txt"
        want = f"{voice}|{model}|{speed}|{b['say']}"
        if mp3.exists() and stamp.exists() and stamp.read_text() == want:
            continue
        chars += len(b["say"])
        if dry:
            print(b["id"], len(b["say"]), "characters (dry run)"); continue
        if not key:
            sys.exit("ELEVENLABS_API_KEY is not set")
        body = {"text": b["say"], "model_id": model,
                "voice_settings": {"stability": 0.5, "similarity_boost": 0.8, "style": 0.0, "use_speaker_boost": True, "speed": speed}}
        if i > 0: body["previous_text"] = spoken[i - 1]["say"]
        if i + 1 < len(spoken): body["next_text"] = spoken[i + 1]["say"]
        req = urllib.request.Request(
            f"https://{HOST}/v1/text-to-speech/{voice}/with-timestamps?output_format=mp3_44100_128",
            data=json.dumps(body).encode(), headers={"xi-api-key": key, "Content-Type": "application/json"})
        try:
            with urllib.request.urlopen(req, timeout=120) as r:
                d = json.loads(r.read())
        except urllib.error.HTTPError as e:
            detail = e.read().decode("utf-8", "replace")[:400]
            sys.exit(f"{b['id']}: http {e.code} {detail}")
        mp3.write_bytes(base64.b64decode(d["audio_base64"]))
        al = d.get("alignment") or {}
        (out / f"{b['id']}.json").write_text(json.dumps(al))
        stamp.write_text(want)
        end = (al.get("character_end_times_seconds") or [0])[-1]
        print(b["id"], f"{end:.2f}s", len(b["say"]), "characters")
    manifest = {}
    for b in spoken:
        j = out / f"{b['id']}.json"
        if j.exists():
            al = json.loads(j.read_text())
            manifest[b["id"]] = round((al.get("character_end_times_seconds") or [0])[-1], 3)
    (out / "manifest.json").write_text(json.dumps(manifest, indent=1))
    print("characters sent this run:", chars)


main()
