"""Đẩy dữ liệu stock/data lên kho khóa Supabase (bucket 'th-data'), đã làm sạch phần riêng.
Cần env SUPABASE_URL, SUPABASE_SERVICE_KEY. Chỉ tải file đổi so với lần trước (_manifest.json)."""
import hashlib, json, os, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import requests

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / 'stock' / 'data'
URL, KEY = os.environ.get('SUPABASE_URL', '').rstrip('/'), os.environ.get('SUPABASE_SERVICE_KEY', '')
BUCKET = 'th-data'
SKIP_DIRS = {'coin'}                    # khách không xem coin Binance
SKIP_FILES = {'fundamentals.json'}      # danh mục theo dõi riêng


def no_lot(o):
    if isinstance(o, dict):
        return {k: (None if k.startswith('lot') else no_lot(v)) for k, v in o.items()}
    if isinstance(o, list):
        return [no_lot(v) for v in o]
    return o


def clean(rel, raw):
    if rel == 'ftmo.json':
        d = no_lot(json.loads(raw))
        d.update(equity=1000.0, risk=1.0, lev=3.0, ftmo={'equity': 10000.0, 'risk': 1.0, 'margin': 90.0})
        return json.dumps(d, ensure_ascii=False).encode()
    if rel == 'xau.json':
        d = no_lot(json.loads(raw))
        d.update(equity=10000.0, risk=0.5)
        return json.dumps(d, ensure_ascii=False).encode()
    return raw


def main():
    if not URL or not KEY:
        print('Thiếu SUPABASE_URL / SUPABASE_SERVICE_KEY, bỏ qua.')
        return
    S = requests.Session()
    S.headers.update({'Authorization': f'Bearer {KEY}', 'apikey': KEY})
    obj = f'{URL}/storage/v1/object/{BUCKET}/'
    r = S.get(obj + '_manifest.json')
    old = r.json() if r.ok else {}
    files = {}
    for p in DATA.rglob('*.json'):
        rel = p.relative_to(DATA).as_posix()
        if rel.split('/')[0] in SKIP_DIRS or rel in SKIP_FILES:
            continue
        body = clean(rel, p.read_bytes())
        files[rel] = (hashlib.md5(body).hexdigest(), body)
    todo = [k for k, (h, _) in files.items() if old.get(k) != h]
    print(f'{len(files)} file, cần tải {len(todo)}')

    def up(rel):
        for _ in range(3):
            x = S.post(obj + rel, data=files[rel][1], headers={'Content-Type': 'application/json', 'x-upsert': 'true', 'cache-control': 'max-age=60'})
            if x.ok:
                return None
        return f'{rel}: {x.status_code} {x.text[:120]}'

    with ThreadPoolExecutor(16) as ex:
        bad = [e for e in ex.map(up, todo) if e]
    for e in bad[:20]:
        print(e)
    man = {k: h for k, (h, _) in files.items() if k not in {b.split(':')[0] for b in bad}}
    S.post(obj + '_manifest.json', data=json.dumps(man).encode(), headers={'Content-Type': 'application/json', 'x-upsert': 'true'})
    if bad:
        sys.exit(1)


if __name__ == '__main__':
    main()
