import re, os, json, subprocess, sys, html

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ROOT, "src")
TW = os.environ.get("EM_TW", os.path.join(ROOT, "..", "tw"))
OUT = os.path.join(ROOT, "..", "v2")  # clone: writes only into stitch-app-thai/v2, never the original
ART = os.environ.get("EM_ART", os.path.join(ROOT, "artifact"))
os.makedirs(OUT, exist_ok=True); os.makedirs(ART, exist_ok=True)
FA = os.path.join(TW, "node_modules/@fortawesome/fontawesome-free/svgs")
EMJS = open(os.path.join(ROOT, "em.js")).read()

PAGES = [  # src, out, page language in the design, page script
    ("s1", "home.html", "th"),
    ("s4", "where-to.html", "en"),
    ("s3", "pickup.html", "en"),
    ("s5", "select-ride.html", "en"),
    ("s6", "ride.html", "en"),
    ("s6.1", "cancel.html", "en"),
    ("s7", "review.html", "en"),
]

AVATAR = "data:image/svg+xml;utf8," + "%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%23D7E3DC'/%3E%3Ccircle cx='32' cy='25' r='12' fill='%2378938A'/%3E%3Cpath d='M10 64c2-14 11-21 22-21s20 7 22 21z' fill='%2378938A'/%3E%3C/svg%3E"

EXTRA_CSS = """
[hidden]{display:none!important}
:focus-visible{outline:3px solid #0B57D0!important;outline-offset:2px!important}
.svg-inline--fa{display:inline-block;height:1em;overflow:visible;vertical-align:-.125em;box-sizing:content-box}
.em-skip{position:absolute;left:-9999px;top:0;z-index:100}
.em-skip:focus{left:8px;top:8px;background:#fff;color:#111;padding:10px 14px;border-radius:10px;font-weight:700;box-shadow:0 4px 14px rgba(0,0,0,.2)}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
"""


def fa_svg(m):
    classes = m.group(1).split()
    style = "solid"
    if "fa-regular" in classes: style = "regular"
    name = [c for c in classes if c.startswith("fa-") and c not in ("fa-solid", "fa-regular")][0][3:]
    svg = open(os.path.join(FA, style, name + ".svg")).read()
    vb = re.search(r'viewBox="([^"]+)"', svg).group(1)
    d = re.search(r'<path d="([^"]+)"', svg).group(1)
    keep = " ".join(c for c in classes if not c.startswith("fa-"))
    return f'<svg class="svg-inline--fa {keep}" aria-hidden="true" focusable="false" viewBox="{vb}"><path fill="currentColor" d="{d}"></path></svg>'


def common(s):
    s = re.sub(r'<meta content="width=device-width[^"]*" name="viewport"\s*/?>',
               '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">', s)
    # brand: Grab's names and marks can't be reused, so the app is called Emerald (the design's own system name)
    for a, b in [("GrabPay", "EmeraldPay"), ("GrabAccess", "EmeraldAccess"), ("GrabBike", "EmeraldBike"), ("GrabCar", "EmeraldCar"),
                 ("GrabMaps", "EmeraldMaps"), ("GrabVan", "EmeraldVan"), ("JustGrab", "JustRide"), ("Grab ", "Emerald "), ("Grab<", "Emerald<"), ("Grab'", "Emerald'"), ("GRAB", "EMERALD")]:
        s = s.replace(a, b)
    # labels: the screen reader already says "button", so labels don't repeat it
    s = s.replace(" option box", "").replace(" tab button", "").replace("ปุ่ม", "")
    s = re.sub(r" button(?=[\"'])", "", s)
    s = re.sub(r" option(?=[\"'])", "", s)
    s = re.sub(r'<img([^>]*?)src="https://lh3[^"]*"', lambda m: f'<img{m.group(1)}src="{AVATAR}"', s)
    s = re.sub(r'<i class="([^"]*fa-[^"]*)"[^>]*>\s*</i>', fa_svg, s)
    s = re.sub(r'<link href="https://cdnjs[^>]*>', "", s)
    return s


def sub1(s, old, new, count=1):
    assert old in s, ("missing", old[:80])
    return s.replace(old, new, count)


def plate_html(p, words):
    return f'<span aria-hidden="true">{p}</span><span class="sr-only">{words}</span>'


# ---------------- page-specific edits ----------------

def p_s1(s):
    # no separate accessibility option: the whole app is built to work with VoiceOver and TalkBack
    s, n1 = re.subn(r'<!-- Accessibility Icon -->\s*<button[^>]*id="header-accessibility-btn".*?</button>', '', s, flags=re.S)
    s, n2 = re.subn(r'<!-- BEGIN: AccessibilityAssistanceCard -->.*?<!-- END: AccessibilityAssistanceCard -->', '', s, flags=re.S)
    assert n1 == 1 and n2 == 1, (n1, n2)
    s = sub1(s, '<span class="text-xl font-bold tracking-tight" id="header-title">', '<span class="text-xl font-bold tracking-tight" id="header-title" role="heading" aria-level="1">')
    s = sub1(s, 'href="#home" id="tab-home"', 'href="#home" id="tab-home" aria-current="page"')
    js = r"""
window.EM_PAGE=function(EM){
  // each service tile is one button named by its service, e.g. "Rides, button"
  function tileLabels(){document.querySelectorAll('[id^="service-"][id$="-card"]').forEach(function(t){var n=t.querySelector('span');if(n)t.setAttribute('aria-label',n.textContent.trim());});}
  document.addEventListener('em-lang',tileLabels);tileLabels();
  EM.pair([document.getElementById('balance-label'),document.getElementById('balance-amount')],function(){return EM.text(document.getElementById('balance-label'))+': '+EM.text(document.getElementById('balance-amount'));});
  // the promotion banner pictures repeat the card's text, so they are skipped
  document.querySelectorAll('[data-purpose^="promo-card"]').forEach(function(a){if(a.firstElementChild)a.firstElementChild.setAttribute('aria-hidden','true');});
  var ride=document.getElementById('service-ride-card');
  ride.addEventListener('click',function(){EM.go('dest');});
  // Promotions are information: each card says "Promotion" first, and its buttons name the promotion they act on
  function promoLabels(){
    var th=EM.th();
    [['promo1-title','promo1-btn-collect','promo1-btn-details'],['promo2-title','promo2-btn',null]].forEach(function(ids){
      var t=document.getElementById(ids[0]); if(!t)return;
      var pre=t.querySelector('.em-pre'); if(!pre){pre=document.createElement('span');pre.className='sr-only em-pre';t.prepend(pre);}
      pre.textContent=th?'โปรโมชั่น: ':'Promotion: ';
      var name=t.textContent.replace(pre.textContent,'');
      [ids[1],ids[2]].forEach(function(id){var b=id&&document.getElementById(id);if(b)b.setAttribute('aria-label',b.textContent.trim()+', '+name);});
    });
    var bal=document.getElementById('balance-label');
  }
  document.addEventListener('em-lang',promoLabels);promoLabels();
  document.querySelectorAll('[data-purpose^="promo-card"]').forEach(function(a){a.setAttribute('aria-roledescription',EM.th()?'โปรโมชั่น':'promotion');});
};
"""
    return s, js


def p_s4(s):
    s = sub1(s, "<!-- BEGIN: SearchHeaderSection -->", '<h1 class="sr-only" id="em-h1">Where to?</h1>\n<!-- BEGIN: SearchHeaderSection -->')
    s = re.sub(r"""onclick="location\.hash='#screen-[0-9]'\"""", "", s)
    s = re.sub(r'<article([^>]*?) aria-label="([^"]*?) destination"', r'<article\1 data-place="\2"', s)
    # place name becomes the button; the address is read as its description
    n = [0]
    def h3btn(m):
        n[0] += 1
        return f'{m.group(1)}<button type="button" class="text-left em-place" aria-describedby="em-addr-{n[0]}">{m.group(2)}</button></h3>\n<p id="em-addr-{n[0]}"'
    s = re.sub(r'(<h3[^>]*>)([^<]+)</h3>\s*<p', h3btn, s)
    js = r"""
window.EM_PAGE=function(EM){
  var h1=document.getElementById('em-h1');
  document.addEventListener('em-lang',function(){h1.textContent=EM.th()?'จะไปที่ไหน?':'Where to?';});
  h1.textContent=EM.th()?'จะไปที่ไหน?':'Where to?';
  var arts=[].slice.call(document.querySelectorAll('article[data-place]'));
  arts.forEach(function(a){
    var name=a.querySelector('.em-place').textContent.trim();
    a.addEventListener('click',function(ev){ var bt=ev.target.closest('button'); if(bt&&!bt.classList.contains('em-place'))return; name=a.querySelector('.em-place').textContent.trim(); EM.store('dest',name); EM.go('pickup',(EM.th()?'ตั้งปลายทางแล้ว: ':'Destination set: ')+name);});
    var more=a.querySelector('button[aria-label^="More options"]'); if(more) more.setAttribute('aria-label','More options for '+name);
  });
  // search filters the list and says how many places match, after typing pauses
  var inp=document.getElementById('input-destination'),t;
  inp.addEventListener('input',function(){var q=inp.value.trim().toLowerCase(),n=0;
    arts.forEach(function(a){var hit=!q||a.textContent.toLowerCase().indexOf(q)>-1;a.hidden=!hit;if(hit)n++;});
    clearTimeout(t);t=setTimeout(function(){EM.announce(n? (EM.th()?'พบ '+n+' สถานที่':n+(n===1?' place':' places')+' found') : (EM.th()?'ไม่พบสถานที่':'No places found'));},900);});
  inp.addEventListener('keydown',function(e){if(e.key==='Enter'){var f=arts.filter(function(a){return !a.hidden;})[0];if(f)f.click();}});
  var now=document.querySelector('button[aria-label^="Book now"]'),later=document.querySelector('button[aria-label^="Schedule later"]');
  now.setAttribute('aria-pressed','true');later.setAttribute('aria-pressed','false');EM.choice([now,later]);
  var tabs=['tab-recent','tab-suggested','tab-saved'].map(function(id){return document.getElementById(id);});
  tabs[0].setAttribute('aria-pressed','true');EM.choice(tabs);
  document.querySelector('[data-purpose="floating-map-trigger"] button').addEventListener('click',function(){EM.go('pickup');});
};
"""
    return s, js


def p_s3(s):
    s = sub1(s, "<!-- BEGIN: Map Canvas Background -->", '<h1 class="sr-only" id="em-h1">Choose pick-up point</h1>\n<p class="sr-only" id="em-map-desc">Map: your location is at Work, on Soi Chulalongkorn 12, near luckin coffee and the Chulalongkorn University Cultural Promotion Center (Ruen Thai).</p>\n<!-- BEGIN: Map Canvas Background -->')
    s = s.replace(""" onclick="window.location.hash='#screen-2';\"""", "")
    s = s.replace(""" onclick="window.location.hash='#screen-5';\"""", "")
    for key, label in [("location-card-work", "Work pickup location"), ("location-card-poi", "Intellectual Property Institute pickup location")]:
        s = sub1(s, f'data-purpose="{key}" aria-label="{label}" role="button"', f'data-purpose="{key}"')
    js = r"""
window.EM_PAGE=function(EM){
  var h1=document.getElementById('em-h1');
  function lang(){h1.textContent=EM.th()?'เลือกจุดรับ':'Choose pick-up point';
    document.getElementById('em-map-desc').textContent=EM.th()?'แผนที่: ตำแหน่งของคุณอยู่ที่ทำงาน ซอยจุฬาลงกรณ์ 12 ใกล้ luckin coffee และศูนย์ส่งเสริมศิลปวัฒนธรรม (เรือนไทย)':'Map: your location is at Work, on Soi Chulalongkorn 12, near luckin coffee and the Chulalongkorn University Cultural Promotion Center (Ruen Thai).';}
  document.addEventListener('em-lang',lang);lang();
  // each pick-up place: the name is a button that says if it's selected; More options stays separate
  var cards=['location-card-work','location-card-poi'].map(function(k){return document.querySelector('[data-purpose="'+k+'"]');});
  var btns=cards.map(function(c,i){
    var h=c.querySelector('h3');var b=document.createElement('button');b.type='button';b.className='text-left';
    b.setAttribute('aria-pressed',String(i===0));
    while(h.firstChild)b.appendChild(h.firstChild);h.appendChild(b);
    var dist=c.querySelector('p');if(dist){dist.id='em-dist-'+i;b.setAttribute('aria-describedby',dist.id);}
    var more=c.querySelector('button[aria-label^="More options"]');if(more)more.setAttribute('aria-label','More options for '+(i?'Intellectual Property Institute':'Work'));
    c.addEventListener('click',function(ev){var bt=ev.target.closest('button');if(bt&&bt!==b)return;if(ev.target!==b)b.click();});
    return b;});
  var icons=cards.map(function(c){return c.querySelector('div > div');});
  var onCls=icons[0].className,offCls=icons[1].className;
  btns.forEach(function(b,i){b.addEventListener('click',function(){btns.forEach(function(x,j){x.setAttribute('aria-pressed',String(j===i));icons[j].className=j===i?onCls:offCls;});
    EM.store('pickup',b.textContent.trim());});});
  document.querySelector('[data-purpose="submit-pickup-cta"]').addEventListener('click',function(){EM.go('confirm');});
};
"""
    return s, js


def p_s5(s):
    s = re.sub(r"""onclick="location\.hash='#screen-[0-9]'\"""", "", s)
    s = sub1(s, '<!-- BEGIN: TopBar -->', '<a href="#confirm-booking-btn" class="em-skip" id="em-skip">Skip to Confirm booking</a>\n<!-- BEGIN: TopBar -->')
    s = re.sub(r'(<p class="text-sm font-semibold text-slate-800 leading-snug">)\s*Work <span', r'\1<span id="em-route-from">Work</span> <span', s)
    s = sub1(s, '→</span> Park Origin Phayathai Lobb...', '→</span> <span id="em-route-to">Park Origin Phayathai Lobb...</span>')
    js = r"""
window.EM_PAGE=function(EM){
  var dest=EM.store('dest'),pick=EM.store('pickup');
  if(dest)document.getElementById('em-route-to').textContent=dest;
  if(pick)document.getElementById('em-route-from').textContent=pick;
  var rc=document.getElementById('txt-route-confirmed'),rl=rc.nextElementSibling,rm=document.getElementById('txt-travel-meta');
  EM.pair([rc,rl,rm],function(){return EM.text(rc)+': '+EM.text(document.getElementById('em-route-from'))+(EM.th()?' ไป ':' to ')+EM.text(document.getElementById('em-route-to'))+'. '+EM.text(rm).replace(' • ',', ');});
  var skip=document.getElementById('em-skip');
  skip.addEventListener('click',function(e){e.preventDefault();document.getElementById('confirm-booking-btn').focus();});
  document.addEventListener('em-lang',function(){skip.textContent=EM.th()?'ข้ามไปที่ปุ่มยืนยันการจอง':'Skip to Confirm booking';});
  // ride options: one choice, reachable and changeable with keyboard and screen-reader gestures
  var cards=[].slice.call(document.querySelectorAll('[role="radio"].service-card, #services-group [role="radio"]'));
  cards.forEach(function(c,i){
    c.tabIndex=c.getAttribute('aria-checked')==='true'?0:-1;
    c.addEventListener('keydown',function(e){
      if(e.key===' '||e.key==='Enter'){e.preventDefault();c.click();}
      if(e.key==='ArrowDown'||e.key==='ArrowRight'||e.key==='ArrowUp'||e.key==='ArrowLeft'){e.preventDefault();var d=(e.key==='ArrowDown'||e.key==='ArrowRight')?1:-1;var n=cards[(i+d+cards.length)%cards.length];n.click();n.focus();}
    });
    c.addEventListener('click',function(){cards.forEach(function(x){x.tabIndex=x===c?0:-1;});});
  });
  ['Pick up now','Schedule later'].forEach(function(){});
  var now=document.querySelector('button[aria-label^="Pick up now"]'),later=document.querySelector('button[aria-label^="Schedule later"]');
  if(now&&later){now.setAttribute('aria-pressed','true');later.setAttribute('aria-pressed','false');EM.choice([now,later]);}
  document.getElementById('confirm-booking-btn').addEventListener('click',function(){
    var sel=cards.filter(function(c){return c.getAttribute('aria-checked')==='true';})[0];
    var name=sel?sel.querySelector('h3').textContent.trim():'';
    EM.store('ride',name);
    EM.go('trip',EM.th()?'จองแล้ว '+name+' กำลังหาคนขับให้คุณ':'Booking confirmed: '+name+'. Finding your driver.');
  });
};
"""
    return s, js


def p_s6(s):
    s = s.replace(' style="opacity: 0;"', '', 1)  # the language switch was invisible but still reachable; it is shown like on the other screens
    s = sub1(s, 'aria-label="Security status"', 'aria-label="Safety center"')
    s = sub1(s, 'aria-label="Driver rating 4.9"', 'aria-label="Driver rating 4.9" data-label-th="คะแนนคนขับ 4.9"')
    s = sub1(s, '<span class="font-bold">2กข 8920</span>', plate_html('2กข 8920', '2, Gor Gai, Khor Khai, 8 9 2 0').replace('<span aria-hidden="true">', '<span aria-hidden="true" class="font-bold">'), 1) if '<span class="font-bold">2กข 8920</span>' in s else s
    s = re.sub(r'(<span[^>]*>)\s*2กข 8920\s*(</span>)', lambda m: m.group(1).replace('<span', '<span aria-hidden="true"', 1) + '2กข 8920' + m.group(2) + '<span class="sr-only">plate 2, Gor Gai, Khor Khai, 8 9 2 0</span>', s)
    s = sub1(s, "<!-- BEGIN: LiveMapSection -->", '<p class="sr-only" id="em-map-desc">Map: the car is on Henri Dunant Road, 450 metres away. Your pick-up point is Chulalongkorn University Gate 1.</p>\n<!-- BEGIN: LiveMapSection -->')
    js = r"""
window.EM_PAGE=function(EM){
  var h2=document.querySelector('[data-purpose="driver-eta-banner"] h2');
  var badge=document.querySelector('[data-purpose="driver-eta-banner"] [data-i18n-en="EN ROUTE"]');
  var bar=document.querySelector('[data-purpose="eta-progress-bar"] > div');
  var mapDesc=document.getElementById('em-map-desc');
  var b1=badge,b2=document.querySelector('[data-purpose="driver-eta-banner"] [data-i18n-en="15:42 ETA"]');
  EM.pair([b1&&b1.parentNode,b2&&b2.parentNode],function(){return (EM.th()?'สถานะ: ':'Status: ')+EM.text(b1).toLowerCase()+'. '+EM.text(b2)+'.';});
  var mp=[].slice.call(document.querySelectorAll('[data-i18n-en="Meeting Point"]'))[0];
  var mh=document.querySelector('[data-purpose="meeting-point-details"] h4');
  if(mh&&mp){mp.setAttribute('aria-hidden','true');var pre=document.createElement('span');pre.className='sr-only';mh.prepend(pre);
    var setPre=function(){pre.textContent=EM.text(mp)+': ';};setPre();document.addEventListener('em-lang',setPre);}
  var note=document.querySelector('[data-i18n-en="Pickup Note Shared"]');if(note)EM.heading(note.parentNode,3);
  var m=3,arrived=false,last='';
  function set(el,en,th){el.setAttribute('data-i18n-en',en);el.setAttribute('data-i18n-th',th);el.innerText=EM.th()?th:en;}
  // a demo control appears only when the driver has arrived, so the last screen can be reached
  var share=[].slice.call(document.querySelectorAll('[data-purpose="ride-controls"] button')).filter(function(b){return /Share|แชร์/.test(b.textContent);})[0];
  var cancel=[].slice.call(document.querySelectorAll('[data-purpose="ride-controls"] button')).filter(function(b){return /Cancel|ยกเลิก/.test(b.textContent);})[0];
  var fin=document.createElement('button');fin.type='button';fin.className=share.className+' w-full mt-3';fin.hidden=true;
  cancel.insertAdjacentElement('afterend',fin);
  function finLabel(){fin.textContent=EM.th()?'จบการเดินทาง (ทดลอง)':'Finish trip (demo)';}finLabel();
  fin.addEventListener('click',function(){EM.go('review');});
  cancel.addEventListener('click',function(){EM.go('cancel');});
  var plateTh='2 กอไก่ ขอไข่ 8 9 2 0',plateEn='2, Gor Gai, Khor Khai, 8 9 2 0';
  function tick(){
    if(arrived)return;
    m-=1;
    if(m<=0){arrived=true;
      set(h2,'Your driver has arrived','คนขับมาถึงแล้ว');if(badge)set(badge,'ARRIVED','มาถึงแล้ว');
      if(bar)bar.style.width='100%';
      mapDesc.textContent=EM.th()?'แผนที่ รถยนต์มาถึงจุดนัดพบที่จุฬาลงกรณ์มหาวิทยาลัย ประตูหนึ่งแล้ว':'Map: the car is at your pick-up point.';
      last=EM.th()?'คนขับมาถึงประตู 1 แล้ว รถโตโยต้า แคมรี สีขาว ทะเบียน '+plateTh:'Your driver has arrived at Gate 1. White Toyota Camry, plate '+plateEn+'.';
      EM.announce(last,true);try{navigator.vibrate&&navigator.vibrate([200,100,200]);}catch(e){}
      fin.hidden=false;EM.refreshPairs();return;}
    set(h2,'Driver is '+m+(m===1?' min':' mins')+' away','คนขับกำลังเดินทางมา '+m+' นาที');
    if(bar)bar.style.width=(100-m*25)+'%';
    mapDesc.textContent=EM.th()?'แผนที่ รถยนต์กำลังวิ่งบนถนนอังรีดูนังต์ อยู่ห่างจากจุดนัดพบที่จุฬาลงกรณ์มหาวิทยาลัย ประตูหนึ่งอีก '+(m*150)+' เมตร':'Map: the car is on Henri Dunant Road, about '+(m*150)+' metres away.';
    last=EM.th()?'คนขับจะถึงในอีก '+m+' นาที':'Driver is '+m+(m===1?' minute':' minutes')+' away.';
    EM.announce(last);EM.refreshPairs();setTimeout(tick,10000);
  }
  setTimeout(tick,10000);
  var ride=EM.store('ride');
  setTimeout(function(){EM.announce(EM.th()?'พบคนขับแล้ว สมชายกำลังมารับด้วยรถโตโยต้า แคมรี สีขาว ทะเบียน '+plateTh+' จะถึงในอีก 3 นาที':'Driver found. Somchai is coming in a white Toyota Camry, plate '+plateEn+'. 3 minutes away.');},2500);
  document.addEventListener('em-lang',function(){finLabel();});
};
"""
    return s, js


def p_s6_1(s):
    s = sub1(s, 'license plate 1 Kor Nor 8842', 'license plate 2, Gor Gai, Khor Khai, 8 9 2 0')
    s = sub1(s, 'aria-label="No cancellation fee.', 'data-label-th="ไม่มีค่าธรรมเนียมการยกเลิก ช่วงยกเลิกฟรี คนขับสมชายจะมาถึงในอีก 3 นาที หากยกเลิกตอนนี้ จะคิดค่าธรรมเนียม 0 บาท" aria-label="No cancellation fee.')
    s = sub1(s, 'aria-label="Standard Car, 169 Baht', 'data-label-th="รถมาตรฐาน 169 บาท โตโยต้า แคมรี สีขาว ทะเบียน 2 กอไก่ ขอไข่ 8 9 2 0 สุขุมวิท ซอย 31 วัฒนา" aria-label="Standard Car, 169 Baht')
    js = r"""
window.EM_PAGE=function(EM){
  var err=document.createElement('p');err.setAttribute('role','alert');err.className='text-sm font-semibold text-red-700 px-1';err.hidden=true;
  var group=document.querySelector('[data-purpose="options-group"]');group.parentNode.insertBefore(err,group);
  document.getElementById('keep-ride-btn').addEventListener('click',function(){EM.go('trip');});
  document.getElementById('confirm-cancel-btn').addEventListener('click',function(){
    var r=document.querySelector('input[name="cancel_reason"]:checked');
    if(!r){err.textContent=EM.th()?'โปรดเลือกเหตุผลก่อน แล้วจึงยืนยันการยกเลิก':'Choose a reason first, then confirm the cancellation.';err.hidden=false;document.querySelector('input[name="cancel_reason"]').focus();return;}
    EM.go('home',EM.th()?'ยกเลิกการเดินทางแล้ว ไม่เสียค่าธรรมเนียม':'Ride cancelled. You were not charged.');});
  group.addEventListener('change',function(){err.hidden=true;});
};
"""
    return s, js


S7_TH = {
    "header_title": "รายละเอียดการเดินทาง", "arrived_title": "ถึงซอยสุขุมวิทอย่างปลอดภัย",
    "arrived_subtitle": "เดินทางเสร็จเวลา 09:38 • เดินทางกับสมชาย ป.", "total_paid_label": "ยอดชำระทั้งหมด",
    "currency_baht": "บาท", "receipt_btn": "ใบเสร็จ", "fare_breakdown": "ดูรายละเอียดค่าโดยสาร (4 รายการ)",
    "driver_question": "การเดินทางกับสมชายเป็นอย่างไร?", "compliments_label": "เพิ่มคำชม (ไม่บังคับ)",
    "compliment_conversation": "คุยสนุก", "compliment_assisted": "ช่วยเหลือระหว่างเดินทาง",
    "compliment_safe_driving": "ขับขี่ปลอดภัย", "compliment_clean_car": "รถสะอาด",
    "tip_label": "ให้ทิปคนขับ", "tip_subtext": "(สมชายได้รับ 100%)", "no_tip": "ไม่ให้ทิป",
    "report_issue": "แจ้งปัญหาหรือของหาย", "submit_feedback": "ส่งความคิดเห็น", "skip_return": "ข้ามและกลับหน้าแรก",
}


def p_s7(s):
    # these three blocks were focusable like controls but are only information: they are read as normal text
    s = sub1(s, 'tabindex="0" id="arrived-banner-text" aria-label="Arrived safely at Sukhumvit Soi. Trip completed at 09:38. Ride with Somchai P."', 'id="arrived-banner-text"')
    s = sub1(s, 'tabindex="0" id="fare-amount-container" aria-label="Total paid: 169 Baht via EmeraldPay"', 'id="fare-amount-container"')
    s = re.sub(r'tabindex="0" id="driver-header-label" aria-label="[^"]*"', 'id="driver-header-label"', s)
    s = re.sub(r'(<div[^>]*?) aria-hidden="true">(\s*<span[^>]*data-i18n="total_paid_label")', r'\1>\2', s)
    s = s.replace('data-i18n="car_info">White Toyota Camry • 2กข 8920</p>', 'id="em-car">White Toyota Camry • <span aria-hidden="true">2กข 8920</span><span class="sr-only">plate 2, Gor Gai, Khor Khai, 8 9 2 0</span></p>')
    assert 'id="em-car"' in s
    # Rating chips: say "1 star" ... "5 stars"
    for n in range(1, 6):
        s = s.replace(f'aria-label="Rate {n} star"' if n == 1 else f'aria-label="Rate {n} stars"', f'aria-label="{n} star{"s" if n>1 else ""}"')
    # fare breakdown that the button reveals
    s = re.sub(r'(<button type="button" aria-expanded="false" aria-label="View fare breakdown")', r'\1 aria-controls="em-breakdown" id="em-breakdown-btn"', s)
    th = json.dumps(S7_TH, ensure_ascii=False)
    js = r"""
window.EM_PAGE=function(EM){
  var TH=""" + th + r""";
  var EN={};document.querySelectorAll('[data-i18n]').forEach(function(e){EN[e.getAttribute('data-i18n')]=e.textContent.trim();});
  var btn=document.getElementById('lang-toggle-btn');
  btn.addEventListener('click',function(){setTimeout(apply,0);});
  function apply(){var th=EM.th();
    document.querySelectorAll('[data-i18n]').forEach(function(e){var k=e.getAttribute('data-i18n');e.textContent=th?(TH[k]||EN[k]):EN[k];});
    btn.innerHTML=th?'<span>EN</span><span class="text-gray-400 font-normal">/ TH</span>':'<span>TH</span><span class="text-gray-400 font-normal">/ EN</span>';
    btn.setAttribute('aria-label',th?'Switch language to English / เปลี่ยนเป็นภาษาอังกฤษ':'Switch language to Thai / สลับเป็นภาษาไทย');
    document.getElementById('em-car').innerHTML=th?'โตโยต้า แคมรี สีขาว • <span aria-hidden="true">2กข 8920</span><span class="sr-only">ทะเบียนรถ 2 กอไก่ ขอไข่ 8 9 2 0</span>':'White Toyota Camry • <span aria-hidden="true">2กข 8920</span><span class="sr-only">plate 2, Gor Gai, Khor Khai, 8 9 2 0</span>';
    stars.forEach(function(b,i){b.setAttribute('aria-label',th?(i+1)+' ดาว':(i+1)+(i?' stars':' star'));});
    tips.forEach(function(b,i){b.setAttribute('aria-label',i?(th?'ทิป ':'Tip ')+[0,20,50,100][i]+(th?' บาท':' Baht'):(th?'ไม่ให้ทิป':'No tip'));});
    bdRender();EM.refreshPairs();}
  var tl=document.querySelector('[data-i18n="total_paid_label"]'),amt=document.getElementById('fare-amount-container');
  EM.pair([tl.parentNode,amt],function(){return EM.text(tl).replace(/^./,function(c){return c;})+': '+EM.text(amt)+(EM.th()?' ชำระด้วย EmeraldPay':', paid with EmeraldPay');});
  var stars=[].slice.call(document.querySelectorAll('[data-purpose="rating-star-selector"] [role="radio"]'));
  var tips=[].slice.call(document.querySelectorAll('[data-purpose="driver-tip-chips"] [role="radio"]'));
  EM.choice(stars,{attr:'aria-checked',swapSvg:true});
  EM.choice(tips,{attr:'aria-checked'});
  // compliments switch on and off, using the design's selected style
  var comps=[].slice.call(document.querySelectorAll('[data-purpose="compliments-grid"] [role="checkbox"]'));
  var onCls=comps.filter(function(c){return c.getAttribute('aria-checked')==='true';})[0].className;
  var offCls=comps.filter(function(c){return c.getAttribute('aria-checked')!=='true';})[0].className;
  comps.forEach(function(c){c.addEventListener('click',function(){var on=c.getAttribute('aria-checked')!=='true';c.setAttribute('aria-checked',String(on));c.className=on?onCls:offCls;});});
  // fare breakdown
  var bb=document.getElementById('em-breakdown-btn');var bd=document.createElement('dl');bd.id='em-breakdown';bd.hidden=true;bd.className='mt-3 space-y-1.5 text-sm text-gray-700';
  bb.insertAdjacentElement('afterend',bd);
  function bdRender(){var th=EM.th();var rows=th?[['ค่าโดยสารเริ่มต้น',35],['ระยะทางและเวลา',138],['ค่าธรรมเนียมการจอง',15],['ส่วนลด',-19]]:[['Base fare',35],['Distance and time',138],['Booking fee',15],['Promo',-19]];
    bd.innerHTML=rows.map(function(r){return '<div class="flex justify-between"><dt>'+r[0]+'</dt><dd class="font-semibold">'+(r[1]<0?'−'+(-r[1]):r[1])+(th?' บาท':' Baht')+'</dd></div>';}).join('');}
  bb.addEventListener('click',function(){var open=bd.hidden;bd.hidden=!open;bb.setAttribute('aria-expanded',String(open));});
  var submit=document.querySelector('button[aria-label="Submit feedback"]');
  var skip=document.querySelector('button[aria-label="Skip and return to home"]');
  if(submit)submit.addEventListener('click',function(){EM.go('home',EM.th()?'ขอบคุณ ส่งความคิดเห็นแล้ว':'Thanks. Your feedback was sent.');});
  if(skip)skip.addEventListener('click',function(){EM.go('home');});
  apply();
};
"""
    return s, js


FUNCS = {"s1": p_s1, "s4": p_s4, "s3": p_s3, "s5": p_s5, "s6": p_s6, "s6.1": p_s6_1, "s7": p_s7}

for src, out, plang in PAGES:
    s = open(os.path.join(SRC, src + ".html")).read()
    cfg = re.search(r"tailwind\.config\s*=\s*(\{.*?\})\s*;?\s*</script>", s, re.S).group(1)
    s = re.sub(r'<script src="https://cdn\.tailwindcss\.com[^"]*"></script>', "", s)
    s = re.sub(r"<script>\s*tailwind\.config\s*=.*?</script>", "", s, flags=re.S)
    s = common(s)
    s, js = FUNCS[src](s)
    s = re.sub(r"<body([^>]*)>", lambda m: f'<body{m.group(1)} data-page-lang="{plang}">', s, count=1)
    s = s.replace("</body>", f"<script>{js}</script>\n<script>{EMJS}</script>\n</body>", 1)
    # compile Tailwind exactly as the play CDN would, with this screen's own config
    tmp = os.path.join(TW, "page.html"); open(tmp, "w").write(s)
    open(os.path.join(TW, "tailwind.config.js"), "w").write(
        f"const c={cfg};\nmodule.exports=Object.assign(c,{{content:['./page.html'],plugins:[require('@tailwindcss/forms'),require('@tailwindcss/container-queries')]}});\n")
    open(os.path.join(TW, "in.css"), "w").write("@tailwind base;\n@tailwind components;\n@tailwind utilities;\n")
    r = subprocess.run(["npx", "tailwindcss", "-i", "in.css", "-o", "out.css", "--minify"], cwd=TW, capture_output=True, text=True)
    if r.returncode: print(r.stderr); sys.exit(1)
    css = open(os.path.join(TW, "out.css")).read()
    s = s.replace("</head>", f"<style>{css}</style>\n<style>{EXTRA_CSS}</style>\n</head>", 1)
    s = s.lstrip()
    open(os.path.join(OUT, out), "w").write(s)
    open(os.path.join(ART, out), "w").write(s)
    print(out, len(s))

open(os.path.join(ART, "index.html"), "w").write(
    '<title>Emerald Mobility</title>\n<style>:root{--bg:#fff;--fg:#111}@media (prefers-color-scheme: dark){:root:not([data-theme="light"]){--bg:#111;--fg:#eee}}:root[data-theme="dark"]{--bg:#111;--fg:#eee}body{background:var(--bg);color:var(--fg);padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}</style>\n'
    '<p><a href="home.html">Open Emerald Mobility</a></p>\n<script>location.replace("home.html");</script>\n')
