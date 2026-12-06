/* DPRO SHOP | Brand Opening R2 | 2026-12-06 */
(()=>{
'use strict';
const brand=document.querySelector('#top .or-brand');
const motion=matchMedia('(prefers-reduced-motion: reduce)'),key='dpro-shop-opening-r1';
if(!brand||motion.matches||document.hidden||document.querySelector('.dpro-open-r2')||!Element.prototype.animate||location.hash||scrollY>20)return;
try{if(sessionStorage.getItem(key))return;}catch(e){return;}
const initial=brand.getBoundingClientRect();if(!initial.width||!initial.height||initial.top<0||initial.top>160)return;
const style=document.createElement('style');
style.textContent=`
.dpro-open-r2{position:fixed;inset:0;z-index:2147483000;isolation:isolate;overflow:hidden;pointer-events:none;color:#fff;font-family:system-ui,sans-serif;box-sizing:border-box;line-height:1.2}
.dpro-open-r2 *{box-sizing:border-box}
.dpro-open-r2 .dr-world{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 43%,#173a30 0%,#0b191d 24%,#05090d 58%,#020406 100%);transition:opacity .58s ease;overflow:hidden}
.dpro-open-r2 .dr-floor{position:absolute;inset:51% -45% -100%;background:linear-gradient(#73c6b21a 1px,transparent 1px),linear-gradient(90deg,#73c6b21a 1px,transparent 1px);background-size:52px 52px;transform:perspective(420px) rotateX(60deg);mask-image:linear-gradient(transparent,#000 38%,transparent 80%)}
.dpro-open-r2 canvas{position:absolute;inset:0;width:100%;height:100%}
.dpro-open-r2 .dr-stage{position:absolute;inset:0;perspective:850px;perspective-origin:50% 45%;transform-style:preserve-3d}
.dpro-open-r2 .dr-ring{position:absolute;left:50%;top:46%;width:min(84vw,720px);aspect-ratio:1;border:1px solid #73e6c34d;border-radius:50%;box-shadow:0 0 26px #43efad20,inset 0 0 28px #3cafdc20;animation:dr2-ring 1.75s both}
.dpro-open-r2 .dr-ring:before,.dpro-open-r2 .dr-ring:after{content:'';position:absolute;border-radius:50%;inset:9%;border:1px dashed #6adeff5c}.dpro-open-r2 .dr-ring:after{inset:20%;border:1px solid #c6ffaf40}
.dpro-open-r2 .dr-panel{--accent:#9af9ad;--edge:#2d8b65;position:absolute;left:50%;top:46%;width:clamp(102px,19vw,236px);height:clamp(86px,13vw,157px);padding:clamp(8px,1.2vw,16px);border-radius:clamp(9px,1.4vw,17px);border:1px solid var(--accent);background:linear-gradient(145deg,#244c46,#0e1a22 58%,#0b131b);color:#f7fff9;box-shadow:0 1px 0 #fff5 inset,2px 2px 0 var(--edge),4px 4px 0 #152e33,7px 7px 0 #0b161d,0 0 38px color-mix(in srgb,var(--accent),transparent 77%);transform-style:preserve-3d;animation:dr2-panel 1.48s cubic-bezier(.18,.75,.25,1) both;overflow:hidden}
.dpro-open-r2 .dr-panel:after{content:'';position:absolute;inset:-45%;background:linear-gradient(115deg,transparent 38%,#e4fff020 48%,transparent 58%);transform:translateX(-65%);animation:dr2-sheen 1.15s .12s both;pointer-events:none}
.dpro-open-r2 .dr-line{--x:clamp(-300px,-30vw,-94px);--y:-30px;--rx:18deg;--ry:32deg;--rz:-8deg;--accent:#a1ffaf;--edge:#327c51}
.dpro-open-r2 .dr-web{--x:clamp(94px,30vw,300px);--y:-30px;--rx:15deg;--ry:-32deg;--rz:8deg;--accent:#8bbcff;--edge:#355ea3;background:linear-gradient(145deg,#263d65,#0c1729 62%,#08111d);animation-delay:.05s}
.dpro-open-r2 .dr-ops{--x:0px;--y:clamp(85px,15vh,156px);--rx:-27deg;--ry:0deg;--rz:0deg;--accent:#9fffe0;--edge:#358e8c;background:linear-gradient(145deg,#234c4d,#0d1b23 62%,#08121a);animation-delay:.10s}
.dpro-open-r2 .dr-panel-head{display:flex;gap:6px;align-items:center;font-size:clamp(10px,1.45vw,20px);font-weight:850;letter-spacing:.035em;white-space:nowrap}
.dpro-open-r2 .dr-panel-head i{width:clamp(5px,.7vw,9px);height:clamp(5px,.7vw,9px);border-radius:50%;background:var(--accent);box-shadow:0 0 12px var(--accent);flex:none}
.dpro-open-r2 .dr-panel-sub{display:block;margin-top:5px;font-size:clamp(7px,.8vw,11px);color:var(--accent);letter-spacing:.12em;white-space:nowrap}
.dpro-open-r2 .dr-ui{margin-top:clamp(8px,1.4vw,16px);display:grid;gap:5px;height:45%;opacity:.9}
.dpro-open-r2 .dr-ui i{display:block;border-radius:3px;background:#91d9c62c;position:relative;border:1px solid #b6e5ef20;min-height:5px}
.dpro-open-r2 .dr-chat i:nth-child(1){width:76%}.dpro-open-r2 .dr-chat i:nth-child(2){width:58%;justify-self:end;background:#94e6a85c}.dpro-open-r2 .dr-chat i:nth-child(3){width:46%;height:7px;background:#86df9f50}
.dpro-open-r2 .dr-browser{grid-template-columns:1fr 1fr;grid-template-rows:7px 1fr}.dpro-open-r2 .dr-browser i:first-child{grid-column:span 2;background:#8cbcff50}.dpro-open-r2 .dr-browser i:nth-child(2){background:linear-gradient(145deg,#558bcab0,#1a3350);height:100%}
.dpro-open-r2 .dr-dash{grid-template-columns:repeat(3,1fr);align-items:end}.dpro-open-r2 .dr-dash i:nth-child(1){height:46%}.dpro-open-r2 .dr-dash i:nth-child(2){height:75%}.dpro-open-r2 .dr-dash i:nth-child(3){height:100%;background:#a0ffcd60}
.dpro-open-r2 .dr-flare{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 46%,#eaffdd80, #96ffd825 11%, transparent 33%);animation:dr2-flare 1.65s both}
.dpro-open-r2 .dr-caption{position:absolute;left:0;right:0;top:calc(50% + clamp(50px,8vw,113px));text-align:center;letter-spacing:.28em;font-size:clamp(9px,1.1vw,13px);font-weight:600;color:#b5f6c4;animation:dr2-caption 1.68s both}
.dpro-open-r2 .dr-caption span{display:block;margin-top:8px;font-size:clamp(9px,1.1vw,12px);letter-spacing:.09em;color:#b4cbd0;font-weight:400}
.dpro-open-r2 .dr-logo{position:absolute!important;left:0!important;top:0!important;margin:0!important;transform-origin:0 0!important;white-space:nowrap;opacity:0;z-index:3;pointer-events:none;max-width:none!important}
.dpro-open-r2 .dr-logo>span{box-shadow:inset 0 1px 1px #d3e9ff,1px 1px #4673c9,2px 2px #315ba9,3px 3px #315ba9,4px 4px #244a90,5px 5px #244a90,6px 6px #18376f,7px 7px #132a55,0 0 13px #8ac2ff40!important;transition:box-shadow .48s}
.dpro-open-r2 .dr-logo strong{color:#f6fbff!important;text-shadow:0 1px #d1e1eb,0 2px #8196a9,0 3px #52677c,0 4px #35475d,0 5px #243346,0 7px 8px #000a;transition:text-shadow .48s}
.dpro-open-r2 .dr-logo small{filter:drop-shadow(0 0 4px #88baff55)}
.dpro-open-r2 .dr-skip{pointer-events:auto;position:absolute;right:max(18px,env(safe-area-inset-right));bottom:max(18px,env(safe-area-inset-bottom));background:#111e22;color:#e0f4eb;border:1px solid #426459;border-radius:999px;min-height:44px;padding:10px 17px;font:inherit;font-size:13px;cursor:pointer;z-index:5;transition:opacity .3s}
.dpro-open-r2.dr-depart .dr-world,.dpro-open-r2.dr-depart .dr-skip{opacity:0;pointer-events:none}.dpro-open-r2.dr-depart .dr-logo>span{box-shadow:var(--dr-original-shadow,none)!important}.dpro-open-r2.dr-depart .dr-logo strong{text-shadow:none;color:var(--dr-original-color,#fff)!important}.dpro-open-r2.dr-depart .dr-logo small{filter:none}
@keyframes dr2-ring{0%{opacity:0;transform:translate(-50%,-50%) rotateX(68deg) rotateZ(-60deg) scale(.66)}24%,64%{opacity:1}100%{opacity:0;transform:translate(-50%,-50%) rotateX(64deg) rotateZ(43deg) scale(1.12)}}
@keyframes dr2-panel{0%{opacity:0;transform:translate(-50%,-50%) translate3d(var(--x),var(--y),-350px) rotateX(48deg) rotateY(var(--ry)) rotateZ(var(--rz)) scale(.5)}24%{opacity:1}46%{opacity:1;transform:translate(-50%,-50%) translate3d(var(--x),var(--y),30px) rotateX(var(--rx)) rotateY(var(--ry)) rotateZ(var(--rz)) scale(1)}67%{opacity:.96}90%,100%{opacity:0;transform:translate(-50%,-50%) translate3d(0,0,75px) rotateX(0deg) rotateY(0deg) rotateZ(0deg) scale(.12)}}
@keyframes dr2-sheen{0%{transform:translateX(-65%)}100%{transform:translateX(65%)}}
@keyframes dr2-flare{0%,50%{opacity:0}71%{opacity:.72}100%{opacity:0}}
@keyframes dr2-caption{0%,63%{opacity:0;transform:translateY(8px)}90%,100%{opacity:1;transform:translateY(0)}}
@media(max-width:520px){.dpro-open-r2 .dr-panel{width:clamp(91px,28vw,130px);height:85px}.dpro-open-r2 .dr-line,.dpro-open-r2 .dr-web{--y:-38px}.dpro-open-r2 .dr-ops{--y:76px}.dpro-open-r2 .dr-floor{background-size:35px 35px}.dpro-open-r2 .dr-caption{letter-spacing:.19em}}
@media(prefers-reduced-motion:reduce){.dpro-open-r2{display:none}}
`;
const el=document.createElement('div');el.className='dpro-open-r2';
el.innerHTML=`<div class="dr-world" aria-hidden="true"><div class="dr-floor"></div><canvas></canvas><div class="dr-stage"><div class="dr-ring"></div><div class="dr-panel dr-line"><div class="dr-panel-head"><i></i>LINE</div><span class="dr-panel-sub">CUSTOMER</span><div class="dr-ui dr-chat"><i></i><i></i><i></i></div></div><div class="dr-panel dr-web"><div class="dr-panel-head"><i></i>WEB</div><span class="dr-panel-sub">ONLINE</span><div class="dr-ui dr-browser"><i></i><i></i><i></i></div></div><div class="dr-panel dr-ops"><div class="dr-panel-head"><i></i>DPRO SYSTEM</div><span class="dr-panel-sub">OPERATION</span><div class="dr-ui dr-dash"><i></i><i></i><i></i></div></div></div><div class="dr-flare"></div><div class="dr-caption">CONNECT EVERYTHING.<span>LINE・WEB・業務を、ひとつに。</span></div></div><button type="button" class="dr-skip">スキップ</button>`;
const logo=brand.cloneNode(true);logo.classList.add('dr-logo');logo.removeAttribute('href');logo.removeAttribute('aria-label');logo.removeAttribute('id');logo.setAttribute('aria-hidden','true');logo.setAttribute('tabindex','-1');el.append(logo);
const skip=el.querySelector('.dr-skip'),previous=brand.style.visibility;let raf=0,timers=[],animation,done=false;
function cleanup(){if(done)return;done=true;timers.forEach(clearTimeout);cancelAnimationFrame(raf);if(animation)animation.cancel();brand.style.visibility=previous;el.remove();style.remove();window.removeEventListener('keydown',onKey,true);window.removeEventListener('pointerdown',onPointer,true);window.removeEventListener('resize',cleanup);window.removeEventListener('scroll',cleanup);window.removeEventListener('pagehide',cleanup);document.removeEventListener('visibilitychange',onVisibility);document.removeEventListener('focusin',onFocus);motion.removeEventListener('change',cleanup)}
function onKey(e){if(e.key==='Escape'||e.key==='Tab')cleanup()}
function onPointer(e){if(!el.contains(e.target))cleanup()}
function onVisibility(){if(document.hidden)cleanup()}
function onFocus(e){if(!el.contains(e.target))cleanup()}
try{
 const mark=brand.querySelector('span'),word=brand.querySelector('strong');if(mark)logo.style.setProperty('--dr-original-shadow',getComputedStyle(mark).boxShadow);if(word)logo.style.setProperty('--dr-original-color',getComputedStyle(word).color);
 document.head.append(style);document.body.append(el);
 const w=innerWidth,h=innerHeight,lw=logo.offsetWidth,lh=logo.offsetHeight;if(!lw||!lh)throw Error('logo geometry unavailable');
 const big=Math.min(4.6,Math.max(1,Math.min((w-38)/lw,(h-90)/lh)));
 const center=(s)=>`translate(${(w-lw*s)/2}px,${(h-lh*s)/2}px) scale(${s})`;
 brand.style.visibility='hidden';sessionStorage.setItem(key,'1');
 animation=logo.animate([{opacity:0,transform:center(big*.64)+' perspective(900px) rotateY(-40deg) rotateX(12deg)'},{opacity:1,offset:.36,transform:center(big*.88)+' perspective(900px) rotateY(10deg)'},{opacity:1,transform:center(big)}],{duration:660,delay:1000,fill:'both',easing:'cubic-bezier(.17,.78,.2,1)'});
 const canvas=el.querySelector('canvas'),ctx=canvas.getContext('2d');if(ctx){const dpr=Math.min(devicePixelRatio||1,2);canvas.width=w*dpr;canvas.height=h*dpr;ctx.scale(dpr,dpr);const start=performance.now(),cx=w/2,cy=h*.46,rad=Math.min(w*.30,300),n=w<520?42:76;function draw(now){const t=(now-start)/1000;if(t>1.83||done)return;ctx.clearRect(0,0,w,h);const a=Math.min(1,t/.24)*Math.max(0,1-Math.max(0,t-1.16)/.56);ctx.lineCap='round';for(let i=0;i<n;i++){const th=i*2.39996+t*.85,r=Math.max(0,1-t/1.48)*Math.max(w,h)*(.15+(i%17)/24),x=cx+Math.cos(th)*r,y=cy+Math.sin(th)*r*.56;ctx.strokeStyle=`rgba(${i%3===0?'103,160,255':'143,255,184'},${a*(.14+(i%7)*.07)})`;ctx.lineWidth=.7+(i%4)*.35;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(th)*Math.min(42,r*.34),y+Math.sin(th)*Math.min(29,r*.23));ctx.stroke()}
 for(let j=0;j<3;j++){const sx=cx+(j===0?-rad:j===1?rad:0),sy=cy+(j===2?Math.min(h*.15,156):-30),c=j===1?'122,178,255':'153,255,194';ctx.strokeStyle=`rgba(${c},${a*.24})`;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(sx,sy);ctx.quadraticCurveTo((sx+cx)/2,sy+(j===2?12:45),cx,cy);ctx.stroke();for(let k=0;k<4;k++){const u=(t*1.25+k*.23)%1,v=1-u,px=v*v*sx+2*v*u*(sx+cx)/2+u*u*cx,py=v*v*sy+2*v*u*(sy+(j===2?12:45))+u*u*cy;ctx.fillStyle=`rgba(${c},${a*.75})`;ctx.beginPath();ctx.arc(px,py,1.5+(k%2),0,Math.PI*2);ctx.fill()}}
 raf=requestAnimationFrame(draw)}raf=requestAnimationFrame(draw)}
 function depart(){if(done)return;const r=brand.getBoundingClientRect();if(!r.width||!r.height){cleanup();return}animation.cancel();el.classList.add('dr-depart');animation=logo.animate([{opacity:1,transform:center(big)},{opacity:1,transform:`translate(${r.left}px,${r.top}px) scale(${r.width/lw},${r.height/lh})`}],{duration:620,fill:'both',easing:'cubic-bezier(.22,.75,.2,1)'});animation.onfinish=cleanup}
 skip.addEventListener('click',cleanup);window.addEventListener('keydown',onKey,true);window.addEventListener('pointerdown',onPointer,true);window.addEventListener('resize',cleanup);window.addEventListener('scroll',cleanup,{passive:true});window.addEventListener('pagehide',cleanup);document.addEventListener('visibilitychange',onVisibility);document.addEventListener('focusin',onFocus);motion.addEventListener('change',cleanup);timers.push(setTimeout(depart,1840),setTimeout(cleanup,2650));
}catch(e){cleanup()}
})();
