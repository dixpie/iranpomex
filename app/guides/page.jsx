import Link from 'next/link';
import Image from 'next/image';
import {guides} from '../../lib/catalog.mjs';
import {metadata as meta} from '../../lib/seo.mjs';
export const metadata=meta('راهنماهای تخصصی محصولات شیمیایی ساختمان','راهنمای انتخاب چسب کاشی و آب‌بندی سطوح مختلف.','/guides');
export default function Page(){return <div className="wrap inner"><h1>راهنماهای تخصصی شیمی ساختمان</h1><div className="guide-grid">{guides.map(g=><Link className="guide-card" href={'/guides/'+g.slug} key={g.slug}><Image width={300} height={170} src={'/images/'+g.image+'.webp'} alt={g.title}/><h2>{g.title}</h2></Link>)}</div></div>}
