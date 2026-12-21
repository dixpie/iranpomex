import {legacyMatch,productPath,verifiedIndexable} from '../lib/legacy.mjs';
import {BASE,categories,guides,categoryPath} from '../lib/catalog.mjs';
import {products} from '../lib/db.mjs';
export const dynamic='force-dynamic';
export default async function sitemap(){const list=await products();return [...new Set(['/','/products','/guides','/quote','/contact','/installments',...categories.map(c=>categoryPath(c.slug)),...guides.map(g=>'/guides/'+g.slug),...list.filter(p=>!p.demo&&(!legacyMatch(productPath(p.slug))||legacyMatch(productPath(p.slug)).native)).map(p=>productPath(p.slug)),...verifiedIndexable.filter(p=>legacyMatch(p))])].map(path=>({url:BASE+path}))}
