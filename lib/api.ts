import {NextResponse} from 'next/server';
export const json=(data:any,status=200)=>NextResponse.json(data,{status});
export const err=(message:string,status=400)=>NextResponse.json({error:message},{status});
export const serializeProduct=(p:any)=>({...p,_id:String(p._id),createdAt:p.createdAt?new Date(p.createdAt).toISOString():undefined});
export const serializeOrder=(o:any)=>({...o,_id:String(o._id),user:o.user?String(o.user):null,items:(o.items||[]).map((i:any)=>({...i,product:String(i.product)})),createdAt:new Date(o.createdAt).toISOString()});
