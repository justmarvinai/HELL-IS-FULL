export async function offline(){
  const button=document.querySelector<HTMLButtonElement>('#install')!
  const label=document.querySelector('#cache')!
  function show(text:string,enabled=false){
    button.classList.toggle('ready',text==='Offline ready')
    button.disabled=!enabled
    label.textContent=text
  }
  if(import.meta.env.DEV)return show('Dev mode')
  if(!navigator.serviceWorker || !window.caches)return show('Online only')
  async function check(repair:boolean){
    show('Checking cache')
    try{
      const reg=repair?await navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}):
        await navigator.serviceWorker.getRegistration()
      if(!reg)return show('Install offline',true)
      const pending=reg.installing
      if(pending)await new Promise<void>((resolve,reject)=>{
        pending.onstatechange=()=>{
          if(pending.state==='redundant')reject()
          if(pending.state==='installed'||pending.state==='activated')resolve()
        }
      })
      const active=(await navigator.serviceWorker.ready).active!
      const channel=new MessageChannel()
      const result=await new Promise<string>((resolve,reject)=>{
        const timeout=setTimeout(reject,20000)
        channel.port1.onmessage=e=>{clearTimeout(timeout);resolve(e.data)}
        active.postMessage(repair?'repair':'verify',[channel.port2])
      })
      if(result!=='ready'){button.title=result;return show('Repair offline',true)}
      if(reg.waiting)return show('Restart to update')
      show('Offline ready')
      reg.addEventListener('updatefound',()=>{
        reg.installing?.addEventListener('statechange',()=>{if(reg.waiting)show('Restart to update')})
      })
    }catch{show('Retry offline',true)}
  }
  button.onclick=()=>void check(true)
  await check(false)
}
