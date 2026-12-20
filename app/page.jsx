import Link from 'next/link';
import Image from 'next/image';
import {ShoppingCart,ArrowLeft,Building2,Layers,Droplets,BookOpen,CalendarDays} from 'lucide-react';
import {roots,bySlug,projects,guides,categoryPath} from '../lib/catalog.mjs';
import {products,demoMode} from '../lib/db.mjs';
import {metadata as meta} from '../lib/seo.mjs';
import {CategoryMenu,ProductTabs,Finder,ProductCard} from '../components/store';
import {SectionTitle,InstallmentBand,ProjectCard,JsonLd} from '../components/shared';
export const metadata=meta('خرید محصولات شیمیایی ساختمان؛ آب‌بندی و چسب کاشی','مرجع خرید و مقایسه محصولات آب‌بندی ساختمان، عایق استخر، چسب کاشی، چسب بتن و افزودنی بتن. استعلام عمده و راهنمای انتخاب محصول.','/');
export const dynamic='force-dynamic';
export default async function Home(){const [water,tile]=await Promise.all([products({category:'waterproofing'}),products({category:'tile-adhesive'})]);return <div className="wrap home">
 <section className="hero-layout"><CategoryMenu categories={roots}/><div className="hero"><Image src="/images/hero.webp" alt="استخر ویلای مدرن و اجرای لایه عایق پلیمری روی دیواره" fill priority sizes="(max-width: 760px) 100vw, 75vw" className="hero-photo"/><div className="hero-copy"><h1>آب‌بندی حرفه‌ای،<br/><strong>خیال آسوده</strong><span>مرجع تخصصی خرید محصولات شیمیایی ساختمان</span></h1><Link href="/category/waterproofing" className="btn gold"><ShoppingCart size={21}/> خرید محصولات آب‌بندی</Link><Link href="/quote" className="btn outline"><Building2 size={20}/> استعلام عمده</Link></div></div></section>
 <InstallmentBand/>
 <section className="projects">{projects.map(slug=><ProjectCard key={slug} c={bySlug(slug)}/>)}</section>
 <section className="commerce"><SectionTitle title="خرید و قیمت محصولات آب‌بندی" subtitle="عایق‌های پلیمری، ملات‌های آب‌بند و راهکارهای تخصصی آب‌بندی سازه" href="/category/waterproofing"/>{demoMode()&&<p className="demo-notice">کاتالوگ نمایشی — قیمت و تصاویر نمونه هستند.</p>}<div className="product-grid">{water.length?water.slice(0,5).map(p=><ProductCard key={p.slug} p={p}/>):<div className="empty">برای انتخاب و استعلام محصولات آب‌بندی <Link href="/quote">درخواست مشاوره ثبت کنید.</Link></div>}</div></section>
 <section className="commerce"><SectionTitle title="خرید و قیمت چسب کاشی" subtitle="انواع چسب کاشی مخصوص شرایط مختلف اجرا و انواع زیرکار" href="/category/tile-adhesive" icon={Layers}/><div className="tile-links">{bySlug('tile-adhesive').children.map(slug=><Link key={slug} href={categoryPath(slug)}>{bySlug(slug).name}</Link>)}</div><div className="tile-layout"><div><ProductTabs products={tile} subcategories={bySlug('tile-adhesive').children.map(bySlug)}/></div><Image className="tile-photo" src="/images/tile.webp" alt="نصب کاشی با چسب پودری روی زیرکار" width={440} height={310}/></div></section>
 <Finder/>
 <section className="secondary-categories"><SectionTitle title="تمام دسته‌بندی‌های محصولات" icon={Layers}/><div className="category-chips">{roots.map(c=><Link key={c.slug} href={categoryPath(c.slug)}>{c.name}<ArrowLeft size={15}/></Link>)}</div></section>
 <section className="bulk-banner"><Image src="/images/bulk.webp" alt="کارشناسان پروژه در کارگاه ساختمانی" width={550} height={220}/><div><h2>استعلام قیمت عمده و همکاری پروژه‌ای</h2><p>تأمین محصولات شیمیایی ساختمان برای پیمانکاران و پروژه‌ها</p><Link className="btn gold" href="/quote">درخواست استعلام عمده <ArrowLeft size={18}/></Link></div></section>
 <section><SectionTitle title="راهنماهای فنی و محتوای تخصصی" subtitle="راهنمای انتخاب و اجرای محصولات" href="/guides" icon={BookOpen}/><div className="guide-grid">{guides.map(g=><Link className="guide-card" href={'/guides/'+g.slug} key={g.slug}><Image width={260} height={150} src={'/images/'+g.image+'.webp'} alt={g.title}/><div><h3>{g.title}</h3><span>مطالعه مقاله <ArrowLeft size={15}/></span></div></Link>)}</div></section>
 </div>}
