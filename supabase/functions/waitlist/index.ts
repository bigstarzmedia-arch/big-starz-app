import {db,json,cors,emailOk} from "../_shared/client.ts";
Deno.serve(async req=>{const c=cors(req);if(c)return c;if(req.method!=="POST")return json({ok:false},405);
 const {email,role,source,utm}=await req.json().catch(()=>({}));if(!emailOk(email))return json({ok:false,error:"valid email required"},400);
 const {error}=await db().from("waitlist").insert({email:email.toLowerCase(),role,source:source??"hero",utm:utm??{}});
 if(error?.code==="23505")return json({ok:true,duplicate:true,message:"You're already on the list"});
 return error?json({ok:false,error:error.message},500):json({ok:true,message:"You're on the list"})});
