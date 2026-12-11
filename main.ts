import * as fs from 'node:fs';

const dir = '/input';
const f = fs.readdirSync(dir)[0];
const buf = fs.readFileSync(dir + '/' + f);
const c: number[] = new Array(10).fill(0);
for (let i = 0; i < buf.length; i++) {
  const b = buf[i];
  if (b >= 48 && b <= 57) c[b - 48] += 1;
}
let out = '';
for (let d = 0; d < 10; d++) out += d + ' ' + c[d] + '\n';
fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync('/output/' + f.slice(0, -3) + '.out', out);
