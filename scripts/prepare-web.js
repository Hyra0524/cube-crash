// 깃허브 페이지용 파일(index.html, firebase-config.js)을 앱용 www 폴더로 복사해요.
const fs = require('fs');
fs.mkdirSync('www', { recursive: true });
for (const f of ['index.html', 'firebase-config.js']) {
  if (fs.existsSync(f)) fs.copyFileSync(f, 'www/' + f);
}
console.log('www ready:', fs.readdirSync('www'));
