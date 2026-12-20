import {BASE,categories,guides,categoryPath} from '../lib/catalog.mjs';
import {products} from '../lib/db.mjs';
export const dynamic='force-dynamic';
export default async function sitemap(){const list=await products();return ['/','/products','/guides','/quote','/contact','/installments',...categories.map(c=>categoryPath(c.slug)),...guides.map(g=>'/guides/'+g.slug),...list.filter(p=>!p.demo).map(p=>'/product/'+p.slug)].map(path=>({url:BASE+path}))}
