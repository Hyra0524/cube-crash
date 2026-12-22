// 깃허브 페이지용 파일을 앱용 www 폴더로 복사해요.
// 글꼴(fonts)과 랭킹 코드(vendor)까지 앱 안에 넣어서 인터넷 없이도 게임이 돌아가요.
const fs = require('fs');
const path = require('path');
function copy(src, dst) {
  if (!fs.existsSync(src)) return;
  if (fs.statSync(src).isDirectory()) {
    fs.mkdirSync(dst, { recursive: true });
    for (const f of fs.readdirSync(src)) copy(path.join(src, f), path.join(dst, f));
  } else fs.copyFileSync(src, dst);
}
fs.rmSync('www', { recursive: true, force: true });
fs.mkdirSync('www', { recursive: true });
for (const f of ['index.html', 'firebase-config.js', 'manifest.json']) copy(f, 'www/' + f);
for (const d of ['fonts', 'vendor', 'icons']) copy(d, 'www/' + d);
console.log('www ready:', fs.readdirSync('www'));
