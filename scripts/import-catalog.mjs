// Import verified supplier data only. Usage: node --env-file-if-exists=.env.local scripts/import-catalog.mjs catalog.json
import {readFile} from 'node:fs/promises';
import {database,validPrice} from '../lib/db.mjs';
import {bySlug} from '../lib/catalog.mjs';
import {isLegacyProductSlug} from '../lib/legacy.mjs';
const file=process.argv[2];if(!file)throw Error('Provide verified catalog JSON file');
const list=JSON.parse(await readFile(file,'utf8'));if(!Array.isArray(list))throw Error('Expected array');
const slugs=new Set();
for(const p of list){if(!p||p.demo||!p.name||!p.brand||!p.sku||typeof p.description!=='string'||p.description.length<30||typeof p.slug!=='string'||(! /^[a-z0-9][a-z0-9-]{0,119}$/.test(p.slug)&&!isLegacyProductSlug(p.slug))||slugs.has(p.slug)||!Array.isArray(p.categories)||!p.categories.length||!p.categories.every(bySlug)||!(p.price===null||validPrice(p.price))||!Number.isSafeInteger(p.stock)||p.stock<0||typeof p.image!=='string'||! /^(https:\/\/|\/images\/)/.test(p.image)||!Number.isFinite(p.weight)||p.weight<=0)throw Error('Invalid catalog entry: '+String(p?.slug));slugs.add(p.slug)}
const db=await database();for(const p of list){const {slug,name,brand,sku,description,categories,price,stock,image,weight}=p;await db.collection('products').updateOne({slug},{$set:{slug,name,brand,sku,description,categories,price,stock,image,weight,published:p.published===true,updatedAt:new Date()}},{upsert:true})};console.log('Imported '+list.length+' verified catalog records');process.exit(0);
