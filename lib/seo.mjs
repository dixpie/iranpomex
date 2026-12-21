import {BASE,SITE,categoryPath} from './catalog.mjs';
import {productPath} from './legacy.mjs';
export const url=path=>BASE+path;
export function metadata(title,description,path,{noindex=false,image='/images/hero.webp'}={}){
 const full=title+' | '+SITE;noindex=noindex||process.env.DEMO_MODE==='true';return{title:full,description,alternates:{canonical:url(path)},robots:noindex?{index:false,follow:true}:{index:true,follow:true},openGraph:{title:full,description,url:url(path),locale:'fa_IR',type:'website',siteName:SITE,images:[{url:url(image)}]},twitter:{card:'summary_large_image',title:full,description,images:[url(image)]}}
}
export const categoryMetadata=c=>metadata('خرید و قیمت '+c.name,c.description,categoryPath(c.slug),{image:'/images/'+c.image+'.webp'});
export function breadcrumbs(items){return{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:items.map(([name,path],i)=>({'@type':'ListItem',position:i+1,name,item:url(path)}))}}
export function productSchema(p){
 if(p.demo)return null;
 const data={'@context':'https://schema.org','@type':'Product',name:p.name,description:p.description,sku:p.sku,brand:p.brand?{'@type':'Brand',name:p.brand}:undefined,image:p.image?[p.image.startsWith('http')?p.image:url(p.image)]:undefined,url:url(productPath(p.slug))};
 // Only publish an offer when the actual price and inventory are known. Convert toman to rial.
 if(Number.isSafeInteger(p.price)&&p.price>0&&Number.isSafeInteger(p.price*10)&&Number.isSafeInteger(p.stock)&&p.stock>=0)data.offers={'@type':'Offer',price:p.price*10,priceCurrency:'IRR',availability:'https://schema.org/'+(p.stock>0?'InStock':'OutOfStock'),url:data.url};
 return data;
}
