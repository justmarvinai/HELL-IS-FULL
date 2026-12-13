import {readFileSync,writeFileSync,readdirSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {gzipSync} from 'node:zlib'
const digest=body=>createHash('sha256').update(body).digest('hex')
const read=file=>readFileSync('dist/'+file)
const notices=['three','@dimforge/rapier3d-compat','@fontsource/anton','@fontsource/ibm-plex-mono'].map(name=>{
  const path='node_modules/'+name+'/'
  const {version}=JSON.parse(readFileSync(path+'package.json'))
  return name+' '+version+'\n'+readFileSync(path+'LICENSE','utf8')
})
writeFileSync('dist/licenses.txt',notices.join('\n\n'))
const files=readdirSync('dist',{recursive:true,withFileTypes:true}).filter(f=>f.isFile())
  .map(f=>(f.parentPath+'/'+f.name).replaceAll('\\','/').slice(5)).sort()
const entries=files.map(file=>{
  const data=read(file)
  return [file,data.length,digest(data)]
})
const template=readFileSync('scripts/worker.js','utf8')
const manifest=JSON.stringify(entries)
const version=digest(template+manifest).slice(0,16)
writeFileSync('dist/sw.js',template.replace('__BUILD__',version).replace('__FILES__',manifest))
files.push('sw.js')
let bytes=0,gzip=0
for(const file of files){
  const data=read(file)
  bytes+=data.length
  gzip+=gzipSync(data).length
}
console.log({version,files:files.length,bytes,gzip})
if(bytes>=90e6||files.length>=2000||gzip>8e6||files.length>60)throw Error('Phase 1 static budget exceeded')
