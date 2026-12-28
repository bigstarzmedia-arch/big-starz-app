import {db,json,cors} from "../_shared/client.ts";
// Auth required. Spend atomic via RPC. Cashout: earned only, KYC+7d hold+$25 min, web/creator only — here returns blocked until verified.
Deno.serve(async req=>{const c=cors(req);if(c)return c;const {data:{user}}=await db().auth.getUser((req.headers.get("Authorization")??"").replace("Bearer ",""));if(!user)return json({ok:false,error:"login required"},401);
 const b=await req.json().catch(()=>({}));const {data:prof}=await db().from("profiles").select("id").eq("user_id",user.id).single();if(!prof)return json({ok:false,error:"profile required"},400);
 if(b.action==="spend"){const {data,error}=await db().rpc("spend_gems",{p_profile:prof.id,p_bucket:b.bucket,p_amount:b.amount,p_reason:b.reason??"spend"});return json({ok:!!data,error:error?.message},data?200:400)}
 if(b.action==="cashout")return json({ok:false,blocked:true,error:"Cash-out blocked until KYC verified, 7-day hold passed, earned >= $25 (2500 pts), web creator flow. Gift/purchased never cashable."},403);
 const {data}=await db().from("gem_transactions").select("bucket,amount").eq("profile_id",prof.id);
 const bal={gift:0,earned:0,purchased:0} as Record<string,number>;data?.forEach(r=>bal[r.bucket]+=r.amount);
 return json({ok:true,balances:bal,rate:"100 pts = $1",disclaimer:"Starz Gems are in-app virtual currency. Not a cryptocurrency. Not a security."})});
