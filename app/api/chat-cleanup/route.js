import {timingSafeEqual} from 'node:crypto';
import {cleanup} from '@/lib/server/chat';
import {sb} from '@/lib/server/supabase';
export const maxDuration=60;
export async function GET(req){const secret=process.env.CRON_SECRET;if(!secret)return new Response('Not configured',{status:503});const a=Buffer.from(req.headers.get('authorization')||''),b=Buffer.from('Bearer '+secret);if(a.length!==b.length||!timingSafeEqual(a,b))return new Response('Unauthorized',{status:401});try{const result=await cleanup();await sb('/rest/v1/rpc/chic_rate_cleanup',{privileged:true,method:'POST',body:{}});return Response.json(result);}catch(e){console.error('Scheduled cleanup failed',e.status||500);return new Response('Cleanup failed',{status:500});}}
