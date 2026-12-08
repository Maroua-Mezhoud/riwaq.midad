/* رواق مداد | حماية المحتوى من النسخ العرَضي
   تنبيه: هذه إجراءات رادعة فقط؛ ما يُعرض في المتصفح لا يمكن منع التقاطه كليًا.
   الحماية الحقيقية هي إشعار حقوق النشر في صفحة «سياسة الخصوصية وحقوق النشر». */
(function(){
  var OK = 'input, textarea, select, [contenteditable="true"], .pwa-url, .allow-copy';
  function allowed(t){ return !!(t && t.closest && t.closest(OK)); }
  function media(t){ return !!(t && t.closest && t.closest('img, video, canvas, picture, svg')); }

  /* لا قائمة النقر الأيمن على الصور والفيديو واللوحات */
  document.addEventListener('contextmenu', function(e){ if(media(e.target) && !allowed(e.target)) e.preventDefault(); });
  /* لا سحب الصور خارج الصفحة */
  document.addEventListener('dragstart', function(e){ if(media(e.target)) e.preventDefault(); });
  /* لا نسخ ولا قصّ للنصوص خارج خانات الإدخال (خانة رابط التطبيق ورسالة الطلب تبقى تعمل) */
  ['copy','cut'].forEach(function(ev){
    document.addEventListener(ev, function(e){ if(!allowed(e.target) && !allowed(document.activeElement)) e.preventDefault(); });
  });
  /* لا حفظ الصفحة/عرض المصدر/طباعتها بالاختصارات: غير مفعّل عمدًا حتى لا نُزعج الزائر */
})();
