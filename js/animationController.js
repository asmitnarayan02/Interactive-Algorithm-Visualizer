export class AnimationController {
  constructor({getDelay=()=>500,onStep,onComplete}={}) {
    this.steps=[]; this.index=-1; this.timer=null; this.playing=false;
    this.getDelay=getDelay; this.onStep=onStep; this.onComplete=onComplete;
  }
  setSteps(steps) {
    this.stop(false); this.steps=steps; this.index=-1;
  }
  async _tick() {
    if(!this.playing) return;
    if(this.index>=this.steps.length-1){ this.stop(false); this.onComplete?.(); return; }
    this.next();
    if(this.index>=this.steps.length-1){ this.stop(false); this.onComplete?.(); return; }
    this.timer=setTimeout(()=>this._tick(),this.getDelay());
  }
  play() {
    if(!this.steps.length||this.playing)return;
    this.playing=true;
    if(this.index<0) this.next();
    this.timer=setTimeout(()=>this._tick(),this.getDelay());
  }
  pause(){ this.playing=false; clearTimeout(this.timer); this.timer=null; }
  stop(resetIndex=true){ this.pause(); if(resetIndex)this.index=-1; }
  resume(){ this.play(); }
  next(){ if(this.index<this.steps.length-1){ this.index++; this.onStep?.(this.steps[this.index],this.index); } }
  previous(){ if(this.index>=0){ this.index--; this.onStep?.(this.index>=0?this.steps[this.index]:null,this.index); } }
  reset(){ this.stop(true); this.onStep?.(null,-1); }
}
