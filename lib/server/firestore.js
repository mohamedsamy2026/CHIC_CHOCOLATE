import 'server-only';
import {createSign,randomUUID,createHash} from 'node:crypto';
import {HttpError} from './supabase.js';
let oauth=null;
function account(){try{const x=JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON||'{}');if(!x.project_id||!x.client_email||!x.private_key)throw Error();return x;}catch{throw new HttpError(503,'لم يتم إعداد Firebase.');}}
const enc=x=>Buffer.from(JSON.stringify(x)).toString('base64url');
function jwt(claims,sa=account()){const input=enc({alg:'RS256',typ:'JWT'})+'.'+enc(claims);return input+'.'+createSign('RSA-SHA256').update(input).sign(sa.private_key,'base64url');}
async function access(){if(oauth&&oauth.exp>Date.now()+60000)return oauth.token;const sa=account(),now=Math.floor(Date.now()/1000);const assertion=jwt({iss:sa.client_email,scope:'https://www.googleapis.com/auth/datastore',aud:'https://oauth2.googleapis.com/token',iat:now,exp:now+3600},sa);const r=await fetch('https://oauth2.googleapis.com/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({grant_type:'urn:ietf:params:oauth:grant-type:jwt-bearer',assertion}),cache:'no-store'});if(!r.ok)throw new HttpError(503,'تعذر الاتصال بـ Firebase.');const j=await r.json();oauth={token:j.access_token,exp:Date.now()+j.expires_in*1000};return oauth.token;}
const root=()=>`projects/${account().project_id}/databases/(default)/documents`;
const endpoint=()=>`https://firestore.googleapis.com/v1/${root()}`;
export function customToken(uid,admin=false){const sa=account(),now=Math.floor(Date.now()/1000);return jwt({iss:sa.client_email,sub:sa.client_email,aud:'https://identitytoolkit.googleapis.com/google.identity.identitytoolkit.v1.IdentityToolkit',iat:now,exp:now+3600,uid,claims:{chicAdmin:admin}},sa);}
export function firebaseConfig(){const apiKey=process.env.FIREBASE_WEB_API_KEY;if(!apiKey)return null;const projectId=account().project_id;return {apiKey,projectId,authDomain:`${projectId}.firebaseapp.com`,appId:process.env.FIREBASE_WEB_APP_ID};}
const field=x=>x===null?{nullValue:null}:typeof x==='boolean'?{booleanValue:x}:typeof x==='number'?Number.isSafeInteger(x)?{integerValue:String(x)}:{doubleValue:x}:typeof x==='string'?{stringValue:x}:Array.isArray(x)?{arrayValue:{values:x.map(field)}}:{mapValue:{fields:fields(x)}};
const fields=x=>Object.fromEntries(Object.entries(x).filter(([,v])=>v!==undefined).map(([k,v])=>[k,field(v)]));
function value(x){if('stringValue'in x)return x.stringValue;if('integerValue'in x)return Number(x.integerValue);if('doubleValue'in x)return x.doubleValue;if('booleanValue'in x)return x.booleanValue;if('timestampValue'in x)return x.timestampValue;if('arrayValue'in x)return (x.arrayValue.values||[]).map(value);if('mapValue'in x)return decodeFields(x.mapValue.fields);return null;}
const decodeFields=f=>Object.fromEntries(Object.entries(f||{}).map(([k,v])=>[k,value(v)]));
const decode=d=>({id:d.name.split('/').at(-1),...decodeFields(d.fields),_updateTime:d.updateTime});
async function fs(path='',{method='GET',body,missing=false}={}){const r=await fetch(endpoint()+path,{method,headers:{Authorization:`Bearer ${await access()}`,'Content-Type':'application/json'},body:body===undefined?undefined:JSON.stringify(body),cache:'no-store'});if(r.status===404&&missing)return null;if(!r.ok){console.error('Firestore error',r.status);throw new HttpError(r.status===409||r.status===412?409:502,'تعذر تنفيذ عملية المحادثة.');}return r.status===204?null:r.json();}
export async function get(path){const x=await fs('/'+path,{missing:true});return x?decode(x):null;}
export async function list(path,orderBy='updatedAt desc',pageSize=100,pageToken=''){const q=new URLSearchParams({pageSize:String(pageSize),...(orderBy?{orderBy}:{}),...(pageToken?{pageToken}:{})});const r=await fs('/'+path+'?'+q);return {docs:(r.documents||[]).map(decode),next:r.nextPageToken||''};}
export async function all(path,orderBy=''){let out=[],token='';do{const r=await list(path,orderBy,200,token);out.push(...r.docs);token=r.next;}while(token);return out;}
const name=path=>root()+'/'+path;
export const create=(path,data)=>({update:{name:name(path),fields:fields(data)},currentDocument:{exists:false}});
export const patch=(path,data,updateTime)=>({update:{name:name(path),fields:fields(data)},updateMask:{fieldPaths:Object.keys(data)},currentDocument:updateTime?{updateTime}:{exists:true}});
export const del=path=>({delete:name(path)});
export async function commit(writes){return fs(':commit',{method:'POST',body:{writes}});}
export const cidOf=token=>createHash('sha256').update(token).digest('hex');
export const msgId=()=>randomUUID();
export const now=()=>new Date().toISOString();
