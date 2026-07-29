import urllib.request
import json
import time

draws = {}
req = urllib.request.Request(
    'https://www.dhlottery.co.kr/common.do?method=getLottoNumber&drwNo=1100',
    headers={'User-Agent': 'Mozilla/5.0'}
)
try:
    with urllib.request.urlopen(req, timeout=5) as response:
        data = json.loads(response.read().decode())
        print(data)
except Exception as e:
    print("Error:", e)
