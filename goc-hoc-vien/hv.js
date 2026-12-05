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
  HV.ROLES = ['Mẹ VIP','Kỹ thuật viên (KTV)','Học viên Chạm Thương','Khác'];

  /* gửi dữ liệu về Google Sheet (nếu có), không chặn trải nghiệm khi lỗi mạng */
  HV.send = function(type,data){
    if(!HV.API) return;
    var p = HV.profile()||{};
    var body = Object.assign({type:type, ts:new Date().toISOString(), name:p.name||'', phone:p.phone||'', area:p.area||'', role:p.role||'', page:location.pathname}, data||{});
    try{ fetch(HV.API,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(body)}); }catch(e){}
  };

  /* modal ghi danh, tự chèn vào trang */
  var css = '.hvm{position:fixed;inset:0;z-index:60;display:grid;place-items:center;padding:16px;background:rgba(36,16,11,.6);overflow:auto}'+
    '.hvm.hide{display:none}.hvm .bx{width:min(480px,100%);background:#FFFDF8;border:1px solid #EADBC6;border-radius:20px;padding:26px;box-shadow:0 30px 60px -20px rgba(0,0,0,.45);font:16px/1.55 "Be Vietnam Pro",system-ui,sans-serif;color:#24100B}'+
    '.hvm .k{display:block;font-size:12px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#B07A3E;margin-bottom:6px}'+
    '.hvm h3{font:600 26px/1.2 "Playfair Display",Georgia,serif;color:#5E140D;margin:0 0 4px}'+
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
    '<label class="ck"><input type="checkbox" id="hvOk"><span>Tôi đồng ý để Dưỡng Khỏe Việt lưu họ tên, số Zalo, khu vực và kết quả học tập để theo dõi tiến bộ và liên hệ hỗ trợ việc học. Tôi có thể yêu cầu xóa thông tin bất cứ lúc nào qua Zalo 0967 678 787.</span></label>'+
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
    $('hvName').value=p.name||HV.name(); $('hvPhone').value=p.phone||''; $('hvArea').value=p.area||''; $('hvRole').value=p.role||HV.ROLES[0];
    $('hvOk').checked=!!p.consent; $('hvErr').textContent=''; HV._after=after||null;
    m.classList.remove('hide'); setTimeout(function(){$('hvName').focus()},30);
  };
  function close(){ m.classList.add('hide'); }
  $('hvSave').addEventListener('click',function(){
    var name=$('hvName').value.trim().replace(/\s+/g,' '), phone=$('hvPhone').value.replace(/[^\d+]/g,''), area=$('hvArea').value, role=$('hvRole').value;
    if(phone.indexOf('+84')===0) phone='0'+phone.slice(3);
    var err = !name ? 'Mẹ nhập họ tên giúp Thảo nhé.' : !/^0\d{9}$/.test(phone) ? 'Số Zalo gồm 10 chữ số, bắt đầu bằng 0.' : !area ? 'Mẹ chọn khu vực sinh sống nhé.' : !$('hvOk').checked ? 'Mẹ tick đồng ý để lưu thông tin học viên nhé.' : '';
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
})();
