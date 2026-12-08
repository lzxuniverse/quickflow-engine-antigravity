"""Update short visual headers without changing audio or measured timestamps."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
manifest_path = ROOT / 'public/video42/manifest.json'
manifest = json.loads(manifest_path.read_text(encoding='utf-8'))
headers = {
    'c03_05_prepare_draft': '5. PREPARE DRAFT â€” NOT SENT',
    'c06_03_next': 'TOO MANY TOOLS?',
}
for clip in manifest['clips']:
    if clip['id'] in headers:
        clip['header'] = headers[clip['id']]
serialized = json.dumps(manifest, indent=2, ensure_ascii=False)
manifest_path.write_text(serialized, encoding='utf-8')
(ROOT / 'src/data/video42Manifest.ts').write_text('// Auto-generated from public/video42/manifest.json â€” DO NOT EDIT MANUALLY\nexport const VIDEO42_MANIFEST = ' + serialized + ' as const;\n', encoding='utf-8')
