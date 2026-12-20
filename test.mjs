import assert from 'node:assert/strict';
import * as api from './src/index.mjs';
let disposed=0,t=0;
const result=await api.measure(async()=>()=>disposed++,10,()=>t++);
assert.equal(result.p95,1);assert.equal(disposed,11);
await assert.rejects(api.measure(()=>{},0));
