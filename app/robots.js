import {BASE} from '../lib/catalog.mjs';
export const dynamic='force-dynamic';
export default function robots(){if(process.env.DEMO_MODE==='true')return {rules:{userAgent:'*',disallow:'/'}};return {rules:{userAgent:'*',allow:'/',disallow:['/api/','/cart']},sitemap:BASE+'/sitemap.xml'}}
