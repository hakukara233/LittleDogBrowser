'use strict';
// Lightweight, entirely local effects. No web requests, no input interception.
// Snowfall is simulated in viewport coordinates; impacts deposit snow on the
// actual top edge of the search form, never over its contents.
const effectMap={christmas:'snow',dongzhi:'snow',hanami:'petals',hinamatsuri:'petals',momiji:'leaves',springfestival:'celebrate',chuxi:'celebrate',newyearseve:'celebrate',nationalday:'celebrate',tanabata:'stars',tsukimi:'stars',qixi:'stars'};
const effectCanvas=document.createElement('canvas');
effectCanvas.id='festival-effects';
effectCanvas.setAttribute('aria-hidden','true');
effectCanvas.hidden=true;
document.body.appendChild(effectCanvas);
const effectCtx=effectCanvas.getContext('2d');
const reducedEffects=matchMedia('(prefers-reduced-motion: reduce)');
let effectName='',effectType='',effectRAF=0,effectLast=0,effectW=0,effectH=0,flakes=[],snowBins=[],snowHits=0,lastPaint=0,bursts=[],burstTimer=0;
const rnd=(a,b)=>a+(b-a)*Math.random();
const effectSearch=()=>document.getElementById('searchForm').getBoundingClientRect();
function resizeEffects(){
 effectW=innerWidth;effectH=innerHeight;
 const dpr=Math.min(devicePixelRatio||1,1.75);
 effectCanvas.width=Math.round(effectW*dpr);effectCanvas.height=Math.round(effectH*dpr);
 effectCtx.setTransform(dpr,0,0,dpr,0,0);
 snowBins=Array(30).fill(0);snowHits=0;effectCanvas.dataset.deposits='0';
 flakes=[];bursts=[];
 if(effectType)seedEffects();
}
function flake(type,initial=false,targeted=false){
 const rect=effectSearch();
 let x=rnd(0,effectW),y=initial?rnd(-20,effectH):rnd(-45,-5);
 if(type==='snow'&&targeted){x=rnd(rect.left+27,rect.right-27);y=initial?Math.max(-12,rect.top-rnd(35,145)):Math.max(-20,rect.top-rnd(160,360))}
 const size=type==='snow'?rnd(2.4,5.7):type==='petals'?rnd(4,9):type==='leaves'?rnd(4,10):rnd(1.5,3.5);
 return {x,y,size,vx:rnd(-8,8),vy:type==='snow'?rnd(22,43):type==='stars'?rnd(0,1):rnd(18,38),phase:rnd(0,Math.PI*2),rot:rnd(0,Math.PI*2),spin:rnd(-1.1,1.1),alpha:rnd(.4,.85),targeted,color:type==='leaves'?['#b96b49','#c78c41','#d6a452'][Math.floor(rnd(0,3))]:type==='petals'?['#e5a3bd','#f3c4d2','#d990b3'][Math.floor(rnd(0,3))]:['#d56d62','#e9af5e','#f2c9a7'][Math.floor(rnd(0,3))]};
}
function seedEffects(){
 const count=effectType==='snow'?Math.min(64,Math.max(34,Math.round(effectW/25))):effectType==='stars'?26:effectType==='celebrate'?26:24;
 flakes=Array.from({length:count},(_,i)=>flake(effectType,true,effectType==='snow'&&i<count*.48));
 if(effectType==='celebrate'){addBurst();burstTimer=0;}
}
function addBurst(){
 const cx=Math.random()<.5?rnd(effectW*.09,effectW*.28):rnd(effectW*.72,effectW*.91),cy=rnd(effectH*.12,effectH*.42);
 const colors=['#e7ae66','#d56d62','#edc789','#e6a3ac'];
 for(let i=0;i<13;i++){const a=i/13*2*Math.PI+rnd(-.08,.08),s=rnd(22,64);bursts.push({x:cx,y:cy,vx:Math.cos(a)*s,vy:Math.sin(a)*s,age:0,life:rnd(1.0,2.0),color:colors[i%4]})}
}
function protectedRects(){
 return ['pet','time','date','searchForm','shortcuts'].map(id=>document.getElementById(id)?.getBoundingClientRect()).filter(Boolean);
}
function insideUI(x,y,r,rects){return rects.some(b=>b.width>0&&b.height>0&&x+r>b.left-3&&x-r<b.right+3&&y+r>b.top-3&&y-r<b.bottom+3)}
function drawSnowCap(rect){
 const left=rect.left+24,right=rect.right-24,top=rect.top;
 if(right<=left||!snowHits)return;
 const step=(right-left)/snowBins.length;
 effectCtx.save();
 effectCtx.lineJoin='round';effectCtx.lineCap='round';
 effectCtx.fillStyle='rgba(255,255,255,.97)';effectCtx.strokeStyle='rgba(133,163,183,.57)';effectCtx.lineWidth=.7;
 for(let i=0;i<snowBins.length;){
  if(snowBins[i]<.2){i++;continue}
  const begin=i;while(i<snowBins.length&&snowBins[i]>=.2)i++;const end=i;
  const x0=left+begin*step,x1=left+end*step;
  effectCtx.beginPath();effectCtx.moveTo(x0,top+.3);
  for(let j=begin;j<end;j++){let x=left+(j+.5)*step;let h=Math.min(12,snowBins[j]);effectCtx.quadraticCurveTo(x,top-h*1.8,x+step*.5,top-Math.min(h*.36,3.5))}
  effectCtx.lineTo(x1,top+.4);effectCtx.lineTo(x0,top+.4);effectCtx.closePath();effectCtx.fill();effectCtx.stroke();
 }
 effectCtx.restore();
}
function paintParticle(p,t){
 const c=effectCtx;c.save();c.translate(p.x,p.y);c.rotate(p.rot);c.globalAlpha=p.alpha;
 if(effectType==='snow'){
  c.strokeStyle='rgba(119,155,178,.58)';c.fillStyle='#fff';c.lineWidth=1.8;
  c.beginPath();for(let i=0;i<6;i++){let a=i*Math.PI/3;c.moveTo(0,0);c.lineTo(Math.cos(a)*p.size,Math.sin(a)*p.size)}c.stroke();
  if(p.size>3){c.fillRect(-.55,-.55,1.1,1.1)}
 }else if(effectType==='petals'||effectType==='leaves'){
  c.fillStyle=p.color;c.beginPath();
  if(effectType==='petals'){c.moveTo(0,-p.size);c.bezierCurveTo(p.size*.75,-p.size*.48,p.size*.85,p.size*.7,0,p.size);c.bezierCurveTo(-p.size*.80,p.size*.6,-p.size*.72,-p.size*.46,0,-p.size)}
  else{let s=p.size;c.moveTo(0,-s);c.lineTo(s*.22,-s*.2);c.lineTo(s*.78,-s*.46);c.lineTo(s*.48,s*.1);c.lineTo(s,s*.25);c.lineTo(s*.23,s*.55);c.lineTo(0,s);c.lineTo(-s*.23,s*.55);c.lineTo(-s,s*.25);c.lineTo(-s*.48,s*.1);c.lineTo(-s*.78,-s*.46);c.lineTo(-s*.22,-s*.2);c.closePath()}
  c.fill();
 }else if(effectType==='stars'){
  c.globalAlpha=.24+.38*(.5+.5*Math.sin(p.phase+t/1200));c.fillStyle='#f7db9d';c.beginPath();let s=p.size;c.moveTo(0,-s*1.5);c.lineTo(s*.28,-s*.28);c.lineTo(s,0);c.lineTo(s*.28,s*.28);c.lineTo(0,s*1.5);c.lineTo(-s*.28,s*.28);c.lineTo(-s,0);c.lineTo(-s*.28,-s*.28);c.closePath();c.fill();
 }else{c.fillStyle=p.color;c.fillRect(-p.size*.45,-p.size,p.size*.9,p.size*2)}
 c.restore();
}
function effectFrame(t){
 if(!effectType||document.hidden||reducedEffects.matches){effectRAF=0;return}
 effectRAF=requestAnimationFrame(effectFrame);
 if(t-lastPaint<31)return;
 lastPaint=t;
 let dt=effectLast?Math.min(.06,(t-effectLast)/1000):.032;effectLast=t;
 const rect=effectSearch(),blocked=protectedRects();effectCtx.clearRect(0,0,effectW,effectH);
 for(let i=0;i<flakes.length;i++){
  let p=flakes[i],oldY=p.y;
  if(effectType!=='stars'){p.x+=(p.vx+Math.sin(t/1000+p.phase)*(effectType==='snow'?5:14))*dt;p.y+=p.vy*dt;p.rot+=p.spin*dt;}
  if(effectType==='snow'&&oldY+p.size<rect.top&&p.y+p.size>=rect.top&&p.x>rect.left+24&&p.x<rect.right-24){
   const bin=Math.min(snowBins.length-1,Math.max(0,Math.floor((p.x-rect.left-24)/(rect.width-48)*snowBins.length)));
   snowBins[bin]=Math.min(12,snowBins[bin]+rnd(2.4,4.4));if(bin>0)snowBins[bin-1]=Math.min(10,snowBins[bin-1]+.50);if(bin<29)snowBins[bin+1]=Math.min(10,snowBins[bin+1]+.50);
   snowHits++;effectCanvas.dataset.deposits=String(snowHits);flakes[i]=flake(effectType,false,p.targeted);continue;
  }
  if(p.y>effectH+25||p.x<-30||p.x>effectW+30){flakes[i]=flake(effectType,false,p.targeted);continue}
  if(!insideUI(p.x,p.y,p.size+2,blocked))paintParticle(p,t);
 }
 if(effectType==='snow')drawSnowCap(rect);
 if(effectType==='celebrate'){
  burstTimer+=dt;if(burstTimer>3.8){addBurst();burstTimer=0}
  bursts=bursts.filter(b=>b.age<b.life);
  for(const b of bursts){b.age+=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy+=10*dt;if(insideUI(b.x,b.y,5,blocked))continue;effectCtx.save();effectCtx.globalAlpha=.65*(1-b.age/b.life);effectCtx.fillStyle=b.color;effectCtx.beginPath();effectCtx.arc(b.x,b.y,1.8,0,Math.PI*2);effectCtx.fill();effectCtx.restore()}
 }
}
function pauseEffects(){if(effectRAF)cancelAnimationFrame(effectRAF);effectRAF=0;effectLast=0;lastPaint=0;}
function setFestivalEffects(name){
 const next=effectMap[name]||'';
 if(name===effectName&&next===effectType)return;
 pauseEffects();effectName=name;effectType=next;
 effectCanvas.dataset.effect=next;
 effectCanvas.hidden=!next||reducedEffects.matches;
 resizeEffects();
 if(next&&!document.hidden&&!reducedEffects.matches)effectRAF=requestAnimationFrame(effectFrame);
}
window.addEventListener('resize',()=>{if(effectType)resizeEffects()});
document.addEventListener('visibilitychange',()=>{pauseEffects();if(!document.hidden&&effectType&&!reducedEffects.matches)effectRAF=requestAnimationFrame(effectFrame)});
reducedEffects.addEventListener('change',()=>{pauseEffects();effectCanvas.hidden=!effectType||reducedEffects.matches;if(effectType&&!reducedEffects.matches&&!document.hidden)effectRAF=requestAnimationFrame(effectFrame)});
