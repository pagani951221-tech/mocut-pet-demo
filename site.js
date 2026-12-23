// 剪毛：看得到就播一次；左右拖，剪刀跟著手指走（影片是 Blender 算好的，位置公式和 fur.py 一樣）
const F=$('#film'),V=clip('m/cut'),hint=$('#hint');let done=0,drag=null,raf=0,cur=0,tgt=0;V.setAttribute('aria-hidden','true');
const xAt=t=>{const u=(t-.5)/.235,p=u-.8*Math.sin(2*Math.PI*u)/(2*Math.PI),a=(80-160*p/6)*Math.PI/180;return .5+2.3611*8.35*Math.sin(a)/(113-8.35*Math.cos(a))},T0=.5,T1=1.91,XS=Array.from({length:86},(_,i)=>[T0+i/60,xAt(T0+i/60)]);
const tAt=x=>{const a=XS[0][1],b=XS[84][1];if(x>=a)return Math.max(.12,T0-(x-a)*2.4);if(x<=b)return Math.min(3.17,T1+(b-x)*5);let i=XS.findIndex(q=>q[1]<x);const p=XS[i-1],q=XS[i];return p[0]+(q[0]-p[0])*(p[1]-x)/(p[1]-q[1])};
const fx=e=>{const c=cover(F,SM?.96:1.6),r=F.getBoundingClientRect(),x=(e.clientX-r.left-c.x)/c.W;return SM?.2+x*.6:x};
const end=()=>{F.classList.remove('live');hint.classList.add('on')};
if(RM){V.poster='m/end'+SM+'.webp';hint.textContent='左右拖剪刀，可以自己剪'}F.append(V);
seen(F,on=>{if(!on)return V.pause();load(V);if(RM)return end();if(!done&&!drag)play(V)});V.addEventListener('ended',()=>{done=1;end()});
const step=()=>{cur+=(tgt-cur)*.32;if(!V.seeking&&V.readyState>1)V.currentTime=cur;raf=drag||Math.abs(tgt-cur)>.01?requestAnimationFrame(step):0;if(!raf)rel()};
const rel=()=>{done=1;if(RM){V.currentTime=3.18}else if(cur>.45)play(V)};
F.addEventListener('pointerdown',e=>{if(e.button)return;drag={x:e.clientX,m:0}});
addEventListener('pointermove',e=>{if(!drag)return;if(!drag.m){if(Math.abs(e.clientX-drag.x)<6)return;drag.m=1;load(V);V.pause();cur=V.currentTime;hint.classList.remove('on')}tgt=tAt(fx(e));if(!raf)raf=requestAnimationFrame(step)});
const again=()=>{hint.classList.remove('on');load(V);V.currentTime=0;play(V)};$('#again')?.addEventListener('click',again);
const up=()=>{if(!drag)return;const m=drag.m;drag=null;if(!m&&!RM)again()};addEventListener('pointerup',up);addEventListener('pointercancel',()=>{drag=null});

// 剪好的尾巴：捲到就搖幾下，點一下再搖
const W=$('#wag'),G=clip('m/wag');let c=0;W.append(G);const wag=()=>{if(RM)return;c=0;load(G);G.currentTime=0;play(G)};G.addEventListener('ended',()=>{if(++c<3)play(G)});seen(W,on=>on?wag():G.pause(),'-25% 0px');W.addEventListener('click',wag);

// 價格：點名字，下面打開選項
const P=[["吉娃娃",400,800,0],["博美",400,800,0],["馬爾濟斯",400,800,0],["臘腸",400,800,0],["巴哥",400,800,0],["約克夏",400,800,0],["貴賓",450,900,400],["法鬥",450,900,400],["傑克羅素",450,900,400],["柴犬",500,1000,0],["狐狸犬",500,1000,0],["雪納瑞",500,1000,0],["比熊",550,1100,500],["柯基",550,1100,500],["喜樂蒂",550,1100,500],["邊境牧羊犬",650,1300,0],["黃金獵犬",850,1700,0],["拉布拉多",850,1700,0],["哈士奇",1250,2500,0],["短毛貓",700,0,0],["長毛貓",800,0,0]],X=[['毛長超過一個排梳',50],['貴賓臉',50,1],['貴賓腳',100,1],['腳柱',300,1],['腳球',200,1]],nf=v=>v.toLocaleString('en-US');
const pk=document.createElement('li');pk.className='pk';pk.innerHTML=`<form><div><div class="sg" role="radiogroup" aria-label="項目"></div><div class="xs"></div></div><div class="sum"><p class="t" role="status"></p><p id="slip"></p><div class="cta2"><button type="button" class="btn o" id="copy">複製訊息</button><a class="btn" href="https://line.me/R/ti/p/@245fgain" target="_blank" rel="noopener">加 LINE</a></div><p id="ok" role="status"></p></div></form>`;
let pet=P[6],svc='洗＋剪';const ON=new Set();
const calc=()=>{const cut=svc=='洗＋剪'&&pet[2],xs=X.filter((x,i)=>ON.has(i)&&(!x[2]||cut)&&pet[2]);return{cut,xs,t:(cut?pet[2]:pet[1])+xs.reduce((a,x)=>a+x[1],0)}};
const paint=()=>{const c=calc();$('.sg',pk).innerHTML=[['洗一洗',pet[1]],['洗＋剪',pet[2]]].filter(s=>s[1]).map(s=>`<label><input type="radio" name="s" value="${s[0]}"${(c.cut?'洗＋剪':'洗一洗')==s[0]?' checked':''}>${s[0]} ${nf(s[1])}</label>`).join('');
  $('.xs',pk).innerHTML=pet[2]?X.map((x,i)=>x[2]&&!c.cut?'':`<label><input type="checkbox" value="${i}"${ON.has(i)?' checked':''}>${x[0]} +${x[1]}</label>`).join(''):''};
const put=b=>{const y=b.getBoundingClientRect().top;$$('.b button').forEach(o=>o.setAttribute('aria-pressed',o==b));pet=P.find(p=>p[0]==b.dataset.b);const row=b.closest('li');if(row.nextElementSibling!=pk)row.after(pk);paint();re();const d=b.getBoundingClientRect().top-y;if(Math.abs(d)>1)window.lenis?lenis.scrollTo(scrollY+d,{immediate:true}):scrollBy(0,d)};
$('.list').insertBefore(pk,$$('.list>li')[3]);paint();
const re=slip(()=>{const c=calc();$('.t',pk).innerHTML=`${nf(c.t)}<small>元起</small>`;$('#ok').textContent='';return`想預約${pet[0]}，${c.cut?'洗＋剪':'洗一洗'}${c.xs.length?'，加'+c.xs.map(x=>x[0]).join('、').replace('加毛長','毛長'):''}。網站算 ${nf(c.t)} 元起。\n想約的日期和時間：`});
$('.list').addEventListener('click',e=>{const b=e.target.closest('.b button');if(b)put(b)});$$('.b button').find(b=>b.dataset.b=='貴賓').setAttribute('aria-pressed','true');
pk.addEventListener('change',e=>{const i=e.target;if(i.type=='radio')svc=i.value;else i.checked?ON.add(+i.value):ON.delete(+i.value);const f=i.type+i.value;paint();$$('input',pk).find(o=>o.type+o.value==f)?.focus({preventScroll:true});re()});pk.firstChild.addEventListener('submit',e=>e.preventDefault());
