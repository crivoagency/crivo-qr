import {json,authorized} from '../_lib.js';
export async function onRequestGet({request,env}){
 if(!await authorized(request,env))return json({error:'Unauthorized'},401);
 if(!env.QR_KV)return json({error:'KV binding QR_KV is missing'},503);
 let cursor,events=[],counts={};
 do{const page=await env.QR_KV.list({prefix:'scan:',cursor,limit:1000});cursor=page.list_complete?undefined:page.cursor;for(const key of page.keys){const event=await env.QR_KV.get(key.name,'json');if(event){events.push(event);counts[event.id]=(counts[event.id]||0)+1}}}while(cursor);
 const codes=await env.QR_KV.list({prefix:'qr:',limit:1000}),items=[];
 for(const key of codes.keys){const item=await env.QR_KV.get(key.name,'json');if(item)items.push(item)}
 const url=new URL(request.url),rawMonths=url.searchParams.get('months')||'1',months=rawMonths==='all'?0:Math.max(1,Math.min(60,Number(rawMonths)||1)),type=url.searchParams.get('type')||'all';
 const tz=Math.max(-840,Math.min(840,Number(url.searchParams.get('tz'))||0)),shift=-tz*60000,dayMs=86400000;
 const dayStart=ts=>Math.floor((ts+shift)/dayMs)*dayMs,dayKey=ms=>new Date(ms).toISOString().slice(0,10);
 const nowTs=Date.now(),todayStart=dayStart(nowTs);
 const days=months?({1:30,3:90,6:180,12:365}[months]||months*30):0;
 const oldest=events.reduce((min,e)=>Math.min(min,Number(e.createdAt)||nowTs),nowTs);
 const startDay=days?todayStart-(days-1)*dayMs:dayStart(oldest);
 const dayCount=Math.max(1,Math.min(1500,Math.round((todayStart-startDay)/dayMs)+1));
 const first=todayStart-(dayCount-1)*dayMs;
 const rows=Array.from({length:dayCount},(_,i)=>({key:dayKey(first+i*dayMs),total:0,byType:{},_v:new Set()}));
 let uniquePeriod=new Set(),today=0,selectedCount=0;const byType={};
 for(const e of events){if(type!=='all'&&e.type!==type)continue;const ts=Number(e.createdAt)||0,idx=Math.round((dayStart(ts)-first)/dayMs);if(idx<0||idx>=dayCount)continue;const row=rows[idx];row.total++;row.byType[e.type]=(row.byType[e.type]||0)+1;byType[e.type]=(byType[e.type]||0)+1;selectedCount++;if(e.visitorId){row._v.add(e.visitorId);uniquePeriod.add(e.visitorId)}if(idx===dayCount-1)today++}
 const daily=rows.map(r=>({key:r.key,total:r.total,unique:r._v.size,byType:r.byType}));
 const since30=nowTs-30*86400000,scans30=events.filter(e=>(type==='all'||e.type===type)&&(Number(e.createdAt)||0)>=since30).length;
 const allByType={};events.forEach(e=>allByType[e.type]=(allByType[e.type]||0)+1);
 const topId=Object.entries(counts).sort((a,b)=>b[1]-a[1])[0]?.[0],top=items.find(x=>x.id===topId);
 return json({ok:true,totalScans:selectedCount,allTimeScans:events.length,scans30d:scans30,uniqueVisitors30d:uniquePeriod.size,uniqueVisitors:uniquePeriod.size,scansToday:today,scannedCodes:Object.keys(counts).length,top:top?{name:top.name,scans:counts[topId]}:null,byType,allByType,counts,daily,rangeMonths:months||'all',selectedType:type,days:dayCount});
}
