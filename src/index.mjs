export async function measure(mount,count=20,now=()=>performance.now()){
  if(!Number.isInteger(count)||count<1)throw Error('count');
  const samples=[];
  for(let i=0;i<=count;i++){
    const start=now();
    const dispose=await mount();
    const elapsed=now()-start;
    await dispose();
    if(i)samples.push(elapsed);
  }
  samples.sort((a,b)=>a-b);
  return {samples,p50:samples[Math.ceil(count*.5)-1],p95:samples[Math.ceil(count*.95)-1]};
}
