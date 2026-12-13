import {credits,fresh,upgrades,type RecordBook} from './shift.ts'

export function validate(data:unknown):RecordBook {
  if(data===undefined)return fresh()
  const b=data as RecordBook
  if(!b||b.schema!==1||!Array.isArray(b.owned)||new Set(b.owned).size!==b.owned.length||
    b.owned.some(id=>!upgrades.some(u=>u.id===id))||
    (b.owned.length>0&&b.owned[0]!=='A1A')||typeof b.feeding!=='boolean'||(b.feeding&&!b.owned.includes('A1B'))||
    ![b.gross,b.deliveries,b.auto,b.best,b.energy,b.manualBanks,b.revision].every(n=>Number.isSafeInteger(n)&&n>=0)||
    typeof b.highArc!=='boolean'||credits(b)<0||b.gross<10*b.deliveries||b.gross>30*b.deliveries||b.manualBanks+b.auto>b.deliveries||
    !Number.isFinite(b.activeSeconds)||b.activeSeconds<0||typeof b.last!=='string'||b.last.length>256)
    throw Error('Unsupported or damaged shift')
  return b
}

export async function payroll(){
  const db=await new Promise<IDBDatabase>((resolve,reject)=>{
    const req=indexedDB.open('hell-employee-processing',1)
    req.onupgradeneeded=()=>req.result.createObjectStore('payroll')
    req.onerror=req.onblocked=()=>reject(Error('Storage unavailable'))
    req.onsuccess=()=>resolve(req.result)
  })
  // Compare revisions and replace the entire book in one transaction. Never
  // merge concurrent writers or replay a receipt from an interrupted flight.
  function transact(next?:RecordBook):Promise<RecordBook>{
    return new Promise((resolve,reject)=>{
      const tx=db.transaction('payroll',next?'readwrite':'readonly')
      const store=tx.objectStore('payroll')
      const req=store.get('intern')
      let value:RecordBook
      req.onsuccess=()=>{
        try{
          value=validate(req.result)
          if(next){
            if(value.revision+1!==next.revision)throw Error('Stale shift')
            store.put(validate(next),'intern')
            value=next
          }
        }catch{tx.abort()}
      }
      tx.oncomplete=()=>resolve(value)
      tx.onabort=()=>reject(Error('Save blocked'))
    })
  }
  const book=await transact()
  let queue=Promise.resolve()
  return {book, save(){
    book.revision++
    const snapshot=structuredClone(book)
    queue=queue.then(async()=>{await transact(snapshot)})
    return queue
  }}
}
