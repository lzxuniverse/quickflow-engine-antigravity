"""Capability-only TTS/WordBoundary and SRT checks; no episode asset edits."""
import asyncio
import hashlib
import importlib.metadata
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / 'out/qa-agent-init/2026-12-05'
OUT.mkdir(parents=True, exist_ok=True)

def parse_srt(text):
    def seconds(token):
        h, m, s, ms = map(int, re.split(r'[:,]', token))
        return h * 3600 + m * 60 + s + ms / 1000
    records = []
    previous_end = 0
    for expected, block in enumerate(re.split(r'\n\s*\n', text.strip()), 1):
        lines = block.splitlines()
        assert int(lines[0]) == expected, 'SRT indices must be consecutive'
        match = re.fullmatch(r'(\d{2}:\d{2}:\d{2},\d{3}) --> (\d{2}:\d{2}:\d{2},\d{3})', lines[1])
        assert match, 'Invalid SRT timestamp'
        start, end = map(seconds, match.groups())
        assert start >= previous_end and end > start, 'Invalid/overlapping SRT interval'
        caption = '\n'.join(lines[2:])
        assert caption and not re.search(r'\bM\s+C\s+P\b', caption), 'Empty caption or leaked alias'
        records.append({'index':expected,'start':start,'end':end,'text':caption})
        previous_end = end
    return records

async def main():
    manifest = json.loads((ROOT / 'public/video42/manifest.json').read_text(encoding='utf-8'))
    data = (ROOT / 'out/Video42-Captions.en.srt').read_bytes()
    captions = parse_srt(data.decode('utf-8-sig'))
    expected = [(clip['startFrame']/manifest['fps'] + clip['leadInSec'] + segment['startSec'], clip['startFrame']/manifest['fps'] + clip['leadInSec'] + segment['endSec'], segment['text']) for clip in manifest['clips'] for segment in clip['captions']]
    assert len(captions) == len(expected)
    for actual, (start, end, text) in zip(captions, expected):
        assert abs(actual['start']-start) <= .0011 and abs(actual['end']-end) <= .0011
        assert actual['text'] == text
    # Detector self-test: a reversed interval must be rejected.
    rejected = False
    try: parse_srt('1\n00:00:02,000 --> 00:00:01,000\nInvalid interval\n')
    except AssertionError: rejected = True
    assert rejected
    flags = [{'index':s['index'],'duration':round(s['end']-s['start'],3),'cps':round(len(s['text'])/(s['end']-s['start']),2),'longestLine':max(map(len,s['text'].splitlines()))} for s in captions if s['end']-s['start'] > 7 or len(s['text'])/(s['end']-s['start']) > 20 or max(map(len,s['text'].splitlines())) > 42]
    result = {'srt':{'status':'PASS','segments':len(captions),'sha256':hashlib.sha256(data).hexdigest(),'manifestTimingAndTextMatch':True,'negativeFixtureRejected':True,'heuristicReviewSignals':flags,'note':'Parser/timing integrity only; does not establish listening alignment or final SRT acceptance'},'wordBoundary':{'status':'NOT_CHECKED'},'audioAudition':{'status':'BLOCKED','reason':'No verified tool for the agent to hear and evaluate actual local audio; browser playback and meters are distinct capabilities'}}
    try:
        import edge_tts
        text = 'QuickFlow quality assurance checks audio and word timing.'
        stream = edge_tts.Communicate(text, 'en-US-ChristopherNeural', boundary='WordBoundary')
        chunks, events = bytearray(), []
        async for item in stream.stream():
            if item['type'] == 'audio': chunks.extend(item['data'])
            elif item['type'] == 'WordBoundary': events.append({'text':item['text'],'startSeconds':item['offset']/10000000,'durationSeconds':item['duration']/10000000})
        assert chunks and events, 'No audio/WordBoundary events returned'
        (OUT / 'word-boundary-smoke.mp3').write_bytes(chunks)
        (OUT / 'word-boundaries.json').write_text(json.dumps(events,indent=2),encoding='utf-8')
        result['wordBoundary']={'status':'PASS','edgeTtsVersion':importlib.metadata.version('edge-tts'),'testText':text,'events':len(events),'audioBytes':len(chunks),'note':'Separate capability-test asset; episode voice-over untouched'}
    except Exception as error:
        result['wordBoundary']={'status':'BLOCKED','error':str(error),'type':type(error).__name__}
    (OUT / 'audio-srt-smoke.json').write_text(json.dumps(result,indent=2),encoding='utf-8')
    print(json.dumps({k:({key:value for key,value in v.items() if key!='heuristicReviewSignals'}) for k,v in result.items()},indent=2))

if __name__ == '__main__': asyncio.run(main())
