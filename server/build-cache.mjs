import {readdirSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
// Vite may discard empty chunks after generateBundle. Use only emitted files.
export function writeBuildCache(dir){
 const output=resolve(dir??'dist');
 const files=readdirSync(resolve(output,'assets')).filter(f=>/\.(js|css)$/.test(f)).sort().map(f=>'/assets/'+f);
 writeFileSync(resolve(output,'playverse-build.json'),JSON.stringify(files));
}
