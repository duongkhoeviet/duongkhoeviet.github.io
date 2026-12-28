/* Góc học viên · hồ sơ học viên dùng chung (tên, số Zalo, khu vực, vai trò)
   Lưu trên máy học viên (localStorage, tiền tố ct2_), và gửi về Google Sheet của Thảo nếu đã cấu hình HV.API. */
(function(){
  var HV = window.HV = {};
  /* Dán đường dẫn Web App của Google Apps Script vào đây để nhận danh sách học viên về Google Sheet */
  HV.API = 'https://script.google.com/macros/s/AKfycbzdXomkxUJ4iZArSX5LjrVr-oVReCHVXHsljyhIYVqdLDgvtXli__AoPa4_P3Q-pssQ/exec';

  HV.get = function(k,d){try{var v=localStorage.getItem('ct2_'+k);return v===null?d:JSON.parse(v)}catch(e){return d}};
  HV.set = function(k,v){try{localStorage.setItem('ct2_'+k,JSON.stringify(v))}catch(e){}};
  HV.esc = function(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
  HV.name = function(){return (HV.get('name','')||'').trim()};
  HV.profile = function(){return HV.get('profile',null)};
  HV.att = function(){return HV.get('att',{})};
  HV.BUOI = 8;
  HV.AREAS = ['TP Hà Nội','TP Hồ Chí Minh','TP Hải Phòng','TP Đà Nẵng','TP Huế','TP Cần Thơ',
    'An Giang','Bắc Ninh','Cà Mau','Cao Bằng','Đắk Lắk','Điện Biên','Đồng Nai','Đồng Tháp','Gia Lai','Hà Tĩnh','Hưng Yên',
    'Khánh Hòa','Lai Châu','Lâm Đồng','Lạng Sơn','Lào Cai','Nghệ An','Ninh Bình','Phú Thọ','Quảng Ngãi','Quảng Ninh',
    'Quảng Trị','Sơn La','Tây Ninh','Thái Nguyên','Thanh Hóa','Tuyên Quang','Vĩnh Long','Nước ngoài'];
  HV.ROLES = ['Người làm nghề chăm sóc','Học viên VIP','Đã là học viên','Khác'];

  /* gửi dữ liệu về Google Sheet (nếu có), không chặn trải nghiệm khi lỗi mạng */
  HV.send = function(type,data){
    if(!HV.API) return;
    var p = HV.profile()||{};
    var body = Object.assign({type:type, ts:new Date().toISOString(), name:p.name||'', phone:p.phone||'', area:p.area||'', role:p.role||'', page:location.pathname}, data||{});
    try{ fetch(HV.API,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(body)}); }catch(e){}
  };

  /* báo "đã vào học" tối đa 1 lần / trang / ngày, để cập nhật cột Lần học gần nhất */
  HV.visit = function(){
    if(!HV.profile()) return;
    var k='v_'+location.pathname+'_'+new Date().toISOString().slice(0,10);
    if(HV.get(k,false)) return; HV.set(k,true); HV.send('visit',{});
  };

  /* modal ghi danh, tự chèn vào trang */
  var css = '.hvm{position:fixed;inset:0;z-index:60;display:grid;place-items:center;padding:16px;background:rgba(36,16,11,.6);overflow:auto}'+
    '.hvm.hide{display:none}.hvm .bx{width:min(480px,100%);background:#FFFDF8;border:1px solid #EADBC6;border-radius:20px;padding:26px;box-shadow:0 30px 60px -20px rgba(0,0,0,.45);font:16px/1.55 "Be Vietnam Pro",system-ui,sans-serif;color:#24100B}'+
    '.hvm .k{display:block;font-size:12px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#B07A3E;margin-bottom:6px}'+
    '.hvm h3{font:600 26px/1.2 "Be Vietnam Pro",system-ui,sans-serif;color:#5E140D;margin:0 0 4px}'+
    '.hvm label{display:block;font-weight:600;font-size:14.5px;margin:14px 0 6px}'+
    '.hvm input,.hvm select{width:100%;min-height:50px;border-radius:12px;border:1.5px solid #EADBC6;background:#fff;padding:10px 14px;font:16px "Be Vietnam Pro",sans-serif;color:#24100B}'+
    '.hvm .ck{display:flex;gap:10px;align-items:flex-start;font-weight:400;font-size:14px;margin-top:16px;cursor:pointer}'+
    '.hvm .ck input{width:22px;height:22px;min-height:0;flex:none;margin-top:2px;accent-color:#A3271C}'+
    '.hvm .er{color:#B8322A;font-size:14px;min-height:20px;margin:8px 0 0}'+
    '.hvm .rw{display:flex;gap:10px;flex-wrap:wrap;margin-top:12px}'+
    '.hvm .b{min-height:48px;padding:0 20px;border-radius:12px;border:0;cursor:pointer;font:600 15.5px "Be Vietnam Pro",sans-serif;background:linear-gradient(180deg,#B83426,#A3271C);color:#fff}'+
    '.hvm .b.o{background:transparent;color:#5E140D;border:1.5px solid #EADBC6}'+
    '.hvm .nt{font-size:13px;color:#6B5A52;margin:10px 0 0}';
  var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);
  var m=document.createElement('div'); m.className='hvm hide'; m.setAttribute('role','dialog'); m.setAttribute('aria-modal','true');
  m.innerHTML='<div class="bx"><span class="k">Chào mừng đến Góc học viên</span><h3>Ghi danh học viên</h3>'+
    '<label for="hvName">Họ và tên</label><input id="hvName" type="text" maxlength="50" autocomplete="name" placeholder="Ví dụ: Nguyễn Thị Lan">'+
    '<label for="hvPhone">Số điện thoại Zalo</label><input id="hvPhone" type="tel" inputmode="numeric" maxlength="13" autocomplete="tel" placeholder="Ví dụ: 0912345678">'+
    '<label for="hvArea">Khu vực sinh sống</label><select id="hvArea"><option value="">Chọn tỉnh, thành phố</option>'+HV.AREAS.map(function(a){return '<option>'+a+'</option>'}).join('')+'</select>'+
    '<label for="hvRole">Bạn là</label><select id="hvRole">'+HV.ROLES.map(function(a){return '<option>'+a+'</option>'}).join('')+'</select>'+
    '<label class="ck"><input type="checkbox" id="hvOk"><span>Tôi đồng ý để Dưỡng Khỏe Việt lưu họ tên, số Zalo, khu vực và kết quả học tập để theo dõi tiến bộ, liên hệ hỗ trợ việc học và hiển thị tên trên bảng xếp hạng lớp. Tôi có thể yêu cầu xóa thông tin bất cứ lúc nào qua Zalo 0967 678 787.</span></label>'+
    '<p class="er" id="hvErr" aria-live="polite"></p>'+
    '<div class="rw"><button class="b" id="hvSave">Lưu và bắt đầu →</button><button class="b o" id="hvCancel">Để sau</button></div></div>';
  document.body.appendChild(m);
  var $=function(id){return document.getElementById(id)};

  function paintBtn(){
    var b=$('profBtn'); if(!b) return;
    var n=HV.name(); b.textContent = n ? ('Chào '+n.split(' ').pop()) : 'Ghi danh học viên';
  }
  HV.openProfile = function(after){
    var p=HV.profile()||{};
    $('hvName').value=p.name||HV.name(); $('hvPhone').value=p.phone||''; $('hvArea').value=p.area||''; $('hvRole').value=(p.role==='Mẹ VIP'?'Học viên VIP':p.role)||HV.ROLES[0];if(!$('hvRole').value)$('hvRole').value=HV.ROLES[0];
    $('hvOk').checked=!!p.consent; $('hvErr').textContent=''; HV._after=after||null;
    m.classList.remove('hide'); setTimeout(function(){$('hvName').focus()},30);
  };
  function close(){ m.classList.add('hide'); }
  $('hvSave').addEventListener('click',function(){
    var name=$('hvName').value.trim().replace(/\s+/g,' '), phone=$('hvPhone').value.replace(/[^\d+]/g,''), area=$('hvArea').value, role=$('hvRole').value;
    if(phone.indexOf('+84')===0) phone='0'+phone.slice(3);
    var err = !name ? 'Bạn nhập họ tên giúp Thảo nhé.' : !/^0\d{9}$/.test(phone) ? 'Số Zalo gồm 10 chữ số, bắt đầu bằng 0.' : !area ? 'Bạn chọn khu vực sinh sống nhé.' : !$('hvOk').checked ? 'Bạn tick đồng ý để lưu thông tin học viên nhé.' : '';
    if(err){ $('hvErr').textContent=err; return; }
    var isNew=!HV.profile();
    HV.set('profile',{name:name,phone:phone,area:area,role:role,consent:true,at:new Date().toISOString()});
    HV.set('name',name);
    HV.send(isNew?'register':'update',{});
    close(); paintBtn();
    if(HV.onChange) HV.onChange();
    if(HV._after){ var f=HV._after; HV._after=null; f(); }
  });
  $('hvCancel').addEventListener('click',close);
  m.addEventListener('click',function(e){ if(e.target===m) close(); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') close(); });
  document.querySelectorAll('[data-profile]').forEach(function(el){el.addEventListener('click',function(e){e.preventDefault();HV.openProfile()})});
  paintBtn();

  /* ===== Khóa học trả phí: chỉ mở cho số Zalo có trong trang "Đã đóng tiền Chạm Thương" của Google Sheet ===== */
  HV.checkPaid = function(force){
    var p=HV.profile(); if(!p) return Promise.resolve({ok:false,reason:'noprofile'});
    var c=HV.get('paid',null), fresh=c&&c.phone===p.phone&&(Date.now()-c.at<12*3600e3);
    if(fresh&&!force) return Promise.resolve({ok:c.ok,reason:c.ok?'':'notpaid'});
    if(!HV.API) return Promise.resolve({ok:false,reason:'noapi'});
    var tm=new Promise(function(_,rej){setTimeout(function(){rej('timeout')},15000)});
    return Promise.race([fetch(HV.API+'?check='+encodeURIComponent(p.phone)),tm]).then(function(r){return r.json()}).then(function(d){
      HV.set('paid',{phone:p.phone,ok:!!d.paid,at:Date.now()}); return {ok:!!d.paid,reason:d.paid?'':'notpaid'};
    }).catch(function(){ return c&&c.phone===p.phone ? {ok:c.ok,reason:c.ok?'':'notpaid'} : {ok:false,reason:'offline'}; });
  };
  HV.guard = function(opts){
    var st2=document.createElement('style');
    st2.textContent='.hvg{position:fixed;inset:0;z-index:55;display:grid;place-items:center;padding:16px;background:radial-gradient(800px 500px at 50% 0%,rgba(243,204,148,.35),transparent 60%),linear-gradient(160deg,#3A0E09,#5E140D 55%,#8E2318);overflow:auto;font:16px/1.55 "Be Vietnam Pro",system-ui,sans-serif}'+
      '.hvg .bx{width:min(500px,100%);background:#FFFDF8;border-radius:24px;padding:30px 26px;text-align:center;box-shadow:0 40px 80px -30px rgba(0,0,0,.6);color:#24100B;animation:hvgIn .5s cubic-bezier(.2,1.3,.4,1) both}'+
      '.hvg .lk{width:76px;height:76px;margin:-68px auto 10px;border-radius:50%;display:grid;place-items:center;font-size:34px;background:linear-gradient(180deg,#F3CC94,#D9A35C);box-shadow:0 0 0 6px #FFFDF8,0 12px 30px -8px rgba(176,122,62,.8)}'+
      '.hvg .k{display:block;font-size:12px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#B07A3E;margin-bottom:6px}'+
      '.hvg h2{font:600 28px/1.2 "Be Vietnam Pro",system-ui,sans-serif;color:#5E140D;margin:0 0 8px}'+
      '.hvg p{color:#6B5A52;margin:8px 0}.hvg .rw{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:18px}'+
      '.hvg a,.hvg button{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 20px;border-radius:12px;border:0;cursor:pointer;font:600 15.5px "Be Vietnam Pro",sans-serif;text-decoration:none;background:linear-gradient(180deg,#B83426,#A3271C);color:#fff}'+
      '.hvg .o{background:transparent;color:#5E140D;border:1.5px solid #EADBC6}.hvg .z{background:linear-gradient(180deg,#1E88FF,#0068FF)}'+
      '@keyframes hvgIn{from{opacity:0;transform:translateY(20px) scale(.97)}to{opacity:1;transform:none}}';
    document.head.appendChild(st2);
    var g=document.createElement('div'); g.className='hvg'; document.body.appendChild(g); document.documentElement.style.overflow='hidden';
    var title=(opts&&opts.title)||'Khóa Chạm Thương';
    function open(){ g.remove(); document.documentElement.style.overflow=''; HV.visit(); if(opts&&opts.onOpen) opts.onOpen(); }
    function show(state){
      var p=HV.profile()||{};
      var body = state==='wait' ? '<p>Đang kiểm tra số Zalo của bạn…</p>'
        : state==='noprofile' ? '<p>'+title+' dành riêng cho học viên đã đăng ký. Bạn ghi danh bằng số Zalo đã dùng khi đăng ký khóa học để vào học nhé.</p><div class="rw"><button id="hvgReg">Ghi danh để vào học →</button><a class="o" href="'+((opts&&opts.back)||'../')+'">← Góc học viên</a></div>'
        : state==='offline' ? '<p>Chưa kiểm tra được vì mạng đang chập chờn. Bạn kiểm tra kết nối rồi thử lại nhé.</p><div class="rw"><button id="hvgRe">Thử lại</button><a class="o" href="'+((opts&&opts.back)||'../')+'">← Góc học viên</a></div>'
        : '<p>Số Zalo <b>'+HV.esc(p.phone||'')+'</b> chưa có trong danh sách học viên '+title+'.</p><p>Nếu bạn đã đóng học phí, nhắn Thảo để được mở ngay. Nếu chưa, Thảo sẽ tư vấn lớp gần nhất cho bạn.</p>'+
          '<div class="rw"><a class="z" href="https://zalo.me/0967678787">Nhắn Zalo Thảo 0967 678 787</a><button class="o" id="hvgRe">Kiểm tra lại</button></div><div class="rw" style="margin-top:8px"><button class="o" id="hvgReg">Đổi số Zalo</button><a class="o" href="'+((opts&&opts.back)||'../')+'">← Góc học viên</a></div>';
      g.innerHTML='<div class="bx" role="dialog" aria-modal="true"><div class="lk">🔒</div><span class="k">Dành cho học viên đã đăng ký</span><h2>'+title+'</h2>'+body+'</div>';
      var r=document.getElementById('hvgRe'), rg=document.getElementById('hvgReg');
      if(r) r.onclick=function(){ run(true); };
      if(rg) rg.onclick=function(){ HV.openProfile(function(){ run(true); }); };
    }
    function run(force){
      if(!HV.profile()){ show('noprofile'); return; }
      show('wait');
      HV.checkPaid(force).then(function(res){ res.ok ? open() : show(res.reason||'notpaid'); });
    }
    run(false);
  };

  /* hiệu ứng chung: hiện dần khi cuộn, gợn sáng khi chạm */
  (function(){
    if(matchMedia('(prefers-reduced-motion: reduce)').matches || !document.querySelector('link[href$="hv.css"]')) return;
    function scan(){
      if(!('IntersectionObserver' in window)) return;
      var io=HV._io||(HV._io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');HV._io.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px'}));
      document.querySelectorAll('main section, .card, .rc, .pc, .steps > div, .layers3 li').forEach(function(el,i){
        if(el.dataset.rv) return; el.dataset.rv=1;
        var r=el.getBoundingClientRect(); if(r.top<innerHeight*0.9) { return; }
        el.classList.add('hv-rv'); el.style.transitionDelay=((i%4)*70)+'ms'; io.observe(el);
      });
    }
    if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',scan); else setTimeout(scan,0);
    setTimeout(scan,800);
    document.addEventListener('pointerdown',function(e){var d=document.createElement('i');d.className='hv-rip';d.style.left=e.clientX+'px';d.style.top=e.clientY+'px';document.body.appendChild(d);setTimeout(function(){d.remove()},750);},true);
  })();
})();
