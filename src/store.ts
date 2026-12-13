const slot='calibration'
export type Counter={schema:1,drops:number}
export function readCounter(value:unknown):Counter {
  if(value===undefined)return {schema:1,drops:0}
  const record=value as Counter
  if(record?.schema!==1 || !Number.isSafeInteger(record.drops) || record.drops<0)
    throw Error('Unsupported or damaged test save')
  return record
}

export function openStore():Promise<IDBDatabase>{
  return new Promise((resolve,reject)=>{
    const request=indexedDB.open('hell-is-full-phase-one',1)
    request.onupgradeneeded=()=>request.result.createObjectStore('tests')
    request.onerror=request.onblocked=()=>reject(Error('Storage unavailable'))
    request.onsuccess=()=>{
      const db=request.result
      db.onversionchange=()=>db.close()
      resolve(db)
    }
  })
}

// Read and increment within one transaction, including across simultaneous tabs.
export function count(db:IDBDatabase,increment=false):Promise<number>{
  return new Promise((resolve,reject)=>{
    const tx=db.transaction('tests',increment?'readwrite':'readonly')
    const store=tx.objectStore('tests')
    const request=store.get(slot)
    let drops=0
    request.onsuccess=()=>{
      try{
        drops=readCounter(request.result).drops+Number(increment)
        if(increment)store.put(readCounter({schema:1,drops}),slot)
      }catch{tx.abort()}
    }
    tx.oncomplete=()=>resolve(drops)
    tx.onabort=()=>reject(Error('Save unavailable'))
  })
}
