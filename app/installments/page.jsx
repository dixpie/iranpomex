import Link from 'next/link';
import {InstallmentBand} from '../../components/shared';
import {metadata as meta} from '../../lib/seo.mjs';
export const metadata=meta('شرایط خرید اقساطی محصولات ساختمانی','اطلاع‌رسانی وضعیت خرید چهار قسطی.','/installments');
export default function Page(){return <div className="wrap inner"><h1>خرید محصولات شیمیایی ساختمان در ۴ قسط</h1><InstallmentBand/><div className="editorial"><h2>وضعیت فعلی خدمات اعتباری</h2><p>ترب‌پی، اسنپ‌پی و دیجی‌پی گزینه‌های پیش‌بینی‌شده برای پرداخت اقساطی هستند. در حال حاضر اتصال فعال تأیید نشده است و امکان پرداخت اقساطی واقعی از این سایت وجود ندارد.</p><p>شرایط نهایی، تعداد اقساط، اعتبار و هزینه‌های احتمالی پس از قرارداد و فعال‌سازی توسط ارائه‌دهنده مشخص می‌شوند.</p><Link href="/products" className="btn gold">مشاهده محصولات</Link></div></div>}
