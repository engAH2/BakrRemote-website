// BakrRemote: القائمة، الحركات، زر التحميل، والمساعد.
// لتعديل إجابات المساعد عدّل القائمة ANSWERS: الكلمات k، ثم الإجابة بالعربية ar والإنجليزية en.
'use strict';

const PHONE = '967735962962';

const ANSWERS = [
  { id: 'hello', k: ['السلام', 'مرحب', 'اهلا', 'هلا', 'هاي', 'صباح', 'مساء', 'hello', 'hi', 'hey', 'good morning'],
    ar: 'أهلًا بك. اسألني عن التحميل أو السعر أو طريقة الاتصال أو الأمان.',
    en: 'Hello. Ask me about the download, prices, connecting or security.' },
  { id: 'thanks', k: ['شكر', 'تسلم', 'يعطيك العافيه', 'thank', 'thx'],
    ar: 'على الرحب والسعة. هل لديك سؤال آخر؟', en: 'You are welcome. Anything else?' },
  { id: 'warning', k: ['تحذير', 'فيروس', 'موقع رقميا', 'توقيع', 'smartscreen', 'يمنع', 'محظور', 'warning', 'virus', 'signed', 'blocked'],
    ar: 'يعرض ويندوز تحذيرًا لأن البرنامج غير موقّع رقميًا بعد. إذا حمّلته من هذا الموقع، فاضغط «مزيد من المعلومات» ثم «تشغيل على أي حال». لا تشغّل ملفًا حصلت عليه من مكان آخر.',
    en: 'Windows warns because the program is not digitally signed yet. If you downloaded it from this site, choose "More info", then "Run anyway". Don\'t run a file that you got elsewhere.' },
  { id: 'download', k: ['تحميل', 'حمل', 'تنزيل', 'نزل', 'تثبيت', 'ثبت', 'اثبت', 'احمل', 'رابط', 'نسخه', 'download', 'install', 'setup', 'get it'],
    ar: 'حمّل البرنامج من قسم التحميل، ثم ثبّته على الجهازين. يحتاج إلى ويندوز 10 أو 11 بنظام 64 بت.',
    en: 'Get the program from the download section and install it on both computers. It needs 64-bit Windows 10 or 11.', go: '#download' },
  { id: 'price', k: ['سعر', 'اسعار', 'بكم', 'كم ثمن', 'كم يكلف', 'كم قيمه', 'تكلف', 'اشتراك', 'اشترك', 'شراء', 'اشتري', 'دفع', 'ادفع', 'مجاني', 'مجانا', 'فلوس', 'خصم', 'price', 'cost', 'pay', 'buy', 'free', 'subscri', 'how much'],
    ar: 'الاتصال بأربعة أجهزة مختلفة مجاني. لأكثر من ذلك تحتاج إلى كود تفعيل، والسعر حسب عدد الأجهزة والمدة. راسلنا على واتساب لتعرف السعر.',
    en: 'Connecting to 4 different computers is free. For more you need an activation code. The price depends on the number of computers and the duration. Message us on WhatsApp for a price.', wa: true },
  { id: 'code', k: ['كود', 'تفعيل', 'تجديد', 'اجدد', 'افعل', 'code', 'activat', 'renew', 'license', 'اجدد الاشتراك', 'تجديد الاشتراك'],
    ar: 'افتح صفحة «الاشتراك» في البرنامج، واكتب كود التفعيل، ثم اضغط «تفعيل». للتجديد اكتب الكود الجديد في المكان نفسه. تحصل على الكود منا عبر واتساب.',
    en: 'Open Subscription in the program, enter the activation code and click Activate. To renew, enter the new code in the same place. You get the code from us on WhatsApp.', wa: true },
  { id: 'connect', k: ['اتصل', 'اتصال', 'اربط', 'ربط', 'كيف يعمل', 'طريقه', 'استخدم', 'رقم الجهاز', 'خطوات', 'connect', 'how does it work', 'how it works', 'use it', 'steps'],
    ar: 'ثبّت البرنامج على الجهازين. اطلب من صاحب الجهاز الآخر رقمه المكوّن من 9 خانات، واكتبه في خانة «الجهاز البعيد»، ثم اضغط «اتصال». تظهر الشاشة بعد أن يوافق.',
    en: 'Install the program on both computers. Ask the other person for their 9-digit number, enter it under Remote computer and click Connect. You see the screen after they accept.', go: '#how' },
  { id: 'password', k: ['كلمه مرور', 'كلمه المرور', 'كلمه السر', 'باسورد', 'بدون موافقه', 'دون موافقه', 'جهازي من بعيد', 'غير المراقب', 'password', 'unattended', 'without approval', 'my own computer'],
    ar: 'للوصول إلى جهازك دون شخص أمامه، افتح «الأمان» ثم «فتح إعدادات الأمان» على ذلك الجهاز، وعيّن كلمة مرور، وأضف الجهاز الذي ستتصل منه إلى الأجهزة الموثوقة. ثم استخدم «اتصال بكلمة المرور».',
    en: 'To reach your computer with nobody there, open Security > Open security settings on it, set a password and add the device you connect from as trusted. Then use "Connect with password".' },
  { id: 'safe', k: ['امان', 'امن', 'خصوصيه', 'تجسس', 'يتجسس', 'اختراق', 'يخترق', 'تشفير', 'مشفر', 'دون علمي', 'بدون علمي', 'احتيال', 'secur', 'safe', 'privacy', 'encrypt', 'hack', 'spy', 'scam'],
    ar: 'لا يدخل أحد إلا بعد موافقتك، أو بكلمة مرور فعّلتها بنفسك لجهاز تثق به. الاتصال مشفّر، ويظهر شريط على الشاشة طوال الجلسة تقطع منه الاتصال. لا تقبل طلبًا من شخص لا تعرفه.',
    en: 'Nobody gets in without your approval, or a password that you turned on yourself for a trusted device. The connection is encrypted, and a bar stays on the screen where you can disconnect. Never accept a request from somebody you don\'t know.', go: '#privacy' },
  { id: 'files', k: ['ملف', 'نقل', 'انقل', 'ارسال ملفات', 'مجلد', 'نسخ', 'لصق', 'صور', 'file', 'transfer', 'folder', 'copy', 'paste', 'clipboard'],
    ar: 'أثناء الجلسة اضغط «الملفات»، ثم اختر الملفات أو المجلدات وأرسلها. يمكنك إيقاف النقل ومتابعته، أو النسخ في جهاز واللصق في الآخر.',
    en: 'During a session click Files, choose files or folders and send them. You can pause and resume, or copy on one computer and paste on the other.', go: '#features' },
  { id: 'system', k: ['ويندوز', 'جوال', 'اندرويد', 'ايفون', 'ماك', 'لينكس', 'هاتف', 'متطلبات', 'يعمل على', 'windows', 'android', 'iphone', 'mac', 'linux', 'phone app', 'mobile', 'requirement', 'tablet'],
    ar: 'البرنامج مخصص لويندوز 10 و11 بنظام 64 بت. لا توجد نسخة للجوال أو ماك حاليًا.',
    en: 'The program is made for 64-bit Windows 10 and 11. There is no version for phones or Mac at the moment.' },
  { id: 'many', k: ['عده اجهزه', 'اكثر من جهاز', 'تبويب', 'اجهزه كثيره', 'several', 'multiple', 'many computers', 'tabs'],
    ar: 'نعم، يفتح كل جهاز في تبويب داخل نافذة واحدة، وتنتقل بينها بضغطة. المجاني يكفي لأربعة أجهزة مختلفة.',
    en: 'Yes. Each computer opens as a tab in one window. The free version covers 4 different computers.' },
  { id: 'trouble', k: ['مشكل', 'لا يعمل', 'ما يعمل', 'لايعمل', 'ما اشتغل', 'لا يتصل', 'خطا', 'شاشه سودا', 'بطي', 'يقطع', 'ينقطع', 'problem', 'error', 'not work', 'doesn\'t work', 'does not work', 'black screen', 'slow', 'fail'],
    ar: 'تأكد أن الإنترنت يعمل وأن أحدث إصدار مثبّت على الجهازين. إذا استمرت المشكلة، فأرسل لنا صورة الشاشة على واتساب.',
    en: 'Check that both computers are online and have the latest version. If the problem stays, send us a screenshot on WhatsApp.', wa: true },
  { id: 'contact', k: ['تواصل', 'واتس', 'هاتف الشركه', 'رقمكم', 'ايميل', 'بريد', 'موظف', 'شخص حقيقي', 'اكلم', 'contact', 'whatsapp', 'email', 'human', 'phone number', 'talk to'],
    ar: 'يمكنك مراسلتنا على واتساب أو الاتصال بالرقم ‎+967 735 962 962‎، أو الكتابة إلى Engabobakrh@gmail.com.',
    en: 'Message us on WhatsApp, call +967 735 962 962 or write to Engabobakrh@gmail.com.', wa: true },
  { id: 'who', k: ['من انت', 'من انتم', 'الشركه', 'المطور', 'بكر', 'ذكاء', 'who are you', 'company', 'developer', 'bakr digital', 'robot', 'are you ai'],
    ar: 'أنا مساعد آلي بإجابات جاهزة عن BakrRemote، وهو برنامج من بكر الحلول الرقمية. لأي سؤال خاص راسلنا على واتساب.',
    en: 'I am an automatic assistant with prepared answers about BakrRemote, a program by Bakr Digital Solutions. For anything special, message us on WhatsApp.', wa: true },
  { id: 'what', k: ['ما هو', 'ماهو', 'ايش هو', 'وش هو', 'فائده', 'ميزات', 'مميزات', 'مزايا', 'what is', 'feature', 'what can'],
    ar: 'BakrRemote يتيح لك رؤية شاشة جهاز ويندوز آخر والتحكم به ونقل الملفات والمحادثة، بعد موافقة صاحبه.',
    en: 'BakrRemote lets you see and control another Windows computer, transfer files and chat, after its owner agrees.', go: '#features' },
];

const TEXT = {
  ar: {
    hi: 'مرحبًا، أنا المساعد الآلي لبرنامج BakrRemote. كيف أساعدك؟',
    none: 'لا أعرف إجابة هذا السؤال. اسأل فريقنا على واتساب، أو اختر أحد الأسئلة بالأسفل.',
    nofile: 'رابط التحميل غير متاح الآن. اطلبه منا على واتساب وسنرسله لك.',
    preview: 'هذه معاينة خاصة. سيبدأ التحميل من هذا الزر بعد رفع الموقع على الاستضافة.',
    wa: 'مراسلتنا على واتساب', go: 'عرض القسم', want: 'أريد رابط تحميل BakrRemote',
    chips: ['كيف أحمّل البرنامج؟', 'كم السعر؟', 'كيف أتصل بجهاز آخر؟', 'هل هو آمن؟', 'عندي مشكلة'],
  },
  en: {
    hi: 'Hello, I am the automatic assistant for BakrRemote. How can I help?',
    none: 'I don\'t know the answer to that. Ask our team on WhatsApp, or pick a question below.',
    nofile: 'The download is not available right now. Ask us on WhatsApp and we will send it.',
    preview: 'This is a private preview. The download starts from this button once the site is on its hosting.',
    wa: 'Message us on WhatsApp', go: 'Show me', want: 'I would like the download link for BakrRemote',
    chips: ['How do I download it?', 'What does it cost?', 'How do I connect?', 'Is it safe?', 'I have a problem'],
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
    if (a?.go) addLink(t.go, a.go, 'mon');
    if (!a || a.wa) addLink(t.wa, waLink('BakrRemote: ' + question), 'wa');
  }, 600);
}

// يتأكد أن ملف البرنامج موجود على الاستضافة قبل بدء التحميل
async function download(link) {
  const t = words();
  if (document.documentElement.dataset.preview) { openChat(); add(t.preview); return; }
  let there = true;
  try {
    const r = await fetch(link.href, { method: 'HEAD' });
    there = r.ok && !(r.headers.get('content-type') || '').includes('text/html');
  } catch { /* تعذر الفحص: نترك المتصفح يحاول */ }
  if (there) location.href = link.href;
  else { openChat(); add(t.nofile); addLink(t.wa, waLink(t.want), 'wa'); }
}

function menu(open) {
  $('.top').classList.toggle('open', open);
  $('.menu').setAttribute('aria-expanded', open);
}

document.addEventListener('click', e => {
  const hit = s => e.target.closest(s);
  if (hit('.menu')) return menu(!$('.top').classList.contains('open'));
  if (hit('nav a') || !hit('.top')) menu(false);
  if (hit('[data-chat]')) { e.preventDefault(); return openChat(!hit('.ai') || !$('.chat').classList.contains('on')); }
  if (hit('[data-close]')) return openChat(false);
  if (hit('[data-q]')) return reply(hit('[data-q]').dataset.q);
  if (hit('#get')) { e.preventDefault(); return download(hit('#get')); }
  if (hit('.log a[href^="#"]') && innerWidth < 900) openChat(false);
});

document.addEventListener('submit', e => {
  if (!e.target.closest('.chat')) return;
  e.preventDefault();
  const box = $('#ask-text'), q = box.value.trim();
  if (q) { box.value = ''; reply(q); }
});

document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if ($('.chat').classList.contains('on')) openChat(false);
  menu(false);
});

addEventListener('scroll', () => $('.top').classList.toggle('up', scrollY > 10), { passive: true });

// حركات الظهور: تعمل فقط للعناصر التي تحت الشاشة، والمحتوى يبقى ظاهرًا إن لم يعمل السكربت
function start() {
  if (!('IntersectionObserver' in window)) return;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const seen = new IntersectionObserver(list => {
    for (const x of list) if (x.isIntersecting) {
      x.target.classList.remove('wait-in'); x.target.classList.add('come', 'play'); seen.unobserve(x.target);
      x.target.addEventListener('animationend', e => { if (e.target === x.target) x.target.classList.remove('come'); });
    }
  }, { rootMargin: '0px 0px -8% 0px' });
  if (calm) return;
  for (const el of document.querySelectorAll('.head,.steps li,.card,.priv>*,.dl .in>*,.faq>*,.cta h2,.cta .lead,.ways a')) {
    if (el.getBoundingClientRect().top < innerHeight) continue;
    const n = [...el.parentElement.children].indexOf(el);
    el.style.setProperty('--d', `${(n % 3) * 0.09}s`);
    el.classList.add('wait-in'); seen.observe(el);
  }
}
start();
