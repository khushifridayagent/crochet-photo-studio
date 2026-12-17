import test from 'node:test';import assert from 'node:assert/strict';import {themes,dimensions,fit,validFile,seeded,bounds} from '../public/core.mjs';
test('12 unique scene presets',()=>{assert.equal(themes.length,12);assert.equal(new Set(themes.map(t=>t.id)).size,12)});
test('catalog, portrait and story export',()=>{assert.deepEqual(dimensions('square',1600),[1600,1600]);assert.deepEqual(dimensions('portrait',1600),[1280,1600]);assert.deepEqual(dimensions('story',1600),[900,1600]);});
test('unknown ratio rejected',()=>assert.throws(()=>dimensions('no',1600)));
test('fit preserves aspect and centers baseline',()=>{let r=fit(100,200,800,1000,.7,.8);assert.equal(r.w/r.h,.5);assert.equal(r.x+r.w/2,400);assert.equal(r.y+r.h,800)});
test('zero sized subject rejected',()=>assert.throws(()=>fit(0,100,800,1000,.7,.8)));
test('file validates type and maximum size',()=>{assert.equal(validFile({type:'image/png',size:100}),true);assert.equal(validFile({type:'image/jpeg',size:20*1024*1024+1}),false);assert.equal(validFile({type:'image/svg+xml',size:10}),false);assert.equal(validFile({type:'image/webp',size:0}),false)});
test('seed deterministic',()=>{const a=seeded(42),b=seeded(42);assert.deepEqual([a(),a(),a()],[b(),b(),b()]);});
test('alpha bounding box ignores transparent margins',()=>{let a=new Uint8ClampedArray(4*4*3);a[(1*4+2)*4+3]=255;assert.deepEqual(bounds(a,4,3),{x:2,y:1,w:1,h:1});assert.equal(bounds(new Uint8ClampedArray(16),2,2),null)});
