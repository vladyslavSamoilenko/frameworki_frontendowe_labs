const fs = require('fs');
const path = require('path');

const OUT_FILE   = path.join(__dirname, '../src/module-data.js'); 
const NAMES_FILE = path.join(__dirname, '../../lab/data/names.txt');
const DOMAIN = 'wsei.edu.pl';
const count = Number(process.argv[2] || 10);

if (fs.existsSync(OUT_FILE)) {
  console.log(`${OUT_FILE} already exists. Skipping generation.`);
  process.exit(0);
}

const randInt = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
const pad2 = (n) => String(n).padStart(2, '0');
const randomBirthDate = () => {
  const y = randInt(1985, 2010), m = randInt(1, 12), d = randInt(1, 28);
  return `${y}-${pad2(m)}-${pad2(d)}`;
};
const randomPhone = () => {
  let s = ''; for (let i = 0; i < 9; i++) s += (i === 0 ? randInt(2,9) : randInt(0,9));
  return `${s.slice(0,3)}-${s.slice(3,6)}-${s.slice(6)}`;
};

fs.readFile(NAMES_FILE, 'utf8', (err, data) => {
  if (err) { console.error('read names.txt:', err); return; }

  const names = data.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
  if (!names.length) { console.error('names.txt empty'); return; }

  const emailCounters = {};
  let content = 'export const data = [\n';
  for (let i = 0; i < count; i++) {
    const name = names[Math.floor(Math.random() * names.length)];
    const birthDate = randomBirthDate();
    const phone = randomPhone();
    const localBase = name.toLowerCase().replace(/\s+/g, '.');
    emailCounters[localBase] = (emailCounters[localBase] || 0) + 1;
    const suffix = emailCounters[localBase] === 1 ? '' : emailCounters[localBase];
    const email = `${localBase}${suffix}@${DOMAIN}`;
    content += `  { id: ${i + 1}, name: "${name}", birthDate: "${birthDate}", email: "${email}", phone: "${phone}" },\n`;
  }
  content += '];\n';

  fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true }); // <-- створимо папку
  fs.writeFile(OUT_FILE, content, (err) => {
    if (err) { console.error('write module-data.js:', err); return; }
    console.log('module-data.js generated at', OUT_FILE);
  });
});
