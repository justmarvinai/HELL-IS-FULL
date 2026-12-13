import type {Signal} from './shift'
export class Chimes {
  private ctx?:AudioContext
  muted=false
  get status(){return this.muted?'Muted':this.ctx?.state??'Awaiting gesture'}
  async unlock(){
    if(this.muted)return
    this.ctx??=new AudioContext()
    await this.ctx.resume()
  }
  suspend(){void this.ctx?.suspend()}
  cue(event:Signal){
    const c=this.ctx
    if(!c||this.muted||c.state!=='running')return
    const tone=(frequency:number,tail:number,delay:number,duration:number,level:number)=>{
      const voice=c.createOscillator(),gain=c.createGain(),t=c.currentTime+delay
      voice.frequency.setValueAtTime(frequency,t)
      voice.frequency.exponentialRampToValueAtTime(tail,t+duration)
      gain.gain.setValueAtTime(.0001,t)
      gain.gain.exponentialRampToValueAtTime(level,t+.006)
      gain.gain.exponentialRampToValueAtTime(.0001,t+duration)
      voice.connect(gain).connect(c.destination)
      voice.start(t)
      voice.stop(t+duration)
    }
    if(event==='miss'||event==='toggle'){tone(245,165,0,.1,.047);return}
    if(event==='paid'||event==='buy'){
      for(const [i,n] of (event==='paid'?[1046,784,659]:[523,659,784,1046]).entries())tone(n,n*.996,i*.075,.3,.085)
      return
    }
    if(event==='bank'||event==='bump'){
      tone(184,536,0,.15,.13)
      tone(850,1250,.048,.22,.07)
      return
    }
    if(event==='arrival'||event==='return'||event==='grab'){
      tone(event==='grab'?230:430,event==='return'?105:650,0,.25,.056)
      return
    }
    if(event==='press'){tone(90,36,0,.36,.25);tone(740,190,.05,.17,.07);return}
    if(event==='launch'){
      tone(156,44,0,.33,.32)
      tone(277,509,.02,.22,.11)
      tone(1046,1044,.11,.44,.07)
    }
  }
}
