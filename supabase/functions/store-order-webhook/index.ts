import {db,json,cors} from "../_shared/client.ts";
// STUB for POST /api/webhooks/store-order — NOT live until deployed with
// STORE_WEBHOOK_SECRET set (supabase secrets set) and the apparel store pointed at it.
// Logs orders from the official Big Starz Apparel store into store_orders.
Deno.serve(async req=>{
  const c=cors(req); if(c) return c;
  if(req.method!=="POST") return json({ok:false,error:"POST only"},405);
  const secret=Deno.env.get("STORE_WEBHOOK_SECRET");
  if(!secret) return json({ok:false,blocked:true,error:"webhook not configured"},503);
  if(req.headers.get("x-webhook-secret")!==secret) return json({ok:false,error:"unauthorized"},401);
  const b=await req.json().catch(()=>({}));
  const {data,error}=await db().from("store_orders").upsert({
    external_order_id:b.order_id??b.id??null, source:"big-starz-apparel",
    email:b.email??null, total_usd:b.total??b.total_usd??null, currency:b.currency??"USD",
    discount_code:b.discount_code??null, tier:b.tier??null,
    referral:b.ref??b.referral??null, invite_code:b.invite??null,
    utm:b.utm??{}, raw:b,
  },{onConflict:"external_order_id"}).select().single();
  return error?json({ok:false,error:error.message},500):json({ok:true,order:data});
});
