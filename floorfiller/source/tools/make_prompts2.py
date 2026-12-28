#!/usr/bin/env python3
"""FLOORFILLER v0.12 crate: 20 more ChatGPT tracks with four arrangement shapes.
Writes tools/music_prompts2.json (prompt per track) and prints the library entries.
The arrangement names match ARRANGEMENTS in src/audio/compose.js."""
import json, re

ARR = {
    'std':    [('Intro', 16), ('Groove', 16), ('Build', 8), ('Breakdown', 16), ('Drop', 32), ('Outro', 16)],
    'long':   [('Intro', 16), ('Groove', 32), ('Build', 8), ('Breakdown', 16), ('Drop', 32), ('Outro', 16)],
    'double': [('Intro', 16), ('Groove', 16), ('Build', 8), ('Breakdown', 8), ('Drop', 16), ('Breakdown', 16), ('Build', 8), ('Drop', 24), ('Outro', 16)],
    'short':  [('Intro', 16), ('Groove', 8), ('Build', 8), ('Breakdown', 8), ('Drop', 24), ('Outro', 16)],
}
KEYS = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']

# id, title, artist, genre, bpm, key(pc), energy, arrangement, sound
T = [
    ('deptfordrain', 'Deptford Rain Dance', 'Nia Asante', 'tribal', 122, 2, 3, 'long', 'very deep, warm-up tribal house: soft hand drums, shakers, round sub bass, rain-like pads, distant wordless hums'),
    ('elephant', 'Elephant & Castle Drums', 'Obi Lagos-Smith', 'tribal', 123, 7, 4, 'std', 'Afro-tribal house: talking drum, djembe, wooden log drum bass, marimba riff, wordless group chant'),
    ('canada', 'Canada Water Ceremony', 'Selah Moon', 'tribal', 124, 11, 4, 'double', 'hypnotic tribal house: tumbling congas, kalimba loop, plucked bass, airy wordless female "ah" vocal'),
    ('rotherhithe', 'Rotherhithe Rhythm Section', 'The Tide Kings', 'tribal', 125, 0, 5, 'std', 'percussive tribal house: timbales, cowbell, rolling conga fills, offbeat bass, brass-like stab hits'),
    ('borough', 'Borough Market Bongo', 'Femi Hart', 'tribal', 125, 9, 6, 'long', 'driving tribal house: rapid bongos, chopped wordless "hey" shouts, punchy bass, filtered chord stab'),
    ('vauxhall', 'Vauxhall Arches', 'Mantra Collective', 'tribal', 126, 5, 7, 'double', 'dark warehouse tribal house: big tom rolls, deep rumbling bass, wordless war-cry chant, metallic percussion'),
    ('brixton', 'Brixton Firewalk', 'Kemi Adeyemi', 'tribal', 126, 4, 7, 'short', 'energetic Afro-tribal: surdo drums, whistle calls, hard offbeat bass, wordless call-and-response chorus'),
    ('stockwell', 'Stockwell Stampede', 'Dele Okafor', 'tribal', 127, 10, 8, 'std', 'peak-time tribal house: pounding floor toms, siren-like synth lead, rolling bass, crowd-style wordless "hey!"'),
    ('lewisham', 'Lewisham Lion Dance', 'The Rotation', 'tribal', 127, 1, 8, 'double', 'big-room tribal house: huge drum ensemble, gong hits, driving bass, rising synth riff, wordless shouts'),
    ('greenwich', 'Greenwich Mean Tribe', 'Jaxx Okoro', 'tribal', 128, 8, 9, 'long', 'heavy late-night tribal techno-house: relentless percussion, distorted sub bass, tense stab chords, wordless chant'),
    ('bow', 'Bow Road Swing', 'Lady Saffron', 'garage', 129, 4, 3, 'long', 'laid-back soulful UK garage: gentle swung 2-step, warm Rhodes chords, soft sub bass, wordless "ooh" vocal'),
    ('stratford', 'Stratford Sunrise', 'Imani Grey', 'garage', 130, 11, 4, 'std', 'sunny UK garage: shuffling 2-step, plucked guitar chords, bubbly organ bass, chopped wordless "yeah" vocal'),
    ('hackney', 'Hackney Marshes Shuffle', 'Ty Brooks', 'garage', 130, 2, 5, 'double', 'classic 2-step garage: skippy beats with rimshots, string stabs, bouncy bass, pitched wordless vocal chops'),
    ('dalston', 'Dalston Junction', 'Two Tone Tina', 'garage', 131, 7, 5, 'short', 'bumpy UK garage: tight swung drums, piano stabs, rubbery bass, wordless "oh-oh" hook'),
    ('walthamstow', 'Walthamstow Dogs', 'Rude Boy Rennie', 'garage', 132, 9, 6, 'std', 'speed garage: 4x4 kick with garage hats, pitched-up wordless vocal chops, big rubbery bass, organ stabs'),
    ('croydon', 'Croydon Tram Stop', 'Sub Dynamics', 'garage', 132, 0, 6, 'long', 'dark 2-step garage: moody pads, sub bass hits, choppy wordless vocal snippets, metallic snares'),
    ('lambeth', 'Lambeth Walk-Out', 'Marcus Vale', 'garage', 133, 5, 7, 'double', 'UK bassline house: 4x4 kick, wobbling bassline lead, organ chords, wordless "hey" chants'),
    ('bermondseybump', 'Bermondsey Bump & Grind', 'Deptford Prince', 'garage', 133, 3, 7, 'short', 'speed garage: punchy 4x4, warping reese bass, siren stab, pitched wordless vocal'),
    ('newcross', 'New Cross Night Bus', 'Kaya Bloom', 'garage', 134, 10, 8, 'std', 'peak-time speed garage: hard 4x4 groove, heavy bass growl, rave stab chords, wordless shouted vocal chop'),
    ('elephantbass', 'Elephant Bassline', 'Bassline Barry', 'garage', 135, 6, 9, 'double', 'hard UK bassline: driving 4x4 kick, aggressive wobble bass riff, organ stabs, high-energy wordless chants'),
]

SECTION_TEXT = {
    ('tribal', 'Intro'): 'kick drum and percussion only (no bass, no chords) so a DJ can mix in',
    ('garage', 'Intro'): 'drums only, kick on every beat with garage hats and claps (no bass, no chords) so a DJ can mix in',
    ('tribal', 'Groove'): 'bass and percussion come in',
    ('garage', 'Groove'): 'bass and percussion come in',
    ('tribal', 'Build'): 'rising tension, snare roll in the last 2 bars',
    ('garage', 'Build'): 'rising tension, snare roll in the last 2 bars',
    ('tribal', 'Breakdown'): 'no kick, pads/chant/toms only',
    ('garage', 'Breakdown'): 'no kick, chords/vocal snippets only',
    ('tribal', 'Drop'): 'full energy, kick + bass + everything',
    ('garage', 'Drop'): 'full energy, kick + bass + everything',
    ('tribal', 'Outro'): 'strip back to kick and percussion only for mixing out',
    ('garage', 'Outro'): 'strip back to kick and percussion only for mixing out',
}

def fname(title, bpm):
    return re.sub(r'[^a-z0-9]+', '_', title.lower()).strip('_') + f'_{bpm}'

out = []
for (tid, title, artist, genre, bpm, key, energy, arr, sound) in T:
    secs = ARR[arr]; bars = sum(b for _, b in secs); sec = bars * 4 * 60 / bpm
    parts, b = [], 1
    for name, n in secs:
        parts.append(f'bars {b}-{b + n - 1} {name}: {SECTION_TEXT[(genre, name)]}'); b += n
    gname = 'tribal house' if genre == 'tribal' else 'UK garage'
    fn = fname(title, bpm)
    p = (f"Make me one original instrumental club track as an MP3 file for a DJ game. It must be DJ-mixable, so the timing rules are strict. "
         f"Title: {title}. Genre: {gname}, {sound} (London club). Key: {KEYS[key]} minor. Tempo: exactly {bpm:.3f} BPM, steady from start to finish, 4/4. "
         f"Arrangement, in bars of 4 beats, {bars} bars in total ({sec:.2f} seconds): " + '; '.join(parts) + ". "
         f"Technical rules: the very first sample is the first kick (beat 1 of bar 1), no silence or fade-in at the start and no fade at the end; total length exactly {sec:.2f} seconds; "
         f"44.1 kHz stereo, 192 kbps or better; loud and punchy like a club master but not clipping. No real words, no samples of existing songs. Filename: {fn}.mp3. Give me a download button for the file.")
    out.append({'id': tid, 'fn': fn, 'sec': round(sec, 2), 'bpm': bpm, 'arr': arr, 'prompt': p})
    print(f"  {{ id: '{tid}', title: '{title}', artist: '{artist}', genre: '{genre}', bpm: {bpm}, key: {key}, energy: {energy}, arr: '{arr}', file2: '{fn}.mp3' }},")
json.dump(out, open('tools/music_prompts2.json', 'w'), indent=1)
