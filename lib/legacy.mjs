import paths from '../migration/legacy-paths.json' with {type:'json'};
import native from '../migration/native-paths.json' with {type:'json'};
import verified from '../migration/verified-indexable.json' with {type:'json'};
export const legacyPaths = Object.freeze(paths);
export const nativePaths = Object.freeze(native);
export const verifiedIndexable = Object.freeze(verified);
const known = new Set(paths);
const migrated = new Set(native);
export function legacyMatch(pathname) {
  let decoded;
  try { decoded = decodeURIComponent(pathname); } catch { return null; }
  // Encoded separators must never expand the allowlist.
  if (/%(?:2f|5c)/i.test(pathname) || decoded.includes('\\')) return null;
  const path = decoded.endsWith('/') ? decoded : decoded + '/';
  return known.has(path) ? {path, native:migrated.has(path), canonical:decoded===path} : null;
}
export function legacyAsset(pathname) {
  let p;
  try { p = decodeURIComponent(pathname); } catch { return false; }
  if (/%(?:2f|5c)/i.test(pathname) || p.includes('\\') || p.split('/').some(s=>s==='..'||s==='.'||s.startsWith('.'))) return false;
  return /^\/wp-(?:content\/(?:uploads|themes|plugins)|includes)\/.+\.(?:avif|webp|png|jpe?g|gif|svg|ico|css|js|mjs|woff2?|ttf|eot|pdf|mp4)$/i.test(p);
}
export function legacyOrigin(value, requestOrigin, publicOrigin='https://iranpomex.ir') {
  try {
    const u = new URL(value);
    const blocked = [new URL(requestOrigin).hostname,new URL(publicOrigin).hostname,'iranpomex.ir','www.iranpomex.ir'];
    if (!['https:','http:'].includes(u.protocol)||u.username||u.password||u.pathname!=='/'||u.search||u.hash||blocked.includes(u.hostname)) return null;
    return u.origin;
  } catch { return null; }
}
export function isLegacyProductSlug(slug) {
  return typeof slug==='string' && !/[/?#\\]/.test(slug) && known.has('/product/'+slug+'/');
}
export function productPath(slug) {
  return '/product/'+slug+(isLegacyProductSlug(slug)?'/':'');
}
