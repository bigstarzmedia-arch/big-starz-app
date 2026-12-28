// Edge Functions only: SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY set via `supabase secrets set`, never client/chat.
import {createClient} from "jsr:@supabase/supabase-js@2";
export const db=()=>{const u=Deno.env.get("SUPABASE_URL"),k=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");if(!u||!k)throw new Error("Supabase secrets not configured");return createClient(u,k)};
export const json=(b:unknown,s=200)=>Response.json(b,{status:s,headers:{"Access-Control-Allow-Origin":"*"}});
export const cors=(req:Request)=>req.method==="OPTIONS"?new Response(null,{headers:{"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization,content-type"}}):null;
export const emailOk=(e:string)=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e||"");
