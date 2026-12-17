#!/usr/bin/env python3
"""Genera i suoni e la musica dell'app (tutto sintetizzato: nessun campione esterno, nessuna licenza da rispettare).

Uso:  python3 scripts/generate_audio.py            -> scrive assets/audio/*.wav
Serve: numpy, scipy.

Il carattere sonoro e' pensato per TerraHound (viaggio, esplorazione, geografia): tonalita' di re maggiore, tempo lento da cammino,
kalimba, chitarra pizzicata, flauto con un po' di fiato, tamburo a cornice e shaker; timbro di mappa che si apre e timbro da passaporto per i traguardi.
Gli strumenti di base (pluck, celesta, pad, riverbero) sono gli stessi delle altre app.
"""
import os, wave
import numpy as np
from scipy.signal import lfilter, butter, fftconvolve, resample_poly

SR = 44100
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'audio')
rng = np.random.default_rng(7)  # seme fisso: stesso risultato a ogni esecuzione


def midi(n):
    return 440.0 * 2 ** ((n - 69) / 12)


def t_arr(dur):
    return np.arange(int(dur * SR)) / SR


def lp(x, fc, order=2):
    b, a = butter(order, fc / (SR / 2), 'low')
    return lfilter(b, a, x)


def hp(x, fc, order=2):
    b, a = butter(order, fc / (SR / 2), 'high')
    return lfilter(b, a, x)


def adsr(n, a, d, s, r):
    e = np.ones(n)
    na, nd, nr = int(a * SR), int(d * SR), int(r * SR)
    na = max(na, 1)
    e[:na] = np.linspace(0, 1, na)
    if nd > 0:
        e[na:na + nd] = np.linspace(1, s, nd)
        e[na + nd:] = s
    if nr > 0:
        e[-nr:] *= np.linspace(1, 0, nr)
    return e


def pluck(freq, dur, decay=0.997, bright=0.55):
    """Corda pizzicata (Karplus-Strong): suono d'arpa."""
    n = int(dur * SR)
    period = SR / freq
    N = int(period)
    x = np.zeros(n)
    burst = np.random.default_rng(int(freq * 10)).uniform(-1, 1, N + 2)  # stessa nota = stesso colpo: il loop resta identico a ogni giro
    burst = lp(burst, 2000 + 9000 * bright, 1)
    x[:N + 2] = burst
    a = np.zeros(N + 2)
    a[0] = 1.0
    a[N] = -decay * 0.5
    a[N + 1] = -decay * 0.5
    y = lfilter([1.0], a, x)
    y *= adsr(n, 0.001, 0, 1, min(0.06, dur / 3))
    return y / (np.max(np.abs(y)) + 1e-9)


def celesta(freq, dur, bright=1.0):
    """Campanello dolce (celesta): parziali armonici + una nota alta che svanisce subito."""
    t = t_arr(dur)
    parts = [(1, 1.0, 3.2), (2, 0.38 * bright, 5.0), (3, 0.14 * bright, 7.5), (4.01, 0.10 * bright, 9.0), (5.9, 0.05 * bright, 14.0)]
    y = sum(a * np.sin(2 * np.pi * freq * m * t) * np.exp(-t * d) for m, a, d in parts)
    y *= 1 - np.exp(-t * 900)  # attacco morbido ma netto
    return y / (np.max(np.abs(y)) + 1e-9)


def marimba_low(freq, dur):
    """Colpo sordo di legno: suono 'sbagliato' morbido, non fastidioso."""
    t = t_arr(dur)
    y = np.sin(2 * np.pi * freq * t) * np.exp(-t * 9) + 0.45 * np.sin(2 * np.pi * freq * 3.9 * t) * np.exp(-t * 22)
    y += 0.25 * lp(rng.uniform(-1, 1, len(t)), 1200, 1) * np.exp(-t * 60)
    y *= 1 - np.exp(-t * 1500)
    return y / (np.max(np.abs(y)) + 1e-9)


def pad(freq, dur, detune=(0.994, 1.0, 1.006), cutoff=900, attack=1.2, release=1.5):
    """Tappeto caldo: tre onde a dente di sega leggermente scordate, filtrate."""
    n = int(dur * SR)
    t = np.arange(n) / SR
    y = np.zeros(n)
    for d in detune:
        f = freq * d
        for h in range(1, 14):
            if f * h > 5000:
                break
            y += np.sin(2 * np.pi * f * h * t + h) / h
    y = lp(y, cutoff, 2)
    y *= adsr(n, attack, 0, 1, release)
    return y / (np.max(np.abs(y)) + 1e-9)


def impulse(rt, tone=4500, length=None):
    length = length or rt * 1.2
    t = t_arr(length)
    ir = rng.uniform(-1, 1, len(t)) * np.exp(-t * (6.9 / rt))
    ir = lp(ir, tone, 1)
    ir[:int(0.012 * SR)] *= np.linspace(0, 1, int(0.012 * SR))
    return ir / np.sqrt(np.sum(ir ** 2))


def reverb(x, rt=1.6, wet=0.25, tone=4500):
    ir = impulse(rt, tone)
    w = fftconvolve(x, ir)[:len(x) + len(ir) - 1]
    out = np.zeros(len(w))
    out[:len(x)] += x * (1 - wet)
    out += w * wet * 2.2
    return out


class Mix:
    def __init__(self, dur):
        self.buf = np.zeros(int(dur * SR))

    def add(self, sig, at, gain=1.0):
        i = int(at * SR)
        if i >= len(self.buf):
            return
        j = min(len(self.buf), i + len(sig))
        self.buf[i:j] += sig[:j - i] * gain


def finish(x, peak=0.7, fade_in=0.002, fade_out=0.05, tail_trim=True, max_dur=None):
    x = x - np.mean(x)
    if tail_trim:
        # taglia il silenzio in coda
        thr = 0.02 * np.max(np.abs(x))
        idx = np.where(np.abs(x) > thr)[0]
        if len(idx):
            x = x[:idx[-1] + int(0.05 * SR)]
    if max_dur:
        x = x[:int(max_dur * SR)]
    x = x / (np.max(np.abs(x)) + 1e-9) * peak
    n = len(x)
    fi, fo = int(fade_in * SR), int(fade_out * SR)
    x[:fi] *= np.linspace(0, 1, fi)
    x[-fo:] *= np.linspace(1, 0, fo)
    return x


def write_wav(name, x, sr=SR):
    os.makedirs(OUT, exist_ok=True)
    path = os.path.join(OUT, name)
    pcm = np.clip(x, -1, 1)
    pcm = (pcm * 32767).astype('<i2')
    with wave.open(path, 'wb') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes(pcm.tobytes())
    print(f'{name}: {len(x) / sr:.2f} s, {os.path.getsize(path) / 1024:.0f} KB')


# ---------------- strumenti di base (marimba, tamburo, noise) ----------------

def marimba(freq, dur, bright=1.0):
    """Marimba allegra: fondamentale + armonica a 4x che svanisce subito, colpo di legno all'attacco."""
    t = t_arr(dur)
    y = np.sin(2 * np.pi * freq * t) * np.exp(-t * 6.5) + 0.35 * bright * np.sin(2 * np.pi * freq * 3.98 * t) * np.exp(-t * 16)
    y += 0.12 * bright * lp(np.random.default_rng(int(freq)).uniform(-1, 1, len(t)), 3500, 1) * np.exp(-t * 90)
    y *= 1 - np.exp(-t * 1800)
    return y / (np.max(np.abs(y)) + 1e-9)


def thump(dur=0.35, f0=130.0, f1=48.0, decay=14.0):
    """Cassa morbida / pallone che batte: seno che scende di tono."""
    t = t_arr(dur)
    ph = 2 * np.pi * np.cumsum(f1 + (f0 - f1) * np.exp(-t * 28)) / SR
    y = np.sin(ph) * np.exp(-t * decay)
    y += 0.2 * lp(np.random.default_rng(3).uniform(-1, 1, len(t)), 900, 1) * np.exp(-t * 60)
    y *= 1 - np.exp(-t * 3000)
    return y / (np.max(np.abs(y)) + 1e-9)


def hat(seed, dur=0.07):
    t = t_arr(dur)
    y = hp(np.random.default_rng(seed).uniform(-1, 1, len(t)), 6500, 2) * np.exp(-t * 55)
    return y / (np.max(np.abs(y)) + 1e-9)


def clap(seed, dur=0.14):
    t = t_arr(dur)
    n = np.random.default_rng(1000 + seed).uniform(-1, 1, len(t))
    y = hp(lp(n, 3800, 2), 1100, 2) * (np.exp(-t * 32) + 0.5 * np.exp(-np.abs(t - 0.012) * 400))
    return y / (np.max(np.abs(y)) + 1e-9)


def brass(freq, dur, attack=0.03, cutoff=2400):
    """Ottoni da fanfara: onde a dente di sega scordate appena, filtro che si apre all'attacco."""
    n = int(dur * SR)
    t = np.arange(n) / SR
    y = np.zeros(n)
    for d in (0.996, 1.0, 1.004):
        f = freq * d
        for h in range(1, 20):
            if f * h > 6000:
                break
            y += np.sin(2 * np.pi * f * h * t + 0.7 * h) / h
    y = lp(y, cutoff, 2)
    y *= adsr(n, attack, 0.12, 0.8, min(0.25, dur / 3))
    return y / (np.max(np.abs(y)) + 1e-9)


def crowd(dur, swell=0.5, seed=11):
    """Boato dello stadio: rumore filtrato che sale e scende, con un leggero 'respiro'."""
    n = int(dur * SR)
    t = np.arange(n) / SR
    x = np.random.default_rng(seed).uniform(-1, 1, n)
    y = hp(lp(x, 2600, 2), 260, 2)
    env = np.sin(np.pi * np.clip(t / dur, 0, 1)) ** (1.0 + (1 - swell))
    env *= 0.8 + 0.2 * np.sin(2 * np.pi * 5.5 * t)
    y *= env
    return y / (np.max(np.abs(y)) + 1e-9)



def kalimba(freq, dur, bright=1.0):
    """Kalimba: lamella metallica, fondamentale limpida e un 'tink' inarmonico che svanisce subito."""
    t = t_arr(dur)
    y = np.sin(2 * np.pi * freq * t) * np.exp(-t * 4.2) + 0.30 * bright * np.sin(2 * np.pi * freq * 5.4 * t) * np.exp(-t * 22) + 0.10 * np.sin(2 * np.pi * freq * 2.01 * t) * np.exp(-t * 7)
    y *= 1 - np.exp(-t * 2200)
    return y / (np.max(np.abs(y)) + 1e-9)


def flute(freq, dur, vibrato=0.0045, breath=0.07, attack=0.09, release=0.18, seed=1):
    """Flauto: seno con poche armoniche, vibrato lento che entra dopo l'attacco e un velo di fiato."""
    n = int(dur * SR)
    t = np.arange(n) / SR
    vib = vibrato * np.sin(2 * np.pi * 5.2 * t) * np.clip((t - 0.12) / 0.25, 0, 1)
    ph = 2 * np.pi * np.cumsum(freq * (1 + vib)) / SR
    y = np.sin(ph) + 0.22 * np.sin(2 * ph) + 0.07 * np.sin(3 * ph)
    noise = np.random.default_rng(seed).uniform(-1, 1, n)
    y += breath * lp(hp(noise, max(freq * 1.5, 300), 2), min(freq * 4, 9000), 2) * 6
    y *= adsr(n, attack, 0.05, 0.85, min(release, dur / 3))
    return y / (np.max(np.abs(y)) + 1e-9)


def shaker(seed, dur=0.08):
    t = t_arr(dur)
    y = bandpass(np.random.default_rng(seed).uniform(-1, 1, len(t)), 5000, 9500) * np.exp(-t * 45) * (1 - np.exp(-t * 700))
    return y / (np.max(np.abs(y)) + 1e-9)


def bandpass(x, lo, hi):
    return lp(hp(x, lo, 2), hi, 2)


def frame_drum(dur=0.45, f=95.0, decay=10.0):
    """Tamburo a cornice: colpo grave con un po' di pelle."""
    t = t_arr(dur)
    ph = 2 * np.pi * np.cumsum(f * (1 + 0.5 * np.exp(-t * 35))) / SR
    y = np.sin(ph) * np.exp(-t * decay) + 0.25 * np.sin(2 * ph * 1.58) * np.exp(-t * 18)
    y += 0.2 * lp(np.random.default_rng(9).uniform(-1, 1, len(t)), 1400, 1) * np.exp(-t * 45)
    y *= 1 - np.exp(-t * 2500)
    return y / (np.max(np.abs(y)) + 1e-9)


def wind(dur, seed=4):
    """Soffio di vento: rumore passa-banda che sale e scende lentamente."""
    n = int(dur * SR)
    t = np.arange(n) / SR
    y = bandpass(np.random.default_rng(seed).uniform(-1, 1, n), 400, 2200)
    y *= np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 1.6 * (0.85 + 0.15 * np.sin(2 * np.pi * 0.9 * t))
    return y / (np.max(np.abs(y)) + 1e-9)


# ---------------- effetti ----------------

def fx_correct():
    m = Mix(1.4)
    m.add(kalimba(midi(78), 0.8), 0.00, 0.85)   # Fa#5
    m.add(kalimba(midi(81), 0.8), 0.09, 0.9)    # La5
    m.add(kalimba(midi(86), 1.0), 0.18, 1.0)    # Re6
    m.add(celesta(midi(98), 0.8, 0.6), 0.18, 0.18)
    return finish(reverb(m.buf, 1.0, 0.2), 0.72, fade_out=0.25, max_dur=1.0)


def fx_wrong():
    m = Mix(1.0)
    m.add(frame_drum(0.4, 85, 13), 0.00, 0.95)               # tamburo sordo
    m.add(marimba_low(midi(50), 0.6), 0.10, 0.7)             # Re3
    m.add(marimba_low(midi(45), 0.7), 0.26, 0.8)             # La2
    y = lp(m.buf, 2200, 2)
    return finish(reverb(y, 0.5, 0.10), 0.68, fade_out=0.15, max_dur=0.75)


def fx_badge():
    m = Mix(3.4)
    # spedizione compiuta: arpa che sale, flauto che sboccia, vento e un timbro finale
    for i, n in enumerate([62, 66, 69, 74, 78, 81]):
        m.add(pluck(midi(n), 1.8, 0.9985, 0.5), i * 0.12, 0.5)
        m.add(kalimba(midi(n + 12), 1.2), i * 0.12 + 0.01, 0.42)
    t0 = 0.78
    for n, g in [(74, 0.55), (81, 0.42), (86, 0.38)]:
        m.add(flute(midi(n), 1.9, 0.0055, 0.05, 0.12, 0.8, seed=n), t0, g)
    for n, g in [(50, 0.22), (57, 0.18), (62, 0.2), (66, 0.16)]:
        m.add(pad(midi(n), 2.0, attack=0.25, release=1.1, cutoff=900), t0, g)
    m.add(wind(2.2, 6), 0.3, 0.16)
    m.add(frame_drum(0.5, 100, 8), t0, 0.5)
    for i, n in enumerate([93, 98, 102]):
        m.add(celesta(midi(n), 1.3, 0.8), t0 + 0.06 + i * 0.09, 0.28)
    return finish(reverb(m.buf, 1.8, 0.28), 0.75, fade_out=0.5, max_dur=2.9)


def fx_card():
    # carta del viaggio: mappa che si apre, timbro da passaporto (colpo + fruscio) e scintille
    m = Mix(1.7)
    n = int(0.3 * SR)
    t = np.arange(n) / SR
    noise = np.random.default_rng(5).uniform(-1, 1, n)
    sweep = hp(lp(noise, 5200, 2), 800, 2) * np.sin(np.pi * np.linspace(0, 1, n)) ** 1.2
    sweep *= (0.5 + 0.5 * np.sin(2 * np.pi * 30 * t)) ** 0.5
    m.add(sweep, 0.0, 0.5)
    m.add(thump(0.2, 170, 80, 24), 0.30, 0.7)                      # il timbro
    m.add(bandpass(np.random.default_rng(8).uniform(-1, 1, int(0.06 * SR)), 1500, 5000) * np.exp(-t_arr(0.06) * 60), 0.30, 0.35)
    for i, (n_, at) in enumerate([(81, 0.34), (86, 0.42), (90, 0.50), (93, 0.58)]):
        m.add(kalimba(midi(n_), 0.9), at, 0.55 - i * 0.05)
    m.add(celesta(midi(105), 0.9, 0.6), 0.62, 0.2)
    return finish(reverb(m.buf, 1.0, 0.22), 0.72, fade_out=0.3, max_dur=1.55)


# ---------------- musica ----------------

def music_loop():
    bpm = 92
    beat = 60.0 / bpm
    bar = 4 * beat
    # Re - La - Si m - Sol - Re - La - Sol - La (poi di nuovo Re)
    chords = [
        (38, [62, 66, 69]),
        (45, [61, 64, 69]),
        (47, [62, 66, 71]),
        (43, [59, 62, 67]),
        (38, [62, 66, 69]),
        (45, [61, 64, 69]),
        (43, [59, 62, 67]),
        (45, [61, 64, 69]),
    ]
    n_bars = len(chords)
    total = n_bars * bar
    big = Mix(total * 3)
    for rep in range(3):
        for i, (bass, tones) in enumerate(chords):
            t0 = rep * total + i * bar
            for n in tones:
                big.add(pad(midi(n), bar + 0.5, attack=0.6, release=0.8, cutoff=700), max(t0 - 0.2, 0), 0.13)
            # basso: radice e quinta, morbido
            for at, off, g in [(0.0, 0, 0.9), (2.0, 7, 0.65), (3.0, 0, 0.5)]:
                big.add(pluck(midi(bass + off), 1.0, 0.996, 0.08), t0 + at * beat, g * 0.5)
            # chitarra: arpeggio a ottavi (su, giu')
            order = [0, 1, 2, 1, 2, 1, 0, 1] if i % 2 == 0 else [0, 2, 1, 2, 0, 2, 1, 2]
            for k, idx in enumerate(order):
                big.add(pluck(midi(tones[idx]), 1.3, 0.9985, 0.22), t0 + k * beat / 2, 0.34 if k % 4 == 0 else 0.20)
            # percussioni: tamburo a cornice sull'1 e sul 'e' del 3, shaker sui sedicesimi
            big.add(frame_drum(0.4, 92, 11), t0, 0.32)
            big.add(frame_drum(0.35, 105, 13), t0 + 2.5 * beat, 0.18)
            for k in range(8):
                big.add(lp(shaker(i * 8 + k), 6500, 2), t0 + k * beat / 2 + beat / 4, 0.045)
        # melodia: flauto in pentatonica di re
        mel = [  # (battuta, battito, nota midi, durata in battiti)
            (0, 0.0, 78, 1.5), (0, 2.0, 81, 1.0), (0, 3.0, 78, 1.0),
            (1, 0.0, 76, 2.0), (1, 2.0, 73, 1.0), (1, 3.0, 76, 1.0),
            (2, 0.0, 78, 1.5), (2, 2.0, 83, 1.0), (2, 3.0, 81, 1.0),
            (3, 0.0, 79, 1.0), (3, 1.0, 74, 1.0), (3, 2.0, 79, 2.0),
            (4, 0.0, 81, 1.0), (4, 1.0, 78, 0.5), (4, 1.5, 81, 0.5), (4, 2.0, 86, 2.0),
            (5, 0.0, 85, 1.5), (5, 2.0, 81, 1.0), (5, 3.0, 76, 1.0),
            (6, 0.0, 79, 1.0), (6, 1.0, 83, 1.0), (6, 2.0, 79, 1.0), (6, 3.0, 74, 1.0),
            (7, 0.0, 81, 2.0), (7, 2.0, 78, 1.0), (7, 3.0, 76, 1.0),
        ]
        for j, (b, bt, note, d) in enumerate(mel):
            big.add(lp(flute(midi(note - 12), d * beat + 0.25, vibrato=0.003, breath=0.02, attack=0.16, release=0.35, seed=j + 1), 2600, 2), rep * total + b * bar + bt * beat, 0.34)
    wet = reverb(big.buf, 2.0, 0.28, 3000)
    wet = lp(wet, 4200, 2)              # niente acuti taglienti (prima di ritagliare: il giro resta continuo)
    x = wet[int(total * SR):int(2 * total * SR)]
    x = x - np.mean(x)
    x = np.tanh(1.6 * x / (np.max(np.abs(x)) + 1e-9))   # comprime i picchi: suono piu' piatto e morbido
    x = x / (np.sqrt(np.mean(x ** 2)) + 1e-9) * 0.105    # stesso volume medio di prima
    return x


def main():
    write_wav('correct.wav', fx_correct())
    write_wav('wrong.wav', fx_wrong())
    write_wav('badge.wav', fx_badge())
    write_wav('card.wav', fx_card())
    m = music_loop()
    m22 = resample_poly(lp(m, 9500, 4), 1, 2)  # 22,05 kHz: basta per il tappeto e dimezza il peso
    write_wav('music.wav', m22, SR // 2)


if __name__ == '__main__':
    main()
