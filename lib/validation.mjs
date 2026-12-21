import {isLegacyProductSlug} from './legacy.mjs';
export const clean=(v,max=100)=>typeof v==='string'?v.trim().slice(0,max):'';
export const phoneValid=v=>/^09[0-9]{9}$/.test(v);
export function customer(body){const name=clean(body?.name),phone=clean(body?.phone,30),city=clean(body?.city);if(!name||!phoneValid(phone)||!city)return null;return{name,phone,city}}
export function orderItems(items){if(!Array.isArray(items)||!items.length||items.length>50)return null;const counts=new Map();for(const i of items){if(typeof i?.slug!=='string'||(! /^[a-zA-Z0-9_-]{1,120}$/.test(i.slug)&&!isLegacyProductSlug(i.slug))||!Number.isSafeInteger(i.quantity)||i.quantity<1||i.quantity>99)return null;const qty=(counts.get(i.slug)||0)+i.quantity;if(qty>99)return null;counts.set(i.slug,qty)}return [...counts].map(([slug,quantity])=>({slug,quantity}))}
