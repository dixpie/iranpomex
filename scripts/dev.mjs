import {spawn} from 'node:child_process';
const args=(process.argv.length>2?process.argv.slice(2):['--hostname','0.0.0.0','--port','4173']).filter(x=>x!=='--strictPort').map(x=>x==='--host'?'--hostname':x);
const child=spawn(process.execPath,['node_modules/next/dist/bin/next','dev',...args],{stdio:'inherit'});
for (const s of ['SIGINT','SIGTERM']) process.on(s,()=>child.kill(s));
child.on('exit',code=>process.exit(code??0));
