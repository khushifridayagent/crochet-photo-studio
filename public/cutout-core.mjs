export const SIZE=320;
const N=SIZE*SIZE, MEAN=[0.485,0.456,0.406], STD=[0.229,0.224,0.225];
// rembg U²-Net preprocessing: RGB after resizing, image-wide maximum, then channel constants.
export function prepare(rgba) {
  if (!(rgba instanceof Uint8ClampedArray) || rgba.length!==N*4) throw Error('input');
  let peak=0;
  const lo=[255,255,255], hi=[0,0,0], out=new Float32Array(3*N);
  for(let j=0;j<rgba.length;j+=4) for(let c=0;c<3;c++){const v=rgba[j+c];if(v<lo[c])lo[c]=v;if(v>hi[c])hi[c]=v;if(v>peak)peak=v;}
  if(!hi.some((v,c)=>v-lo[c]>1)) throw Error('flat');
  for(let c=0;c<3;c++) {
    const lut=Float32Array.from({length:256},(_,v)=>(v/Math.max(1,peak)-MEAN[c])/STD[c]);
    for(let i=0;i<N;i++)out[c*N+i]=lut[rgba[4*i+c]];
  }
  return out;
}
export function alphaFromOutput(data,shape) {
  if(!(data instanceof Float32Array)||data.length!==N||!Array.isArray(shape)||shape.join(',')!=='1,1,320,320')throw Error('output');
  let lo=1,hi=0;for(const v of data){if(!Number.isFinite(v)||v< -0.0001||v>1.0001)throw Error('output');if(v<lo)lo=v;if(v>hi)hi=v;}
  if(hi-lo<0.05||hi<0.35)throw Error('uncertain');
  const a=new Uint8ClampedArray(N);let fg=0,bg=0;
  for(let i=0;i<N;i++){a[i]=Math.round(255*(data[i]-lo)/(hi-lo));if(a[i]>=128)fg++;else bg++;}
  if(Math.min(fg,bg)<N*0.001)throw Error('uncertain');
  return a;
}
