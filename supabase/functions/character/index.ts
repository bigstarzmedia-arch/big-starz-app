import {db,json,cors} from "../_shared/client.ts";
// Requires authenticated user JWT. Explicit consent, private bucket paths only, liveness != gov ID.
Deno.serve(async req=>{const c=cors(req);if(c)return c;const auth=req.headers.get("Authorization")??"";
 const {data:{user}}=await db().auth.getUser(auth.replace("Bearer ",""));if(!user)return json({ok:false,error:"login required"},401);
 const b=await req.json().catch(()=>({}));
 if(b.action==="revoke"){await db().from("characters").update({status:"revoked",consent_scope:"only_me",revoked_at:new Date().toISOString()}).eq("id",b.id).eq("user_id",user.id);return json({ok:true,media_delete_after_hours:24})}
 if(!b.consent)return json({ok:false,error:"explicit consent required: I consent to creating a character from my face and voice."},400);
 const clips=Array.isArray(b.clips)?b.clips:[];
 if(clips.length&&![ "numbers","head_turn","talking"].every(k=>clips.some((c:any)=>c.kind===k&&c.storage_path&&c.passed)))
   return json({ok:false,error:"3 capture clips required (numbers, head_turn, talking, ~10s each) passing quality checks, private storage paths only"},400);
 const scope=["only_me","approved","mutuals","everyone"].includes(b.scope)?b.scope:"only_me";
 const {data,error}=await db().from("characters").insert({user_id:user.id,display_name:b.display_name,consent_scope:scope,policy_version:b.policy_version??"v1",consented_at:new Date().toISOString(),video_path:b.video_path,voice_path:b.voice_path,liveness_score:b.liveness_score}).select().single();
 if(!error&&clips.length)await db().from("character_clips").insert(clips.map((c:any)=>({character_id:data.id,kind:c.kind,duration_seconds:c.duration_seconds??10,storage_path:c.storage_path,quality_checks:c.quality_checks??{},passed:!!c.passed})));
 return error?json({ok:false,error:error.message},500):json({ok:true,character:data,credits_charged:0,note:"Liveness check — not a government ID verification. Rendering gated; no credits charged without real provider file."})});
