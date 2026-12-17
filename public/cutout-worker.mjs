import {SIZE,prepare,alphaFromOutput} from './cutout-core.mjs';
const base='https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.1/dist/';
const files=[
  [base+'ort.wasm.min.mjs',53725,'c21d9c326d453a4a61398270c804d5979e118540597cb0c07f7b3d64e6098234'],
  [base+'ort-wasm-simd-threaded.mjs',24738,'30ed0b5cd1182ede931fea448afb567d4dc705ec957af09f108a2be5f770dac3'],
  [base+'ort-wasm-simd-threaded.wasm',14848852,'4b884c203b0fa48d057be3332c65513ff85aa3c5bddd6946acc0fab7ecda001d'],
  ['https://huggingface.co/edgetools/u2netp/resolve/25dee37ab19c5b6ad64ba6578eba63f1ae07720c/u2netp.onnx',4574861,'309c8469258dda742793dce0ebea8e6dd393174f89934733ecc8b14c76f4ddd8'],
];
async function loadFile([url,bytes,hex]){
  const integrity='sha256-'+btoa(String.fromCharCode(...hex.match(/../g).map(h=>parseInt(h,16))));
  const r=await fetch(url,{method:'GET',credentials:'omit',referrerPolicy:'no-referrer',integrity});
  if(!r.ok)throw Error('assets');const b=await r.arrayBuffer();if(b.byteLength!==bytes)throw Error('assets');return b;
}
const jsUrl=b=>URL.createObjectURL(new Blob([b],{type:'text/javascript'}));
let cached;
async function createSession(notify){
  notify('download');const [api,glue,wasm,model]=await Promise.all(files.map(loadFile));
  notify('initialize');const a=jsUrl(api),g=jsUrl(glue);
  try {
    const ort=await import(a);ort.env.wasm.numThreads=1;ort.env.wasm.proxy=false;ort.env.wasm.wasmPaths={mjs:g};ort.env.wasm.wasmBinary=new Uint8Array(wasm);
    const session=await ort.InferenceSession.create(new Uint8Array(model),{executionProviders:['wasm'],enableCpuMemArena:true,graphOptimizationLevel:'all'});
    if(session.inputNames.join(',')!=='input.1'||session.outputNames[0]!=='1959')throw Error('output');
    ort.env.wasm.wasmBinary=undefined;
    return {ort,session};
  }finally{URL.revokeObjectURL(a);URL.revokeObjectURL(g);}
}
let active=false;
self.onmessage=async ({data})=>{
  if(active)return;active=true;const notify=stage=>self.postMessage({stage});
  try {
    const rgb=prepare(new Uint8ClampedArray(data));const {ort,session}=await(cached??=createSession(notify));
    notify('infer');const input=new ort.Tensor('float32',rgb,[1,3,SIZE,SIZE]);let predictions;
    try {const start=performance.now();predictions=await session.run({'input.1':input},['1959']);const x=predictions['1959'];const alpha=alphaFromOutput(x.data,x.dims);self.postMessage({alpha:alpha.buffer,inferenceMs:Math.round(performance.now()-start)},[alpha.buffer]);}
    finally{input.dispose();for(const v of Object.values(predictions??{}))v.dispose();}
  }catch(e){const code=['flat','uncertain','output','assets'].includes(e?.message)?e.message:'runtime';self.postMessage({error:code});}
  finally{active=false;}
};
