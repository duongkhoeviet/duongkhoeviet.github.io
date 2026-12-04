/* Góc học viên: hồ sơ và tiến độ lưu trên máy của học viên (localStorage, tiền tố ct2_ dùng chung với Đấu trường) */
(function(){
  var HV = window.HV = {};
  HV.get = function(k,d){try{var v=localStorage.getItem('ct2_'+k);return v===null?d:JSON.parse(v)}catch(e){return d}};
  HV.set = function(k,v){try{localStorage.setItem('ct2_'+k,JSON.stringify(v))}catch(e){}};
  HV.esc = function(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
  HV.name = function(){return (HV.get('name','')||'').trim()};
  HV.att = function(){return HV.get('att',{})};
  HV.BUOI = 8;

  var modal = document.getElementById('prof');
  function paintBtn(){
    var b=document.getElementById('profBtn'); if(!b) return;
    var n=HV.name(); b.textContent = n ? ('Chào '+n) : 'Ghi danh học viên';
  }
  HV.openProfile = function(){
    if(!modal) return;
    document.getElementById('profName').value = HV.name();
    modal.classList.remove('hide');
    setTimeout(function(){document.getElementById('profName').focus()},30);
  };
  function close(){ modal.classList.add('hide'); }
  if(modal){
    document.getElementById('profSave').addEventListener('click',function(){
      var v=document.getElementById('profName').value.trim();
      if(!v){document.getElementById('profName').focus();return}
      HV.set('name',v); close(); paintBtn(); if(HV.onChange) HV.onChange();
    });
    document.getElementById('profCancel').addEventListener('click',close);
    modal.addEventListener('click',function(e){ if(e.target===modal) close(); });
    document.addEventListener('keydown',function(e){ if(e.key==='Escape') close(); });
  }
  document.querySelectorAll('[data-profile]').forEach(function(el){el.addEventListener('click',function(e){e.preventDefault();HV.openProfile()})});
  paintBtn();
})();
