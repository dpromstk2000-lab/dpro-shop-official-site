/* DPRO SHOP | Brand Opening R1 | 2026-12-06 */
(()=>{
'use strict';
const brand=document.querySelector('#top .or-brand'),motion=matchMedia('(prefers-reduced-motion: reduce)'),key='dpro-shop-opening-r1';
if(!brand||motion.matches||document.visibilityState==='hidden'||document.querySelector('.dpro-open-r1')||!Element.prototype.animate)return;
if(location.hash||scrollY>20)return;
try{if(sessionStorage.getItem(key))return;}catch(e){return;}
const target=brand.getBoundingClientRect();if(!target.width||!target.height)return;
const css=`
.dpro-open-r1{position:fixed;inset:0;z-index:2147483000;isolation:isolate;overflow:hidden;pointer-events:none;color:#fff;font-family:system-ui,sans-serif}
.dpro-open-r1 .dr-bg{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 47%,#122b24 0,#071211 39%,#030607 78%);transition:opacity .55s}
.dpro-open-r1 canvas{position:absolute;inset:0;width:100%;height:100%}
.dpro-open-r1 .dr-grid{position:absolute;inset:48% -35% -75%;background:linear-gradient(#67d4a61c 1px,transparent 1px),linear-gradient(90deg,#67d4a61c 1px,transparent 1px);background-size:58px 58px;transform:perspective(350px) rotateX(56deg);mask-image:linear-gradient(transparent,#000);opacity:.65}
.dpro-open-r1 .dr-stage{position:absolute;inset:0;perspective:900px;display:grid;place-items:center}
.dpro-open-r1 .dr-orbit{position:absolute;width:min(76vw,620px);aspect-ratio:1;border:1px solid #68e6cb32;border-radius:50%;box-shadow:0 0 24px #42dab617,inset 0 0 24px #42dab617;animation:dr-orb 1.45s both}
.dpro-open-r1 .dr-orbit:before,.dpro-open-r1 .dr-orbit:after{content:'';position:absolute;inset:18%;border:1px dashed #8af1bb66;border-radius:50%}.dpro-open-r1 .dr-orbit:after{inset:-12%;border:1px solid #5794ff38}
.dpro-open-r1 .dr-shard{position:absolute;left:50%;top:50%;width:clamp(74px,13vw,142px);height:clamp(48px,8vw,84px);display:grid;place-items:center;border:1px solid #70d9ab99;background:linear-gradient(140deg,#1c5044e8,#101d21e8);border-radius:12px;color:#9cf8b9;font-size:clamp(13px,2vw,23px);font-weight:850;letter-spacing:.08em;box-shadow:0 0 35px #24e38b24,6px 7px 0 #071e1b,7px 8px 0 #359b7577;animation:dr-shard 1.25s cubic-bezier(.25,.8,.25,1) both}
.dpro-open-r1 .dr-line{--x:max(-31vw,-270px);--y:-85px;--r:-35deg}.dpro-open-r1 .dr-web{--x:min(31vw,270px);--y:-100px;--r:35deg;color:#a5c9ff;border-color:#7fa8f6;background:linear-gradient(145deg,#25456d,#101a2b);box-shadow:0 0 35px #2474e340,6px 7px 0 #101d31,7px 8px 0 #537fce88}.dpro-open-r1 .dr-ops{--x:0px;--y:145px;--r:10deg;animation-delay:.12s}
.dpro-open-r1 .dr-logo{position:absolute!important;left:0!important;top:0!important;margin:0!important;transform-origin:0 0!important;white-space:nowrap;opacity:0;z-index:3;pointer-events:none}.dpro-open-r1 .dr-logo>span{box-shadow:inset 0 1px 1px #c5dfff,1px 1px #244f9d,2px 2px #244f9d,3px 3px #244f9d,4px 4px #183a77,5px 5px #183a77,6px 6px #183a77!important}.dpro-open-r1 .dr-logo strong{text-shadow:0 1px #9badb9,0 2px #617d8f,0 3px #344d60,0 5px 7px #000b}
.dpro-open-r1 .dr-caption{position:absolute;left:0;right:0;top:calc(50% + clamp(78px,12vw,125px));text-align:center;letter-spacing:.35em;font-size:clamp(9px,1.4vw,13px);color:#9cf8b9;animation:dr-caption 1.5s both}
.dpro-open-r1 .dr-skip{pointer-events:auto;position:absolute;right:18px;bottom:max(18px,env(safe-area-inset-bottom));background:#091711;color:#d2e4d9;border:1px solid #345045;border-radius:8px;padding:10px 16px;font:inherit;font-size:13px;cursor:pointer;z-index:5}
.dpro-open-r1 .dr-flare{position:absolute;inset:0;background:radial-gradient(ellipse at center,#b5ffe649,transparent 25%);animation:dr-flare 1.4s both}
.dpro-open-r1.dr-depart .dr-bg,.dpro-open-r1.dr-depart canvas,.dpro-open-r1.dr-depart .dr-stage,.dpro-open-r1.dr-depart .dr-grid,.dpro-open-r1.dr-depart .dr-caption,.dpro-open-r1.dr-depart .dr-skip{opacity:0;transition:opacity .5s;pointer-events:none}.dpro-open-r1.dr-depart .dr-logo>span{box-shadow:none!important}.dpro-open-r1.dr-depart .dr-logo strong{text-shadow:none}
@keyframes dr-orb{0%{opacity:0;transform:rotateX(75deg) rotateZ(-95deg) scale(.55)}45%{opacity:1}100%{opacity:0;transform:rotateX(66deg) rotateZ(55deg) scale(1.1)}}@keyframes dr-shard{0%{opacity:0;transform:translate(-50%,-50%) translate3d(var(--x),var(--y),-350px) rotateY(var(--r)) scale(.5)}35%{opacity:1;transform:translate(-50%,-50%) translate3d(var(--x),var(--y),45px) rotateY(var(--r))}85%,100%{opacity:0;transform:translate(-50%,-50%) scale(.1)}}@keyframes dr-caption{0%,45%{opacity:0;transform:translateY(10px)}85%,100%{opacity:1;transform:translateY(0)}}@keyframes dr-flare{0%,48%{opacity:0}68%{opacity:.7}100%{opacity:0}}
@media(max-width:650px){.dpro-open-r1 .dr-caption{letter-spacing:.2em}.dpro-open-r1 .dr-grid{background-size:35px 35px}}@media(prefers-reduced-motion:reduce){.dpro-open-r1{display:none}}
`;
const el=document.createElement('div'),style=document.createElement('style');style.textContent=css;el.className='dpro-open-r1';el.innerHTML='<div class="dr-bg" aria-hidden="true"></div><canvas aria-hidden="true"></canvas><div class="dr-grid" aria-hidden="true"></div><div class="dr-stage" aria-hidden="true"><div class="dr-orbit"></div><div class="dr-shard dr-line">LINE</div><div class="dr-shard dr-web">WEB</div><div class="dr-shard dr-ops">DPRO SYSTEM</div><div class="dr-flare"></div></div><div class="dr-caption" aria-hidden="true">CONNECT EVERYTHING.</div><button type="button" class="dr-skip">スキップ</button>';
const logo=brand.cloneNode(true);logo.classList.add('dr-logo');logo.removeAttribute('href');logo.removeAttribute('aria-label');logo.setAttribute('aria-hidden','true');logo.setAttribute('tabindex','-1');el.append(logo);
let raf=0,timers=[],animation,done=false;const previous=brand.style.visibility;const skip=el.querySelector('.dr-skip');
function cleanup(){if(done)return;done=true;timers.forEach(clearTimeout);cancelAnimationFrame(raf);if(animation)animation.cancel();brand.style.visibility=previous;el.remove();style.remove();window.removeEventListener('keydown',onKey,true);window.removeEventListener('pointerdown',onPointer,true);window.removeEventListener('resize',cleanup);window.removeEventListener('scroll',cleanup);window.removeEventListener('pagehide',cleanup);document.removeEventListener('visibilitychange',onVisibility);document.removeEventListener('focusin',onFocus);motion.removeEventListener('change',cleanup)}
function onKey(e){if(e.key==='Escape'||e.key==='Tab')cleanup()}
function onPointer(e){if(!el.contains(e.target))cleanup()}
function onVisibility(){if(document.hidden)cleanup()}
function onFocus(e){if(!el.contains(e.target))cleanup()}
try{
 document.head.append(style);document.body.append(el);
 // Copy the actual header geometry (rather than guessing a logo position).
 const w=innerWidth,h=innerHeight,lw=logo.offsetWidth,lh=logo.offsetHeight;
 if(!lw||!lh)throw new Error('logo geometry unavailable');
 const big=Math.min(4,Math.max(1,Math.min((w-34)/lw,(h-80)/lh)));
 const center=(s)=>`translate(${(w-lw*s)/2}px,${(h-lh*s)/2}px) scale(${s})`;
 brand.style.visibility='hidden';sessionStorage.setItem(key,'1');
 animation=logo.animate([{opacity:0,transform:center(big*.6)+' perspective(700px) rotateY(-52deg)'},{opacity:1,offset:.3},{opacity:1,transform:center(big)}],{duration:850,delay:580,fill:'both',easing:'cubic-bezier(.18,.8,.2,1)'});
 const canvas=el.querySelector('canvas'),ctx=canvas.getContext('2d'),dpr=Math.min(devicePixelRatio||1,2);if(ctx){canvas.width=w*dpr;canvas.height=h*dpr;ctx.scale(dpr,dpr);const start=performance.now();const particles=Array.from({length:75},(_,i)=>({a:i*2.39996,r:.3+(i%13)/14,phase:(i%11)/11,color:i%3===0?'80,148,255':'125,250,169'}));function draw(now){const t=(now-start)/1000;if(t>1.8||done)return;ctx.clearRect(0,0,w,h);for(const q of particles){const k=Math.max(.015,1-t/1.42),r=Math.max(w,h)*q.r*k*.78,theta=q.a+t*.7,x=w/2+Math.cos(theta)*r,y=h/2+Math.sin(theta)*r*.65;const opacity=Math.sin(Math.PI*Math.min(1,(t+.08)/1.65))*(.25+q.phase*.65);ctx.strokeStyle=`rgba(${q.color},${opacity})`;ctx.lineWidth=q.phase*1.4+.5;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(theta)*Math.min(r*.45,65),y+Math.sin(theta)*Math.min(r*.3,45));ctx.stroke()}raf=requestAnimationFrame(draw)}raf=requestAnimationFrame(draw)}
 function depart(){if(done)return;const r=brand.getBoundingClientRect();if(!r.width||!r.height){cleanup();return}animation.cancel();el.classList.add('dr-depart');animation=logo.animate([{opacity:1,transform:center(big)},{opacity:1,transform:`translate(${r.left}px,${r.top}px) scale(${r.width/lw},${r.height/lh})`}],{duration:620,fill:'both',easing:'cubic-bezier(.22,.75,.2,1)'});animation.onfinish=cleanup}
 skip.addEventListener('click',cleanup);window.addEventListener('keydown',onKey,true);window.addEventListener('pointerdown',onPointer,true);window.addEventListener('resize',cleanup);window.addEventListener('scroll',cleanup,{passive:true});window.addEventListener('pagehide',cleanup);document.addEventListener('visibilitychange',onVisibility);document.addEventListener('focusin',onFocus);motion.addEventListener('change',cleanup);timers.push(setTimeout(depart,1800),setTimeout(cleanup,2650));
}catch(e){cleanup()}
})();
