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
  let low = 1200;
  let high = 1250;
  let latest = 1100;
  for (let i = 1230; i <= 1240; i++) {
    const success = await checkDraw(i);
    if (success) {
      console.log(i, 'Success');
      latest = i;
    } else {
      console.log(i, 'Fail');
      break;
    }
  }
})();
