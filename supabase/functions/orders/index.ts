import {db,json,cors,emailOk} from "../_shared/client.ts";
// Pay-first: creates awaiting_payment order only. Rendering blocked until Stripe webhook/admin marks paid (separate verified flow).
Deno.serve(async req=>{const c=cors(req);if(c)return c;const b=await req.json().catch(()=>({}));
 if(![19,49,99].includes(b.amount))return json({ok:false,error:"amount must be 19, 49 or 99"},400);
 if(b.email&&!emailOk(b.email))return json({ok:false,error:"valid email required"},400);
 const {data,error}=await db().from("orders").insert({amount:b.amount,prompt:b.prompt,style:b.style,duration:b.duration,email:b.email,status:"awaiting_payment_do_not_render"}).select().single();
 if(error)return json({ok:false,error:error.message},500);
 await db().from("generation_jobs").insert({order_id:data.id,status:"blocked_until_payment_cleared",credits_charged:0});
 return json({ok:true,order:data,message:"Awaiting payment — do not render. No charge/render until payment clears and rights approved."})});
