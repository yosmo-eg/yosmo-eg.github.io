var MW=(function(){
var REPOS=['a','b','c','d','e'].map(function(k){return 'https://yosmo-eg.github.io/nasj-demos-'+k+'/'});
var CATS=[
{k:'nurseries',t:'حضانات ورياض أطفال',d:'مواقع لحضانات ورياض أطفال: برامج يومية، أنشطة، وحاسبة مصاريف.'},
{k:'schools',t:'مدارس ومؤسسات تعليمية',d:'مواقع مدارس ومؤسسات أهلية: مراحل وفروع، مصروفات، وحجز زيارة.'},
{k:'teachers',t:'مدرسون ومعلمون',d:'مواقع شخصية لمدرسين ومعلمين: تعريف، مواعيد، وحجز حصة.'},
{k:'institutes',t:'معاهد ومراكز',d:'معاهد لغات وخط وتأهيل، ومراكز تقوية دراسية وتحفيظ.'},
{k:'academies',t:'أكاديميات ومهارات',d:'أكاديميات برمجة وروبوتات وعلوم ومهارات، بمسارات وباقات.'},
{k:'platforms',t:'منصات تعليم أونلاين',d:'منصات دورات وتعليم عن بعد: اشتراكات، دروس، ومتابعة تقدّم.'},
{k:'libraries',t:'مكتبات ونوادي قراءة',d:'مكتبات عامة ونوادي قراءة: رفوف، استعارة، وفعاليات.'},
{k:'activities',t:'رحلات وأنشطة وفعاليات',d:'رحلات ومعسكرات وتنظيم فعاليات مدرسية.'}
];
var RULES=[
['nurseries',/حضانة|روضة|رياض\s*اطفال|رياض\s*أطفال|انشطة\s*اطفال|أنشطة\s*أطفال/],
['activities',/حفلات|فعاليات|معسكر|مخيم|رحلات|رحلة/],
['teachers',/مدرس(?!ة)|معلم|أستاذ|استاذ|مستر|(^|\s)أ\./],
['institutes',/معهد|كتاب|قرآن|قران|تحفيظ|لغات|خط|تقوية/],
['schools',/مدرسة|مدارس|مؤسسة\s*تعليمية/],
['platforms',/منصة/],
['libraries',/مكتبة/],
['academies',/اكاديمية|أكاديمية/]
];
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function abs(base,p){return /^https?:/.test(p)?p:base+p.replace(/^\//,'')}
function bare(s){return String(s||'').replace(/[\u064B-\u0652\u0670\u0640]/g,'')}
function catOf(s){
  var t=bare((s.field||'')+' '+(s.title||''));
  for(var i=0;i<RULES.length;i++){if(RULES[i][1].test(t))return RULES[i][0]}
  return 'academies';
}
function catInfo(k){for(var i=0;i<CATS.length;i++){if(CATS[i].k===k)return CATS[i]}return {k:k,t:'',d:''}}
function load(){
  var bust='?t='+Math.floor(Date.now()/60000);
  return Promise.all(REPOS.map(function(b){
    return fetch(b+'index.json'+bust).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){
      var list=Array.isArray(j)?j:(j.sites||[]);
      return list.map(function(s){return {title:s.title,field:s.field,desc:s.description,url:s.url||b+s.folder+'/',shot:s.screenshot?abs(b,s.screenshot):'',cat:catOf(s)}});
    }).catch(function(){return []});
  })).then(function(a){
    var all=[].concat.apply([],a),order={};
    CATS.forEach(function(c,i){order[c.k]=i});
    all.forEach(function(s,i){s._i=i});
    all.sort(function(x,y){return (order[x.cat]-order[y.cat])||(x._i-y._i)});
    return all;
  });
}
function card(s){
  var ph='<svg class="ph" viewBox="0 0 320 200" fill="none" stroke="#111" stroke-width="4" stroke-linecap="round" aria-hidden="true"><path d="M40 160A120 120 0 0 1 280 160"/><path d="M70 160A90 90 0 0 1 250 160"/><path d="M100 160A60 60 0 0 1 220 160"/><circle cx="160" cy="150" r="10" fill="#111"/></svg>';
  return '<a class="work" href="'+esc(s.url)+'" target="_blank" rel="noopener"><div class="shot">'+(s.shot?'<img src="'+esc(s.shot)+'" alt="لقطة من موقع '+esc(s.title)+'" loading="lazy" onerror="this.remove()">':ph)+'</div><div class="b"><h3>'+esc(s.title)+'</h3><p>'+esc(s.desc)+'</p><span class="link-arrow">زيارة الموقع ←</span></div></a>';
}
function block(k,list){
  var c=catInfo(k);
  return '<section class="catblock"><div class="cathead"><div><h2>'+esc(c.t)+'</h2>'+(c.d?'<p>'+esc(c.d)+'</p>':'')+'</div></div><div class="works">'+list.map(card).join('')+'</div></section>';
}
function featured(el,n){
  load().then(function(all){
    if(!all.length){el.innerHTML='<p>المعرض بيتحدّث دلوقتي، جرّب بعد شوية.</p>';return}
    var picked=[],seen={};
    all.forEach(function(s){if(!seen[s.cat]&&picked.length<n){seen[s.cat]=1;picked.push(s)}});
    all.forEach(function(s){if(picked.length<n&&picked.indexOf(s)<0)picked.push(s)});
    el.innerHTML=picked.map(card).join('');
  });
}
function catnav(el){
  load().then(function(all){
    var counts={};
    all.forEach(function(s){counts[s.cat]=(counts[s.cat]||0)+1});
    el.innerHTML=CATS.filter(function(c){return counts[c.k]}).map(function(c){
      return '<a class="chip" href="gallery.html#'+c.k+'">'+esc(c.t)+'</a>';
    }).join('');
  });
}
function gallery(grid,q,empty,tabs,legacyTabs){
  if(arguments.length>=5){tabs=legacyTabs}
  if(!grid||!q||!tabs)return;
  load().then(function(all){
    var counts={};
    all.forEach(function(s){counts[s.cat]=(counts[s.cat]||0)+1});
    var chips=[{k:'all',t:'كل الأعمال'}].concat(CATS.filter(function(c){return counts[c.k]}).map(function(c){return {k:c.k,t:c.t}}));
    tabs.innerHTML=chips.map(function(c){
      return '<button class="chip" type="button" data-k="'+c.k+'" aria-pressed="false">'+esc(c.t)+'</button>';
    }).join('');
    var first=CATS.filter(function(c){return counts[c.k]})[0];
    var cur=(location.hash||'').replace(/^#/,'');
    if(cur!=='all'&&!counts[cur])cur=first.k;
    function chipsOn(k){
      [].forEach.call(tabs.children,function(b){
        var on=b.getAttribute('data-k')===k;
        b.classList.toggle('on',on);
        b.setAttribute('aria-pressed',on?'true':'false');
        if(on&&b.scrollIntoView){try{b.scrollIntoView({block:'nearest',inline:'nearest'})}catch(e){}}
      });
    }
    function pick(k){
      cur=k;
      if(history.replaceState)history.replaceState(null,'','#'+k);else location.hash=k;
      q.value='';draw();
      var y=tabs.getBoundingClientRect().top+window.pageYOffset-8;
      if(window.pageYOffset>y)window.scrollTo(0,y);
    }
    function draw(){
      var t=q.value.trim();
      if(t){
        var r=all.filter(function(s){return (s.title+' '+s.field+' '+s.desc).indexOf(t)>-1});
        var html='';
        CATS.forEach(function(c){var l=r.filter(function(s){return s.cat===c.k});if(l.length)html+=block(c.k,l)});
        grid.innerHTML=html;empty.style.display=r.length?'none':'block';
        chipsOn('');return;
      }
      if(cur==='all'){
        grid.innerHTML=CATS.map(function(c){var l=all.filter(function(s){return s.cat===c.k});return l.length?block(c.k,l):''}).join('');
        empty.style.display='none';chipsOn('all');
      }else{
        var list=all.filter(function(s){return s.cat===cur});
        grid.innerHTML=block(cur,list);empty.style.display='none';chipsOn(cur);
      }
    }
    tabs.addEventListener('click',function(e){
      var b=e.target;
      while(b&&b!==tabs&&!b.getAttribute('data-k'))b=b.parentNode;
      if(!b||b===tabs)return;
      pick(b.getAttribute('data-k'));
    });
    q.addEventListener('input',draw);
    window.addEventListener('hashchange',function(){
      var k=(location.hash||'').replace(/^#/,'');
      if(k==='all'||counts[k]){cur=k;draw()}
    });
    draw();
  });
}
return {featured:featured,gallery:gallery,catnav:catnav,cats:CATS,catOf:catOf};
})();

if(typeof module!=="undefined")module.exports=MW;
