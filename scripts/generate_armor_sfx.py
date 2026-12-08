import argparse
import math
import random
import struct
import wave
from pathlib import Path

DEFAULT_SFX_DIR = Path(r"E:\Media\remotion-quickflow\public\video1\sfx")
SFX_DIR = DEFAULT_SFX_DIR
RATE = 48000


def soft_clip(x: float, drive: float = 1.4) -> float:
    return math.tanh(x * drive) / math.tanh(drive)


def write_stereo_wav(path: Path, left: list[float], right: list[float], peak_db: float = -4.0):
    path.parent.mkdir(parents=True, exist_ok=True)
    peak = max(max(abs(s) for s in left), max(abs(s) for s in right), 1e-6)
    target = 10 ** (peak_db / 20.0)
    gain = target / peak

    raw = bytearray()
    for l, r in zip(left, right):
        vl = int(max(-1.0, min(1.0, l * gain)) * 32767)
        vr = int(max(-1.0, min(1.0, r * gain)) * 32767)
        raw.extend(struct.pack("<hh", vl, vr))

    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(RATE)
        wf.writeframes(bytes(raw))


def synth_chapter_armor_lock():
    """
    ~0.58s cinematic Iron Man / JARVIS mechanical armor assembly transition:
      1. 0.00-0.19s: Dual motorized servo slide (FM mechanical whir with subtle stereo sweep L->R)
      2. 0.16-0.28s: Heavy titanium plate slam (inharmonic metallic modes + tight sub-impact thump)
      3. 0.25-0.36s: Secondary micro-latch double click (locking pins engaging)
      4. 0.28-0.56s: Subtle high-tech HUD energy hum settling cleanly
    """
    dur = 0.58
    n = int(RATE * dur)
    left = [0.0] * n
    right = [0.0] * n

    rng = random.Random(42)
    servo_phase = 0.0
    sub_phase = 0.0
    hum_phase = 0.0
    lp_noise = 0.0

    # Metallic titanium modal frequencies (inharmonic ratios create real alloy clang)
    metal_modes = [
        (1420.0, 26.0, 0.28),
        (2380.0, 32.0, 0.34),
        (3690.0, 40.0, 0.26),
        (5240.0, 52.0, 0.18),
        (7180.0, 68.0, 0.10),
    ]

    for i in range(n):
        t = i / RATE
        sample_l = 0.0
        sample_r = 0.0

        # 1. Motorized servo whir (0.00 -> 0.19s)
        if t < 0.20:
            u = t / 0.20
            env = math.sin(math.pi * min(1.0, u)) ** 0.7
            freq = 360.0 + 1150.0 * (u ** 1.35)
            # Mechanical gear teeth FM modulation
            gear_mod = 1.0 + 0.24 * math.sin(2 * math.pi * 78.0 * t)
            servo_phase += 2 * math.pi * (freq * gear_mod) / RATE
            servo = (
                0.55 * math.sin(servo_phase)
                + 0.30 * math.sin(servo_phase * 2.0)
                + 0.15 * math.sin(servo_phase * 3.0)
            ) * env * 0.42
            # Pan gently Left -> Center
            pan_l = 0.65 - 0.15 * u
            pan_r = 0.35 + 0.15 * u
            sample_l += servo * pan_l
            sample_r += servo * pan_r

        # 2. Primary titanium plate snap + pneumatic sub-thump (t >= 0.155s)
        if t >= 0.155:
            dt = t - 0.155
            # Tight sub-bass mechanical punch (155Hz -> 44Hz)
            sub_freq = 44.0 + 115.0 * math.exp(-dt * 28.0)
            sub_phase += 2 * math.pi * sub_freq / RATE
            sub_env = math.exp(-dt * 15.0) * min(1.0, dt / 0.004)
            sub = math.sin(sub_phase) * sub_env * 0.85

            # Metallic resonant modes
            metal = 0.0
            for mf, decay, amp in metal_modes:
                metal += amp * math.exp(-dt * decay) * math.sin(2 * math.pi * mf * dt)
            metal *= min(1.0, dt / 0.002)

            # Filtered pneumatic hiss burst
            white = rng.uniform(-1.0, 1.0)
            lp_noise = 0.72 * lp_noise + 0.28 * white
            hiss = (white - lp_noise) * math.exp(-dt * 34.0) * 0.45

            impact = soft_clip(sub + metal * 0.78 + hiss, 1.5)
            sample_l += impact * 0.96
            sample_r += impact * 1.0

        # 3. Secondary mechanical lock-pin double-click (t >= 0.245s & 0.295s)
        for click_t, pitch_mul, pan in [(0.245, 1.0, -0.25), (0.295, 1.28, 0.25)]:
            if t >= click_t:
                dt = t - click_t
                if dt < 0.07:
                    c_env = math.exp(-dt * 75.0) * min(1.0, dt / 0.0015)
                    click = (
                        0.50 * math.sin(2 * math.pi * (2850.0 * pitch_mul) * dt)
                        + 0.35 * math.sin(2 * math.pi * (4620.0 * pitch_mul) * dt)
                        + 0.25 * math.sin(2 * math.pi * (920.0 * pitch_mul) * dt)
                    ) * c_env * 0.65
                    sample_l += click * (0.5 - pan * 0.3)
                    sample_r += click * (0.5 + pan * 0.3)

        # 4. Sleek HUD power-lock harmonic settle (0.26 -> 0.57s)
        if t >= 0.26:
            dt = t - 0.26
            h_env = math.exp(-dt * 8.5) * min(1.0, dt / 0.03)
            hum_freq = 220.0 + 35.0 * (1.0 - math.exp(-dt * 10.0))
            hum_phase += 2 * math.pi * hum_freq / RATE
            hum = (
                0.55 * math.sin(hum_phase)
                + 0.30 * math.sin(hum_phase * 2.0)
                + 0.15 * math.sin(hum_phase * 3.0)
            ) * h_env * 0.26
            sample_l += hum
            sample_r += hum

        left[i] = soft_clip(sample_l, 1.2)
        right[i] = soft_clip(sample_r, 1.2)

    out = SFX_DIR / "sfx_armor_chapter_lock.wav"
    write_stereo_wav(out, left, right, peak_db=-3.0)
    print("Generated:", out)


def synth_clip_armor_snap():
    """
    ~0.24s ultra-crisp micro nano-plate mechanical click-lock for clip-to-clip transitions.
    Fast, clean, never masks speech.
    """
    dur = 0.24
    n = int(RATE * dur)
    left = [0.0] * n
    right = [0.0] * n

    rng = random.Random(99)
    zip_phase = 0.0
    sub_phase = 0.0

    for i in range(n):
        t = i / RATE
        sl = 0.0
        sr = 0.0

        # 1. Quick micro-servo zip (0.00 -> 0.075s)
        if t < 0.08:
            u = t / 0.08
            env = math.sin(math.pi * u) ** 0.8
            freq = 640.0 + 1080.0 * (u ** 1.2)
            zip_phase += 2 * math.pi * freq / RATE
            z = (0.65 * math.sin(zip_phase) + 0.35 * math.sin(zip_phase * 2.0)) * env * 0.36
            sl += z * 0.6
            sr += z * 0.4

        # 2. Tight titanium latch snap (t >= 0.068s)
        if t >= 0.068:
            dt = t - 0.068
            sub_f = 58.0 + 95.0 * math.exp(-dt * 42.0)
            sub_phase += 2 * math.pi * sub_f / RATE
            sub = math.sin(sub_phase) * math.exp(-dt * 28.0) * min(1.0, dt / 0.002) * 0.65

            metallic = (
                0.42 * math.exp(-dt * 48.0) * math.sin(2 * math.pi * 2650.0 * dt)
                + 0.34 * math.exp(-dt * 60.0) * math.sin(2 * math.pi * 4320.0 * dt)
                + 0.22 * math.exp(-dt * 75.0) * math.sin(2 * math.pi * 6410.0 * dt)
            ) * min(1.0, dt / 0.0015)

            tick_noise = rng.uniform(-1.0, 1.0) * math.exp(-dt * 65.0) * 0.25
            snap = soft_clip(sub + metallic * 0.85 + tick_noise, 1.35)
            sl += snap * 0.95
            sr += snap * 1.0

        # 3. Subtle precision confirmation ping (t >= 0.115s)
        if t >= 0.115:
            dt = t - 0.115
            p_env = math.exp(-dt * 32.0) * min(1.0, dt / 0.002)
            ping = (
                0.6 * math.sin(2 * math.pi * 1760.0 * dt)
                + 0.3 * math.sin(2 * math.pi * 2640.0 * dt)
            ) * p_env * 0.22
            sl += ping * 0.45
            sr += ping * 0.55

        left[i] = soft_clip(sl, 1.15)
        right[i] = soft_clip(sr, 1.15)

    out = SFX_DIR / "sfx_armor_clip_snap.wav"
    write_stereo_wav(out, left, right, peak_db=-4.0)
    print("Generated:", out)


def synth_packet_whoosh():
    """~0.28s soft airy filtered sweep for packet launch & data transfer cues."""
    dur = 0.28
    n = int(RATE * dur)
    left = [0.0] * n
    right = [0.0] * n
    rng = random.Random(101)
    lp = 0.0
    phase = 0.0

    for i in range(n):
        t = i / RATE
        u = t / dur
        env = math.sin(math.pi * u) ** 1.4
        freq = 320.0 + 980.0 * (u ** 1.1)
        phase += 2 * math.pi * freq / RATE
        white = rng.uniform(-1.0, 1.0)
        lp = 0.78 * lp + 0.22 * white
        air = (white - lp) * 0.45 + lp * 0.25
        tone = math.sin(phase) * 0.28
        sig = (air + tone) * env
        left[i] = sig * (0.62 - 0.24 * u)
        right[i] = sig * (0.38 + 0.24 * u)

    out = SFX_DIR / "sfx_packet_whoosh.wav"
    write_stereo_wav(out, left, right, peak_db=-8.0)
    print("Generated:", out)


def synth_lock_click():
    """~0.18s crisp precision mechanical latch for LOCKED / COMMITTED states."""
    dur = 0.18
    n = int(RATE * dur)
    left = [0.0] * n
    right = [0.0] * n
    rng = random.Random(202)

    for i in range(n):
        t = i / RATE
        env = math.exp(-t * 36.0) * min(1.0, t / 0.0015)
        body = (
            0.55 * math.sin(2 * math.pi * 1120.0 * t)
            + 0.35 * math.sin(2 * math.pi * 2480.0 * t)
            + 0.20 * math.sin(2 * math.pi * 4120.0 * t)
        ) * env
        tick = rng.uniform(-1.0, 1.0) * math.exp(-t * 95.0) * 0.25
        sig = soft_clip(body + tick, 1.25)
        left[i] = sig * 0.98
        right[i] = sig * 1.0

    out = SFX_DIR / "sfx_lock_click.wav"
    write_stereo_wav(out, left, right, peak_db=-6.0)
    print("Generated:", out)


def synth_alert_ping():
    """~0.26s muted low-mid warning tone for BLOCKED / CONFLICT states."""
    dur = 0.26
    n = int(RATE * dur)
    left = [0.0] * n
    right = [0.0] * n

    for i in range(n):
        t = i / RATE
        env1 = math.exp(-t * 18.0) * min(1.0, t / 0.003)
        sig = (
            0.65 * math.sin(2 * math.pi * 310.0 * t)
            + 0.35 * math.sin(2 * math.pi * 465.0 * t)
        ) * env1
        if t >= 0.07:
            dt = t - 0.07
            env2 = math.exp(-dt * 20.0) * min(1.0, dt / 0.003)
            sig += 0.45 * math.sin(2 * math.pi * 248.0 * dt) * env2
        s = soft_clip(sig, 1.15)
        left[i] = s * 0.97
        right[i] = s * 1.0

    out = SFX_DIR / "sfx_alert_ping.wav"
    write_stereo_wav(out, left, right, peak_db=-7.0)
    print("Generated:", out)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Synthesize QuickFlow 48kHz stereo SFX pack")
    parser.add_argument("--out-dir", type=Path, default=DEFAULT_SFX_DIR, help="Output SFX directory")
    args = parser.parse_args()
    SFX_DIR = args.out_dir
    synth_chapter_armor_lock()
    synth_clip_armor_snap()
    synth_packet_whoosh()
    synth_lock_click()
    synth_alert_ping()
