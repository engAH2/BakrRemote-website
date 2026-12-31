// BakrRemote: المساعد والقائمة والحركات.
// لتعديل إجابات المساعد عدّل القائمة ANSWERS: الكلمات k، ثم الإجابة بالعربية ar والإنجليزية en.
'use strict';
document.documentElement.classList.add('js');

// رابط التحميل المباشر. إذا نشرت ملف exe في Releases على GitHub، يأخذ الموقع أحدثها وحده
let FILE = 'https://github.com/engAH2/BakrRemote-website/releases/download/v1.6.8/BakrRemote-Setup-1.6.8-x64.exe';
// يأخذ ملف exe من أحدث Release على GitHub. وإن لم يوجد إصدار منشور بقي رابط Drive
const AUTO_RELEASE = true;
const RELEASE = 'https://api.github.com/repos/engah2/BakrRemote-website/releases/latest';

const PHONE = '967735962962';

const ANSWERS = [
  { id: 'hello', k: ['السلام', 'مرحب', 'اهلا', 'هلا', 'هاي', 'صباح', 'مساء', 'hello', 'hi', 'hey', 'good morning'],
    ar: 'أهلًا بك. اسألني عن التحميل أو السعر أو طريقة الاتصال أو الأمان.',
    en: 'Hello. Ask me about the download, prices, connecting or security.' },
  { id: 'thanks', k: ['شكر', 'تسلم', 'يعطيك العافيه', 'thank', 'thx'],
    ar: 'على الرحب والسعة. هل لديك سؤال آخر؟', en: 'You are welcome. Anything else?' },
  { id: 'warning', k: ['تحذير', 'فيروس', 'موقع رقميا', 'توقيع', 'smartscreen', 'smart app', 'سمارت', 'الذكي', 'يمنع', 'محظور', 'warning', 'virus', 'signed', 'blocked'],
    ar: 'نزّل الملف من موقعنا الرسمي. وإن لم يبدأ التثبيت فراسلنا على واتساب وسنساعدك.',
    en: 'Download the file from our official website. If the installation does not start, message us on WhatsApp and we will help.', go: 'download.html#install', wa: true },
  { id: 'download', k: ['تحميل', 'حمل', 'تنزيل', 'نزل', 'تثبيت', 'ثبت', 'اثبت', 'احمل', 'رابط', 'نسخه', 'download', 'install', 'setup', 'get it'],
    ar: 'حمّل البرنامج من الزر التالي، ثم ثبّته على الجهازين. يحتاج إلى ويندوز 10 أو 11 بنظام 64 بت.',
    en: 'Use the button below, then install it on both computers. It needs 64-bit Windows 10 or 11.', get: true },
  { id: 'price', k: ['سعر', 'اسعار', 'بكم', 'كم ثمن', 'كم يكلف', 'كم قيمه', 'تكلف', 'اشتراك', 'اشترك', 'شراء', 'اشتري', 'عرض سعر', 'لماذا اشترك', 'دفع', 'ادفع', 'مجاني', 'مجانا', 'فلوس', 'خصم', 'price', 'cost', 'pay', 'buy', 'free', 'subscri', 'how much'],
    ar: 'الاتصال بأربعة أجهزة مختلفة مجاني. والباقات: الفردية 5 دولارات شهريًا لجهاز واحد، والمكتب 12 دولارًا لثلاثة أجهزة، والأعمال 29 دولارًا لعشرة أجهزة. ولا يدفع عملاؤك شيئًا.',
    en: 'Connecting to 4 different computers is free. Plans: Solo $5 a month for one computer, Office $12 for three, Business $29 for ten. Your customers pay nothing.', wa: true, go: 'pricing.html' },
  { id: 'code', k: ['كود', 'تفعيل', 'تجديد', 'اجدد', 'افعل', 'code', 'activat', 'renew', 'license', 'اجدد الاشتراك', 'تجديد الاشتراك'],
    ar: 'افتح صفحة «الاشتراك» في البرنامج، واكتب كود التفعيل، ثم اضغط «تفعيل». للتجديد اكتب الكود الجديد في المكان نفسه. تحصل على الكود منا عبر واتساب.',
    en: 'Open Subscription in the program, enter the activation code and click Activate. To renew, enter the new code in the same place. You get the code from us on WhatsApp.', wa: true, go: 'pricing.html' },
  { id: 'connect', k: ['اتصل', 'اتصال', 'اربط', 'ربط', 'كيف يعمل', 'طريقه', 'استخدم', 'رقم الجهاز', 'خطوات', 'connect', 'how does it work', 'how it works', 'use it', 'steps'],
    ar: 'ثبّت البرنامج على الجهازين. اطلب من صاحب الجهاز الآخر رقمه المكوّن من 9 خانات، واكتبه في خانة «الجهاز البعيد»، ثم اضغط «اتصال». تظهر الشاشة بعد أن يوافق.',
    en: 'Install the program on both computers. Ask the other person for their 9-digit number, enter it under Remote computer and click Connect. You see the screen after they accept.', go: 'help.html#start' },
  { id: 'password', k: ['كلمه مرور', 'كلمه المرور', 'كلمه السر', 'باسورد', 'بدون موافقه', 'دون موافقه', 'جهازي من بعيد', 'غير المراقب', 'password', 'unattended', 'without approval', 'my own computer'],
    ar: 'للوصول إلى جهازك دون شخص أمامه، افتح «الأمان» ثم «فتح إعدادات الأمان» على ذلك الجهاز، وعيّن كلمة مرور، وأضف الجهاز الذي ستتصل منه إلى الأجهزة الموثوقة. ثم استخدم «اتصال بكلمة المرور».',
    en: 'To reach your computer with nobody there, open Security > Open security settings on it, set a password and add the device you connect from as trusted. Then use "Connect with password".', go: 'help.html#own' },
  { id: 'safe', k: ['امان', 'امن', 'خصوصيه', 'تجسس', 'يتجسس', 'اختراق', 'يخترق', 'تشفير', 'مشفر', 'دون علمي', 'بدون علمي', 'احتيال', 'secur', 'safe', 'privacy', 'encrypt', 'hack', 'spy', 'scam'],
    ar: 'لا يدخل أحد إلا بعد موافقتك، أو بكلمة مرور فعّلتها بنفسك لجهاز تثق به. الاتصال مشفّر، ويظهر شريط على الشاشة طوال الجلسة تقطع منه الاتصال. اقبل الطلبات ممن تعرفهم فقط.',
    en: 'Nobody gets in without your approval, or a password that you turned on yourself for a trusted device. The connection is encrypted, and a bar stays on the screen where you can disconnect. Accept requests only from people you know.', go: 'features.html#security' },
  { id: 'files', k: ['ملف', 'نقل', 'انقل', 'ارسال ملفات', 'مجلد', 'نسخ', 'لصق', 'صور', 'file', 'transfer', 'folder', 'copy', 'paste', 'clipboard'],
    ar: 'أثناء الجلسة اضغط «الملفات»، ثم اختر الملفات أو المجلدات وأرسلها. يمكنك إيقاف النقل ومتابعته، أو النسخ في جهاز واللصق في الآخر.',
    en: 'During a session click Files, choose files or folders and send them. You can pause and resume, or copy on one computer and paste on the other.', go: 'features.html#transfer' },
  { id: 'phone', w: 8, k: ['جوال', 'موبايل', 'اندرويد', 'ايفون', 'ايباد', 'تلفوني', 'هاتفي', 'من الهاتف', 'من التلفون', 'apk', 'android', 'iphone', 'ipad', 'ios', 'phone app', 'mobile', 'my phone', 'from a phone', 'from the phone'],
    ar: 'نعم، يمكنك التحكم بلابتوبك من أندرويد وآيفون. في الصفحة التالية التحميل وخطوات التثبيت والاتصال. ويجب أن يكون برنامج ويندوز مثبّتًا على اللابتوب.',
    en: 'Yes, you can control your laptop from Android and iPhone. The next page has the download, setup and connection steps. The Windows program must be installed on the laptop.', go: 'features.html#mobile' },
  { id: 'system', k: ['ويندوز', 'ماك', 'لينكس', 'متطلبات', 'يعمل على', 'windows', 'mac', 'linux', 'requirement', 'tablet'],
    ar: 'البرنامج الأساسي لويندوز 10 و11 بنظام 64 بت، ومعه تطبيق للتحكم من أندرويد وآيفون. لا توجد نسخة لماك حاليًا.',
    en: 'The main program is for 64-bit Windows 10 and 11, with an app to control it from Android and iPhone. There is no Mac version at the moment.', go: 'download.html' },
  { id: 'many', k: ['عده اجهزه', 'اكثر من جهاز', 'تبويب', 'اجهزه كثيره', 'كم جهاز', 'how many computers', 'several', 'multiple', 'many computers', 'tabs'],
    ar: 'نعم، يمكنك الاتصال بعدة أجهزة معًا، كل جهاز في نافذة مستقلة أو في تبويبات. والخطة المجانية تشمل 4 أجهزة مختلفة.',
    en: 'Yes. You can connect to several computers at once, in separate windows or in tabs. The free version covers 4 different computers.', go: 'features.html#organize' },
  { id: 'trouble', w: 6, k: ['مشكل', 'لا يعمل', 'ما يعمل', 'لايعمل', 'ما اشتغل', 'لا يتصل', 'خطا', 'شاشه سودا', 'بطي', 'يقطع', 'ينقطع', 'problem', 'error', 'not work', 'doesn\'t work', 'does not work', 'black screen', 'slow', 'fail'],
    ar: 'تأكد أن الإنترنت يعمل وأن أحدث إصدار مثبّت على الجهازين. إذا استمرت المشكلة، فأرسل لنا صورة الشاشة على واتساب.',
    en: 'Check that both computers are online and have the latest version. If the problem stays, send us a screenshot on WhatsApp.', wa: true, go: 'help.html#fixes' },
  { id: 'contact', w: 3, k: ['تواصل', 'واتس', 'هاتف الشركه', 'رقمكم', 'رقم هاتفكم', 'هاتفكم', 'ايميل', 'بريد', 'موظف', 'شخص حقيقي', 'اكلم', 'contact', 'whatsapp', 'email', 'human', 'phone number', 'talk to'],
    ar: 'يمكنك مراسلتنا على واتساب أو الاتصال بالرقم ‎+967 735 962 962‎، أو الكتابة إلى support@bakrsol.com.',
    en: 'Message us on WhatsApp, call +967 735 962 962 or write to support@bakrsol.com.', wa: true, go: 'contact.html' },
  { id: 'who', k: ['من انت', 'من انتم', 'الشركه', 'المطور', 'بكر', 'ذكاء', 'who are you', 'company', 'developer', 'bakr digital', 'robot', 'are you ai'],
    ar: 'أنا مساعد آلي بإجابات جاهزة عن BakrRemote، وهو برنامج من بكر الحلول الرقمية. لأي سؤال خاص راسلنا على واتساب.',
    en: 'I am an automatic assistant with prepared answers about BakrRemote, a program by Bakr Digital Solutions. For anything special, message us on WhatsApp.', wa: true },
  { id: 'forgot', w: 12, k: ['نسيت', 'استعاده', 'forgot', 'reset password'],
    ar: 'لحساب BakrRemote: اضغط «نسيت كلمة المرور؟» في نافذة الدخول. أما كلمة مرور الدخول إلى جهازك فتُعيَّن من جديد على ذلك الجهاز من «الأمان» ثم «فتح إعدادات الأمان».',
    en: 'For your BakrRemote account, click "Forgot password?" in the sign-in window. The password for reaching your computer is set again on that computer, under Security > Open security settings.', go: 'help.html#guides', wa: true },
  { id: 'uninstall', w: 10, k: ['ازاله', 'ازيل', 'حذف البرنامج', 'الغاء التثبيت', 'الغي البرنامج', 'احذف', 'uninstall', 'remove the program'],
    ar: 'من إعدادات ويندوز افتح «التطبيقات»، ثم اختر BakrRemote واضغط «إلغاء التثبيت».',
    en: 'In Windows Settings open Apps, choose BakrRemote and click Uninstall.' },
  { id: 'update', w: 9, k: ['تحديث', 'احدث', 'update', 'upgrade'],
    ar: 'اضغط «تحديث» حين يظهر في الصفحة الأولى، أو افتح «حول البرنامج» ثم «البحث عن تحديث».',
    en: 'Click Update when it appears on the first page, or open About and choose Check for updates.', go: 'releases.html' },
  { id: 'account', w: 6, k: ['حساب', 'account', 'sign up', 'register'],
    ar: 'الحساب اختياري. فائدته أن تجد أجهزتك المحفوظة على أي جهاز تسجّل الدخول منه.',
    en: 'An account is optional. It keeps your saved computers on every device you sign in on.', go: 'help.html#questions' },
  { id: 'voice', w: 9, k: ['صوت', 'ميكروفون', 'مكالمه', 'voice', 'microphone', 'audio'],
    ar: 'أثناء الجلسة اضغط «تحدّث»، وتبدأ المحادثة الصوتية بعد موافقة الطرف الآخر.',
    en: 'During a session click Talk. Voice chat starts after the other person agrees.', go: 'features.html' },
  { id: 'what', k: ['ما هو', 'ماهو', 'ايش هو', 'وش هو', 'فائده', 'ميزات', 'مميزات', 'مزايا', 'what is', 'feature', 'what can'],
    ar: 'BakrRemote يتيح لك رؤية شاشة جهاز ويندوز آخر والتحكم به ونقل الملفات والمحادثة، بعد موافقة صاحبه.',
    en: 'BakrRemote lets you see and control another Windows computer, transfer files and chat, after its owner agrees.', go: 'features.html' },
];

const TEXT = {
  ar: {
    hi: 'مرحبًا، أنا المساعد الآلي لبرنامج BakrRemote. كيف أساعدك؟',
    none: 'لا أعرف إجابة هذا السؤال. اسأل فريقنا على واتساب، أو اختر أحد الأسئلة بالأسفل.',
    wa: 'مراسلتنا على واتساب', go: 'اقرأ المزيد', phone: 'هذا الملف لويندوز. افتح تطبيق الجوال', get: 'تحميل البرنامج',
    chips: ['كيف أحمّل البرنامج؟', 'كيف أتحكم من الجوال؟', 'كم السعر؟', 'كيف أتصل بجهاز آخر؟', 'هل هو آمن؟', 'عندي مشكلة'],
  },
  en: {
    hi: 'Hello, I am the automatic assistant for BakrRemote. How can I help?',
    none: 'I don\'t know the answer to that. Ask our team on WhatsApp, or pick a question below.',
    wa: 'Message us on WhatsApp', go: 'Read more', phone: 'This file is for Windows. Open the phone app', get: 'Download',
    chips: ['How do I download it?', 'Can I use my phone?', 'What does it cost?', 'How do I connect?', 'Is it safe?', 'I have a problem'],
  },
};

const $ = s => document.querySelector(s);
const words = () => TEXT[document.documentElement.lang] || TEXT.ar;
const waLink = text => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;

// توحيد أشكال الحروف العربية حتى تتطابق "الأسعار" مع "اسعار"
const plain = s => s.toLowerCase().normalize('NFKC')
  .replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/[ىئ]/g, 'ي').replace(/ؤ/g, 'و')
  .replace(/’/g, "'").replace(/[^\p{L}\p{N}' ]/gu, ' ').replace(/\s+/g, ' ').trim();

const stems = w => [w, w.replace(/^[وفبلك]/, ''), w.replace(/^[وفبك]?ال/, ''), w.replace(/^لل/, '')];

function findAnswer(question) {
  const q = plain(question), list = q.split(' ').flatMap(stems);
  let best = null, top = 0;
  for (const a of ANSWERS) {
    let score = 0;
    for (const key of a.k) {
      const k = plain(key);
      const hit = k.includes(' ') ? q.includes(k)
        : list.some(w => k.length < 3 ? w === k : w.startsWith(k));
      if (hit) score += k === 'ويندوز' || k === 'windows' ? 2 : k.length + (k.includes(' ') ? 4 : 0);
    }
    if (a.id === 'hello' || a.id === 'thanks') score = Math.min(score, 1);
    if (score && a.w) score += a.w;
    if (score > top) { top = score; best = a; }
  }
  return best;
}

function icon(id) {
  const ns = 'http://www.w3.org/2000/svg', s = document.createElementNS(ns, 'svg'), u = document.createElementNS(ns, 'use');
  s.setAttribute('class', id === 'wa' ? 'i f' : 'i'); s.setAttribute('aria-hidden', 'true'); u.setAttribute('href', '#' + id);
  s.append(u); return s;
}

function add(text, cls = '') {
  const p = document.createElement('p');
  p.className = cls; p.textContent = text; p.dir = 'auto';
  $('.log').append(p); $('.log').scrollTop = 1e6;
  return p;
}

function addLink(text, href, id) {
  const a = document.createElement('a');
  a.href = href; a.append(icon(id), text);
  if (id === 'wa') a.className = 'wa';
  if (href === FILE) a.dataset.dl = '';
  else if (href.startsWith('http')) { a.target = '_blank'; a.rel = 'noopener'; }
  $('.log').append(a); $('.log').scrollTop = 1e6;
}

function openChat(show = true) {
  const c = $('.chat');
  if (show && !c.dataset.ready) {
    c.dataset.ready = '1';
    add(words().hi);
    for (const q of words().chips) {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = q; b.dataset.q = q; $('.chips').append(b);
    }
  }
  const was = c.classList.contains('on');
  c.classList.toggle('on', show);
  $('.ai').setAttribute('aria-expanded', show);
  if (show) setTimeout(() => $('#ask-text').focus({ preventScroll: true }), 60);
  else if (was) $('.ai').focus({ preventScroll: true });
}

function reply(question) {
  add(question, 'me');
  const wait = add('', 'wait');
  wait.append(...[1, 2, 3].map(() => document.createElement('i')));
  setTimeout(() => {
    if (!wait.isConnected) return;
    wait.remove();
    const a = findAnswer(question), t = words();
    add(a ? a[document.documentElement.lang] : t.none);
    if (a?.get) addLink(t.get, FILE, 'down');
    if (a?.go) addLink(t.go, a.go, 'web');
    if (!a || a.wa) addLink(t.wa, waLink('BakrRemote: ' + question), 'wa');
  }, 600);
}

document.addEventListener('click', e => {
  const hit = s => e.target.closest(s);
  if (hit('[data-chat]')) { e.preventDefault(); return openChat(!hit('.ai') || !$('.chat').classList.contains('on')); }
  if (hit('[data-close]')) return openChat(false);
  if (hit('[data-hide]')) { $('.toast').hidden = true; return; }
  if (hit('[data-dl]')) {
    menu(false); $('.toast').hidden = false;
    // ملف ويندوز لا يعمل على الجوال، فندلّ الزائر على تطبيق الجوال
    const link = $('.toast a');
    if (/Android|iPhone|iPad/.test(navigator.userAgent)) { link.href = link.getAttribute('href').replace('download.html#install', 'features.html#mobile'); link.textContent = words().phone; }
  }
  if (hit('[data-q]')) return reply(hit('[data-q]').dataset.q);
  if (hit('.log a:not([target])')) openChat(false);
});

document.addEventListener('submit', e => {
  if (!e.target.closest('.chat')) return;
  e.preventDefault();
  const box = $('#ask-text'), q = box.value.trim();
  if (q) { box.value = ''; reply(q); }
});

document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if ($('.head').classList.contains('open')) { menu(false); $('.burger').focus(); }
  if ($('.chat').classList.contains('on')) openChat(false);
});


// قائمة الهاتف
function menu(show) {
  $('.head').classList.toggle('open', show);
  $('.burger').setAttribute('aria-expanded', show);
  document.body.style.overflow = show ? 'hidden' : '';
}

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const all = (s, from = document) => [...from.querySelectorAll(s)];

// العرض الرئيسي: مؤشر واحد على شاشتين
function scene(el) {
  const big = el.querySelector('.big .desk');
  let timers = [], free = false;
  const home = [document.documentElement.dir === 'rtl' ? 18 : 82, 80];
  const at = (x, y) => { el.style.setProperty('--x', x + '%'); el.style.setProperty('--y', y + '%'); };
  const press = () => {
    el.classList.add('press');
    setTimeout(() => el.classList.remove('press'), 180);
    setTimeout(() => el.classList.add('fixed'), 260);
  };
  const target = () => {
    const b = big.querySelector('.fix').getBoundingClientRect(), d = big.getBoundingClientRect();
    return b.width ? [(b.left + b.width * .55 - d.left) / d.width * 100, (b.top + b.height * .5 - d.top) / d.height * 100] : [50, 60];
  };
  const play = () => {
    if (free) return;
    el.classList.add('auto'); el.classList.remove('fixed'); at(...home);
    timers = [setTimeout(() => at(...target()), 900), setTimeout(press, 2200), setTimeout(() => at(...home), 3300)];
  };
  if (calm) { at(...target()); return; }
  at(...home);
  new IntersectionObserver((l, o) => { if (l.some(x => x.isIntersecting)) { o.disconnect(); play(); timers.push(setTimeout(play, 7500)); } }, { threshold: .4 }).observe(el);
  const follow = e => {
    const d = big.getBoundingClientRect();
    if (!free) { free = true; timers.forEach(clearTimeout); el.classList.remove('auto', 'fixed'); }
    at((e.clientX - d.left) / d.width * 100, (e.clientY - d.top) / d.height * 100);
  };
  big.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') follow(e); });
  big.addEventListener('click', e => {
    const was = el.classList.contains('fixed') && free;
    follow(e);
    if (e.target.closest('.fix') || e.pointerType === 'touch') press();
    else if (was) el.classList.remove('fixed');
  });
}

// تبويبات تعمل بالماوس ولوحة المفاتيح
function tabs(el, k) {
  const list = el.querySelector('[role=tablist]'), t = all('[role=tab]', list), p = all('[role=tabpanel]', el).filter(x => x.closest('[data-tabs]') === el);
  const show = i => t.forEach((b, j) => {
    b.setAttribute('aria-selected', i === j); b.tabIndex = i === j ? 0 : -1; p[j].hidden = i !== j;
    if (i === j && !calm) p[j].classList.add('play');
  });
  t.forEach((b, i) => {
    b.id = `tab-${k}-${i}`; p[i].id = `panel-${k}-${i}`; b.setAttribute('aria-controls', p[i].id); p[i].setAttribute('aria-labelledby', b.id);
    b.addEventListener('click', () => show(i));
    b.addEventListener('keydown', e => {
      const back = document.documentElement.dir === 'rtl' ? 'ArrowRight' : 'ArrowLeft', next = back === 'ArrowLeft' ? 'ArrowRight' : 'ArrowLeft';
      const step = [next, 'ArrowDown'].includes(e.key) ? 1 : [back, 'ArrowUp'].includes(e.key) ? -1 : 0;
      if (!step) return;
      e.preventDefault(); const n = (i + step + t.length) % t.length; show(n); t[n].focus();
    });
  });
}

function files(el) {
  const go = () => {
    el.classList.remove('sent'); el.querySelector('.prog').classList.remove('fin'); void el.offsetWidth;
    el.classList.add('sent'); setTimeout(() => el.querySelector('.prog').classList.add('fin'), calm ? 0 : 1800);
  };
  el.querySelector('button').addEventListener('click', go);
  if (!calm) new IntersectionObserver((l, o) => { if (l.some(x => x.isIntersecting)) { o.disconnect(); setTimeout(go, 700); } }, { threshold: .6 }).observe(el);
}

function ask(el) {
  const out = el.querySelector('output'), text = out.querySelector('span');
  const end = yes => { out.classList.toggle('no', !yes); text.textContent = yes ? text.dataset.y : text.dataset.n; el.classList.add('done'); out.querySelector('use').setAttribute('href', yes ? '#ok' : '#x'); el.querySelector('[data-again]').focus({ preventScroll: true }); };
  el.querySelector('[data-yes]').addEventListener('click', () => end(true));
  el.querySelector('[data-no]').addEventListener('click', () => end(false));
  el.querySelector('[data-again]').addEventListener('click', () => { el.classList.remove('done'); el.querySelector('[data-yes]').focus({ preventScroll: true }); });
}

// أي خطة تكفيك؟
function calc(el) {
  const ar = document.documentElement.lang === 'ar', far = $('#c-far'), own = $('#c-own');
  const run = () => {
    const f = +far.value, o = +own.value;
    all('output.n', el).forEach((x, i) => x.textContent = [f, o][i]);
    const k = f <= 4 ? 0 : o === 1 ? 1 : o <= 3 ? 2 : o <= 10 ? 3 : 4;
    $('#c-plan').textContent = (ar ? ['المجانية', 'الفردية', 'باقة المكتب', 'باقة الأعمال', 'خطة خاصة لفريقك'] : ['Free', 'Solo', 'Office', 'Business', 'A custom plan'])[k];
    $('#c-why').textContent = (ar
      ? ['تكفيك مجانًا، حتى 4 أجهزة مختلفة.', '5 دولارات شهريًا أو 49 سنويًا، من جهاز واحد إلى أي عدد من الأجهزة.', '12 دولارًا شهريًا أو 119 سنويًا، بكود واحد لثلاثة من أجهزتك.', '29 دولارًا شهريًا أو 289 سنويًا، بكود واحد لعشرة من أجهزتك.', `نجهّز لك خطة تناسب ${o} جهازًا تتصل منها.`]
      : ['The free plan is enough: up to 4 different computers.', '$5 a month or $49 a year, from one computer to any number.', '$12 a month or $119 a year, one code for three of your computers.', '$29 a month or $289 a year, one code for ten of your computers.', `We prepare a plan for your ${o} computers.`])[k];
    const b = $('#c-go');
    b.textContent = k ? (ar ? (k < 4 ? 'اشترك عبر واتساب' : 'اطلب عرض سعر') : (k < 4 ? 'Subscribe on WhatsApp' : 'Get a quote')) : (ar ? 'حمّل مجانًا' : 'Download free');
    b.href = k ? waLink(ar ? `مرحبًا، أريد الاشتراك في BakrRemote. أتصل من ${o} جهاز بنحو ${f} جهازًا.` : `Hello, I would like to subscribe to BakrRemote. I connect from ${o} computer(s) to about ${f}.`) : FILE;
  };
  far.addEventListener('input', run); own.addEventListener('input', run); run();
}

// البحث في المساعدة
function help(box) {
  const items = all('#helpbody details').map(d => [d, plain(d.textContent)]);
  box.addEventListener('input', () => {
    const q = plain(box.value).split(' ').filter(Boolean).flatMap(w => [w.replace(/^ال/, '')]);
    let hits = 0;
    for (const [d, t] of items) { const on = q.every(w => t.includes(w)); d.hidden = !on; hits += on; }
    all('#helpbody .hsec').forEach(s => { if (s.querySelector('details')) s.hidden = !s.querySelector('details:not([hidden])'); });
    $('#nohit').hidden = hits > 0;
  });
}

function contact(form) {
  const MAIL = { 'المبيعات': 'sales@bakrsol.com', Sales: 'sales@bakrsol.com', 'الدعم الفني': 'support@bakrsol.com', Support: 'support@bakrsol.com' };
  // الإرسال من الموقع عبر FormSubmit إلى بريد القسم المختار
  async function send(btn, { name, topic, msg }) {
    const box = $('#f-contact'), contact = box.value.trim();
    $('#f-need').hidden = !!contact; box.setAttribute('aria-invalid', !contact);
    $('#f-ok').hidden = $('#f-fail').hidden = true;
    if (!contact) return box.focus();
    const to = MAIL[topic] || 'info@bakrsol.com';
    btn.disabled = true;
    try {
      const res = await fetch('https://formsubmit.co/ajax/' + to, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, signal: AbortSignal.timeout(15000),
        body: JSON.stringify({ _subject: 'BakrRemote - ' + topic, _template: 'table', _honey: $('#f-web').value,
          name, contact, topic, message: msg, ...(/^\S+@\S+\.\S+$/.test(contact) && { email: contact }) }),
      });
      const data = await res.json();
      if (!res.ok || String(data.success) !== 'true') throw new Error(data.message);
      form.reset(); $('#f-ok').hidden = false;
    } catch {
      const a = $('#f-fail a'); a.href = `mailto:${to}?subject=${encodeURIComponent('BakrRemote - ' + topic)}&body=${encodeURIComponent(msg)}`; a.textContent = to;
      $('#f-fail').hidden = false;
    } finally { btn.disabled = false; }
  }
  form.addEventListener('submit', e => {
    e.preventDefault();
    const msg = $('#f-msg').value.trim(), name = $('#f-name').value.trim(), topic = form.elements.topic.value;
    $('#f-err').hidden = !!msg; $('#f-msg').setAttribute('aria-invalid', !msg);
    if (!msg) return $('#f-msg').focus();
    const text = `BakrRemote - ${topic}${name ? '\n' + name : ''}\n\n${msg}`;
    if (e.submitter?.value === 'wa') return void open(waLink(text), '_blank', 'noopener');
    send(e.submitter || $('button[value=site]', form), { name, topic, msg });
  });
}

// يفتح السؤال الذي يشير إليه الرابط
// أسهم السلايدر والتمرير بالإصبع. التبويبات نفسها تديرها tabs
function slider(el) {
  const t = all('[role=tab]', el), rtl = document.documentElement.dir === 'rtl';
  const go = d => t[(t.findIndex(b => b.getAttribute('aria-selected') === 'true') + d + t.length) % t.length].click();
  all('[data-step]', el).forEach(b => b.addEventListener('click', () => go(+b.dataset.step)));
  let x = null, y = 0, swiped = false;
  el.addEventListener('touchstart', e => { x = e.touches[0].clientX; y = e.touches[0].clientY; swiped = false; }, { passive: true });
  el.addEventListener('touchend', e => {
    if (x === null) return;
    const dx = e.changedTouches[0].clientX - x, dy = e.changedTouches[0].clientY - y; x = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) { swiped = true; go((dx < 0) !== rtl ? 1 : -1); }
  });
  el.addEventListener('click', e => { if (swiped) { e.preventDefault(); e.stopPropagation(); swiped = false; } }, true);
  el.addEventListener('animationend', e => { if (e.animationName === 'lid') el.classList.add('opened'); });
}

function openHash() {
  const id = decodeURIComponent(location.hash.slice(1)), d = id && document.getElementById(id);
  if (d?.tagName === 'DETAILS') { d.open = true; d.scrollIntoView(); }
  const panel = d && d.closest('[role=tabpanel]');
  if (panel) { document.getElementById(panel.getAttribute('aria-labelledby'))?.click(); d.closest('section').scrollIntoView(); }
}

function start() {
  $('.burger').addEventListener('click', () => menu(!$('.head').classList.contains('open')));
  all('.nav a').forEach(a => a.addEventListener('click', () => menu(false)));
  all('.scene').forEach(scene); all('[data-tabs]').forEach(tabs); all('[data-slider]').forEach(slider); all('[data-files]').forEach(files); all('[data-ask]').forEach(ask);
  if ($('[data-calc]')) calc($('[data-calc]'));
  if ($('#find')) help($('#find'));
  if ($('#ask')) contact($('#ask'));
  openHash();
  if (!('IntersectionObserver' in window)) return;
  // القسم الحالي في شريط المميزات
  const jump = all('.jump a');
  if (jump.length) {
    const spy = new IntersectionObserver(l => l.forEach(x => {
      if (!x.isIntersecting) return jump.forEach(a => a.hash === '#' + x.target.id && a.classList.remove('now'));
      jump.forEach(a => { const on = a.hash === '#' + x.target.id; a.classList.toggle('now', on); if (on) { const r = a.parentElement; r.scrollTo({ left: a.offsetLeft - r.offsetLeft - r.clientWidth / 2 + a.clientWidth / 2, behavior: calm ? 'auto' : 'smooth' }); } });
    }), { rootMargin: '-35% 0px -60%' });
    all('.jumped').forEach(s => spy.observe(s));
  }
  if (calm) return;
  // ظهور هادئ لما تحت الشاشة. يبقى المحتوى ظاهرًا إن لم يعمل السكربت
  const seen = new IntersectionObserver(l => l.forEach(x => {
    if (!x.isIntersecting) return;
    seen.unobserve(x.target); x.target.classList.remove('wait-in'); x.target.classList.add('come', 'play');
    x.target.addEventListener('animationend', e => { if (e.target === x.target) x.target.classList.remove('come'); });
  }), { rootMargin: '0px 0px -8%' });
  all('.xshow>*,.xstats>*>*,.gal>*,.sec>*>h2,.faq details,.top2,.tile,.shots li,.extra li,.cards4 li,.steps li,.why li,.plan,.feat>*,.case>*,.tunnel,.locks li,.rel,.slider').forEach(el => {
    if (el.getBoundingClientRect().top < innerHeight) return el.classList.add('play');
    el.style.setProperty('--d', `${[...el.parentElement.children].indexOf(el) % (el.matches('.lap') ? 2 : 3) * (el.matches('.lap') ? .18 : .09)}s`);
    el.classList.add('wait-in'); seen.observe(el);
  });
}

// يأخذ رقم الإصدار ورابط الملف من آخر Release على GitHub، إن وُجد
async function latest() {
  if (!AUTO_RELEASE) return;
  let r = null;
  try {
    r = JSON.parse(sessionStorage.getItem('release'));
    if (!r || Date.now() - r.at > 6e5) {
      const d = await (await fetch(RELEASE)).json(), f = (d.assets || []).find(x => /\.exe$/i.test(x.name));
      r = { at: Date.now(), url: f?.browser_download_url, size: f && Math.round(f.size / 1048576), ver: (f?.name.match(/\d+(\.\d+)+/) || d.tag_name?.match(/\d+(\.\d+)+/) || [])[0] };
      sessionStorage.setItem('release', JSON.stringify(r));
    }
  } catch { return; }
  if (!r?.url?.startsWith('https://github.com/')) return;
  FILE = r.url;
  all('[data-dl]').forEach(a => a.href = r.url);
  if (r.ver) all('[data-ver]').forEach(x => x.textContent = r.ver);
  all('[data-size]').forEach(x => x.textContent = r.size);
}

// إذا رُفعت نسخة أحدث من الصفحة والمتصفح يعرض نسخة محفوظة، يعيد تحميلها مرة واحدة
async function fresh() {
  if (!location.protocol.startsWith('http')) return;
  const mine = Date.parse(document.lastModified), t0 = Date.now(), key = 'fresh:' + location.pathname;
  try {
    const h = (await fetch(location.pathname, { method: 'HEAD', cache: 'no-cache' })).headers.get('last-modified');
    if (!h || Date.parse(h) - mine < 1500 || sessionStorage.getItem(key) === h) return;
    sessionStorage.setItem(key, h);
    if (Date.now() - t0 < 4000 && scrollY < 80 && !document.activeElement?.matches('input,textarea')) location.reload();
  } catch { /* يبقى الموقع كما هو */ }
}

// زر العودة إلى أعلى الصفحة
if ($('.fab')) {
  const up = document.createElement('button'), ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg'), path = document.createElementNS(ns, 'path');
  up.type = 'button'; up.className = 'totop';
  up.setAttribute('aria-label', document.documentElement.lang === 'en' ? 'Back to top' : 'العودة إلى أعلى الصفحة');
  svg.setAttribute('class', 'i'); svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('viewBox', '0 0 24 24');
  path.setAttribute('d', 'M12 19V5M5 12l7-7 7 7'); svg.append(path); up.append(svg);
  up.addEventListener('click', () => {
    scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    $('.head .brand')?.focus({ preventScroll: true });
  });
  $('.fab').prepend(up);
}
const onTop = () => { $('.head').classList.toggle('up', scrollY > 8); document.body.classList.toggle('scrolled', scrollY > 300); document.body.classList.toggle('far', scrollY > 600); };
addEventListener('scroll', onTop, { passive: true }); onTop();
addEventListener('hashchange', openHash);
// شريط تقدّم مضيء أعلى الصفحة
const bar = document.body.appendChild(document.createElement('div'));
bar.className = 'progress'; bar.setAttribute('aria-hidden', 'true');
const progress = () => bar.style.setProperty('--p', Math.min(1, scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)));
addEventListener('scroll', progress, { passive: true }); addEventListener('resize', progress); progress();
// إضاءة القسم الذي ينتقل إليه الزائر
const light = hash => {
  const t = hash.length > 1 && document.getElementById(decodeURIComponent(hash.slice(1)));
  if (!t) return;
  t.classList.remove('lit'); void t.offsetWidth; t.classList.add('lit');
  setTimeout(() => t.classList.remove('lit'), 1800);
};
addEventListener('click', e => { const a = e.target.closest('a[href*="#"]'); if (a && a.pathname === location.pathname) light(a.hash); });
light(location.hash);
// ضوء يتبع المؤشر على البطاقات والواجهة الداكنة
if (matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches)
  addEventListener('pointermove', e => {
    const c = e.target.closest?.('.xhero,.plan,.why li,.extra li,.cards4 li,.tile,.redband');
    if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty('--mx', e.clientX - r.left + 'px'); c.style.setProperty('--my', e.clientY - r.top + 'px');
  }, { passive: true });
start(); latest(); fresh();

// عرض الصور فوق الصفحة مع زر إغلاق. دون السكربت يفتح الرابط الصورة كالمعتاد
document.addEventListener('click', e => {
  const a = e.target.closest('a[href*=".webp"]');
  if (!a || e.ctrlKey || e.metaKey || e.shiftKey || !window.HTMLDialogElement) return;
  e.preventDefault();
  const box = document.createElement('dialog'), img = document.createElement('img'), btn = document.createElement('button');
  const label = document.documentElement.lang === 'en' ? 'Close' : 'إغلاق';
  box.className = 'zoom';
  img.src = a.href;
  img.alt = a.querySelector('img')?.alt || '';
  btn.type = 'button';
  btn.append(icon('x'), label);
  let view = img;
  if (a.classList.contains('pg')) { view = document.createElement('span'); view.className = a.className; view.append(img); }
  box.append(btn, view);
  box.addEventListener('click', ev => { if (ev.target !== img) box.close(); });
  box.addEventListener('close', () => { box.remove(); document.body.style.overflow = ''; a.focus({ preventScroll: true }); });
  document.body.append(box);
  document.body.style.overflow = 'hidden';
  box.showModal();
});
if(location.protocol==='http:'&&location.hostname==='remote.bakrsol.com')location.replace('https:'+location.href.slice(5));
// على الخادم يظهر العنوان نظيفًا دون index.html، ومن الملفات المحلية يبقى المسار كما هو
if(location.protocol.startsWith('http')&&location.pathname.endsWith('/index.html'))history.replaceState(null,'',location.pathname.slice(0,-10)+location.search+location.hash);

// يفتح القسم المطوي عند الانتقال إليه برابط
const openTarget = () => {
  const el = location.hash && document.getElementById(location.hash.slice(1));
  const box = el && el.closest('details');
  if (box && !box.open) { box.open = true; el.scrollIntoView(); }
};
addEventListener('hashchange', openTarget);
openTarget();

// زر التحميل الرئيسي يناسب جهاز الزائر
(() => {
  const ua = navigator.userAgent, android = /Android/i.test(ua), ios = /iPhone|iPad|iPod/i.test(ua);
  if (!android && !ios) return;
  const en = document.documentElement.lang === 'en', base = en ? '../' : '';
  document.querySelectorAll('.head [data-dl], .xhero [data-dl], .cta [data-dl]').forEach(a => {
    a.removeAttribute('data-dl');
    a.href = android ? base + 'downloads/BakrRemote-Android-1.0.1.apk' : 'features.html#iphone';
    if (android) a.setAttribute('download', '');
    const text = android ? (en ? 'Get for Android' : 'تحميل لأندرويد') : (en ? 'Open on iPhone' : 'فتح على آيفون');
    [...a.childNodes].filter(n => n.nodeType === 3 && n.textContent.trim()).forEach(n => n.textContent = text);
  });
})();

// على الجوال: تختفي الأزرار العائمة عند النزول وتعود عند الصعود
(() => {
  const fab = document.querySelector('.fab');
  if (!fab) return;
  let last = scrollY;
  addEventListener('scroll', () => {
    const y = scrollY, end = y + innerHeight >= document.documentElement.scrollHeight - 40;
    if (Math.abs(y - last) < 8) return;
    fab.classList.toggle('away', y > last && y > 300 && !end);
    last = y;
  }, { passive: true });
})();

// صفحة المميزات: موضوع واحد في كل مرة. يبقى المحتوى كله ظاهرًا إن لم يعمل السكربت
(() => {
  const nav = document.querySelector('.ftabs');
  if (!nav) return;
  const links = [...nav.querySelectorAll('a')], byId = id => document.getElementById(id);
  const groups = [['control', 'new'], ['transfer'], ['security'], ['mobile'], ['uses']].map(g => g.map(byId).filter(Boolean));
  const en = document.documentElement.lang === 'en';
  const next = document.createElement('p');
  next.className = 'fnext';
  let now = -1;
  const show = i => {
    now = i;
    groups.forEach((g, j) => g.forEach(el => el.hidden = i !== j));
    links.forEach((a, j) => { a.classList.toggle('now', i === j); if (i === j) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    const n = (i + 1) % groups.length;
    next.innerHTML = `<a class="btn b" href="#${groups[n][0].id}">${en ? 'Next: ' : 'التالي: '}${links[n].textContent}</a>`;
    groups[i][groups[i].length - 1].after(next);
  };
  const route = scroll => {
    const id = decodeURIComponent(location.hash.slice(1)), t = id && byId(id);
    const i = t ? groups.findIndex(g => g.some(el => el === t || el.contains(t))) : -1;
    show(i < 0 ? Math.max(now, 0) : i);
    if (i < 0 || !scroll) return;
    const panel = t.closest('[role=tabpanel]');
    if (panel) byId(panel.getAttribute('aria-labelledby'))?.click();
    if (t.tagName === 'DETAILS') t.open = true;
    const to = groups[i].includes(t) || panel ? nav : t;
    requestAnimationFrame(() => to.scrollIntoView());
  };
  addEventListener('hashchange', () => route(true));
  nav.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (a && a.hash === location.hash) { e.preventDefault(); route(true); }
  });
  route(true);
})();
