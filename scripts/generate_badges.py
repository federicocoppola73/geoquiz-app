#!/usr/bin/env python3
"""Genera i PNG 360x360 dei badge a livelli di TerraHound (modalità e podi dei tornei) (bronzo, argento, oro) in stile "mix":
scudo dritto, contorno blu scuro sottile, ombra netta, icona a tratto. Serve rsvg-convert.
Uso: python3 scripts/generate_badges.py   (scrive in assets/ui/badges/)"""
import math, subprocess, sys
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / 'assets' / 'ui' / 'badges'
TIERS = {'bronze': '#C98A4B', 'silver': '#C7CED6', 'gold': '#FFD21F'}
NAVY, BG = '#011630', '#012047'
OUTER = 'M60 6 L108 30 V74 C108 96 84 112 60 118 C36 112 12 96 12 74 V30 Z'
INNER = 'M60 16 L99 36 V73 C99 90 80 103 60 109 C40 103 21 90 21 73 V36 Z'


def star(cx, cy, r, inner=0.45):
    pts = []
    for i in range(10):
        a = -math.pi / 2 + i * math.pi / 5
        rad = r if i % 2 == 0 else r * inner
        pts.append(f'{cx + rad * math.cos(a):.1f} {cy + rad * math.sin(a):.1f}')
    return 'M' + ' L'.join(pts) + ' Z'


PODIUM = 'M38 84 V64 H53 V52 H67 V68 H82 V84 Z M53 64 V84 M67 68 V84'
ICONS = {
    # City ID: palazzi
    'explorer': '<path d="M38 84 V62 H49 V48 H62 V68 H71 V56 H82 V84 Z"/><path d="M55 56 V60 M55 68 V72 M76 64 V68"/>',
    # Landmark ID: tempio classico
    'landmark': '<path d="M40 54 L60 40 L80 54 Z"/><path d="M47 58 V76 M60 58 V76 M73 58 V76"/><path d="M38 83 H82"/>',
    # Region ID: mappa piegata
    'cartographer': '<path d="M40 46 L53 42 L67 48 L80 44 V76 L67 80 L53 74 L40 78 Z"/><path d="M53 42 V74 M67 48 V80"/>',
    # Nature ID: abete
    'naturalist': '<path d="M60 38 L48 56 H54 L44 71 H76 L66 56 H72 Z"/><path d="M60 71 V83"/>',
    # Chrono North-South: bussola
    'navigator': '<circle cx="60" cy="62" r="22"/><path d="M60 46 L66 62 L60 78 L54 62 Z"/><path d="M60 40 V44 M60 80 V84"/>',
    # Chrono Measures: righello
    'surveyor': '<rect x="36" y="54" width="48" height="18" rx="3"/><path d="M44 54 V63 M52 54 V60 M60 54 V63 M68 54 V60 M76 54 V63"/>',
    # Tornei: podio, con il sole (weekend) o la stella (settimana)
    'weekendpodium': f'<path d="{PODIUM}"/><circle cx="60" cy="39" r="5"/>',
    'weekpodium': f'<path d="{PODIUM}"/><path d="{star(60, 39, 7.5)}"/>',
}

# Badge singoli: solo oro, file senza suffisso del livello.
SINGLE = {
    # Primo viaggio: mappamondo
    'kickoff': '<circle cx="60" cy="61" r="22"/><ellipse cx="60" cy="61" rx="9" ry="22"/><path d="M38 61 H82"/>',
}


def svg(icon: str, color: str) -> str:
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="360" height="360" viewBox="-8 -8 136 136">
<path d="{OUTER}" transform="translate(4 4)" fill="{NAVY}"/>
<path d="{OUTER}" stroke="{NAVY}" stroke-width="3" stroke-linejoin="round" fill="{color}"/>
<path d="{INNER}" fill="{BG}"/>
<g fill="none" stroke="{color}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">{icon}</g>
</svg>'''


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for badge, icon in ICONS.items():
        for tier, color in TIERS.items():
            target = OUT / f'badge_{badge}_{tier}.png'
            subprocess.run(['rsvg-convert', '-w', '360', '-h', '360', '-o', str(target)], input=svg(icon, color).encode(), check=True)
            print('ok', target.name)
    for badge, icon in SINGLE.items():
        target = OUT / f'badge_{badge}.png'
        subprocess.run(['rsvg-convert', '-w', '360', '-h', '360', '-o', str(target)], input=svg(icon, TIERS['gold']).encode(), check=True)
        print('ok', target.name)


if __name__ == '__main__':
    sys.exit(main())
