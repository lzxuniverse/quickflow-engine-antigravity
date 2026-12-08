import math
import struct
import wave
from pathlib import Path

SFX_DIR = Path(r"E:\Media\remotion-quickflow\public\video42\sfx")
RATE = 48000


def write_stereo_wav_raw(path: Path, left: list[float], right: list[float]):
    path.parent.mkdir(parents=True, exist_ok=True)
    raw = bytearray()
    for l, r in zip(left, right):
        vl = int(max(-1.0, min(1.0, l)) * 32767)
        vr = int(max(-1.0, min(1.0, r)) * 32767)
        raw.extend(struct.pack("<hh", vl, vr))
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(RATE)
        wf.writeframes(bytes(raw))


def synth_endscreen_bed():
    """
    9.0s subtle sci-fi ambient synth + soft rhythmic pulse bed for EndScreenLayout.
    Calibrated so at Remotion volume=1.0 its integrated loudness sits around -27 LUFS
    with smooth fade-in (0.3s..1.1s) and smooth fade-out (7.2s..9.0s).
    """
    dur = 9.0
    n = int(RATE * dur)
    left = [0.0] * n
    right = [0.0] * n

    # Warm C-minor/sus2 sci-fi pad harmonics (C2=65.41, G2=98.0, D3=146.83, G3=196.0)
    for i in range(n):
        t = i / RATE
        # Fade-in after initial armor lock transient, smooth fade-out at end
        fade_in = min(1.0, max(0.0, (t - 0.25) / 0.85))
        fade_out = min(1.0, max(0.0, (dur - t) / 1.8))
        env = (fade_in ** 1.4) * (fade_out ** 1.5)

        # Gentle 1.5 Hz breathing pulse
        pulse = 0.78 + 0.22 * math.sin(2 * math.pi * 0.75 * t)

        pad_l = (
            0.42 * math.sin(2 * math.pi * 65.41 * t)
            + 0.28 * math.sin(2 * math.pi * 98.00 * t + 0.3)
            + 0.16 * math.sin(2 * math.pi * 146.83 * t + 0.6)
            + 0.10 * math.sin(2 * math.pi * 196.00 * t)
        )
        pad_r = (
            0.42 * math.sin(2 * math.pi * 65.41 * t + 0.08)
            + 0.28 * math.sin(2 * math.pi * 98.00 * t + 0.7)
            + 0.16 * math.sin(2 * math.pi * 147.20 * t)
            + 0.10 * math.sin(2 * math.pi * 195.60 * t + 0.4)
        )

        # Target ~ -27 LUFS
        gain = 0.15
        left[i] = pad_l * env * pulse * gain
        right[i] = pad_r * env * pulse * gain

    out = SFX_DIR / "sfx_endscreen_bed.wav"
    write_stereo_wav_raw(out, left, right)
    print("Generated:", out)


if __name__ == "__main__":
    synth_endscreen_bed()
