import Link from 'next/link';
import Image from 'next/image';
import {notFound} from 'next/navigation';
import {guides,bySlug,categoryPath,BASE} from '../../../lib/catalog.mjs';
import {metadata as meta,breadcrumbs} from '../../../lib/seo.mjs';
import {JsonLd,Bread} from '../../../components/shared';
export async function generateMetadata({params}){const {slug}=await params;const g=guides.find(g=>g.slug===slug);return g?meta(g.title,g.sections[0][1],'/guides/'+g.slug,{image:'/images/'+g.image+'.webp'}):{}}
export default async function Page({params}){const {slug}=await params,g=guides.find(g=>g.slug===slug);if(!g)notFound();return <div className="wrap inner"><Bread items={[[ 'راهنماها','/guides'],[g.title,null]]}/><article className="editorial article"><JsonLd data={breadcrumbs([['خانه','/'],['راهنماها','/guides'],[g.title,'/guides/'+g.slug]])}/><h1>{g.title}</h1><Image src={'/images/'+g.image+'.webp'} width={850} height={470} alt={g.title} priority/>{g.sections.map(([t,p])=><section key={t}><h2>{t}</h2><p>{p}</p></section>)}<Link className="btn gold" href={categoryPath(g.category)}>خرید و قیمت {bySlug(g.category).name}</Link></article></div>}
