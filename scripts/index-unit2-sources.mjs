import fs from 'node:fs';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
const output={};
for(const [key,count] of [['population',160],['migration',141]]){
 const html=fs.readFileSync(`../sources-v18/${key}.html`,'utf8');
 const slides=Object.fromEntries([...html.matchAll(/<section[^>]*aria-label="Slide (\d+)"[^>]*pageid=([^&")]+)/g)].map(m=>[m[1],m[2]]));
 assert.equal(Object.keys(slides).length,count);
 output[key]={sha256:crypto.createHash('sha256').update(html).digest('hex'),slides};
 console.log(`${key}: ${count} exact slide IDs`);
}
fs.writeFileSync('content/unit2-sources.json',JSON.stringify(output,null,2)+'\n');
