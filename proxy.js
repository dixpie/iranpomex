import {NextResponse} from 'next/server';
import {legacyMatch,legacyAsset,legacyOrigin} from './lib/legacy.mjs';
export function proxy(request) {
  const {pathname,origin,search}=request.nextUrl;
  const old=legacyMatch(pathname);
  const asset=legacyAsset(pathname);
  if (!old && !asset) {
    // Preserve the existing slashless convention for new Next pages.
    if (pathname!=='/' && pathname.endsWith('/') && ['GET','HEAD'].includes(request.method)) {
      const url=request.nextUrl.clone(); url.pathname=pathname.slice(0,-1);
      return NextResponse.redirect(url,308);
    }
    return NextResponse.next();
  }
  if (!['GET','HEAD'].includes(request.method)) {
    if (old?.native) return NextResponse.next();
    return new NextResponse('Method not allowed',{status:405,headers:{Allow:'GET, HEAD','Cache-Control':'no-store'}});
  }
  if (old?.native) return NextResponse.next();
  const upstream=legacyOrigin(process.env.LEGACY_ORIGIN,origin,process.env.SITE_URL);
  if (!upstream) return new NextResponse('Legacy content temporarily unavailable',{status:503,headers:{'Retry-After':'300','Cache-Control':'no-store'}});
  const destination=new URL(upstream);
  // Both slash variants request the original slash URL; upstream canonical must point there.
  destination.pathname=old?.path||pathname;destination.search=search;
  const headers=new Headers(request.headers);
  for(const name of ['cookie','authorization','proxy-authorization','rsc','next-router-state-tree','next-router-prefetch','next-url']) headers.delete(name);
  return NextResponse.rewrite(destination,{request:{headers}});
}
export const config={matcher:['/((?!_next/|api/).*)']};
