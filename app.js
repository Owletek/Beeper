(function(){
  var KEY='pipac-v1';
  var DEF={interval:30,mode:'random',vol:0.6,repeat:false,notif:false,more:false,workH:8,lunch:{on:true,from:'12:00',to:'13:00'},
    acts:[{t:'Udělej 10 dřepů',on:true,n:3},{t:'Pověs se na hrazdu',on:true,n:2},{t:'Protáhni si lítka',on:true,n:1}],
    done:{d:'',c:{}},hist:{}};

  function uid(){return Math.random().toString(36).slice(2,9);}
  var DEFACTS={
    cs:[{t:"Udělej 10 dřepů",on:true,n:3},{t:"Pověs se na hrazdu",on:true,n:2},{t:"Protáhni si lítka",on:true,n:1}],
    en:[{t:"Do 10 squats",on:true,n:3},{t:"Hang from the pull-up bar",on:true,n:2},{t:"Stretch your calves",on:true,n:1}]
  };
  var D={
    cs:{
      title:"Pípač – připomínač aktivit",h1:"Pípač",
      sub:"Ať záložka zůstane otevřená. Po každém intervalu pípne a ukáže, co máš udělat.",
      off:"Vypnuto",start:"Zapnout",stop:"Vypnout",skip:"Hned další",test:"Zkušební pípnutí",
      running:"Běží – další připomínka za:",
      alldone:"Dnešní dávka je splněná ✓ V 8:00 se počítadlo samo vynuluje.",
      settings:"Nastavení",interval:"Interval (minuty)",order:"Pořadí aktivit",ord_seq:"Postupně za sebou",ord_rnd:"Náhodně",
      volume:"Hlasitost",repeat:"Opakovat pípání každých 20 s, dokud nepotvrdím",notif:"Zobrazit i systémovou notifikaci",
      activities:"Aktivity",reset_today:"Vynulovat dnešek",ph_new:"Nová aktivita, např. 10 kliků",per_day:"Kolikrát denně",add:"Přidat",
      more:"Po splnění denní dávky pípat dál (další kolo)",workh:"Jak dlouho jsem denně v kanceláři (hodiny)",
      hint:"Číslo u aktivity je, kolikrát ji chceš za den udělat. Pípák nejdřív vybere ty, které dnes ještě neproběhly, a pak dobírá zbývající počty. Do počtu se aktivita započítá až po kliknutí na Hotovo. Odškrtnutá se nepřipomíná. Počítadlo se každý den v 8:00 samo vynuluje. Vše se ukládá v tomto prohlížeči.",
      stats:"Statistika",k7l:"splněno za posledních 7 dní",kstl:"v řadě na 100 %",
      chartlbl:"Splnění denní dávky v % (posledních 14 dní, den začíná v 8:00)",chart_aria:"Splnění denní dávky po dnech",
      stempty:"Zatím tu nic není. Statistika se plní od prvního dne, kdy je stránka otevřená.",
      cap:"Podle aktivit za posledních 7 dní (od nejhůř plněné)",th_act:"Aktivita",th_done:"Hotovo",th_pct:"Splnění",
      st_reset:"Vynulovat statistiku",st_q:"Smazat celou historii i dnešní počítadla?",st_yes:"Ano, vynulovat",st_no:"Zrušit",
      alert_lbl:"Teď udělej",done:"Hotovo",snooze:"Za 5 minut",
      prog:"Dnes {0}. z {1}",no_act:"Nemáš žádnou zapnutou aktivitu – doplň ji v seznamu.",
      sum:"Dnes splněno {0} z {1}",
      plan_none:"Žádná zapnutá aktivita, není co počítat.",
      plan_main:"Splnit všechno = {0} připomínek × {1} = {2} v kanceláři.",
      plan_ok:"Vejde se do {0}, rezerva {1}.",
      plan_bad:"Nevejde se do {0}, chybí {1}. Aby to vyšlo, interval max. {2} min, nebo sniž počty.",
      no_list:"Zatím žádné aktivity. Přidej první níž.",aria_on:"Zapnout aktivitu",aria_text:"Text aktivity",
      del:"Smazat",del_aria:"Smazat aktivitu",badge_t:"Dnes hotovo / denní cíl",xday:"×/den",
      day_today:"dnes",tip_today:" (dnes)",no_data:"bez dat",tip_val:"{0} z {1} ({2} %)",of:"{0} z {1}",
      lunch_on:"Přestávka na oběd (v tu dobu žádné připomínky)",lunch_from:"Od",lunch_to:"Do",
      lunch_hint:"Během obědové přestávky se nic nepřipomíná. Po jejím skončení začíná odpočet znovu od plného intervalu, takže nic nepropadne ani se nehromadí.",
      call_lbl:"Hovor / porada:",
      call_hint:"Nemůžete vstát? Kliknutím pozastavíte připomínky na zvolenou dobu. Pokud by se mezitím měla ozvat připomínka, ozve se jednou hned po skončení pauzy.",
      end_pause:"Konec pauzy",
      pause_lunch:"Přestávka na oběd do {0}, žádné připomínky. Zbývá:",
      pause_call:"Pozastaveno (hovor, porada) do {0}. Zbývá:",
      plan_lunch:"Oběd ({0}) je z času v kanceláři odečtený.",
      snd_lock:"Po obnovení stránky prohlížeč nechá zvuk vypnutý, dokud na stránku neklikneš. Připomínky běží dál.",
      snd_on:"Zapnout zvuk",
      other_tab:"Pípač už běží v jiné záložce."
    },
    en:{
      title:"Beeper – activity reminder",h1:"Beeper",
      sub:"Keep this tab open. After every interval it beeps and shows what to do.",
      off:"Off",start:"Start",stop:"Stop",skip:"Next now",test:"Test beep",
      running:"Running – next reminder in:",
      alldone:"Today's goal is done ✓ The counter resets automatically at 8:00.",
      settings:"Settings",interval:"Interval (minutes)",order:"Activity order",ord_seq:"In sequence",ord_rnd:"Random",
      volume:"Volume",repeat:"Repeat the beep every 20 s until I confirm",notif:"Also show a system notification",
      activities:"Activities",reset_today:"Reset today",ph_new:"New activity, e.g. 10 push-ups",per_day:"Times per day",add:"Add",
      more:"Keep beeping after the daily goal is done (another round)",workh:"Hours I spend in the office per day",
      hint:"The number next to an activity is how many times a day you want to do it. The beeper first picks those that have not been done yet today, then fills in the remaining counts. An activity only counts after you click Done. Unchecked activities are not reminded. The counter resets automatically every day at 8:00. Everything is stored in this browser.",
      stats:"Statistics",k7l:"completed in the last 7 days",kstl:"in a row at 100 %",
      chartlbl:"Daily goal completion in % (last 14 days, the day starts at 8:00)",chart_aria:"Daily goal completion by day",
      stempty:"Nothing here yet. Statistics start filling from the first day the page is open.",
      cap:"By activity over the last 7 days (worst first)",th_act:"Activity",th_done:"Done",th_pct:"Completion",
      st_reset:"Reset statistics",st_q:"Delete the whole history and today's counters?",st_yes:"Yes, reset",st_no:"Cancel",
      alert_lbl:"Do this now",done:"Done",snooze:"In 5 minutes",
      prog:"Today: {0} of {1}",no_act:"You have no activity turned on – add one in the list.",
      sum:"Done today: {0} of {1}",
      plan_none:"No activity turned on, nothing to calculate.",
      plan_main:"Doing everything = {0} reminders × {1} = {2} in the office.",
      plan_ok:"Fits within {0}, spare time {1}.",
      plan_bad:"Does not fit within {0}, {1} short. To make it fit, use an interval of at most {2} min or lower the counts.",
      no_list:"No activities yet. Add the first one below.",aria_on:"Enable activity",aria_text:"Activity text",
      del:"Delete",del_aria:"Delete activity",badge_t:"Done today / daily goal",xday:"×/day",
      day_today:"today",tip_today:" (today)",no_data:"no data",tip_val:"{0} of {1} ({2} %)",of:"{0} of {1}",
      lunch_on:"Lunch break (no reminders during this time)",lunch_from:"From",lunch_to:"To",
      lunch_hint:"Nothing is reminded during the lunch break. When it ends, the countdown starts again with a full interval, so nothing is missed or piles up.",
      call_lbl:"Call / meeting:",
      call_hint:"Can't get up? Click to pause reminders for that long. If a reminder was due in the meantime, you get one right when the pause ends.",
      end_pause:"End pause",
      pause_lunch:"Lunch break until {0}, no reminders. Left:",
      pause_call:"Paused (call, meeting) until {0}. Left:",
      plan_lunch:"Lunch ({0}) is subtracted from your office time.",
      snd_lock:"After the page was reloaded, the browser keeps sound off until you click the page. Reminders keep running.",
      snd_on:"Turn sound on",
      other_tab:"The beeper is already running in another tab."
    }
  };
  function detectLang(){var l=((navigator&&navigator.language)||'cs').toLowerCase();return (l.indexOf('cs')===0||l.indexOf('sk')===0)?'cs':'en';}
  var CUR='cs';
  function L(k){
    var v=D[CUR]&&D[CUR][k];if(v===undefined)v=D.cs[k];if(v===undefined)v=k;
    for(var i=1;i<arguments.length;i++)v=v.split('{'+(i-1)+'}').join(arguments[i]);
    return v;
  }
  function fdate(dt,wdFlag,compact){
    var d=dt.getDate(),m=dt.getMonth()+1,wd='';
    if(wdFlag){try{wd=dt.toLocaleDateString(CUR==='cs'?'cs-CZ':'en-GB',{weekday:'short'})+' ';}catch(e){}}
    if(CUR==='cs')return wd+(compact?d+'.'+m+'.':d+'. '+m+'.');
    return wd+d+'/'+m;
  }
  function dayWord(n){
    if(CUR==='en')return n+(n===1?' day':' days');
    return n+(n===1?' den':(n>=2&&n<=4?' dny':' dní'));
  }
  var S=load();
  function load(){
    var o=null;
    try{var r=localStorage.getItem(KEY);if(r)o=JSON.parse(r);}catch(e){}
    var s=Object.assign({},JSON.parse(JSON.stringify(DEF)),o||{});
    if(s.lang!=='cs'&&s.lang!=='en')s.lang=o?'cs':detectLang();
    CUR=s.lang;
    if(!o)s.acts=JSON.parse(JSON.stringify(DEFACTS[s.lang]));
    if(!Array.isArray(s.acts))s.acts=[];
    s.acts.forEach(function(a){if(!a.id)a.id=uid();if(!(a.n>=1))a.n=1;a.n=Math.floor(a.n);});
    if(!s.done||typeof s.done!=='object'||!s.done.c)s.done={d:'',c:{}};
    if(!s.hist||typeof s.hist!=='object'||Array.isArray(s.hist))s.hist={};
    if(!s.lunch||typeof s.lunch!=='object')s.lunch={on:true,from:'12:00',to:'13:00'};
    return s;
  }
  // „Den“ pro počítání začíná v 8:00 místního času (do 7:59 ještě patří k předchozímu dni).
  var DAY_START_H=8,ready=false;
  function dayDate(i){var t=new Date(Date.now()-DAY_START_H*3600*1000);t.setDate(t.getDate()-(i||0));return t;}
  function keyOf(t){return t.getFullYear()+'-'+(t.getMonth()+1)+'-'+t.getDate();}
  function dayKey(i){return keyOf(dayDate(i));}
  function today(){return dayKey(0);}
  function ensureDay(){
    var d=today();
    if(S.done.d!==d){
      S.done={d:d,c:{}};save();
      if(ready){renderList();updateSummary();}
    }
  }
  function got(a){ensureDay();return S.done.c[a.id]||0;}
  function active(){return S.acts.filter(function(a){return a.on&&a.t.trim();});}
  function allDone(){
    var act=active();
    return act.length>0&&!S.more&&act.every(function(a){return got(a)>=a.n;});
  }
  function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}

  var $=function(id){return document.getElementById(id)};
  var running=false,nextAt=0,startedAt=0,lastId=null,curId=null,alerting=false,repeatTimer=null,flashTimer=null,ctx=null,pauseUntil=0,pauseStart=0;

  // ---------- zvuk ----------
  function audio(){
    try{
      if(!ctx){var AC=window.AudioContext||window.webkitAudioContext;if(AC){ctx=new AC();ctx.onstatechange=syncSnd;}}
      if(ctx&&ctx.state!=='running')ctx.resume();
    }catch(e){}
    return ctx;
  }
  // Bez interakce s nově načtenou stránkou prohlížeč zvuk nepustí. Pozastavený kontext by
  // naplánované tóny přehrál všechny najednou až po odemčení, proto se v tu chvíli nepípá.
  function soundLocked(c){
    return c.state!=='running'&&!(navigator.userActivation&&navigator.userActivation.isActive);
  }
  function syncSnd(){
    var el=$('sndlock');if(el)el.style.display=(running&&ctx&&ctx.state!=='running')?'':'none';
  }
  function beep(){
    var c=audio();if(!c||soundLocked(c))return;
    var v=Math.max(0,Math.min(1,S.vol));
    var t0=c.currentTime+0.02;
    [0,0.28,0.56].forEach(function(d,i){
      var o=c.createOscillator(),g=c.createGain();
      o.type='sine';o.frequency.value=i===2?1175:880;
      g.gain.setValueAtTime(0.0001,t0+d);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002,v*0.6),t0+d+0.02);
      g.gain.exponentialRampToValueAtTime(0.0001,t0+d+0.22);
      o.connect(g);g.connect(c.destination);
      o.start(t0+d);o.stop(t0+d+0.25);
    });
  }

  // ---------- tikání (worker kvůli utlumení časovačů v neaktivní záložce) ----------
  var worker=null,fallback=null;
  function startTicker(){
    stopTicker();
    try{
      var src='setInterval(function(){postMessage(1)},500)';
      var url=URL.createObjectURL(new Blob([src],{type:'text/javascript'}));
      worker=new Worker(url);
      worker.onmessage=tick;
    }catch(e){worker=null;fallback=setInterval(tick,500);}
  }
  function stopTicker(){
    if(worker){worker.terminate();worker=null;}
    if(fallback){clearInterval(fallback);fallback=null;}
  }

  // ---------- obnovení běhu po znovunačtení stránky ----------
  // Stav běhu má vlastní klíč, aby se kvůli tepu nepřepisovalo celé nastavení a historie.
  // „hb“ (tep) říká, že stránka právě běží; při odchodu ze stránky se nuluje. Čerstvý tep
  // jiné záložky znamená, že pípač už běží jinde a druhá záložka se sama nezapne.
  var RKEY=KEY+'-run',TAB=uid(),HB_MS=2000,HB_STALE=5000,runSaved='',lastHb=0;
  function readRun(){
    try{var r=JSON.parse(localStorage.getItem(RKEY)||'null');return r&&typeof r==='object'?r:null;}catch(e){return null;}
  }
  function writeRun(r){try{localStorage.setItem(RKEY,JSON.stringify(r));}catch(e){}}
  function persistRun(){
    if(!running)return;
    var now=Date.now();
    var r={d:today(),nextAt:nextAt,startedAt:startedAt,pauseUntil:pauseUntil,pauseStart:pauseStart,cur:alerting?curId:null,tab:TAB};
    var k=JSON.stringify(r);
    if(k===runSaved&&now-lastHb<HB_MS)return;
    runSaved=k;lastHb=now;r.hb=now;
    writeRun(r);
  }
  function clearRun(){runSaved='';try{localStorage.removeItem(RKEY);}catch(e){}}
  function restoreRun(){
    var r=readRun();if(!r)return;
    // Jen v rámci stejného dne (od 8:00); ráno se začíná vypnutý.
    if(r.d!==today()||!(r.nextAt>0)){clearRun();return;}
    if(r.tab!==TAB&&r.hb&&Date.now()-r.hb<HB_STALE){$('status').textContent=L('other_tab');return;}
    setRunning(true,r);
  }
  window.addEventListener('pagehide',function(){
    if(!running)return;
    var r=readRun();
    if(r&&r.tab===TAB){r.hb=0;writeRun(r);}
  });

  // ---------- logika ----------
  function intervalMs(){var m=parseFloat(S.interval);if(!(m>0))m=DEF.interval;return Math.max(6000,m*60000);}
  // Nejdřív se zkusí všechny aktivity, které dnes ještě neproběhly ani jednou,
  // potom se dobírají zbývající počty (váženě podle toho, kolik jich ještě zbývá).
  function pick(){
    var act=active();
    if(!act.length)return null;
    var rem=act.filter(function(a){return got(a)<a.n;});
    if(!rem.length){
      // nové kolo: dosavadní výsledek dne se uloží do „carry“, aby se nepřišlo o statistiku
      var cy=S.done.carry||{d:0,t:0,a:{}};
      act.forEach(function(a){var g=got(a),e=cy.a[a.t]||{g:0,n:0};cy.d+=Math.min(g,a.n);cy.t+=a.n;e.g+=g;e.n+=a.n;cy.a[a.t]=e;});
      S.done.carry=cy;S.done.c={};save();rem=act;updateSummary();
    }
    var fresh=rem.filter(function(a){return got(a)===0;});
    var pool=fresh.length?fresh:rem;
    if(pool.length>1&&lastId)pool=pool.filter(function(a){return a.id!==lastId;});
    var chosen;
    if(S.mode==='order'){
      var ord=pool.slice().sort(function(a,b){return S.acts.indexOf(a)-S.acts.indexOf(b);});
      var after=ord.filter(function(a){return S.acts.indexOf(a)>(lastId?S.acts.findIndex(function(x){return x.id===lastId;}):-1);});
      chosen=after.length?after[0]:ord[0];
    }else{
      var w=pool.map(function(a){return fresh.length?1:Math.max(1,a.n-got(a));});
      var sum=w.reduce(function(x,y){return x+y;},0),r=Math.random()*sum,i=0;
      while(i<pool.length-1&&r>=w[i]){r-=w[i];i++;}
      chosen=pool[i];
    }
    lastId=chosen.id;
    return chosen;
  }
  function updateSummary(){
    ensureDay();
    var act=active(),d=0,t=0;
    act.forEach(function(a){d+=Math.min(got(a),a.n);t+=a.n;});
    $('sum').textContent=act.length?L('sum',d,t)+(d>=t?' ✓':''):'';
    snapshot();
    renderStats();
    updatePlan();
  }

  // ---------- reálnost plánu ----------
  function fmtHM(min){
    min=Math.round(min);
    var h=Math.floor(min/60),m=min%60;
    return h?(h+' h'+(m?' '+m+' min':'')):(m+' min');
  }
  function updatePlan(){
    var res=$('planres');if(!res)return;
    var act=active(),N=0;
    act.forEach(function(a){N+=a.n;});
    var iv=intervalMs()/60000,need=N*iv,work=parseFloat(S.workH),ll=lunchLen();
    res.className='';
    if(!N){res.textContent=L('plan_none');return;}
    var main=L('plan_main',N,fmtHM(iv),fmtHM(need));
    if(!(work>0)){res.textContent=main;return;}
    work=Math.max(0,work-ll/60);
    var line;
    if(need<=work*60){
      line=L('plan_ok',fmtHM(work*60),fmtHM(work*60-need));
      res.className='ok';
    }else{
      var maxIv=Math.floor(work*60/N*10)/10;
      line=L('plan_bad',fmtHM(work*60),fmtHM(need-work*60),maxIv);
      res.className='bad';
    }
    res.textContent='';
    var a=document.createElement('div');a.textContent=main;
    var b=document.createElement('div');b.className='verdict';b.textContent=line;
    res.appendChild(a);res.appendChild(b);
    if(ll){var c=document.createElement('div');c.className='lnote';c.textContent=L('plan_lunch',fmtHM(ll));res.appendChild(c);}
  }

  // ---------- statistika ----------
  function snapshot(){
    if(!ready)return;
    var act=active();if(!act.length)return;
    var cy=S.done.carry||{d:0,t:0,a:{}},d=cy.d,t=cy.t,m={};
    Object.keys(cy.a).forEach(function(k){m[k]={g:cy.a[k].g,n:cy.a[k].n};});
    act.forEach(function(a){
      var g=got(a),e=m[a.t]||{g:0,n:0};
      d+=Math.min(g,a.n);t+=a.n;e.g+=g;e.n+=a.n;m[a.t]=e;
    });
    var arr=Object.keys(m).map(function(k){return {t:k,g:m[k].g,n:m[k].n};});
    S.hist[S.done.d]={d:d,t:t,a:arr};
    var keys=Object.keys(S.hist);
    if(keys.length>120){
      var keep={};for(var i=0;i<100;i++)keep[dayKey(i)]=1;
      keys.forEach(function(k){if(!keep[k])delete S.hist[k];});
    }
    save();
  }
  function pctOf(h){return h&&h.t>0?Math.round(Math.min(h.d,h.t)/h.t*100):null;}
  function renderStats(){
    var bars=$('bars');if(!bars)return;
    var N=14,i,days=[];
    for(i=N-1;i>=0;i--)days.push(i);
    bars.textContent='';
    var any=false;
    days.forEach(function(k){
      var dt=dayDate(k),h=S.hist[keyOf(dt)],p=pctOf(h);
      var lab=fdate(dt,true,false);
      var col=document.createElement('div');col.className='col'+(k===0?' now':'');col.tabIndex=0;
      var tip=lab+(k===0?L('tip_today'):'')+': '+(p===null?L('no_data'):L('tip_val',h.d,h.t,p));
      col.setAttribute('data-tip',tip);col.setAttribute('aria-label',tip);
      var well=document.createElement('div');well.className='well';
      var b=document.createElement('i');b.style.height=(p===null?0:Math.max(p>0?3:0,p))+'%';
      if(p!==null){any=true;if(p>=100)b.className='full';}
      well.appendChild(b);
      var l=document.createElement('span');l.className='dl';l.textContent=k===0?L('day_today'):fdate(dt,false,true);
      col.appendChild(well);col.appendChild(l);bars.appendChild(col);
    });
    // souhrn za posledních 7 dní
    var d7=0,t7=0,agg={};
    for(i=0;i<7;i++){
      var h7=S.hist[dayKey(i)];if(!h7)continue;
      d7+=Math.min(h7.d,h7.t);t7+=h7.t;
      (h7.a||[]).forEach(function(a){var e=agg[a.t]||(agg[a.t]={g:0,n:0});e.g+=Math.min(a.g,a.n);e.n+=a.n;});
    }
    var streak=0,s0=pctOf(S.hist[dayKey(0)])===100?0:1;
    for(i=s0;i<100;i++){if(pctOf(S.hist[dayKey(i)])===100)streak++;else break;}
    $('k7').textContent=t7?Math.round(d7/t7*100)+' %':'–';
    $('kstreak').textContent=dayWord(streak);
    var tb=$('stbody');tb.textContent='';
    var rows=Object.keys(agg).map(function(k){return {t:k,g:agg[k].g,n:agg[k].n,p:agg[k].n?Math.round(agg[k].g/agg[k].n*100):0};});
    rows.sort(function(a,b){return a.p-b.p;});
    rows.forEach(function(r){
      var tr=document.createElement('tr');
      [r.t,L('of',r.g,r.n),r.p+' %'].forEach(function(v,j){var td=document.createElement('td');td.textContent=v;if(j)td.className='r';tr.appendChild(td);});
      tb.appendChild(tr);
    });
    $('stempty').style.display=any?'none':'block';
    $('sttable').style.display=rows.length?'table':'none';
  }
  function fmt(ms){
    var s=Math.max(0,Math.ceil(ms/1000)),h=Math.floor(s/3600),m=Math.floor((s%3600)/60),r=s%60;
    var p=function(n){return n<10?'0'+n:''+n};
    return (h?h+':'+p(m):p(m))+':'+p(r);
  }
  // ---------- přestávky (oběd, hovor / porada) ----------
  function hm(str){
    var m=/^(\d{1,2}):(\d{2})$/.exec(str||'');if(!m)return null;
    var hh=+m[1],mi=+m[2];if(hh>23||mi>59)return null;return hh*60+mi;
  }
  function lunchLen(){
    if(!S.lunch||!S.lunch.on)return 0;
    var a=hm(S.lunch.from),b=hm(S.lunch.to);
    return (a!==null&&b!==null&&b>a)?b-a:0;
  }
  function lunchState(now){
    var len=lunchLen();if(!len)return null;
    var a=hm(S.lunch.from),b=hm(S.lunch.to),d=new Date(now);
    var cur=d.getHours()*60+d.getMinutes()+d.getSeconds()/60;
    if(cur>=a&&cur<b){
      var end=new Date(d.getFullYear(),d.getMonth(),d.getDate(),Math.floor(b/60),b%60,0,0).getTime();
      return {until:end,start:end-len*60000};
    }
    return null;
  }
  function clock(ms){var d=new Date(ms);return d.getHours()+':'+(d.getMinutes()<10?'0':'')+d.getMinutes();}
  function updatePauseUi(){
    var on=running&&pauseUntil>Date.now();
    $('endpause').style.display=on?'':'none';
    qa('.chip').forEach(function(b){b.disabled=!running;});
  }
  function renderBlocked(kind,until,start,now){
    var left=until-now,total=Math.max(1,until-start);
    $('count').textContent=fmt(left);
    $('barfill').style.width=Math.max(0,Math.min(100,(1-left/total)*100))+'%';
    $('status').textContent=kind==='lunch'?L('pause_lunch',clock(until)):L('pause_call',clock(until));
    if(!alerting)document.title=(kind==='lunch'?'🍽 ':'⏸ ')+fmt(left)+' – '+L('h1');
    updatePauseUi();
  }
  function tick(){
    if(!running)return;
    ensureDay();
    var now=Date.now(),iv=intervalMs();
    // Oběd: nic se nepřipomíná a po jeho konci běží znovu celý interval.
    var ls=lunchState(now);
    if(ls){
      startedAt=ls.until;nextAt=ls.until+iv;
      renderBlocked('lunch',ls.until,ls.start,now);
      persistRun();
      return;
    }
    // Hovor / porada: připomínka čeká. Pokud se během pauzy měla ozvat, ozve se jednou po jejím konci.
    if(pauseUntil>now){
      renderBlocked('call',pauseUntil,pauseStart,now);
      persistRun();
      return;
    }
    if(pauseUntil){pauseUntil=0;updatePauseUi();}
    var left=nextAt-now;
    if(left<=0&&!alerting){
      fire();
      nextAt=(now-nextAt>2000)?now+iv:nextAt+iv;
      startedAt=nextAt-iv;
      left=nextAt-now;
    }else if(left<=0){left=0;}
    render(left);
    persistRun();
  }
  function render(left){
    var iv=intervalMs();
    $('count').textContent=running?fmt(left):'--:--';
    $('barfill').style.width=running?Math.max(0,Math.min(100,100-(left/iv*100)))+'%':'0%';
    if(!alerting)document.title=running?fmt(left)+' – '+L('h1'):L('title');
    if(running)$('status').textContent=allDone()?L('alldone'):L('running');
  }
  function fire(){
    if(allDone())return;
    present(pick());
  }
  function present(a){
    var what;
    curId=null;$('prog').textContent='';
    if(!a){what=L('no_act');}
    else{what=a.t;curId=a.id;$('prog').textContent=L('prog',got(a)+1,a.n);}
    $('what').textContent=what;
    $('alert').classList.add('show');
    alerting=true;
    beep();
    if(S.repeat){clearInterval(repeatTimer);repeatTimer=setInterval(beep,20000);}
    var on=false;clearInterval(flashTimer);
    flashTimer=setInterval(function(){on=!on;document.title=on?'⏰ '+what:L('h1');},900);
    if(S.notif&&'Notification' in window&&Notification.permission==='granted'){
      try{new Notification(L('h1'),{body:what,requireInteraction:false});}catch(e){}
    }
    $('done').focus();
  }
  function confirmDone(){
    if(curId){
      ensureDay();
      S.done.c[curId]=(S.done.c[curId]||0)+1;
      save();renderList();updateSummary();
    }
    curId=null;
  }
  function dismiss(){
    alerting=false; // bez potvrzení se aktivita do denního počtu nezapočítá
    $('alert').classList.remove('show');
    clearInterval(repeatTimer);clearInterval(flashTimer);
    document.title=L('h1');
    if(running)tick();
  }
  // rs = uložený stav běhu, ze kterého se po znovunačtení stránky pokračuje
  function setRunning(on,rs){
    running=on;
    var b=$('toggle');
    if(on){
      audio();
      if(rs){
        nextAt=rs.nextAt;
        startedAt=rs.startedAt>0?rs.startedAt:nextAt-intervalMs();
        pauseUntil=rs.pauseUntil||0;pauseStart=rs.pauseStart||0;
      }else{
        pauseUntil=0;
        startedAt=Date.now();nextAt=startedAt+intervalMs();
      }
      startTicker();
      b.textContent=L('stop');b.classList.add('on');
      $('skip').disabled=false;
      updatePauseUi();
      $('status').textContent=L('running');
      // Připomínka, která byla otevřená před znovunačtením, se ukáže znovu (nezapočítaná).
      var pend=rs&&rs.cur?S.acts.filter(function(a){return a.id===rs.cur&&a.on;})[0]:null;
      if(pend){
        lastId=pend.id;present(pend);
        // bez nahromadění: po potvrzení obnovené připomínky běží celý interval
        if(nextAt<Date.now()){nextAt=Date.now()+intervalMs();startedAt=nextAt-intervalMs();}
      }
      tick();
    }else{
      stopTicker();pauseUntil=0;dismiss();clearRun();
      b.textContent=L('start');b.classList.remove('on');
      $('skip').disabled=true;
      updatePauseUi();
      $('status').textContent=L('off');
      render(0);
    }
    syncSnd();
  }

  // ---------- seznam aktivit ----------
  function renderList(){
    var ul=$('list');ul.textContent='';
    if(!S.acts.length){
      var e=document.createElement('li');e.className='hint';e.textContent=L('no_list');ul.appendChild(e);return;
    }
    S.acts.forEach(function(a,i){
      var li=document.createElement('li');li.className='act'+(a.on?'':' off');
      var cb=document.createElement('input');cb.type='checkbox';cb.checked=a.on;cb.setAttribute('aria-label',L('aria_on'));
      cb.onchange=function(){a.on=cb.checked;li.classList.toggle('off',!a.on);save();updateSummary();};
      var tx=document.createElement('input');tx.type='text';tx.value=a.t;tx.maxLength=120;tx.setAttribute('aria-label',L('aria_text'));
      tx.oninput=function(){a.t=tx.value;save();};
      var del=document.createElement('button');del.type='button';del.className='del';del.textContent='✕';del.title=L('del');del.setAttribute('aria-label',L('del_aria'));
      var badge=document.createElement('span');badge.className='badge';
      var setBadge=function(){badge.textContent=got(a)+'/'+a.n;};setBadge();
      badge.title=L('badge_t');
      var nn=document.createElement('input');nn.type='number';nn.className='n';nn.min='1';nn.max='99';nn.step='1';nn.value=a.n;
      nn.title=L('per_day');nn.setAttribute('aria-label',L('per_day'));
      nn.oninput=function(){
        var v=Math.floor(parseFloat(nn.value));
        if(v>=1){a.n=Math.min(99,v);save();setBadge();updateSummary();}
      };
      nn.onchange=function(){nn.value=a.n;};
      var x=document.createElement('span');x.className='x';x.textContent=L('xday');
      del.onclick=function(){S.acts.splice(i,1);lastId=null;save();renderList();updateSummary();};
      li.appendChild(cb);li.appendChild(tx);li.appendChild(badge);li.appendChild(nn);li.appendChild(x);li.appendChild(del);ul.appendChild(li);
    });
  }

  // ---------- jazyk ----------
  function qa(sel){return Array.prototype.slice.call(document.querySelectorAll(sel));}
  function applyLang(){
    CUR=S.lang;
    document.documentElement.lang=CUR;
    qa('[data-i]').forEach(function(el){el.textContent=L(el.getAttribute('data-i'));});
    qa('[data-ph]').forEach(function(el){el.placeholder=L(el.getAttribute('data-ph'));});
    qa('[data-ti]').forEach(function(el){el.title=L(el.getAttribute('data-ti'));});
    qa('[data-al]').forEach(function(el){el.setAttribute('aria-label',L(el.getAttribute('data-al')));});
    qa('.flag').forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-lang')===S.lang?'true':'false');});
    $('toggle').textContent=L(running?'stop':'start');
    if(!running)$('status').textContent=L('off');
    if(ready){
      renderList();updateSummary();
      render(running?Math.max(0,nextAt-Date.now()):0);
    }
  }
  qa('.flag').forEach(function(b){
    b.onclick=function(){S.lang=b.getAttribute('data-lang');save();applyLang();};
  });

  // ---------- události ----------
  $('toggle').onclick=function(){setRunning(!running);};
  $('skip').onclick=function(){if(running){pauseUntil=0;nextAt=Date.now();tick();}};
  qa('.chip').forEach(function(b){
    b.onclick=function(){
      if(!running)return;
      var m=parseInt(b.getAttribute('data-min'),10)||15;
      pauseStart=Date.now();pauseUntil=pauseStart+m*60000;tick();
    };
  });
  $('endpause').onclick=function(){pauseUntil=0;tick();};
  function syncLunchUi(){
    var on=!!S.lunch.on;
    $('lunchtimes').classList.toggle('off',!on);
    $('lunchfrom').disabled=!on;$('lunchto').disabled=!on;
  }
  $('lunchon').onchange=function(){S.lunch.on=$('lunchon').checked;save();syncLunchUi();updatePlan();if(running)tick();};
  $('lunchfrom').onchange=function(){if(hm($('lunchfrom').value)!==null){S.lunch.from=$('lunchfrom').value;save();updatePlan();if(running)tick();}};
  $('lunchto').onchange=function(){if(hm($('lunchto').value)!==null){S.lunch.to=$('lunchto').value;save();updatePlan();if(running)tick();}};
  $('test').onclick=function(){beep();};
  $('sndon').onclick=function(){audio();};
  // první interakce se stránkou odemkne zvuk (po obnovení běhu bez kliknutí na Zapnout)
  ['pointerdown','keydown'].forEach(function(t){
    document.addEventListener(t,function(){if(ctx&&ctx.state!=='running')audio();},true);
  });
  $('done').onclick=function(){confirmDone();dismiss();};
  $('strst').onclick=function(){$('strst').style.display='none';$('stconf').style.display='inline';$('stno').focus();};
  $('stno').onclick=function(){$('stconf').style.display='none';$('strst').style.display='';$('strst').focus();};
  $('styes').onclick=function(){
    S.hist={};S.done={d:today(),c:{}};save();
    $('stconf').style.display='none';$('strst').style.display='';
    renderList();updateSummary();if(running)tick();
  };
  $('reset').onclick=function(){S.done={d:today(),c:{}};save();renderList();updateSummary();if(running)tick();};
  $('more').onchange=function(){S.more=$('more').checked;save();if(running)tick();};
  $('snooze').onclick=function(){
    curId=null;
    var was=running;dismiss();
    if(was){nextAt=Date.now()+5*60000;tick();}
  };
  $('addform').onsubmit=function(ev){
    ev.preventDefault();
    var v=$('newact').value.trim();if(!v)return;
    S.acts.push({id:uid(),t:v,on:true,n:Math.max(1,Math.floor(parseFloat($('newn').value))||1)});
    $('newact').value='';save();renderList();updateSummary();
  };
  $('interval').oninput=function(){
    var v=parseFloat($('interval').value.replace(',','.'));
    if(v>0){S.interval=v;save();updatePlan();if(running){nextAt=startedAt+intervalMs();tick();}}
  };
  $('workh').oninput=function(){
    var v=parseFloat($('workh').value.replace(',','.'));
    if(v>0){S.workH=v;save();updatePlan();}
  };
  $('mode').onchange=function(){S.mode=$('mode').value;save();};
  $('vol').oninput=function(){S.vol=parseFloat($('vol').value);save();};
  $('vol').onchange=function(){beep();};
  $('repeat').onchange=function(){S.repeat=$('repeat').checked;save();};
  if(!('Notification' in window)){$('notifrow').style.display='none';}
  $('notif').onchange=function(){
    S.notif=$('notif').checked;save();
    if(S.notif){
      try{Notification.requestPermission().then(function(p){if(p!=='granted'){S.notif=false;$('notif').checked=false;save();}});}
      catch(e){S.notif=false;$('notif').checked=false;save();}
    }
  };
  document.addEventListener('visibilitychange',function(){if(!document.hidden)tick();});

  // ---------- start ----------
  applyLang();
  $('interval').value=S.interval;
  $('mode').value=S.mode;
  $('vol').value=S.vol;
  $('repeat').checked=!!S.repeat;
  $('notif').checked=!!S.notif;
  $('more').checked=!!S.more;
  $('workh').value=S.workH;
  $('lunchon').checked=!!S.lunch.on;
  $('lunchfrom').value=S.lunch.from;$('lunchto').value=S.lunch.to;
  syncLunchUi();updatePauseUi();
  ready=true;
  ensureDay();
  renderList();
  updateSummary();
  render(0);
  restoreRun();
})();
