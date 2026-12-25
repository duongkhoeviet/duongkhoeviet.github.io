/* Dưỡng Khỏe Việt · thống kê lượt xem (ẩn danh, không lấy tên hay số điện thoại)
   Dán mã Microsoft Clarity vào CLARITY_ID và mã Google Analytics (G-XXXX) vào GA_ID. Để trống thì không chạy gì. */
(function(){
  var CLARITY_ID = '';
  var GA_ID = '';
  if (location.hostname === 'localhost' || location.hostname === '127.0.0.1') return;
  if (CLARITY_ID) {
    (function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
      t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
      y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script",CLARITY_ID);
  }
  if (GA_ID) {
    var s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){ dataLayer.push(arguments); };
    gtag('js', new Date()); gtag('config', GA_ID);
  }
})();
