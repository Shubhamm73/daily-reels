// Builds index.html from src/. Run: node tools/build.mjs   (add --check to verify index.html is up to date)
import {readFileSync,writeFileSync,readdirSync} from 'node:fs';
import {join,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {light} from './light.mjs';
const root=join(dirname(fileURLToPath(import.meta.url)),'..'),src=join(root,'src');
const rd=p=>readFileSync(join(src,p),'utf8');
const cat=dir=>readdirSync(join(src,dir)).filter(f=>!f.startsWith('.')).sort().map(f=>rd(join(dir,f))).join('');
const css=cat('css');
/* light mode: a twin of every colour rule, made here from the dark styles (tools/light.mjs) */
/* the light styles sit in their own sheet that is switched off (media "not all") unless light mode is on, so pure black mode
   never pays for matching them; the line after it switches the sheet on before first paint when light mode was chosen */
const html=rd('head.html')+'<style>'+css+'</style><style id="ltcss" media="not all">'+light(css)+'</style><script>if(document.documentElement.classList.contains(\'lt\'))document.getElementById(\'ltcss\').media=\'all\'</script>'+rd('body.html')+'<script>'+cat('js')+'</script>'+rd('tail.html');
const out=join(root,'index.html');
if(process.argv.includes('--check')){const cur=readFileSync(out,'utf8');if(cur!==html){console.error('index.html is out of date: run node tools/build.mjs');process.exit(1)}console.log('index.html is up to date');}
else{writeFileSync(out,html);console.log('built index.html',Buffer.byteLength(html),'bytes');}
