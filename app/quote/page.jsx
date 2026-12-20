import {QuoteForm} from '../../components/store';
import {metadata as meta} from '../../lib/seo.mjs';
export const metadata=meta('استعلام قیمت عمده محصولات شیمیایی ساختمان','ثبت درخواست قیمت و همکاری پروژه‌ای.','/quote');
export default function Page(){return <div className="wrap inner"><h1>استعلام خرید عمده و تأمین پروژه</h1><p>نام محصول، تعداد یا متراژ و شهر تحویل را اعلام کنید تا فروش بررسی کند.</p><QuoteForm/></div>}
