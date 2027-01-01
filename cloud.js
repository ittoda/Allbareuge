/* ---------- Pi 로그인 · 클라우드 저장 · Pi 결제 ---------- */
var SYNC_KEYS=['kid','sb','mqlog','grow','grows','gcur','gearn','mq','gtok','gprem','gdeco','gbq','gbqpi','story','gp_plants','gp_animals','gp_sea','gp_space','math','bday','gck'];
function piTok(){return window.PI_SESSION&&window.PI_SESSION.token}
function api(u,d){var ac=null,tm=null;try{ac=new AbortController();tm=setTimeout(function(){try{ac.abort()}catch(e){}},20000)}catch(e){} /* 서버가 답하지 않으면 20초 뒤 포기해요(멈춤 방지) */
  return fetch(u,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d||{}),signal:ac?ac.signal:undefined}).then(function(r){return r.ok?r.json():null}).catch(function(){return null}).then(function(v){clearTimeout(tm);return v})}
var _cdT=null,_pulling=false,CLOUD_OK=false,_pullT=null; /* CLOUD_OK: 서버 기록을 확실히 불러온 뒤에만 저장(덮어쓰기 방지) */
function cloudDirty(){if(_pulling||!piTok()||!CLOUD_OK)return;try{localStorage.setItem('ab_t',JSON.stringify(Date.now()))}catch(e){}clearTimeout(_cdT);_cdT=setTimeout(cloudPush,1500)}
function cloudPush(){var tk=piTok();if(!tk||!CLOUD_OK)return;var ids=kidIds(),d={_t:ls('t')||Date.now(),kids:ids};SYNC_KEYS.forEach(function(k){(KSH[k]?['']:ids).forEach(function(id){var v=lsOf(k,id);if(v!==null)d[k+(KSH[k]?'':id)]=v})});api('/me',{token:tk,data:d})}
async function cloudPull(){var tk=piTok();if(!tk)return;clearTimeout(_pullT);var r=null;for(var a=0;a<3;a++){if(a)await new Promise(function(z){setTimeout(z,a===1?4000:9000)});r=await api('/me',{token:tk});if(r&&r.ok)break}
  if(!(r&&r.ok)){_pullT=setTimeout(cloudPull,20000);return} /* 서버가 늦거나 실패하면 절대 덮어쓰지 않고 20초 뒤 다시 불러와요 */
  CLOUD_OK=true;
  var fresh=AB_FRESH&&r&&r.ok&&r.data&&Array.isArray(r.data.kids);AB_FRESH=false;
  if(fresh){var loc=kidIds().filter(function(id){return lsOf('kid',id)&&r.data.kids.indexOf(id)<0});if(loc.length)r.data.kids=r.data.kids.concat(loc)} /* 새 기기·새 주소: 서버 기록을 먼저, 방금 만든 다른 아이는 함께 남겨요 */
  if(r&&r.ok&&r.data&&(fresh||(r.data._t||0)>(ls('t')||0))){_pulling=true;Object.keys(r.data).forEach(function(k){if(k==='_t')return;try{localStorage.setItem('ab_'+k,JSON.stringify(r.data[k]))}catch(e){}});ls('t',r.data._t);_pulling=false;
    if(kidIds().indexOf(KSFX)<0){KSFX='';try{localStorage.setItem('ab_kcur','""')}catch(e){}}kidLoad();if(KID&&VIEW==='kid')VIEW='home';try{render()}catch(e){}}
  await claim();if(!r.data)cloudPush()}
async function claim(){var tk=piTok();if(!tk)return;var g=await api('/claim',{token:tk});if(!g||!g.ok)return;var ch=false;
  if(g.tok>0){if(GR){GR.tok+=g.tok;grSave()}else ls('gtok',(ls('gtok')||0)+g.tok);ch=true;toast('☀️ '+GU(33,g.tok))}
  if(g.prem&&!ls('gprem')){ls('gprem',1);ch=true}['plants','animals','sea','space'].forEach(function(f){if(g[f]&&!ls('gp_'+f)){ls('gp_'+f,1);ch=true}});if(g.deco&&!ls('gdeco')){ls('gdeco',1);ch=true}
  var bp=ls('gbqpi')||[];Object.keys(g).forEach(function(k){if(k.indexOf('bq_')===0&&g[k]){var id=k.slice(3);if(bp.indexOf(id)<0){bp.push(id);ch=true}}});if(ch)ls('gbqpi',bp);
  if(ch){clearTimeout(_cdT);cloudPush();render()}}
document.addEventListener('visibilitychange',function(){if(document.hidden&&_cdT){clearTimeout(_cdT);_cdT=null;cloudPush()}});
function withTimeout(p,ms){return Promise.race([p,new Promise(function(r){setTimeout(function(){r(null)},ms)})])}
var _logging=false;
async function piStart(){if(_logging)return;_logging=true;var b=$('#piStart');if(b){b.disabled=true;b.textContent=LU(12)}
  try{var inPi=/PiBrowser/i.test(navigator.userAgent)||window.top!==window.self;var lp=(inPi&&window.piLogin)?window.piLogin():null;if(lp)window._abSync=1;var s=lp?await withTimeout(lp,12000):null;
    if(s){api('/ev',{token:s.token,e:'login'});var pp=cloudPull().then(function(){window._abSync=0;ART=0;try{attLoad()}catch(e){}if(!_logging){try{render()}catch(e){}}},function(){window._abSync=0});await withTimeout(pp,8000)} /* 기록 불러오기가 늦어도 8초 뒤엔 첫 화면으로, 불러오기는 뒤에서 이어가요 */
    else if(lp){lp.then(async function(s2){if(!s2){window._abSync=0;try{render()}catch(e){}return}api('/ev',{token:s2.token,e:'login'});await cloudPull();window._abSync=0;ART=0;try{attLoad()}catch(e){};if(KID&&VIEW==='kid')go('home');else try{render()}catch(e){}}).catch(function(){window._abSync=0;try{render()}catch(e){}})} /* 서버가 늦게 깨어나도 로그인·기록 불러오기를 끝까지 이어가요 */
  }catch(e){window._abSync=0}
  _logging=false;go(KID?'home':'kid')}
function acctLine(){var s=window.PI_SESSION;return s&&s.username?'<p class="mut" style="text-align:center;margin:8px 0 0">'+esc(LU(14,s.username))+'</p>':''}
/* 실제 Pi 결제 (부모님 확인 뒤) */
payPi=function(i){var it=PAY[i];gate(async function(){
  if(!window.Pi){toast('π '+GU(54));return}
  if(!piTok()){await withTimeout(window.piLogin(),12000);if(!piTok()){toast('π '+GU(54));return}await withTimeout(cloudPull(),8000)}
  var tk=piTok();
  try{Pi.createPayment({amount:it.pi,memo:'All Bareuge: '+it.id,metadata:{item:it.id}},{
    onReadyForServerApproval:function(id){api('/pay/approve',{token:tk,paymentId:id})},
    onReadyForServerCompletion:function(id,tx){api('/pay/complete',{token:tk,paymentId:id,txid:tx}).then(function(r){if(r&&r.ok){claim().then(function(){confetti(40);toast(it.e+' '+GU(59))})}else toast(LU(15))})},
    onCancel:function(){toast(LU(16))},onError:function(){toast(LU(15))}})}catch(e){toast(LU(15))}})};
/* 꾸미기 가게 π 아이템 (부모님 확인 뒤 실제 결제 → 서버 확인 → 모든 기기에 복원) */
bqPay=function(id){var x=BQ_BY[id];if(!x)return;BQTRY[x.s]=id;render();gate(async function(){
  if(!window.Pi){toast('π '+GU(54));return}
  if(!piTok()){await withTimeout(window.piLogin(),12000);if(!piTok()){toast('π '+GU(54));return}await withTimeout(cloudPull(),8000)}
  var tk=piTok();
  try{Pi.createPayment({amount:x.pi,memo:'All Bareuge: '+x.id,metadata:{item:x.id}},{
    onReadyForServerApproval:function(pid){api('/pay/approve',{token:tk,paymentId:pid})},
    onReadyForServerCompletion:function(pid,tx){api('/pay/complete',{token:tk,paymentId:pid,txid:tx}).then(function(r){if(r&&r.ok){claim().then(function(){var a=ls('gbqpi')||[];if(a.indexOf(x.id)<0){a.push(x.id);ls('gbqpi',a)}GR.eq=GR.eq||{};GR.eq[x.s]=x.id;delete BQTRY[x.s];grSave();confetti(40);toast(x.e+' '+t('새 아이템을 입혔어요! 🎉'));render()})}else toast(LU(15))})},
    onCancel:function(){toast(LU(16))},onError:function(){toast(LU(15))}})}catch(e){toast(LU(15))}})};
/* 출석은 통계에 세기 */
(function(){var c=window.checkIn;window.checkIn=function(){var had=!!ckMap()[today()];var r=c.apply(this,arguments);if(!had&&piTok()){api('/ev',{token:piTok(),e:'ck'});attSend()}return r}})();
/* 방문 기기 수 (이름 없음) */
(function(){try{var d=ls('dev');if(!d){d=Math.random().toString(36).slice(2,12);ls('dev',d)}fetch('/hit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({d:d,l:LANG})}).catch(function(){})}catch(e){}})();
/* 파이 브라우저가 아니면 열어 달라고 안내 (샌드박스·미리보기 iframe 안에서는 안 띄워요) */
(function(){try{var ua=navigator.userAgent||'',inFrame=false;try{inFrame=window.self!==window.top}catch(_){inFrame=true}
  if(/PiBrowser/i.test(ua)||inFrame||!/^https?:$/.test(location.protocol)||location.hostname==='localhost')return;
  var H=location.host,an=/Android/i.test(ua),store=an?'https://play.google.com/store/apps/details?id=pi.browser':'https://apps.apple.com/app/pi-browser/id1560911608';
  var go=an?'intent://'+H+'#Intent;scheme=pi;package=pi.browser;S.browser_fallback_url='+encodeURIComponent(store)+';end':'pi://'+H;
  var TT={ko:['파이 브라우저에서 열어 주세요','All 바르게는 파이 로그인으로 아이 기록을 지켜요. 파이 브라우저에서 열어야 쓸 수 있어요.','π 파이 브라우저로 열기','주소 복사하기','파이 브라우저 설치하기','안 열리면: 파이 브라우저를 켜고 주소창에 '+H+' 를 입력해 주세요','복사했어요! 파이 브라우저 주소창에 붙여 넣으세요'],
   en:['Open in Pi Browser','All Bareuge keeps your child’s records safe with Pi login. Please open it in the Pi Browser.','π Open in Pi Browser','Copy address','Get Pi Browser','If it does not open: start Pi Browser and type '+H,'Copied! Paste it in the Pi Browser address bar'],
   vi:['Mở trong Pi Browser','All Bareuge dùng đăng nhập Pi để giữ an toàn dữ liệu của bé. Hãy mở bằng Pi Browser.','π Mở bằng Pi Browser','Sao chép địa chỉ','Cài Pi Browser','Nếu không mở được: mở Pi Browser và nhập '+H,'Đã sao chép! Dán vào thanh địa chỉ Pi Browser'],
   id:['Buka di Pi Browser','All Bareuge menjaga catatan anak dengan login Pi. Silakan buka di Pi Browser.','π Buka di Pi Browser','Salin alamat','Pasang Pi Browser','Jika tidak terbuka: buka Pi Browser dan ketik '+H,'Tersalin! Tempel di bilah alamat Pi Browser'],
   hi:['Pi Browser में खोलें','All Bareuge Pi लॉगिन से बच्चे के रिकॉर्ड सुरक्षित रखता है। कृपया Pi Browser में खोलें।','π Pi Browser में खोलें','पता कॉपी करें','Pi Browser इंस्टॉल करें','न खुले तो: Pi Browser खोलकर '+H+' लिखें','कॉपी हो गया! Pi Browser के पता बार में पेस्ट करें'],
   zh:['请在 Pi 浏览器中打开','All 乖乖 通过 Pi 登录保护孩子的记录,请在 Pi 浏览器中打开。','π 用 Pi 浏览器打开','复制网址','安装 Pi 浏览器','打不开时:打开 Pi 浏览器,在地址栏输入 '+H,'已复制!请粘贴到 Pi 浏览器地址栏'],
   ja:['Pi Browser で ひらいてね','All バルゲは Pi ログインで お子さまの きろくを まもります。Pi Browser で ひらいてください。','π Pi Browser で ひらく','アドレスを コピー','Pi Browser を インストール','ひらかないときは Pi Browser を ひらいて '+H+' と にゅうりょく','コピーしました! Pi Browser の アドレスバーに はりつけてね'],
   fil:["Buksan sa Pi Browser","Pinoprotektahan ng All Bareuge ang mga record ng anak mo gamit ang Pi login. Pakibuksan ito sa Pi Browser.","π Buksan sa Pi Browser","Kopyahin ang address","Kunin ang Pi Browser","Kung hindi bumukas: buksan ang Pi Browser at i-type ang "+H,"Nakopya na! I-paste ito sa address bar ng Pi Browser"],
   th:["เปิดใน Pi Browser","All Bareuge ปกป้องบันทึกของลูกด้วยการเข้าสู่ระบบ Pi โปรดเปิดใน Pi Browser","π เปิดด้วย Pi Browser","คัดลอกที่อยู่","ติดตั้ง Pi Browser","ถ้าเปิดไม่ได้: เปิด Pi Browser แล้วพิมพ์ "+H,"คัดลอกแล้ว! วางในแถบที่อยู่ของ Pi Browser"],
   es:["Abre en Pi Browser","All Bareuge protege los registros de tu hijo con el inicio de sesión de Pi. Ábrelo en Pi Browser.","π Abrir en Pi Browser","Copiar dirección","Instalar Pi Browser","Si no se abre: inicia Pi Browser y escribe "+H,"¡Copiado! Pégalo en la barra de direcciones de Pi Browser"],
   pt:["Abra no Pi Browser","O All Bareuge protege os registros do seu filho com o login Pi. Abra no Pi Browser.","π Abrir no Pi Browser","Copiar endereço","Instalar Pi Browser","Se não abrir: abra o Pi Browser e digite "+H,"Copiado! Cole na barra de endereço do Pi Browser"],
   fr:["Ouvrir dans Pi Browser","All Bareuge protège les données de ton enfant avec la connexion Pi. Ouvre-le dans Pi Browser.","π Ouvrir dans Pi Browser","Copier l’adresse","Installer Pi Browser","Si ça ne s’ouvre pas : lance Pi Browser et tape "+H,"Copié ! Colle-le dans la barre d’adresse de Pi Browser"],
   de:["Im Pi Browser öffnen","All Bareuge schützt die Daten deines Kindes mit dem Pi-Login. Bitte im Pi Browser öffnen.","π Im Pi Browser öffnen","Adresse kopieren","Pi Browser installieren","Falls es nicht öffnet: Pi Browser starten und eingeben: "+H,"Kopiert! In die Adressleiste des Pi Browsers einfügen"],
   it:["Apri in Pi Browser","All Bareuge protegge i dati di tuo figlio con l’accesso Pi. Aprilo in Pi Browser.","π Apri in Pi Browser","Copia indirizzo","Installa Pi Browser","Se non si apre: avvia Pi Browser e digita "+H,"Copiato! Incollalo nella barra degli indirizzi di Pi Browser"],
   tr:["Pi Browser'da aç","All Bareuge, çocuğunuzun kayıtlarını Pi girişiyle korur. Lütfen Pi Browser'da açın.","π Pi Browser ile aç","Adresi kopyala","Pi Browser'ı yükle","Açılmazsa: Pi Browser'ı başlatıp şunu yazın: "+H,"Kopyalandı! Pi Browser adres çubuğuna yapıştırın"],
   el:["Άνοιγμα στο Pi Browser","Το All Bareuge προστατεύει τις εγγραφές του παιδιού σας με σύνδεση Pi. Ανοίξτε το στο Pi Browser.","π Άνοιγμα με Pi Browser","Αντιγραφή διεύθυνσης","Εγκατάσταση Pi Browser","Αν δεν ανοίγει: ανοίξτε το Pi Browser και πληκτρολογήστε "+H,"Αντιγράφηκε! Επικολλήστε το στη γραμμή διευθύνσεων του Pi Browser"],
   ru:["Откройте в Pi Browser","All Bareuge защищает записи ребёнка через вход Pi. Пожалуйста, откройте в Pi Browser.","π Открыть в Pi Browser","Копировать адрес","Установить Pi Browser","Если не открывается: запустите Pi Browser и введите "+H,"Скопировано! Вставьте в адресную строку Pi Browser"],
   ar:["افتح في Pi Browser","يحمي All Bareuge سجلات طفلك عبر تسجيل الدخول بـ Pi. يُرجى فتحه في Pi Browser.","π افتح بـ Pi Browser","نسخ العنوان","تثبيت Pi Browser","إذا لم يفتح: شغّل Pi Browser واكتب "+H,"تم النسخ! الصقه في شريط عنوان Pi Browser"]};
  var T=TT[LANG]||TT.en,d=document.createElement('div');d.id='openPi';d.style.cssText='position:fixed;inset:0;z-index:99999;background:rgba(46,90,30,.9);display:flex;align-items:center;justify-content:center;padding:20px';
  var b='display:block;width:100%;margin-top:10px;padding:14px;border-radius:16px;font-size:16px;font-weight:800;border:0;text-decoration:none;text-align:center;box-sizing:border-box;';
  d.innerHTML='<div style="background:#fff;border-radius:24px;max-width:360px;width:100%;padding:24px 20px;text-align:center;color:#2e3a2a">'+twinsLogo().replace('class="lg2"','class="lg2" style="margin:0 auto"')+'<h2 style="margin:10px 0 8px;font-size:21px">'+T[0]+'</h2><p style="margin:0 0 8px;color:#6b7866;font-size:14px;line-height:1.55">'+T[1]+'</p>'+
   '<a id="opGo" href="'+go+'" style="'+b+'background:#5cc93a;color:#fff;box-shadow:0 4px 0 #3e9a22">'+T[2]+'</a><button id="opCopy" style="'+b+'background:#e7f9dd;color:#3a8f20">'+T[3]+'</button><a href="'+store+'" target="_blank" rel="noopener" style="'+b+'background:#fff;color:#3a8f20;border:2px solid #c9f0b6">'+T[4]+'</a>'+
   '<p id="opHelp" hidden style="margin:12px 0 0;font-size:13px;color:#8a6500;background:#fff6d4;border-radius:10px;padding:10px">'+T[5]+'</p></div>';
  document.body.appendChild(d);
  document.getElementById('opGo').onclick=function(){setTimeout(function(){document.getElementById('opHelp').hidden=false},1800)};
  document.getElementById('opCopy').onclick=function(){var u='https://'+H;try{navigator.clipboard.writeText(u).then(function(){toast(T[6])},function(){prompt('',u)})}catch(e){prompt('',u)}};
}catch(e){}})();
render();
