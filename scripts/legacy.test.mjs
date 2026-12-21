import test from 'node:test';
import assert from 'node:assert/strict';
import {legacyPaths,nativePaths,verifiedIndexable,legacyMatch,legacyOrigin,legacyAsset,productPath} from '../lib/legacy.mjs';
test('all 128 supplied paths exactly preserved, with both URI forms',()=>{
 assert.equal(legacyPaths.length,128);
 assert.equal(new Set(legacyPaths).size,128);
 for(const path of legacyPaths){
  assert.ok(path.startsWith('/')&&path.endsWith('/'));
  assert.equal(legacyMatch(path)?.path,path);
  assert.equal(legacyMatch(new URL(path,'https://iranpomex.ir').pathname)?.path,path);
  assert.equal(legacyMatch(path)?.canonical,true);
  if(path!=='/')assert.equal(legacyMatch(path.slice(0,-1))?.canonical,false);
 }
});
test('native approval and sitemap approval only reference known paths',()=>{
 assert.ok(nativePaths.includes('/'));
 for(const path of [...nativePaths,...verifiedIndexable])assert.ok(legacyPaths.includes(path));
 assert.equal(legacyMatch('/product-category/چسب-کاشی/')?.native,false);
 assert.equal(legacyMatch('/shop/')?.native,false);
});
test('exact script and unknown paths are not rewritten',()=>{
 assert.equal(legacyMatch('/product%2Fتوری-مش-فایبرگلاس-پومکس/'),null);
 assert.equal(legacyMatch('/product/invalid/'),null);
 assert.equal(legacyMatch('/%E0%A4%A'),null);
 assert.equal(legacyMatch('/product/روان-کننده-دیرگیر-بتن-tc110a-چسب-تهران/'),null);
 assert.equal(productPath('توری-مش-فایبرگلاس-پومکس'),'/product/توری-مش-فایبرگلاس-پومکس/');
 assert.equal(productPath('new-product'),'/product/new-product');
});
test('upstream must be different and trusted; only static WP assets allowed',()=>{
 const origin='https://iranpomex.ir';
 for(const value of [undefined,origin,'https://www.iranpomex.ir','https://user:pass@example.org','https://example.org/wp','file:///tmp/','https://example.org?q=1'])assert.equal(legacyOrigin(value,origin),null);
 assert.equal(legacyOrigin('https://legacy.example.org',origin),'https://legacy.example.org');
 assert.equal(legacyAsset('/wp-content/uploads/2025/image.webp'),true);
 assert.equal(legacyAsset('/wp-includes/js/jquery/jquery.min.js'),true);
 assert.equal(legacyAsset('/wp-content/plugins/plugin/index.php'),false);
 assert.equal(legacyAsset('/wp-admin/admin-ajax.php'),false);
 assert.equal(legacyAsset('/wp-content/uploads/../file.js'),false);
});
test('legacy product can be ordered by exact slug after verified migration',async()=>{
 const {orderItems}=await import('../lib/validation.mjs');
 assert.deepEqual(orderItems([{slug:'توری-مش-فایبرگلاس-پومکس',quantity:1}]),[{slug:'توری-مش-فایبرگلاس-پومکس',quantity:1}]);
});
