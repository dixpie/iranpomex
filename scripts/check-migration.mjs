// Run against actual public or protected staging origin (with access via its network).
// Never treats a 200 alone as evidence that page content is equivalent.
import {legacyPaths} from '../lib/legacy.mjs';
const target=process.argv[2];if(!target)throw Error('Usage: node scripts/check-migration.mjs https://staging.example.org');
const origin=new URL(target).origin;
const publicOrigin=new URL(process.env.SITE_URL||'https://iranpomex.ir').origin;
const normalize=u=>{try{return new URL(u).origin+decodeURIComponent(new URL(u).pathname)}catch{return null}};
const tagAttr=(tag,key)=>tag.match(new RegExp('\\b'+key+'\\s*=\\s*["\\\']([^"\\\']+)["\\\']','i'))?.[1];
let failed=0;
for(const path of legacyPaths){
 try{
 const res=await fetch(new URL(path,origin),{redirect:'manual',signal:AbortSignal.timeout(20000),headers:{'user-agent':'IranPomexMigrationCheck/1.0'}});
 const html=(res.headers.get('content-type')||'').includes('text/html')?await res.text():'';
 const canonicalTag=(html.match(/<link\b[^>]*>/gi)||[]).find(t=>tagAttr(t,'rel')?.toLowerCase()==='canonical');
 const canonical=canonicalTag?tagAttr(canonicalTag,'href'):null;
 const robots=(html.match(/<meta\b[^>]*>/gi)||[]).filter(t=>/^(robots|googlebot)$/i.test(tagAttr(t,'name')||'')).map(t=>tagAttr(t,'content')).join(' ');
 const noindex=/\b(?:noindex|none)\b/i.test(robots+' '+(res.headers.get('x-robots-tag')||''));
 const pass=res.status===200&&!!html&&normalize(canonical)===normalize(publicOrigin+path)&&!noindex;
 if(!pass)failed++;
 console.log(JSON.stringify({path,status:res.status,location:res.headers.get('location'),canonical,noindex,pass}));
 }catch(error){failed++;console.log(JSON.stringify({path,pass:false,error:error.message}));}
}
console.error('Checked '+legacyPaths.length+' URLs; '+failed+' require review. Manually compare content, title, H1 and images before approval.');
if(failed)process.exitCode=1;
