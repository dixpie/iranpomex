import {CartPage} from '../../components/store';
import {metadata as meta} from '../../lib/seo.mjs';
export const metadata=meta('سبد خرید','بررسی و ثبت درخواست سفارش.','/cart',{noindex:true});
export default function Page(){return <div className="wrap inner"><CartPage/></div>}
