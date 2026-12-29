/* Dưỡng Khỏe Việt · ô để lại số Zalo
   Đặt <div data-lead="Chủ đề khách quan tâm"></div> ở bất kỳ đâu, file này tự vẽ form.
   Số khách để lại được gửi về Google Sheet "Khách để lại số Zalo · Dưỡng Khỏe Việt".
   Dán đường dẫn Web App (Apps Script) vào LEAD_API. Khi chưa có, form sẽ sao chép lời nhắn và mở Zalo Thảo. */
(function(){
  var LEAD_API = 'https://script.google.com/macros/s/AKfycbx_yZXkxFvq3FPmnXK0pKoPdfUibzpwmxXsTbAOscVPesnh2fQ5v-QPUwUwytVpya72/exec';
  var ZALO = 'https://zalo.me/0967678787';
  var css = '.dl{margin-top:14px;padding:16px;border-radius:16px;border:1px solid rgba(176,122,62,.45);background:rgba(255,248,238,.06)}'+
    '.dl h4{margin:0 0 4px;font:700 16px/1.35 "Be Vietnam Pro",system-ui,sans-serif;color:inherit}'+
    '.dl p.dl-s{margin:0 0 10px;font-size:13.5px;opacity:.85}'+
    '.dl-r{display:flex;gap:8px;flex-wrap:wrap}'+
    '.dl input[type=text],.dl input[type=tel]{flex:1 1 150px;min-height:46px;padding:10px 14px;border-radius:12px;border:1px solid rgba(176,122,62,.55);background:#FFFDF8;color:#24100B;font:16px "Be Vietnam Pro",system-ui,sans-serif}'+
    '.dl button{min-height:46px;padding:10px 18px;border:0;border-radius:99px;background:linear-gradient(135deg,#C2412D,#8E1F14);color:#fff;font:700 15px "Be Vietnam Pro",system-ui,sans-serif;cursor:pointer}'+
    '.dl button[disabled]{opacity:.6;cursor:wait}'+
    '.dl label.dl-c{display:flex;gap:8px;align-items:flex-start;margin-top:10px;font-size:13px;line-height:1.45;opacity:.9;cursor:pointer}'+
    '.dl label.dl-c input{margin-top:2px;width:18px;height:18px;flex:none;accent-color:#A3271C}'+
    '.dl .dl-b{margin-top:12px}.dl .dl-hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}'+
    '.dl .dl-m{margin:10px 0 0;font-size:14px;font-weight:600}'+
    '.dl .dl-m.err{color:#E5533D}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}

  function build(box){
    if(box.dataset.dlDone) return; box.dataset.dlDone = '1';
    var title = box.dataset.title || 'Hoặc để lại số Zalo, Thảo chủ động nhắn bạn';
    var sub = box.dataset.sub || 'Không cần soạn tin. Thảo nhắn bạn trong ngày.';
    box.classList.add('dl');
    box.innerHTML = '<h4>'+esc(title)+'</h4><p class="dl-s">'+esc(sub)+'</p>'+
      '<form novalidate><div class="dl-r"><input type="text" name="name" maxlength="60" placeholder="Tên của bạn" autocomplete="name">'+
      '<input type="tel" name="phone" inputmode="tel" maxlength="14" placeholder="Số Zalo" autocomplete="tel" required>'+
      '<input class="dl-hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">'+
      '</div>'+
      '<label class="dl-c"><input type="checkbox" name="consent"> Mình đồng ý để Thảo lưu tên và số Zalo này để liên hệ với mình. Thảo không chia&nbsp;sẻ cho&nbsp;ai.</label>'+
      '<div class="dl-b"><button type="submit">Gửi cho Thảo</button></div>'+
      '<p class="dl-m" hidden></p></form>';
    var f = box.querySelector('form'), m = box.querySelector('.dl-m'), b = f.querySelector('button');
    function say(t,err){m.textContent=t;m.hidden=false;m.classList.toggle('err',!!err)}
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var phone = f.phone.value.replace(/[^\d]/g,'');
      if(phone.indexOf('84')===0&&phone.length===11) phone='0'+phone.slice(2);
      if(!/^0\d{9}$/.test(phone)){say('Bạn kiểm tra lại số Zalo giúp Thảo nha (10 số, bắt đầu bằng 0).',true);f.phone.focus();return}
      if(!f.consent.checked){say('Bạn đánh dấu ô đồng ý để Thảo được lưu số và nhắn bạn nha.',true);return}
      var topic = (typeof box.dlTopic==='function'?box.dlTopic():'') || box.dataset.lead || 'Website';
      var note = typeof box.dlNote==='function'?box.dlNote():'';
      var data = {type:'lead',ts:new Date().toISOString(),phone:phone,name:f.name.value.trim(),topic:topic,note:note,page:location.pathname,consent:true,website:f.website.value};
      if(!LEAD_API){
        var t='Chào Thảo, mình là '+(data.name||'')+' ('+phone+'). Mình quan tâm: '+topic+'.'+(note?' '+note:'');
        try{navigator.clipboard&&navigator.clipboard.writeText(t)}catch(er){}
        say('Đã sao chép lời nhắn. Zalo Thảo đang mở, bạn dán vào và gửi nha.');
        window.open(ZALO,'_blank');return;
      }
      b.disabled=true;b.textContent='Đang gửi…';
      fetch(LEAD_API,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(data)})
        .then(function(){f.querySelector('.dl-r').hidden=true;f.querySelector('.dl-c').hidden=true;f.querySelector('.dl-b').hidden=true;say('Thảo đã nhận được số của bạn ❤️ Thảo sẽ nhắn Zalo cho bạn trong ngày.')})
        .catch(function(){b.disabled=false;b.textContent='Gửi cho Thảo';say('Mạng đang chập chờn. Bạn thử lại, hoặc nhắn thẳng Zalo 0967 678 787 nha.',true)});
    });
  }
  function init(){document.querySelectorAll('[data-lead]').forEach(build)}
  window.DKVLead = {init:init};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
