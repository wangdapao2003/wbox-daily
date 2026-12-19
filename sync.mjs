import fs from 'node:fs'
const upstream = 'https://raw.githubusercontent.com/junhong044/tvbox-ysc-config/main/output/'
const sources = [
  ['wangerxiao','王二小','https://d.kstore.dev/download/9280/'],
  ['4k','小盒子4K','http://xhztv.top/'],
  ['laoliubei','老刘备','https://raw.liucn.cc/box/']
]
const out = 'output/'
fs.mkdirSync(out,{recursive:true})
const save = (name,data)=>fs.writeFileSync(out+name+'.json',JSON.stringify(data,null,2)+'\n')
const status = {checked:new Date().toISOString(),sources:{}}
const sites=[], urls=[], flags=new Set(), parses=[]
let spider
for (const [id,name,base] of sources) {
  let config, fresh=true
  try {
    const r = await fetch(upstream+id+'.json',{signal:AbortSignal.timeout(25000)})
    if (!r.ok) throw Error('HTTP '+r.status)
    const raw=await r.text()
    if(raw.length>2000000) throw Error('oversize')
    const data=JSON.parse(raw,(_,v)=>typeof v==='string' && v.startsWith('./') ? base+v.slice(2) : v)
    if(!data.spider || typeof data.spider!=='string' || !Array.isArray(data.sites) ||
       !data.sites.length || !data.sites.every(s=>s?.key && s.name && s.api) ||
       !Array.isArray(data.parses??[]) || !Array.isArray(data.flags??[])) throw Error('invalid configuration')
    config=data
    save(id,config)
  } catch {
    console.warn('::warning::Using previous configuration for '+id)
    fresh=false
    config=JSON.parse(fs.readFileSync(out+id+'.json','utf8'))
  }
  status.sources[id]={fresh,count:config.sites.length}
  urls.push({name,url:'https://raw.githubusercontent.com/wangdapao2003/wbox-daily/main/output/'+id+'.json'})
  spider ||= config.spider
  const keys=new Set()
  for(const s of config.sites){
    let key=id+'_'+s.key
    while(keys.has(key)) key+='_'
    keys.add(key)
    sites.push({...s,key,name:'【'+name+'】'+s.name,...(s.type==3?{jar:s.jar||config.spider}:{})})
  }
  for(const p of config.parses??[]) if(p?.url && p.name) parses.push({...p,name:name+' '+p.name})
  for(const f of config.flags??[]) flags.add(f)
}
save('wbox',{spider,sites,parses,flags:[...flags]})
save('sources',{urls})
save('status',status)
console.log(status)
