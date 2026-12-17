export const themes=[
{id:'reading',name:'Cozy reading nook',desc:'Cream pages, warm candlelight',wall:'#b68b67',floor:'#e7c9a4',light:'#fff0c9',prop:'book',accent:'#b97461'},
{id:'peach',name:'Peaches & cream',desc:'Soft apricot, ivory florals',wall:'#f0c5b1',floor:'#f6ddcb',light:'#fff4df',prop:'flower',accent:'#da8c8a'},
{id:'studio',name:'Ivory studio',desc:'Clean luxury catalog',wall:'#e7e1d9',floor:'#f8f5ef',light:'#ffffff',prop:'none',accent:'#c9b7a2'},
{id:'cottage',name:'Cottagecore garden',desc:'Sage, linen and blossoms',wall:'#a8b29a',floor:'#dfd9bb',light:'#fffbdd',prop:'flower',accent:'#728966'},
{id:'cafe',name:'Little coffee shop',desc:'Mocha and soft café light',wall:'#785748',floor:'#c19b74',light:'#ffe1b7',prop:'cup',accent:'#a86c4d'},
{id:'craft',name:'Maker’s table',desc:'Natural wood and yarn balls',wall:'#c5ad95',floor:'#dfc19e',light:'#fff1d7',prop:'yarn',accent:'#bd8e99'},
{id:'rose',name:'Rosewater romance',desc:'Dusty pink and petals',wall:'#c998a2',floor:'#edcbd0',light:'#fff0ee',prop:'flower',accent:'#bc657e'},
{id:'lavender',name:'Lavender dreams',desc:'Lilac and soft light',wall:'#b0a5c9',floor:'#ddd4e9',light:'#f6f0ff',prop:'flower',accent:'#8e7cae'},
{id:'window',name:'Sunday window light',desc:'Natural daylight and linen',wall:'#d8d8cb',floor:'#eae5d5',light:'#fffef3',prop:'window',accent:'#b8ad98'},
{id:'winter',name:'Winter storybook',desc:'Warm lights and cozy wool',wall:'#7d7774',floor:'#d8c7b3',light:'#ffe4af',prop:'book',accent:'#8c444c'},
{id:'gift',name:'Gift boutique',desc:'Ribbon, blush and cream',wall:'#dfc6ac',floor:'#f1e2cf',light:'#fff5e5',prop:'gift',accent:'#b77779'},
{id:'night',name:'Midnight magic',desc:'Dark cocoa and golden bokeh',wall:'#383038',floor:'#8c6f64',light:'#ffce93',prop:'none',accent:'#b38b64'}];
export function dimensions(ratio,long){if(!Number.isInteger(long)||long<100||long>3000)throw Error('Invalid resolution');const pairs={square:[1,1],portrait:[4,5],story:[9,16],landscape:[3,2]};const p=pairs[ratio];if(!p)throw Error('Invalid ratio');return p.map(x=>Math.round(long*x/Math.max(...p)));}
export function fit(sw,sh,w,h,scale,base){if(![sw,sh,w,h,scale,base].every(Number.isFinite)||Math.min(sw,sh,w,h,scale)<=0)throw Error('Invalid dimensions');const f=Math.min(w*scale/sw,h*scale/sh);return {x:(w-sw*f)/2,y:h*base-sh*f,w:sw*f,h:sh*f};}
export const validFile=f=>!!f&&['image/jpeg','image/png','image/webp'].includes(f.type)&&f.size>0&&f.size<=20*1024*1024;
export function seeded(s){return ()=>{s=(Math.imul(1664525,s)+1013904223)>>>0;return s/4294967296;};}
export function bounds(data,w,h){let x0=w,y0=h,x1=-1,y1=-1;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(data[(y*w+x)*4+3]>15){x0=Math.min(x,x0);y0=Math.min(y,y0);x1=Math.max(x,x1);y1=Math.max(y,y1);}return x1<0?null:{x:x0,y:y0,w:x1-x0+1,h:y1-y0+1};}
