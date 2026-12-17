import {SIZE} from './cutout-core.mjs';
let worker=null,job=null;
function reset(){worker?.terminate();worker=null;}
export function cancelAI(){if(job)job.fail('cancelled');}
export async function inferMatte(src,update){
  if(job)throw Error('busy');
  const sample=Object.assign(document.createElement('canvas'),{width:SIZE,height:SIZE});
  const ctx=sample.getContext('2d',{willReadFrequently:true});ctx.imageSmoothingQuality='high';ctx.drawImage(src,0,0,SIZE,SIZE);
  const pixels=ctx.getImageData(0,0,SIZE,SIZE).data;const alpha=await new Promise((resolve,reject)=>{
    try {worker??=new Worker(new URL('./cutout-worker.mjs',import.meta.url),{type:'module'});}catch{reject(Error('runtime'));return;}
    const current=worker;
    let timer;const finish=()=>{clearTimeout(timer);current.onmessage=null;current.onerror=null;current.onmessageerror=null;job=null;};
    const fail=code=>{finish();if(!['flat','uncertain'].includes(code))reset();reject(Error(code));};job={fail};
    const arm=ms=>{clearTimeout(timer);timer=setTimeout(()=>fail('timeout'),ms);};arm(120000);
    current.onerror=e=>{e.preventDefault();fail('runtime');};current.onmessageerror=()=>fail('runtime');
    current.onmessage=({data})=>{
      if(data.stage){if(data.stage==='infer')arm(60000);update(data.stage);return;}
      if(data.error){fail(data.error);return;}
      if(!(data.alpha instanceof ArrayBuffer)||data.alpha.byteLength!==SIZE*SIZE){fail('output');return;}
      finish();resolve(new Uint8ClampedArray(data.alpha));
    };
    try {current.postMessage(pixels.buffer,[pixels.buffer]);}catch{fail('runtime');}
  });
  const thumb=ctx.createImageData(SIZE,SIZE);thumb.data.fill(255);
  for(let i=0;i<alpha.length;i++)thumb.data[4*i+3]=alpha[i];ctx.putImageData(thumb,0,0);
  const out=Object.assign(document.createElement('canvas'),{width:src.width,height:src.height});
  const oc=out.getContext('2d');oc.imageSmoothingQuality='high';oc.drawImage(sample,0,0,out.width,out.height);return out;
}
