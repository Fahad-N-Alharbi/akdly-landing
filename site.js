(function () {
  "use strict";
  var header = document.querySelector("header");
  var SHADOW = "shadow-[0_1px_0_rgba(159,178,204,.14),0_10px_30px_-18px_rgba(0,0,0,.6)]";
  function onScroll() { header.classList.toggle(SHADOW, window.scrollY > 8); }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  var nav = document.getElementById("site-mobile-nav");
  var toggle = document.querySelector('[aria-controls="site-mobile-nav"]');
  var icon = toggle.querySelector("svg");
  var menuPaths = icon.innerHTML;
  function setOpen(open) {
    nav.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "إغلاق القائمة" : "فتح القائمة");
    icon.innerHTML = open ? '<path d="M18 6 6 18"></path><path d="m6 6 12 12"></path>' : menuPaths;
    document.body.style.overflow = open ? "hidden" : "";
  }
  toggle.addEventListener("click", function () { setOpen(nav.hidden); });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
  window.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !nav.hidden) { setOpen(false); toggle.focus(); }
  });

  var DATA = [
 {
  "title": "قاعات الأفراح والمناسبات",
  "lead": "مناسبات متتالية في القاعة نفسها، ولكل مناسبة مدعووها وبواباتها ورصيدها.",
  "points": [
   "أدر عدة مناسبات من حساب واحد، مع تقويم يعرض كل مناسبة بتوقيتها.",
   "خصص لكل مناسبة رصيدها، فلا تتداخل دعوات عميل مع آخر.",
   "رابط مستقل لكل بوابة (رجال، نساء، كبار الضيوف) مع رمز PIN اختياري لكل منها.",
   "تنتهي صلاحية روابط البوابات تلقائيًا بعد انتهاء المناسبة بمدة محددة."
  ]
 },
 {
  "title": "منسقو ومقدمو خدمات الأفراح",
  "lead": "تقدّم لعملائك تجربة دعوة رقمية مرتبة من البداية إلى يوم المناسبة.",
  "points": [
   "استورد قوائم العميل من Excel كما هي، وراجع الأخطاء قبل الحفظ.",
   "صفحة دعوة عربية أنيقة باسم المناسبة، تعمل على أي جوال دون تطبيق.",
   "تابع من أكد ومن اعتذر ومن لم يرد بعد، لكل مناسبة على حدة.",
   "أضف أعضاء فريقك ليعملوا على الحساب نفسه بدخول مستقل."
  ]
 },
 {
  "title": "منظمو الفعاليات",
  "lead": "دخول منضبط وسريع عند البوابات، ورقم حضور تعرفه في كل لحظة.",
  "points": [
   "حتى خمسة أجهزة لكل رابط بوابة، وبوابات متعددة تمسح في الوقت نفسه.",
   "كل رمز يُقبل مرة واحدة حتى لو مُسح من بوابتين في اللحظة نفسها.",
   "تسجيل دخول يدوي يقوم به مالك الحساب عند الحاجة، مع قيده في السجل.",
   "سجل حضور كامل بصيغة CSV بعد المناسبة."
  ]
 },
 {
  "title": "حفلات التخرج",
  "lead": "قوائم كبيرة تُستورد دفعة واحدة، ودخول مرتب لأسر الخريجين.",
  "points": [
   "استيراد حتى 5,000 صف في الملف الواحد مع كشف التكرار.",
   "دعوة باسم كل ضيف، فكل فرد من الأسرة يحصل على بطاقته.",
   "موعد آخر رد يغلق التأكيد تلقائيًا لتعرف العدد النهائي.",
   "عدد من دخلوا والمتبقين من المؤكدين على شاشة البوابة بعد كل مسح."
  ]
 },
 {
  "title": "المناسبات الخاصة",
  "lead": "دعوة شخصية باسم كل ضيف، وخصوصية للضيوف ولصاحب المناسبة.",
  "points": [
   "رابط خاص لكل ضيف يمكن إلغاؤه أو استبداله ما لم يُسجَّل دخوله.",
   "بطاقة الدخول باسم الضيف، صالحة لدخول واحد فقط.",
   "يرى الضيف تفاصيل المناسبة والموقع على الخريطة من الرابط مباشرة.",
   "لا يُطلب من الضيف إنشاء حساب أو تنزيل تطبيق."
  ]
 }
];
  var list = document.querySelector('[role="tablist"]');
  var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));
  var panel = document.querySelector('[role="tabpanel"]');
  var ON = ["bg-brand-navy", "text-white"];
  var OFF = ["bg-white", "text-ink-700", "hover:bg-ink-100", "lg:bg-transparent"];
  var active = 0;
  function select(i, focus) {
    active = (i + tabs.length) % tabs.length;
    tabs.forEach(function (t, k) {
      var on = k === active;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      ON.forEach(function (c) { t.classList.toggle(c, on); });
      OFF.forEach(function (c) { t.classList.toggle(c, !on); });
    });
    var s = DATA[active];
    panel.setAttribute("aria-labelledby", tabs[active].id);
    panel.querySelector("h3").textContent = s.title;
    panel.querySelector("p").textContent = s.lead;
    panel.querySelectorAll("li").forEach(function (li, k) { li.lastElementChild.textContent = s.points[k]; });
    if (focus) tabs[active].focus();
  }
  tabs.forEach(function (t, i) { t.addEventListener("click", function () { select(i, false); }); });
  list.addEventListener("keydown", function (e) {
    var next = { ArrowLeft: active + 1, ArrowRight: active - 1, ArrowDown: active + 1, ArrowUp: active - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (next === undefined) return;
    select(next, true);
    e.preventDefault();
  });
})();
