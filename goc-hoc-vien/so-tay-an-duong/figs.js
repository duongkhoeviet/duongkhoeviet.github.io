/* Hình minh họa cho Sổ tay An Dưỡng.
   - Hình cơ thể: dùng lại ảnh 3D của Bản đồ cơ thể, làm nổi cơ quan liên quan.
   - Sơ đồ: vẽ lại mới theo ý của tài liệu "Thấu hiểu sức khỏe" (không dùng lại ảnh gốc). */
(function(){
const IMG='../ban-do-co-the/img/co-the-3d.jpg';
const SH={
 phoi:'M240 232C200 245 172 300 166 360C162 410 168 455 178 478C220 470 270 462 302 455C306 410 300 330 290 270C282 245 262 230 240 232Z M468 232C510 242 542 300 550 360C556 420 552 460 546 482C500 472 450 462 420 455C428 420 430 330 432 280C440 250 452 232 468 232Z',
 tim:'M345 310C380 300 420 320 435 360C448 400 430 440 395 458C370 468 340 455 325 425C312 395 312 340 345 310Z',
 gan:'M160 505C200 478 300 470 400 478C410 500 400 520 380 530C340 540 300 560 270 590C245 620 215 645 180 650C160 620 150 560 160 505Z',
 mat:'M262 565C280 567 288 585 284 605C280 622 266 630 254 626C240 620 240 600 245 585C249 572 254 565 262 565Z',
 daday:'M400 478C430 470 470 480 495 505C515 530 515 570 490 595C460 618 400 622 350 612C325 606 312 592 320 578C340 574 370 580 400 575C430 568 440 545 432 520C425 505 408 498 400 478Z',
 ty:'M532 520C548 528 555 560 550 585C545 605 530 610 520 600C510 585 510 545 518 528C522 520 528 518 532 520Z',
 ruotnon:'M285 740C340 730 450 730 510 745C525 800 525 880 505 930C470 955 400 960 340 950C300 935 280 880 280 820C280 790 280 760 285 740Z',
 ruotgia:'M200 700C260 680 480 680 560 700L575 960C560 985 520 980 500 960L470 965C420 975 370 990 335 975L270 970C230 965 205 950 200 920Z M285 740C340 730 450 730 510 745C525 800 525 880 505 930C470 955 400 960 340 950C300 935 280 880 280 820C280 790 280 760 285 740Z',
 than:'M232 627C250 627 258 648 257 668C256 690 246 704 232 704C216 704 207 688 207 666C207 645 216 627 232 627Z M490 626C507 626 515 646 514 666C513 688 503 702 490 702C474 702 465 686 465 664C465 643 474 626 490 626Z',
 bangquang:'M380 1004C408 1004 428 1018 428 1034C428 1052 408 1064 380 1064C352 1064 332 1052 332 1034C332 1018 352 1004 380 1004Z'
};
let N=0;
const F='font-family="Be Vietnam Pro,system-ui,sans-serif"', P='font-family="Playfair Display,Georgia,serif"';

/* Hình cơ thể: vb=[x,y,w,h]; o=[[id,màu]]; band={y0,y1,c}; ring=[x,y,r]; water=y bắt đầu */
function body(f){
 const id='b'+(++N),[x,y,w,h]=f.vb;
 const paths=f.o.map(([k,c])=>`<path d="${SH[k]}" fill="${c}" fill-opacity=".28" stroke="${c}" stroke-width="5" fill-rule="evenodd" class="org" filter="url(#${id}g)"/>`).join('');
 const hole=f.o.map(([k])=>`<path d="${SH[k]}" fill="#000" fill-rule="evenodd"/>`).join('');
 return `<figure class="fig body"><div class="bwrap"><svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="${x} ${y} ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${f.alt}">
 <defs><filter id="${id}g" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 <mask id="${id}m"><rect x="0" y="0" width="720" height="1279" fill="#fff"/>${hole}</mask>
 <linearGradient id="${id}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9ED9C6" stop-opacity=".55"/><stop offset="1" stop-color="#2F7A68" stop-opacity=".35"/></linearGradient></defs>
 <image href="${IMG}" xlink:href="${IMG}" x="0" y="0" width="720" height="1279" preserveAspectRatio="none"/>
 <rect width="720" height="1279" fill="#FAF7F2" opacity=".42" mask="url(#${id}m)"/>
 ${f.band?`<rect x="0" y="${f.band.y0}" width="720" height="${f.band.y1-f.band.y0}" fill="${f.band.c}" opacity=".13"/><line x1="0" x2="720" y1="${f.band.y0}" y2="${f.band.y0}" stroke="${f.band.c}" stroke-width="3" stroke-dasharray="10 8" opacity=".7"/><line x1="0" x2="720" y1="${f.band.y1}" y2="${f.band.y1}" stroke="${f.band.c}" stroke-width="3" stroke-dasharray="10 8" opacity=".7"/>`:''}
 ${f.water?`<g class="water"><path d="M0 ${f.water} Q90 ${f.water-18} 180 ${f.water} T360 ${f.water} T540 ${f.water} T720 ${f.water} V1279 H0Z" fill="url(#${id}w)"/></g>`:''}
 ${paths}
 ${f.ring?`<circle cx="${f.ring[0]}" cy="${f.ring[1]}" r="${f.ring[2]}" fill="none" stroke="#B07A3E" stroke-width="5" stroke-dasharray="14 10" class="ring"/>`:''}
 </svg></div>
 <figcaption><b>${f.title}</b><ul class="lg">${f.legend.map(([c,t,s])=>`<li><i style="--c:${c}" class="${s||''}"></i>${t}</li>`).join('')}</ul>${f.note?`<small>${f.note}</small>`:''}</figcaption></figure>`;
}
/* Sơ đồ vẽ lại */
function draw(title,svg,note){return `<figure class="fig draw">${svg}<figcaption><b>${title}</b>${note?`<small>${note}</small>`:''}</figcaption></figure>`}
const arrow=id=>`<defs><marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#B07A3E"/></marker></defs>`;
function pill(x,y,t,c,w){w=w||150;return `<g><rect x="${x-w/2}" y="${y-22}" width="${w}" height="44" rx="22" fill="#fff" stroke="${c}" stroke-width="2.5"/><text x="${x}" y="${y+7}" text-anchor="middle" ${F} font-size="19" font-weight="600" fill="${c}">${t}</text></g>`}
function ladder(id,cols,h){
 const a='a'+id;let s=`<svg viewBox="0 0 600 ${h}" class="dg">${arrow(a)}`;
 cols.forEach((c,i)=>{const x=100+i*200,n=c.steps.length,gap=(h-150)/(n-1);
  s+=`<text x="${x}" y="40" text-anchor="middle" ${P} font-size="26" font-weight="700" fill="${c.c}">${c.top}</text>`;
  c.steps.forEach((t,j)=>{const y=h-50-j*gap;s+=pill(x,y,t,c.c,j===n-1||j===0?160:150);
   if(j<n-1)s+=`<line x1="${x}" y1="${y-24}" x2="${x}" y2="${y-gap+26}" stroke="#B07A3E" stroke-width="2.5" marker-end="url(#${a})"/>`});});
 return s+'</svg>'}

function table(top,sub,L){
  let s=`<svg viewBox="0 0 600 400" class="dg"><defs><linearGradient id="tbg${++N}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C08A55"/><stop offset="1" stop-color="#8A5A2B"/></linearGradient></defs>
  <rect x="40" y="70" width="520" height="40" rx="12" fill="url(#tbg${N})"/><rect x="40" y="70" width="520" height="10" rx="5" fill="#fff" opacity=".22"/>
  <text x="300" y="50" text-anchor="middle" ${P} font-size="25" font-weight="700" fill="#5E140D">${top}</text>
  <text x="300" y="97" text-anchor="middle" ${F} font-size="16" font-weight="600" fill="#FFF4E4">${sub}</text>`;
  L.forEach(([t,u,c,e],i)=>{const x=105+i*130;s+=`<rect x="${x-13}" y="110" width="26" height="150" rx="6" fill="${c}" class="leg" style="animation-delay:${i*.15}s"/>
   <circle cx="${x}" cy="300" r="40" fill="#fff" stroke="${c}" stroke-width="3"/><text x="${x}" y="311" text-anchor="middle" font-size="30">${e}</text>
   <text x="${x}" y="364" text-anchor="middle" ${F} font-size="18" font-weight="700" fill="${c}">${t}</text><text x="${x}" y="388" text-anchor="middle" ${F} font-size="15" fill="#6b5a52">${u}</text>`});
  return s+'</svg>'}
const NS=[['Xanh','#4E9A4A','#fff','rau cải, rau ngót, rau má','Can','gan','Mộc'],['Đỏ','#C8413A','#fff','cà chua, gấc, đậu đỏ','Tâm','tim','Hỏa'],['Vàng','#E3A72F','#fff','bí đỏ, khoai lang, bắp','Tỳ','lá lách','Thổ'],['Trắng','#F4F0E6','#5E140D','củ cải, hạt sen, đậu phụ','Phế','phổi','Kim'],['Đen, tím','#3B2E4A','#fff','đậu đen, mè đen, nấm mèo','Thận','thận','Thủy']];
function nguSac(){const a='ans'+(++N);let s=`<svg viewBox="0 0 600 430" class="dg">${arrow(a)}
 <text x="95" y="28" text-anchor="middle" ${F} font-size="14" font-weight="700" letter-spacing="2" fill="${Y}">MÀU MÓN ĂN</text>
 <text x="490" y="28" text-anchor="middle" ${F} font-size="14" font-weight="700" letter-spacing="2" fill="${Y}">TẠNG ĐƯỢC NUÔI</text>`;
 NS.forEach(([c,f,tc,food,t,v,h],i)=>{const y=78+i*78;
  s+=`<g class="nsrow" style="animation-delay:${i*.12}s"><circle cx="48" cy="${y}" r="30" fill="${f}" stroke="#d8cbb8" stroke-width="${c==='Trắng'?2:0}"/><text x="48" y="${y+5}" text-anchor="middle" ${F} font-size="${c.length>5?12.5:14.5}" font-weight="700" fill="${tc}">${c}</text>
  <text x="88" y="${y+6}" ${F} font-size="16.5" fill="#3a2a24">${food}</text>
  <line x1="300" y1="${y}" x2="378" y2="${y}" stroke="${c==='Trắng'?'#B9B2A6':f}" stroke-width="3" marker-end="url(#${a})"/>
  <rect x="388" y="${y-27}" width="204" height="54" rx="27" fill="#fff" stroke="${c==='Trắng'?'#B9B2A6':f}" stroke-width="2.5"/>
  <text x="490" y="${y-2}" text-anchor="middle" ${P} font-size="19" font-weight="700" fill="#5E140D">${t} <tspan ${F} font-size="14" font-weight="400" fill="#6b5a52">(${v})</tspan></text>
  <text x="490" y="${y+18}" text-anchor="middle" ${F} font-size="13.5" font-weight="700" fill="${c==='Trắng'?'#8a8172':f}">hành ${h}</text></g>`});
 return s+'</svg>'}
const W='#A3271C',G='#2F7A68',Y='#B07A3E',D='#5E140D';
const FIGS={
'nen-tang':[draw('4 chân bàn dưỡng khỏe mỗi ngày',table('Dưỡng khỏe mỗi ngày','triết lý Dưỡng Khỏe Việt',[['Tinh thần','lạc quan','#A3271C','😊'],['Vận động','hợp lý','#2F7A68','🚶‍♀️'],['Ngủ, nghỉ','đủ giấc','#5B6FA8','🌙'],['Dinh dưỡng','cân bằng','#B07A3E','🍲']]),'Thiếu một chân thì bàn chênh. Mỗi ngày tự hỏi: hôm nay mình đã đủ 4 chân chưa?'),
 draw('Cơ bản – Nền tảng',ladder('nt',[
  {top:'Ngôi nhà',c:D,steps:['Viên gạch','Bức tường','Căn phòng','Nhiều tầng','Ngôi nhà']},
  {top:'Đất nước',c:W,steps:['Gia đình','Khu phố','Phường, xã','Tỉnh, thành','Đất nước']},
  {top:'Cơ thể',c:G,steps:['Tế bào','Mô','Cơ quan','Hệ cơ quan','Cơ thể']}],430),
  'Cái lớn nào cũng xây từ viên nhỏ nhất. Chăm từng tế bào mỗi ngày là đang chăm cả cơ thể.')],

'tu-phuc-hoi':[draw('Vòng tự phục hồi',(()=>{const a='atp';const pts=[[300,70,'Cơ thể báo hiệu','mệt, sốt, tiêu chảy',W],[505,210,'Lắng nghe','nghỉ, đủ nước, ăn nhẹ',Y],[300,350,'Giảm chết · tăng sinh','tế bào được sửa chữa',G],[95,210,'Cân bằng','khỏe lại, cần thời gian',D]];
  let s=`<svg viewBox="0 0 600 420" class="dg">${arrow(a)}<circle cx="300" cy="210" r="140" fill="none" stroke="#CDEFE3" stroke-width="16"/>`;
  [[370,85,480,150],[490,270,380,340],[225,340,115,270],[110,150,225,85]].forEach(([x1,y1,x2,y2])=>s+=`<path d="M${x1} ${y1}Q${(x1+x2)/2+(y2-y1)*.25} ${(y1+y2)/2-(x2-x1)*.25} ${x2} ${y2}" fill="none" stroke="#B07A3E" stroke-width="2.5" marker-end="url(#${a})"/>`);
  pts.forEach(([x,y,t,u,c])=>s+=`<g><rect x="${x-95}" y="${y-34}" width="190" height="68" rx="18" fill="#fff" stroke="${c}" stroke-width="2.5"/><text x="${x}" y="${y-5}" text-anchor="middle" ${F} font-size="18" font-weight="700" fill="${c}">${t}</text><text x="${x}" y="${y+20}" text-anchor="middle" ${F} font-size="14.5" fill="#6b5a52">${u}</text></g>`);
  return s+`<text x="300" y="217" text-anchor="middle" ${P} font-size="24" font-style="italic" fill="${G}">tự chữa lành</text></svg>`})(),
  'Sốt, tiêu chảy, mệt là cơ thể đang tự sửa chữa. Việc của mình là cho nó nghỉ và cho nó thời gian.')],

'giam-chet':[
 draw('4 chân bàn của tế bào',table('Giảm chết · tăng sinh','góc nhìn tế bào (Tây y)',[['Tăng','đào thải','#5B8DB8','🌬️'],['Giảm','gốc tự do','#2F7A68','🛡️'],['Tăng','miễn dịch','#B07A3E','🌾'],['Bổ sung','nguyên liệu','#A3271C','🍲']]),'Không nhớ nguyên nhân thì cứ làm vững 4 chân này. Chân thứ tư (nuôi tế bào bằng Ngũ đại) là phần Dưỡng Khỏe Việt bổ sung.'),
 body({vb:[110,200,500,880],alt:'Bốn đường đào thải trên cơ thể',title:'Bốn đường đào thải',
  o:[['phoi','#5B8DB8'],['than',Y],['bangquang',Y],['ruotgia',W]],
  legend:[['#5B8DB8','Hơi thở: phổi'],[Y,'Tiểu tiện: thận, bàng quang'],[W,'Đại tiện: ruột già'],['#E9B89A','Da: mồ hôi khắp cơ thể','sk']],
  note:'Đủ nước và vận động hợp lý giúp cả bốn đường cùng thông.'}),
 draw('Ngũ đại nuôi tế bào',(()=>{const e=[['Đất','dinh dưỡng','#8A5A2B'],['Nước','đủ nước','#2F7A68'],['Khí','oxy','#5B8DB8'],['Lửa','hơi ấm','#A3271C'],['Điện từ','nhịp sống','#B07A3E']];
  let s=`<svg viewBox="0 -12 600 430" class="dg"><circle cx="300" cy="205" r="62" fill="#CDEFE3"/><text x="300" y="200" text-anchor="middle" ${P} font-size="22" font-weight="700" fill="${D}">Tế bào</text><text x="300" y="226" text-anchor="middle" ${F} font-size="15" fill="${G}">sống khỏe</text>`;
  e.forEach(([t,u,c],i)=>{const ang=-Math.PI/2+i*2*Math.PI/5,x=300+150*Math.cos(ang),y=205+150*Math.sin(ang);
   s+=`<line x1="${300+66*Math.cos(ang)}" y1="${205+66*Math.sin(ang)}" x2="${300+100*Math.cos(ang)}" y2="${205+100*Math.sin(ang)}" stroke="${c}" stroke-width="3" stroke-dasharray="4 5"/><circle cx="${x}" cy="${y}" r="55" fill="#fff" stroke="${c}" stroke-width="3"/><text x="${x}" y="${y}" text-anchor="middle" ${F} font-size="21" font-weight="700" fill="${c}">${t}</text><text x="${x}" y="${y+22}" text-anchor="middle" ${F} font-size="15.5" fill="#6b5a52">${u}</text>`});
  return s+'</svg>'})())],

'luc-thong':[
 draw('Vườn hoa trong cơ thể',(()=>{const a='alt';let s=`<svg viewBox="0 0 600 300" class="dg">${arrow(a)}
  <path d="M120 150 H520" stroke="#A3271C" stroke-width="12" stroke-linecap="round" opacity=".85"/><path d="M120 150 H520" stroke="#F3B9AE" stroke-width="4" stroke-dasharray="10 14" class="flow"/>
  <circle cx="100" cy="150" r="58" fill="#fff" stroke="${W}" stroke-width="3"/><text x="100" y="146" text-anchor="middle" ${F} font-size="19" font-weight="700" fill="${W}">Máy bơm</text><text x="100" y="170" text-anchor="middle" ${F} font-size="15" fill="#6b5a52">= tim</text>`;
  [230,330,430].forEach((x,i)=>s+=`<path d="M${x} 150 V${95-i*5}" stroke="#A3271C" stroke-width="6" opacity=".7"/><g transform="translate(${x} ${78-i*5})"><circle r="9" fill="#F3CC94"/>${[0,72,144,216,288].map(r=>`<ellipse rx="9" ry="17" cy="-17" fill="#E79AA8" transform="rotate(${r})" opacity=".9"/>`).join('')}<circle r="7" fill="#F3CC94"/></g>`);
  s+=`<text x="330" y="240" text-anchor="middle" ${F} font-size="17" fill="${D}"><tspan font-weight="700" fill="${W}">Ống nước</tspan> = mạch máu · <tspan font-weight="700" fill="${W}">Nước</tspan> = máu · <tspan font-weight="700" fill="${G}">Hoa</tspan> = tế bào</text>
  <text x="330" y="282" text-anchor="middle" ${P} font-size="21" font-style="italic" fill="${G}">Thông thì không đau, đau thì không thông</text></svg>`;return s})()),
 body({vb:[60,240,600,1039],alt:'Vùng ngâm ấm nửa thân dưới',title:'Ngâm ấm từ gan trở xuống',water:560,
  o:[['tim',W],['gan',G]],
  legend:[[W,'Tim: máy bơm'],[G,'Gan: mốc mực nước'],['#9ED9C6','Phần ngâm ấm 37–40°C, tối đa 30 phút']],
  note:'Nước ấm giúp mạch giãn, máu về tim nhẹ nhàng hơn.'})],

'duong-gan':[
 body({vb:[110,420,500,300],alt:'Vị trí lá gan và chỗ chườm',title:'Lá gan nằm ở đâu?',band:{y0:470,y1:650,c:W},ring:[245,565,78],
  o:[['gan',G],['mat','#C9A227']],
  legend:[[G,'Gan: dưới bờ sườn phải'],['#C9A227','Túi mật: nằm dưới gan'],[W,'Vùng Trung tiêu','ln'],[Y,'Vòng chấm: chỗ chườm ấm','dt']],
  note:'Hình nhìn đối diện nên bên phải của người nằm ở bên trái hình.'}),
 draw('Gan qua hai góc nhìn',(()=>{let s=`<svg viewBox="0 0 600 380" class="dg"><circle cx="300" cy="190" r="58" fill="${G}"/><text x="300" y="185" text-anchor="middle" ${P} font-size="26" font-weight="700" fill="#fff">GAN</text><text x="300" y="210" text-anchor="middle" ${F} font-size="14" fill="#CDEFE3">Can</text>
  <text x="105" y="34" text-anchor="middle" ${F} font-size="15" font-weight="700" letter-spacing="2" fill="${Y}">TÂY Y</text><text x="495" y="34" text-anchor="middle" ${F} font-size="15" font-weight="700" letter-spacing="2" fill="${Y}">ĐÔNG Y</text>`;
  const L=[['Nhà máy','tạo mật, cholesterol',95],['Nhà kho','glycogen, vitamin, sắt',190],['Xử lý rác thải','lọc độc cho máu',285]];
  L.forEach(([t,u,y])=>s+=`<line x1="242" y1="190" x2="205" y2="${y}" stroke="${G}" stroke-width="2" opacity=".5"/><rect x="8" y="${y-34}" width="200" height="68" rx="14" fill="#fff" stroke="${G}" stroke-width="2"/><text x="108" y="${y-6}" text-anchor="middle" ${F} font-size="20" font-weight="700" fill="${G}">${t}</text><text x="108" y="${y+20}" text-anchor="middle" ${F} font-size="14.5" fill="#6b5a52">${u}</text>`);
  [['Tàng huyết',62],['Chủ cân',126],['Chủ sơ tiết',190],['Hỗ trợ tình chí',254],['Khai khiếu ra mắt',318]].forEach(([t,y])=>s+=`<line x1="358" y1="190" x2="400" y2="${y}" stroke="${W}" stroke-width="2" opacity=".45"/>${pill(495,y,t,W,190)}`);
  return s+'</svg>'})(),'Gan không biết đau, nên phải dưỡng từ khi chưa có chuyện.')],

'xuong-khop':[
 draw('Bên trong một khớp',(()=>{const a='axk';return `<svg viewBox="0 0 600 400" class="dg">${arrow(a)}
  <path d="M235 20 H325 V150 Q325 172 280 172 Q235 172 235 150Z" fill="#F4EBDD" stroke="#8A6A4A" stroke-width="3"/>
  <path d="M235 380 H325 V250 Q325 228 280 228 Q235 228 235 250Z" fill="#F4EBDD" stroke="#8A6A4A" stroke-width="3"/>
  <path d="M235 150 Q235 172 280 172 Q325 172 325 150 V162 Q325 186 280 186 Q235 186 235 162Z" fill="#9ED9C6" stroke="${G}" stroke-width="2"/>
  <path d="M235 250 Q235 228 280 228 Q325 228 325 250 V238 Q325 214 280 214 Q235 214 235 238Z" fill="#9ED9C6" stroke="${G}" stroke-width="2"/>
  <ellipse cx="280" cy="200" rx="58" ry="14" fill="#F3CC94" opacity=".85"/>
  <path d="M210 120 Q190 200 210 280 M350 120 Q370 200 350 280" fill="none" stroke="#5B8DB8" stroke-width="4" stroke-dasharray="8 6"/>
  <path d="M345 30 Q395 200 345 370" fill="none" stroke="#C97B84" stroke-width="16" opacity=".55" stroke-linecap="round"/>
  ${[['Xương',140,80,240,80],['Sụn',140,168,236,172],['Hoạt dịch',140,236,226,204],['Bao khớp',140,300,208,262]].map(([t,tx,ty,x2,y2])=>`<text x="${tx}" y="${ty+6}" text-anchor="end" ${F} font-size="17" font-weight="700" fill="${D}">${t}</text><line x1="${tx+6}" y1="${ty}" x2="${x2}" y2="${y2}" stroke="#B07A3E" stroke-width="2" marker-end="url(#${a})"/>`).join('')}
  <text x="132" y="262" text-anchor="end" ${F} font-size="13.5" fill="#6b5a52">(nhớt khớp)</text><text x="420" y="110" ${F} font-size="17" font-weight="700" fill="#A65B66">Cơ, gân,</text><text x="420" y="132" ${F} font-size="17" font-weight="700" fill="#A65B66">dây chằng</text>
  <rect x="400" y="200" width="190" height="110" rx="16" fill="#E5F6F0"/><text x="495" y="232" text-anchor="middle" ${F} font-size="15" font-weight="700" fill="${G}">Trong khớp không có máu</text><text x="495" y="258" text-anchor="middle" ${F} font-size="14" fill="${D}">dưỡng chất thấm qua</text><text x="495" y="280" text-anchor="middle" ${F} font-size="14" fill="${D}">hoạt dịch → cần vận động</text><text x="495" y="300" text-anchor="middle" ${F} font-size="14" fill="${D}">nhẹ để "bơm" nhớt khớp</text></svg>`})()),
 body({vb:[150,560,420,190],alt:'Vị trí hai quả thận',title:'Thận chủ cốt, chủ tủy',o:[['than',Y]],
  legend:[[Y,'Hai quả thận nằm sau lưng, ngang eo']],note:'Theo Đông y, thận khỏe thì xương chắc. Giữ ấm thắt lưng là đang dưỡng xương.'})],

'mien-dich':[
 body({vb:[150,440,450,560],alt:'Đường đi của thức ăn',title:'Đường đi của bữa ăn',
  o:[['daday',W],['ruotnon','#C9A227'],['ruotgia',G]],
  legend:[[W,'1 · Dạ dày: nghiền, ủ thức ăn'],['#C9A227','2 · Ruột non: hấp thu dưỡng chất'],[G,'3 · Ruột già: hút nước, tạo phân']],
  note:'Nhai kỹ ở miệng là bước 0: dạ dày đỡ vất vả, ruột hấp thu tốt hơn.'})],

'dong-y':[
 draw('Âm – Dương trong món ăn',(()=>{const rows=[['xanh, đen, tím','Màu sắc','đỏ, cam, vàng, trắng'],['chua, mặn, đắng','Vị','cay, ngọt'],['tròn, ngắn, mọng nước','Hình dạng','thon dài, ít nước'],['sống, tái, nhừ','Nấu chín','giòn, dai, tóp']];
  let s=`<svg viewBox="0 0 600 360" class="dg"><g transform="translate(300 46)"><circle r="30" fill="#2b2b33"/><path d="M0 -30 A30 30 0 0 1 0 30 A15 15 0 0 1 0 0 A15 15 0 0 0 0 -30Z" fill="#fff"/><circle cy="-15" r="5" fill="#2b2b33"/><circle cy="15" r="5" fill="#fff"/><circle r="30" fill="none" stroke="#2b2b33" stroke-width="2"/></g>
  <text x="105" y="56" text-anchor="middle" ${P} font-size="30" font-weight="700" fill="#2E3A59">Âm</text><text x="495" y="56" text-anchor="middle" ${P} font-size="30" font-weight="700" fill="${W}">Dương</text>`;
  rows.forEach(([a,m,d],i)=>{const y=125+i*62;s+=`<rect x="10" y="${y-28}" width="580" height="54" rx="14" fill="${i%2?'#fff':'#F5EFE6'}"/><text x="105" y="${y+6}" text-anchor="middle" ${F} font-size="16.5" fill="#2E3A59">${a}</text><text x="300" y="${y+6}" text-anchor="middle" ${F} font-size="17" font-weight="700" fill="${G}">${m}</text><text x="495" y="${y+6}" text-anchor="middle" ${F} font-size="16.5" fill="${W}">${d}</text>`});
  return s+'</svg>'})(),'Bữa ăn có đủ cả hai phía, nhiều màu nhất, là bữa ăn cân bằng âm dương.'),
 body({vb:[140,210,440,520],alt:'Ngũ tạng trên cơ thể',title:'Ngũ tạng và ngũ hành',
  o:[['phoi','#B9B2A6'],['tim','#C8413A'],['gan','#4E9A4A'],['ty','#E3A72F'],['than','#3B2E4A']],
  legend:[['#4E9A4A','Can (gan) · Mộc · màu xanh'],['#C8413A','Tâm (tim) · Hỏa · màu đỏ'],['#E3A72F','Tỳ · Thổ · màu vàng'],['#E9E4D8','Phế (phổi) · Kim · màu trắng'],['#3B2E4A','Thận · Thủy · màu đen, tím']],note:'Màu của mỗi tạng cũng là màu món ăn nuôi tạng đó.'}),
 draw('Ngũ sắc nuôi ngũ tạng',nguSac(),'Đĩa cơm đủ 5 màu là đang nuôi đủ cả 5 tạng.')],

'dinh-duong':[
 draw('Đĩa cơm 5 màu',(()=>{const c=[['Trắng','nuôi Phế (phổi)','#F4F0E6','#5E140D'],['Đỏ','nuôi Tâm (tim)','#C8413A','#fff'],['Cam vàng','nuôi Tỳ','#E3A72F','#fff'],['Xanh','nuôi Can (gan)','#4E9A4A','#fff'],['Tím, đen','nuôi Thận','#3B2E4A','#fff']];
  let s=`<svg viewBox="0 0 600 380" class="dg"><circle cx="190" cy="190" r="170" fill="#fff" stroke="#E8DCCB" stroke-width="10"/>`;
  c.forEach(([t,u,f,tc],i)=>{const a0=-Math.PI/2+i*2*Math.PI/5,a1=a0+2*Math.PI/5,r=150,m=(a0+a1)/2;
   s+=`<path d="M190 190 L${190+r*Math.cos(a0)} ${190+r*Math.sin(a0)} A${r} ${r} 0 0 1 ${190+r*Math.cos(a1)} ${190+r*Math.sin(a1)}Z" fill="${f}" stroke="#fff" stroke-width="4" class="slice"/><text x="${190+92*Math.cos(m)}" y="${196+92*Math.sin(m)}" text-anchor="middle" ${F} font-size="16" font-weight="700" fill="${tc}">${t}</text>`;
   s+=`<circle cx="390" cy="${60+i*62}" r="11" fill="${f}" stroke="#d8cbb8"/><text x="410" y="${56+i*62}" ${F} font-size="16" font-weight="700" fill="${D}">${t}</text><text x="410" y="${76+i*62}" ${F} font-size="13.5" fill="#6b5a52">${u}</text>`});
  return s+'</svg>'})(),'Mỗi bữa nhìn vào mâm cơm: thiếu màu nào thì bổ sung màu đó, vì mỗi màu nuôi một tạng.'),
 draw('Ngũ sắc nuôi ngũ tạng',nguSac(),'Ví dụ thực phẩm là phần Dưỡng Khỏe Việt gợi ý thêm.')],

'tam-thai':[draw('Từ môi trường đến năng lực',(()=>{const a='att';const st=[['Môi trường','nơi mình sống, người mình gặp','#8A6A4A'],['Quan niệm','mình tin điều gì là đúng',Y],['Tâm thái','mình đón nhận mỗi ngày ra sao',G],['Năng lực','sức khỏe mình làm ra được',W]];
  let s=`<svg viewBox="0 0 600 400" class="dg">${arrow(a)}`;
  st.forEach(([t,u,c],i)=>{const y=345-i*95,w=300-i*30;s+=`<rect x="${300-w/2}" y="${y-34}" width="${w}" height="68" rx="34" fill="#fff" stroke="${c}" stroke-width="3"/><text x="300" y="${y-4}" text-anchor="middle" ${P} font-size="22" font-weight="700" fill="${c}">${t}</text><text x="300" y="${y+20}" text-anchor="middle" ${F} font-size="13.5" fill="#6b5a52">${u}</text>`;
   if(i<3)s+=`<line x1="300" y1="${y-36}" x2="300" y2="${y-57}" stroke="#B07A3E" stroke-width="2.5" marker-end="url(#${a})"/>`});
  return s+`<text x="595" y="40" text-anchor="end" ${P} font-size="20" font-style="italic" fill="${G}">Dưỡng tâm</text><text x="595" y="64" text-anchor="end" ${F} font-size="13.5" fill="#6b5a52">là gốc của dưỡng thân</text></svg>`})(),'Đổi một quan niệm nhỏ, tâm thái đổi theo, và sức khỏe đổi theo.')]
};
window.SOTAY_FIGS=FIGS;
})();
