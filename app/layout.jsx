import './globals.css';
import '@fontsource-variable/vazirmatn';
import {StoreProvider,Header,CompareBar} from '../components/store';
import {Footer,JsonLd} from '../components/shared';
import {BASE,SITE,PHONE,roots} from '../lib/catalog.mjs';
export const metadata={robots:process.env.DEMO_MODE==='true'?{index:false,follow:true}:undefined,metadataBase:new URL(BASE),title:SITE,description:'مرجع خرید و قیمت محصولات شیمیایی ساختمان، آب‌بندی، چسب کاشی و افزودنی بتن'};
export default function RootLayout({children}){return <html lang="fa" dir="rtl"><body><StoreProvider><a className="skip" href="#main">رفتن به محتوا</a><Header categories={roots}/><main id="main">{children}</main><Footer/><CompareBar/></StoreProvider><JsonLd data={{'@context':'https://schema.org','@type':'Organization',name:SITE,url:BASE,telephone:'+98'+PHONE.slice(1)}}/></body></html>}
