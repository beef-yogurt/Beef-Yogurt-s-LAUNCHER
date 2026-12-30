#!/usr/bin/env python3
"""Records the manuals, each project in its own voice, as art/say-<project>-<code>.mp3. GitHub runs it by itself when games.json changes: only new or changed pages are made, old ones are removed.
Needs: pip install kokoro-onnx soundfile, ffmpeg, node, and the two files kokoro-v1.0.onnx and voices-v1.0.bin from github.com/thewh1teagle/kokoro-onnx/releases (Kokoro, Apache 2.0).
Usage: python3 tools/voices.py <folder with those two files>"""
import json, os, re, subprocess, sys, tempfile
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); os.chdir(root)
ROOM = 'aecho=0.9:0.7:32:0.06'  # a hint of a room, no more: the owner found the stone hall too much
# the voices a project can pick with "voice" in games.json; one without gets one of these anyway. Voice blend, speed, accent, and what the recording goes through
CAST = {
  'radio': ({'am_onyx': .7, 'am_fenrir': .3}, 1.14, 'en-us', 'highpass=f=320,lowpass=f=3600,acompressor=threshold=-20dB:ratio=5:makeup=3,volume=1.1'),  # squad leader on the radio
  'cheerful': ({'am_puck': .8, 'am_eric': .2}, 1.12, 'en-us', 'asetrate=24000*1.04,aresample=24000'),
  'aussie': ({'bm_george': .5, 'am_puck': .5}, 1.12, 'en-gb', 'anull'),  # Trigger Line is read by an Australian man made with Soundza (see CLAUDE.md). Never used for it: a new page stays quiet until it's recorded
  'commentator': ({'bm_george': .6, 'bm_lewis': .4}, 1.08, 'en-gb', 'lowpass=f=7500'),  # hushed, at the golf course
  'storyteller': ({'bm_fable': .5, 'bm_lewis': .5}, 1.1, 'en-gb', 'asetrate=24000*0.9,aresample=24000,' + ROOM),  # deep and slow
  'mechanic': ({'am_michael': .7, 'am_adam': .3}, 1.14, 'en-us', 'anull'),
  'craftsman': ({'jm_kumo': 1}, 1.05, 'en-us', 'asetrate=24000*1.13,aresample=24000'),  # a Japanese man in his late twenties, in good English. No pitch tool here (rubberband): it leaves an echo
  'streamer': ({'af_bella': .6, 'af_nova': .4}, 1.2, 'en-us', 'anull'),
  'velvet': ({'af_nicole': .55, 'af_heart': .45}, 1.06, 'en-us', 'bass=g=3:f=180,acompressor=threshold=-22dB:ratio=3:makeup=2'),  # a slow, breathy woman, close to the microphone
  'bright': ({'bf_emma': .6, 'af_bella': .4}, 1.22, 'en-gb', 'asetrate=24000*1.05,aresample=24000,treble=g=2'),  # a quick, cheerful British woman, Fair Line's, the owner's choice. Its title and last sentence end with an exclamation mark, that keeps it lively
  'lady': ({'af_bella': .3, 'af_kore': .2, 'bf_emma': .35, 'bf_isabella': .15}, 1.12, 'en-gb', 'asetrate=24000*0.92,aresample=24000,bass=g=2:f=170,acompressor=threshold=-22dB:ratio=3:makeup=2'),  # smooth and low, British, a little older: the owner's choice for Fair Line
  'survivor': ({'am_fenrir': .55, 'am_onyx': .45}, 1.13, 'en-us', 'asetrate=24000*0.96,aresample=24000,bass=g=2:f=160'),  # a low, rough man
  'heroine': ({'af_heart': 1}, 1.12, 'en-us', 'anull'),
  'butler': ({'bm_daniel': 1}, 1.1, 'en-gb', 'anull'),
}
js = "const vm=require('vm'),fs=require('fs');const V=vm.runInNewContext(fs.readFileSync('app/ui/voice.js','utf8')+';Voice',{});const {readCatalog}=require('./app/library.cjs');console.log(JSON.stringify(readCatalog(JSON.parse(fs.readFileSync('games.json','utf8'))).flatMap(g=>[...g.manual,...(g.second?.manual||[])].map(p=>({id:g.id,voice:g.voice,file:V.file(g.id,p,g.take),text:V.spoken(p)})))))"
jobs = json.loads(subprocess.check_output(['node', '-e', js])); want = {j['file'] for j in jobs}
for f in os.listdir('art'):
  if f.startswith('say-') and f not in want: os.remove('art/' + f)
# read by voices made elsewhere (CLAUDE.md): a page of theirs that isn't recorded yet stays quiet, the owner wants no other voice in between
BYHAND = {'trigger-line', 'zero-margin'}
todo = [j for j in jobs if j['id'] not in BYHAND and not os.path.exists('art/' + j['file'])]; print(len(todo), 'pages to record')
if todo: k = Kokoro(os.path.join(sys.argv[1], 'kokoro-v1.0.onnx'), os.path.join(sys.argv[1], 'voices-v1.0.bin'))
# a year is said in two halves, nineteen ninety-four. Left alone it came out as nineteen hundred ninety-four
years = lambda t: re.sub(r'\b(1[6-9]|20)([1-9]\d)\b(?![,.]\d|%)', r'\1 \2', t)
KEYS = {'W A S D': 'W, A, S, D', 'Ctrl': 'Control', 'Esc': 'Escape', 'RMB': 'Right mouse button', 'LMB': 'Left mouse button'}
for j in todo:
  mix, speed, lang, fx = CAST.get(j['voice']) or list(CAST.values())[sum(map(ord, j['id'])) % len(CAST)]; style = sum(k.get_voice_style(v) * w for v, w in mix.items()); parts = []
  lines = j['text'].split('\n')
  if j['voice'] == 'bright': lines = [re.sub(r'\.$', '!', t) if i in (0, len(lines) - 1) else t for i, t in enumerate(lines)]
  for t in lines:
    a, sep, b = t.partition(': '); t = KEYS.get(a, a) + (', ' + b if sep else ''); t = k.tokenizer.phonemize(years(t), lang)
    s, rate = k.create(t, voice=style, speed=speed, lang=lang, is_phonemes=True); parts += [s, np.zeros(int(rate * .14), np.float32)]
  with tempfile.NamedTemporaryFile(suffix='.wav') as w:
    sf.write(w.name, np.concatenate(parts), rate); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', w.name, '-af', fx + ',loudnorm=I=-17:TP=-2', '-ar', '24000', '-ac', '1', '-b:a', '40k', 'art/' + j['file']], check=True)
  print(j['file'], round(sum(map(len, parts)) / rate), 's', flush=True)
