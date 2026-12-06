# Generates every sound in assets/sounds from code (no third-party audio). Run from the repo root: python3 scripts/make-sounds.py
import numpy as np, wave, subprocess
SR = 44100
rng = np.random.default_rng(7)

def write(name, x, br='96k'):
    x = x / (np.max(np.abs(x)) + 1e-9) * 0.89
    pcm = (x * 32767).astype(np.int16)
    with wave.open(f'/tmp/{name}.wav', 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'/tmp/{name}.wav', '-c:a', 'aac', '-b:a', br, f'assets/sounds/{name}.m4a'], check=True)

def band(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR)
    m = np.clip((f - lo) / (lo * 0.5), 0, 1) * np.clip((hi - f) / (hi * 0.3), 0, 1)
    return np.fft.irfft(X * m, len(x))

def t(sec): return np.arange(int(sec * SR)) / SR

# page turn: a swoosh of paper noise that rises and falls, with a little flutter
d = t(0.42)
env = np.sin(np.pi * np.clip(d / 0.42, 0, 1)) ** 2 * np.exp(-d * 2)
flutter = 1 + 0.5 * np.sin(2 * np.pi * 23 * d) * np.exp(-d * 6)
page = band(rng.standard_normal(len(d)), 900, 7000) * env * flutter
page += 0.3 * band(rng.standard_normal(len(d)), 3000, 11000) * np.exp(-((d - 0.33) / 0.02) ** 2)
write('page', page)

# tap: soft wooden tick for a choice
d = t(0.09)
tap = np.sin(2 * np.pi * 1150 * d) * np.exp(-d * 70) + 0.5 * np.sin(2 * np.pi * 2300 * d) * np.exp(-d * 120)
tap += 0.15 * band(rng.standard_normal(len(d)), 2000, 8000) * np.exp(-d * 200)
write('tap', tap)

def bell(f, dur, decay=2.5, partials=((1, 1), (2.01, 0.45), (3.0, 0.22), (4.17, 0.12), (5.43, 0.06))):
    d = t(dur); out = np.zeros(len(d))
    for r, a in partials:
        out += a * np.sin(2 * np.pi * f * r * d) * np.exp(-d * decay * (0.7 + r * 0.35))
    att = np.clip(d / 0.004, 0, 1)
    return out * att

# achievement chime: two bright bells, a fifth apart
d = t(1.6); chime = np.zeros(len(d))
for f, at in ((1318.5, 0), (1975.5, 0.11)):
    b = bell(f, 1.6 - at, 3.0); chime[int(at * SR):int(at * SR) + len(b)] += b
write('chime', chime)

def piano(f, dur, vel=1.0):
    """Soft felt-piano note: decaying harmonics, darker as it fades."""
    d = t(dur); out = np.zeros(len(d))
    for n in range(1, 7):
        a = vel / n ** 1.6
        out += a * np.sin(2 * np.pi * f * n * d * (1 + 0.0004 * n * n)) * np.exp(-d * (0.9 + 0.9 * n))
    att = np.clip(d / 0.008, 0, 1)
    rel = np.clip((dur - d) / 0.25, 0, 1)
    return out * att * rel

def note(name):
    names = {'C': -9, 'D': -7, 'E': -5, 'F': -4, 'G': -2, 'A': 0, 'B': 2}
    return 440 * 2 ** ((names[name[0]] + 12 * (int(name[-1]) - 4)) / 12)

# ending: a low, slow chord that fades
d = t(4.5); end = np.zeros(len(d))
for i, n in enumerate(['A2', 'E3', 'A3', 'C4', 'E4']):
    p = piano(note(n), 4.5 - i * 0.09, 0.8); end[int(i * 0.09 * SR):int(i * 0.09 * SR) + len(p)] += p
write('end', end)

# music: a quiet, nostalgic loop. Am - F - C - G, 64 bpm, pad + broken chords + sparse melody.
bpm = 64; beat = 60 / bpm; bars = 16; L = bars * 4 * beat
N = int(L * SR); tail = int(5 * SR)
mix = np.zeros(N + tail)
def put(sig, at):
    i = max(0, int(at * SR)); mix[i:i + len(sig)] += sig[:len(mix) - i]
prog = [['A2', 'E3', 'A3', 'C4', 'E4'], ['F2', 'C3', 'F3', 'A3', 'C4'], ['C3', 'G3', 'C4', 'E4', 'G4'], ['G2', 'D3', 'G3', 'B3', 'D4']]
arp = [0, 2, 3, 4, 3, 2, 1, 2]
mel = {2: 'E5', 6: 'C5', 9: 'A4', 10: 'C5', 14: 'B4', 18: 'A4', 22: 'G4', 25: 'E5', 26: 'D5', 30: 'C5',
       34: 'E5', 38: 'F5', 41: 'E5', 42: 'C5', 46: 'D5', 50: 'C5', 54: 'A4', 57: 'G4', 58: 'B4', 62: 'D5'}
for bar in range(bars):
    ch = prog[bar % 4]; t0 = bar * 4 * beat
    put(0.55 * piano(note(ch[0]), 4 * beat + 1.5, 0.9), t0)
    for k, idx in enumerate(arp):
        put(0.28 * piano(note(ch[idx]), 2.2, 0.7 + 0.1 * rng.random()), t0 + k * beat / 2 + rng.normal(0, 0.006))
    # pad
    d = t(4 * beat + 0.8); pad = np.zeros(len(d))
    for n in ch[1:4]:
        f = note(n)
        pad += np.sin(2 * np.pi * f * d) + 0.3 * np.sin(2 * np.pi * f * 2.003 * d)
    pad *= np.clip(d / 0.8, 0, 1) * np.clip((len(d) / SR - d) / 0.8, 0, 1)
    put(0.05 * pad, t0)
for half_beat, n in mel.items():
    if bars * 8 > half_beat:
        for rep in range(bars // 8):
            put(0.42 * piano(note(n), 3.0, 0.9), (half_beat + rep * 64) * beat / 2 + 2 * beat * 0)
# wrap the tail so the loop is seamless
mix[:tail] += mix[N:N + tail]
music = mix[:N]
# gentle room: a few early reflections
room = music.copy()
for dly, g in ((0.037, 0.25), (0.071, 0.18), (0.113, 0.12), (0.19, 0.08)):
    room += g * np.roll(music, int(dly * SR))
write('music', room, '80k')
print('music seconds', round(L, 1))
