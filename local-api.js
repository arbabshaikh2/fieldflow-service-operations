/* Public interactive showcase: isolated browser storage, no shared service or network submissions. */
(function(global){
'use strict';
const key='fieldflow-showcase-v1';
const stageNames={new:'New',qualified:'Qualified',quoted:'Quoted',booked:'Booked',completed:'Completed',closed:'Closed'};
const transitions={new:['qualified','closed'],qualified:['quoted','closed'],quoted:['booked','qualified','closed'],booked:['completed','quoted','closed'],completed:[],closed:['new']};
const services=['HVAC','Plumbing','Electrical','Cleaning','Landscaping','Other'];
const now=()=>new Date().toISOString(), day=n=>{let d=new Date();d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)};
function makeStore(storage,uuid=()=>global.crypto.randomUUID()){
 function seed(){const fixtures=[['Mia Carter','HVAC','Northside','Air conditioning service before summer','Website','new',0,null,0],['James Wilson','Plumbing','West End','Kitchen tap is leaking','Phone','qualified',0,null,0],['Ava Nguyen','Electrical','Eastwood','New outdoor lighting','Referral','quoted',84000,null,-1],['Noah Patel','Landscaping','Oak Park','Front yard refresh','Website','quoted',165000,null,1],['Ella Brooks','Cleaning','Riverside','End of lease clean','Website','booked',45000,day(1)+'T09:00',null],['Liam Davis','HVAC','Brookfield','Heat pump check','Referral','completed',32000,null,null],['Sofia Reed','Plumbing','Lakeside','Water pressure issue','Phone','new',0,null,2],['Oliver Kim','Electrical','Hillview','Garage outlet installation','Website','qualified',0,null,1]];
 let requests=fixtures.map((v,i)=>({id:uuid(),name:v[0],email:'sample'+(i+1)+'@example.invalid',phone:'',service:v[1],suburb:v[2],notes:v[3],source:v[4],status:v[5],quote_cents:v[6],appointment:v[7],follow_up:v[8]===null?null:day(v[8]),created_at:day(-i)+'T10:00:00.000Z',updated_at:now()}));
 return {requests,activities:requests.map((r,i)=>({id:i+1,request_id:r.id,name:r.name,text:'Sample request created',at:r.created_at})).reverse()}}
 const save=s=>storage.setItem(key,JSON.stringify(s));
 function read(){let raw=storage.getItem(key);if(!raw){const s=seed();save(s);return s}return JSON.parse(raw)}
 function fail(message){throw Error(message)}
 function text(v,label,max,required=true){if(typeof v!=='string')fail(label+' must be text.');const s=v.trim();if((required&&!s)||s.length>max)fail(label+' is invalid.');return s}
 function validateDate(v,time=false){if(v==null||v==='')return null;if(!(time?/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/:/^\d{4}-\d{2}-\d{2}$/).test(v))fail('Invalid date.');const d=new Date(v+(time?':00Z':'T00:00:00Z'));if(!Number.isFinite(+d)||d.toISOString().slice(0,time?16:10)!==v)fail('Invalid date.');return v}
 function log(s,r,phrase){s.activities.unshift({id:uuid(),request_id:r.id,name:r.name,text:phrase,at:now()});s.activities=s.activities.slice(0,50)}
 async function api(path,options={}){const method=options.method||'GET',s=read(),b=options.body?JSON.parse(options.body):{};
 if(path==='/api/requests'&&method==='GET')return {...s,today:day(0),services};
 if(path==='/api/requests'&&method==='POST'){
 const r={id:uuid(),name:text(b.name,'Name',100),email:text(b.email,'Email',180).toLowerCase(),phone:text(b.phone??'','Phone',40,false),service:text(b.service,'Service',40),suburb:text(b.suburb,'Service area',100),notes:text(b.notes,'Job details',1200),source:'Website',status:'new',quote_cents:0,appointment:null,follow_up:day(1),created_at:now(),updated_at:now()};
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r.email))fail('Enter a valid email address.');if(!services.includes(r.service))fail('Select a supported service.');
 if(s.requests.some(old=>['email','service','suburb','notes'].every(k=>old[k]===r[k])))fail('This request already exists. No duplicate created.');
 s.requests.unshift(r);log(s,r,'New service request received');save(s);return {id:r.id,status:r.status}}
 if(method==='PATCH'&&path.startsWith('/api/requests/')){
 const r=s.requests.find(v=>v.id===path.split('/').pop());if(!r)fail('Request not found.');let status=b.status??r.status,quote=b.quote_cents??r.quote_cents,appointment=Object.hasOwn(b,'appointment')?validateDate(b.appointment,true):r.appointment,follow=Object.hasOwn(b,'follow_up')?validateDate(b.follow_up):r.follow_up;
 if(!Object.hasOwn(transitions,status)||(status!==r.status&&!transitions[r.status].includes(status)))fail('That stage transition is not permitted.');
 if(!Number.isInteger(quote)||quote<0||quote>100000000)fail('Quote must be an amount between $0 and $1,000,000.');if(['quoted','booked','completed'].includes(status)&&quote<=0)fail('Enter a positive quote before proceeding.');
 if(status==='booked'&&(!appointment||appointment<day(0)+'T00:00'))fail('Choose an appointment today or later.');if(status==='booked'&&s.requests.some(v=>v.id!==r.id&&v.status==='booked'&&v.appointment===appointment))fail('This time is already booked.');
 if(!['booked','completed'].includes(status))appointment=null;if(['completed','booked','closed'].includes(status))follow=null;
 let old=r.status;Object.assign(r,{status,quote_cents:quote,appointment,follow_up:follow,updated_at:now()});log(s,r,old===status?'Request details updated':stageNames[old]+' → '+stageNames[status]);save(s);return r}
 fail('Not found.')
 }
 return api;
}
global.FieldFlowStore={makeStore};
if(typeof global.localStorage!=='undefined')global.fieldApi=makeStore(global.localStorage);
})(globalThis);
