import {productPath} from '../../../lib/legacy.mjs';
import Link from 'next/link';
import Image from 'next/image';
import {notFound} from 'next/navigation';
import {products} from '../../../lib/db.mjs';
import {bySlug,categoryPath} from '../../../lib/catalog.mjs';
import {metadata as meta,productSchema,breadcrumbs} from '../../../lib/seo.mjs';
import {Bread,JsonLd,SectionTitle} from '../../../components/shared';
import {ProductPurchase,ProductCard} from '../../../components/store';
export const dynamic='force-dynamic';
async function get(slug){return (await products()).find(p=>p.slug===slug)}
export async function generateMetadata({params}){const p=await get((await params).slug);return p?meta(p.name,p.description,productPath(p.slug),{noindex:!!p.demo,image:p.image||'/images/hero.webp'}):{}}
export default async function Page({params}){const p=await get((await params).slug);if(!p)notFound();const c=bySlug(p.categories[0]),related=(await products({category:c?.slug})).filter(x=>x.slug!==p.slug).slice(0,5);return <div className="wrap inner"><Bread items={[[c?.name||'محصولات',c?categoryPath(c.slug):'/products'],[p.name,null]]}/><JsonLd data={productSchema(p)}/><JsonLd data={breadcrumbs([['خانه','/'],[c?.name||'محصولات',c?categoryPath(c.slug):'/products'],[p.name,productPath(p.slug)]])}/><section className="product-detail"><div className="detail-pack">{p.image&&<Image src={p.image} alt={p.name} width={420} height={420} priority unoptimized/>}</div><div><h1>{p.name}</h1><p>{p.brand}</p><p>کد محصول: {p.sku}</p>{p.demo&&<p className="notice">محصول نمونه؛ قابل سفارش واقعی نیست.</p>}<p>{p.description}</p><ProductPurchase p={p}/></div></section><div className="editorial"><h2>مشخصات محصول</h2><p>وزن بسته: {p.weight||'استعلام'} کیلوگرم</p><p>برای بررسی سازگاری و نحوه مصرف، مشخصات فنی تأمین‌کننده و شرایط پروژه را بررسی کنید.</p></div><SectionTitle title="محصولات مرتبط"/><div className="product-grid">{related.map(x=><ProductCard key={x.slug} p={x}/>)}</div></div>}
