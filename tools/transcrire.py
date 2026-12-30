#!/usr/bin/env python3
"""Note l'heure de chaque mot de la voix d'une vidéo : videos/<id>.mp3 donne content/videos/<id>.mots.json.

Il faut ffmpeg et « pip install faster-whisper numpy ». À relancer seulement quand la voix change.
Usage : python3 tools/transcrire.py modeles
"""
import json
import subprocess
import sys

import numpy as np
from faster_whisper import WhisperModel

ident = sys.argv[1]
brut = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'videos/{ident}.mp3', '-f', 's16le', '-ar', '16000', '-ac', '1', '-'], check=True, capture_output=True).stdout
son = np.frombuffer(brut, dtype=np.int16).astype(np.float32) / 32768
segments, _ = WhisperModel('medium', device='cpu', compute_type='int8').transcribe(son, language='fr', word_timestamps=True, beam_size=5)
mots = [[m.word.strip(), round(m.start, 2)] for s in segments for m in s.words]
with open(f'content/videos/{ident}.mots.json', 'w', encoding='utf-8') as f:
    json.dump({'duree': round(len(son) / 16000, 2), 'mots': mots}, f, ensure_ascii=False, separators=(',', ':'))
    f.write('\n')
print(' '.join(m[0] for m in mots))
