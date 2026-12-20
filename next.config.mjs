const config={poweredByHeader:false,images:{formats:['image/avif','image/webp'],remotePatterns:[]},async redirects(){return [
 {source:'/shop',destination:'/products',permanent:true},
 {source:'/product-category/چسب-کاشی',destination:'/category/tile-adhesive',permanent:true},
 {source:'/product-category/چسب-بتن',destination:'/category/concrete-adhesive',permanent:true},
 {source:'/product-category/سایر-مواد-عایق-بندی-آب',destination:'/category/waterproofing',permanent:true},
 {source:'/blog',destination:'/guides',permanent:true}
 ]}};
export default config;
