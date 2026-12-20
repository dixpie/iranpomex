import {MongoClient} from 'mongodb';
import {demoProducts,categories} from './catalog.mjs';
let promise;
export const demoMode=()=> process.env.DEMO_MODE==='true'||(process.env.NODE_ENV==='development'&&!process.env.MONGODB_URI);
export async function database(){
 if(!process.env.MONGODB_URI) throw new Error('MONGODB_URI is not configured');
 if(!promise){const client=new MongoClient(process.env.MONGODB_URI,{serverSelectionTimeoutMS:5000});promise=client.connect().catch(e=>{promise=null;throw e;});}
 return (await promise).db(process.env.MONGODB_DB||'iranpomex');
}
export async function products({category,query}={}){
 let list;
 if(demoMode()) list=demoProducts;
 else if(!process.env.MONGODB_URI) list=[];
 else {const db=await database();list=await db.collection('products').find({published:true,demo:{$ne:true}},{projection:{_id:0,slug:1,name:1,brand:1,sku:1,categories:1,price:1,image:1,weight:1,stock:1,description:1,demo:1,updatedAt:1}}).limit(1000).toArray();}
 if(category){const slugs=[category,...(categories.find(c=>c.slug===category)?.children||[])];list=list.filter(p=>p.categories?.some(c=>slugs.includes(c)));}
 if(query){const q=normalize(query);list=list.filter(p=>normalize([p.name,p.brand,p.sku,p.description].join(' ')).includes(q));}
 return list.map(p=>({...p,updatedAt:p.updatedAt?new Date(p.updatedAt).toISOString():undefined}));
}
export const normalize=s=>String(s||'').trim().toLowerCase().replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/\u200c/g,' ');
export const validPrice=p=>Number.isSafeInteger(p)&&p>0;
export const purchaseable=p=>!p.demo&&validPrice(p.price)&&Number.isSafeInteger(p.stock)&&p.stock>0;
