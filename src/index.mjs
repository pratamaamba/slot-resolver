import fs from 'node:fs';
const rows=JSON.parse(fs.readFileSync(new URL('../fixtures/slots.json',import.meta.url),'utf8')).slots;
for(const row of rows){const date=new Date(row.completedUtc); console.log(`${row.id} ${date.toLocaleString('en-GB',{timeZone:row.zone})} ${row.zone}`)}
