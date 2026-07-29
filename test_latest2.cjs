const https = require('https');

async function checkDraw(drwNo) {
  return new Promise((resolve) => {
    https.get(`https://api.allorigins.win/get?url=https://www.dhlottery.co.kr/common.do?method=getLottoNumber&drwNo=${drwNo}`, (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data).contents;
          const lotto = JSON.parse(parsed);
          resolve(lotto.returnValue === 'success');
        } catch(e) { resolve(false); }
      });
    }).on('error', () => resolve(false));
  });
}

(async () => {
  for (let i = 1200; i <= 1235; i+=5) {
    const success = await checkDraw(i);
    console.log(i, success ? 'Success' : 'Fail');
  }
})();
