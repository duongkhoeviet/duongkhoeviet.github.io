(function(){
var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
/* 1. Bầu trời màu loang, đổi sắc theo vị trí lướt */
var sky=document.createElement('div');sky.id='td-sky';sky.setAttribute('aria-hidden','true');sky.innerHTML='<i></i><i></i><i></i><i></i>';document.body.insertBefore(sky,document.body.firstChild);
var P=[
 ['#FBEAD3','#F5B864','#F0957A','#FAD38E','#E9A04E'],
 ['#FBE3D2','#F09A6E','#F6C460','#F3B79A','#E0784F'],
 ['#FADCCB','#E8826A','#F2B056','#F7CFA0','#C95A45'],
 ['#FBE6CF','#F4A95E','#EC8E7C','#FBD99A','#D9884A'],
 ['#FBEAD3','#F6BF6C','#F09A80','#FAD592','#E8A250']];
function hx(h){return[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]}
var PR=P.map(function(r){return r.map(hx)});
function mix(a,b,t,al){return'rgba('+Math.round(a[0]+(b[0]-a[0])*t)+','+Math.round(a[1]+(b[1]-a[1])*t)+','+Math.round(a[2]+(b[2]-a[2])*t)+','+al+')'}
var ticking=false;
function paint(){ticking=false;var h=document.documentElement.scrollHeight-innerHeight;var p=h>0?Math.min(1,Math.max(0,scrollY/h)):0;var f=p*(PR.length-1),i=Math.min(PR.length-2,Math.floor(f)),t=f-i;t=t*t*(3-2*t);
 var A=PR[i],B=PR[i+1];sky.style.setProperty('--td-base',mix(A[0],B[0],t,1));
 for(var k=1;k<5;k++)sky.style.setProperty('--td-c'+k,mix(A[k],B[k],t,.85));}
addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(paint)}},{passive:true});paint();
/* 2. Tia sáng */
['.hero-mf','.quiz-band','.vision','.mv2-dark','footer'].forEach(function(s){document.querySelectorAll(s).forEach(function(el){var r=document.createElement('span');r.className='td-rays';r.setAttribute('aria-hidden','true');el.insertBefore(r,el.firstChild);if(getComputedStyle(el).position==='static')el.style.position='relative';if(getComputedStyle(el).overflow!=='hidden')el.style.overflow='hidden'})});
/* 3. Thẻ kính nghiêng 3D */
var cards=document.querySelectorAll('.eg,.gkfb-card,.vk-stat,.hv-card,.mf-who,.vq-q,.qz-nudge');
cards.forEach(function(c){c.classList.add('td-tilt');
 c.addEventListener('pointermove',function(e){if(e.pointerType!=='mouse'||RM)return;var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.setProperty('--td-x',x*100+'%');c.style.setProperty('--td-y',y*100+'%');c.style.transform='perspective(900px) rotateX('+((.5-y)*9).toFixed(2)+'deg) rotateY('+((x-.5)*11).toFixed(2)+'deg) translateZ(6px)'});
 c.addEventListener('pointerleave',function(){c.style.transform=''})});
if('IntersectionObserver' in window&&!RM){var io=new IntersectionObserver(function(es){es.forEach(function(x){var c=x.target;if(x.isIntersecting){c.classList.add('td-on');c.style.setProperty('--td-y','0%');setTimeout(function(){c.classList.remove('td-on')},1600)}})},{threshold:.6});cards.forEach(function(c){io.observe(c)})}
/* 4. Đóm lửa và vệt sáng */
if(RM)return;
var cv=document.createElement('canvas');cv.id='td-fire';cv.setAttribute('aria-hidden','true');document.body.appendChild(cv);var ctx=cv.getContext('2d');
var dpr=Math.min(2,devicePixelRatio||1),W,H;function rs(){W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)}rs();addEventListener('resize',rs);
function sprite(c1,c2){var s=document.createElement('canvas');s.width=s.height=64;var g=s.getContext('2d'),gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,245,1)');gr.addColorStop(.18,c1);gr.addColorStop(.45,c2);gr.addColorStop(1,'rgba(255,180,80,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);return s}
var SP=[sprite('rgba(255,214,130,.98)','rgba(240,140,40,.45)'),sprite('rgba(255,170,110,.98)','rgba(220,80,40,.42)'),sprite('rgba(255,236,180,.98)','rgba(245,180,70,.4)')];
var N=W<760?42:75,ps=[];
function mk(init){return{x:Math.random()*W,y:init?Math.random()*H:H+20,vy:-(.4+Math.random()*1.1),vx:(Math.random()-.5)*.25,s:5+Math.random()*15,ph:Math.random()*6.28,w:.6+Math.random()*1.6,sp:SP[(Math.random()*3)|0],a:.35+Math.random()*.6}}
for(var i=0;i<N;i++)ps.push(mk(true));
var st=null;function newStreak(){st={x:Math.random()*W*.8,y:Math.random()*H*.5,vx:6+Math.random()*4,vy:2.2+Math.random()*1.8,l:0}}
var run=true;document.addEventListener('visibilitychange',function(){run=!document.hidden;if(run)requestAnimationFrame(loop)});
var t0=0;function loop(t){if(!run)return;var dt=Math.min(3,(t-t0)/16.7||1);t0=t;ctx.clearRect(0,0,W,H);
 for(var i=0;i<ps.length;i++){var p=ps[i];p.y+=p.vy*dt;p.x+=(p.vx+Math.sin(t/900+p.ph)*.35)*dt;if(p.y<-30){ps[i]=mk(false);continue}
  var tw=.5+.5*Math.sin(t/140*p.w+p.ph)*Math.sin(t/370+p.ph);ctx.globalAlpha=p.a*tw*Math.min(1,(H-p.y)/120);var s=p.s*(.8+tw*.4);ctx.drawImage(p.sp,p.x-s/2,p.y-s/2,s,s)}
 if(!st&&Math.random()<.004)newStreak();
 if(st){st.x+=st.vx*dt;st.y+=st.vy*dt;st.l+=dt;var g=ctx.createLinearGradient(st.x-st.vx*18,st.y-st.vy*18,st.x,st.y);g.addColorStop(0,'rgba(255,226,160,0)');g.addColorStop(1,'rgba(255,240,205,.85)');ctx.globalAlpha=Math.max(0,1-st.l/90);ctx.strokeStyle=g;ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(st.x-st.vx*18,st.y-st.vy*18);ctx.lineTo(st.x,st.y);ctx.stroke();ctx.drawImage(SP[2],st.x-9,st.y-9,18,18);if(st.l>90||st.x>W+50)st=null}
 ctx.globalAlpha=1;requestAnimationFrame(loop)}
requestAnimationFrame(loop);
})();
