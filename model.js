(function(root){
class TimerModel {
 constructor(bits=2){this.reset(bits)}
 reset(bits=this.bits,near=false){this.bits=bits;this.max=2**bits-1;this.value=near?this.max-2:0;this.level=0;this.flag=false;this.local=false;this.global=false;this.phase='main';this.cpuWork=0;this.ticks=0;this.half=0;this.changed=[];this.last='Noch kein Zählschritt';this.over=false;this.afterReturn=false;this.history=[{half:0,level:0,value:this.value,over:false}];}
 halfTick(){this.level=1-this.level;this.half++;this.over=false;this.changed=[];if(this.level){const old=this.value;this.value=(old+1)%(this.max+1);this.ticks++;this.over=this.value===0;if(this.over)this.flag=true;this.last=old+' → '+this.value;for(let b=0;b<this.bits;b++)if(((old>>b)&1)!==((this.value>>b)&1))this.changed.push(b);}this.history.push({half:this.half,level:this.level,value:this.value,over:this.over});if(this.history.length>33)this.history.shift();}
 cpuStep(irq){if(!irq){this.cpuWork++;return;}if(this.phase==='entry'){this.phase='work';return;}if(this.phase==='work'){this.phase='return';return;}if(this.phase==='return'){this.phase='main';this.global=true;this.afterReturn=true;return;}if(this.afterReturn){this.afterReturn=false;this.cpuWork++;return;}if(this.flag&&this.local&&this.global){this.flag=false;this.global=false;this.phase='entry';}else this.cpuWork++;}
}
root.TimerModel=TimerModel;if(typeof module!=='undefined')module.exports=TimerModel;
})(typeof window==='undefined'?globalThis:window);
