import Link from 'next/link';
import {PHONE} from '../../lib/catalog.mjs';
import {metadata as meta} from '../../lib/seo.mjs';
export const metadata=meta('تماس و مشاوره خرید','تماس با فروش ایران پومکس.','/contact');
export default function Page(){return <div className="wrap inner"><h1>تماس با ایران پومکس</h1><p>برای مشاوره انتخاب محصول، استعلام موجودی و سفارش پروژه تماس بگیرید.</p><a className="btn gold" href={'tel:'+PHONE}>۰۹۱۲۰۱۵۸۳۲۴</a> <Link className="btn dark" href="/quote">ثبت درخواست</Link></div>}
