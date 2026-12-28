import {db,json,cors,emailOk} from "../_shared/client.ts";
// Rate-limit at gateway/Cloudflare; code never returned in errors. No code -> waitlist.
Deno.serve(async req=>{const c=cors(req);if(c)return c;const {code,email}=await req.json().catch(()=>({}));
 if(!emailOk(email))return json({ok:false,error:"valid email required"},400);
 if(!code){await db().from("waitlist").insert({email:email.toLowerCase(),source:"invite"});return json({ok:true,waitlist:true})}
 const {data,error}=await db().rpc("consume_invite",{p_code:String(code).trim().toUpperCase()});
 if(error||!data)return json({ok:false,error:"invalid or expired invite"},400);
 return json({ok:true,next:"magic_link",invites_by_tier:{free:4,creator:10,celebrity:25}})});
