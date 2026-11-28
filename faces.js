/* Facial expressions for the doodle crowd. Only eyes, brows and mouths change. */
(function(){
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
var src=document.getElementById('f1');if(!src)return;
function ring(x,y,r){return'M'+(x-r)+' '+y+'a'+r+' '+r+' 0 1 0 '+2*r+' 0a'+r+' '+r+' 0 1 0 '+(-2*r)+' 0'}
/* eyes: side=-1 left, +1 right. returns [d, filled] */
var EY={
dot:function(c,g,h){return[ring(c+g[0],5+g[1],2.4),1]},
big:function(c,g){return[ring(c+g[0],5+g[1],3.6)+ring(c+g[0],5+g[1],2.2)+ring(c+g[0]*1.4,5+g[1],1.2),1,'evenodd']},
tiny:function(c,g){return[ring(c+g[0],5+g[1],1.4),1]},
happy:function(c){return['M'+(c-4)+' 7Q'+c+' 1 '+(c+4)+' 7',0]},
shut:function(c){return['M'+(c-4)+' 5Q'+c+' 7 '+(c+4)+' 5',0]},
line:function(c){return['M'+(c-4)+' 5H'+(c+4),0]},
sad:function(c,g,s){return['M'+(c-4)+' '+(s<0?3:6)+'L'+(c+4)+' '+(s<0?6:3),0]},
half:function(c,g){return['M'+(c-3.2+g[0])+' 5a3.2 3.2 0 0 1 6.4 0Z',1]},
cross:function(c){return['M'+(c-3)+' 2L'+(c+3)+' 8M'+(c+3)+' 2L'+(c-3)+' 8',0]},
star:function(c,g){return[ring(c+g[0],5,2.4)+ring(c+g[0],5,1),1,'evenodd']}
};
var G={c:[0,0],l:[-2.6,0],r:[2.6,0],u:[0,-2],d:[0,2],ul:[-2.4,-2],ur:[2.4,-2],dl:[-2.4,2]};
/* brows [left,right] */
function B(y,l,r){return[ 'M-18 '+(-4+y+l[0])+'Q-12 '+(-8+y+l[1])+' -6 '+(-4+y+l[2]),'M6 '+(-4+y+r[2])+'Q12 '+(-8+y+r[1])+' 18 '+(-4+y+r[0])]}
var BR={
neutral:B(0,[0,0,0],[0,0,0]),up:B(-4,[0,0,0],[0,0,0]),high:B(-7,[0,-3,0],[0,-3,0]),
angry:['M-18 -10L-6 -3','M6 -3L18 -10'],sad:['M-18 -3L-6 -9','M6 -9L18 -3'],
left:B(0,[0,0,0],[0,0,0]).map(function(d,i){return i?d:B(-5,[0,0,0],[0,0,0])[0]}),
right:B(0,[0,0,0],[0,0,0]).map(function(d,i){return i?B(-5,[0,0,0],[0,0,0])[1]:d}),
flat:['M-18 -5H-6','M6 -5H18'],low:B(3,[0,0,0],[0,0,0]),
wavy:['M-18 -4Q-15 -9 -12 -5T-6 -5','M6 -5Q9 -9 12 -5T18 -4'],
worry:['M-18 -5Q-12 -6 -6 -10','M6 -10Q12 -6 18 -5'],
skew:['M-18 -7Q-12 -11 -6 -5','M6 -4Q12 -6 18 -3']
};
/* mouths: [d, filled] */
var MO={
smile:['M-11 22Q0 32 12 20',0],grin:['M-13 20Q0 40 14 18Z',1],flat:['M-8 24H8',0],
o:[ring(0,26,3.4),0],bigO:[ring(0,27,6)+ring(0,27,3.4),1,'evenodd'],
smirkL:['M-10 25Q2 26 11 19',0],smirkR:['M-11 19Q-2 26 10 25',0],
frown:['M-10 29Q0 20 10 29',0],wavy:['M-12 24Q-6 19 0 24T12 24',0],
laugh:['M-14 19H14Q12 38 0 38Q-12 38 -14 19Z',1],teeth:['M-12 21Q0 33 12 21Z M-10 24H10',0,'',1],
small:['M-4 24Q0 27 4 24',0],side:['M-7 25H3L8 22',0],pout:['M-5 26Q0 21 5 26Q0 29 -5 26Z',0],
tongue:['M-11 21Q0 31 11 21Z',0,'',2],bite:['M-9 23H9M-5 23V27H5V23',0],mm:['M-10 24Q-5 21 0 24T10 24',0],
grimace:['M-12 24H12M-12 20V28M12 20V28',0],oh:['M-3 22Q0 33 3 22Z',1]
};
/* named poses: [eyesL, eyesR, gaze, brow, mouth] */
var P=[
['dot','dot','c','neutral','smile'],['dot','dot','l','neutral','flat'],['dot','dot','r','up','small'],
['big','big','c','high','bigO'],['big','big','ul','up','o'],['happy','happy','c','up','laugh'],
['happy','happy','c','neutral','grin'],['shut','shut','c','neutral','smile'],['line','line','c','low','flat'],
['dot','happy','c','left','smirkR'],['happy','dot','c','right','smirkL'],['dot','line','c','right','smirkL'],
['dot','dot','ur','left','smirkR'],['sad','sad','d','sad','frown'],['dot','dot','d','worry','wavy'],
['half','half','c','flat','flat'],['half','half','l','low','mm'],['dot','dot','ul','left','side'],
['dot','dot','u','up','pout'],['tiny','tiny','c','high','oh'],['big','dot','r','right','small'],
['dot','dot','dl','angry','grimace'],['line','line','c','angry','bite'],['cross','cross','c','neutral','wavy'],
['dot','dot','c','skew','teeth'],['shut','shut','c','up','tongue'],['happy','happy','c','high','bigO'],
['dot','dot','l','wavy','mm'],['dot','dot','r','neutral','smile'],['star','star','u','high','grin'],
['tiny','tiny','l','sad','frown'],['dot','shut','c','left','tongue'],['big','big','l','up','small'],
['half','dot','r','left','smirkL']
];
function rnd(a){return a[Math.random()*a.length|0]}
function rr(a,b){return a+Math.random()*(b-a)}
function setEye(el,k,c,g,side){var e=EY[k](c,G[g]||G.c,side);el.setAttribute('d',e[0]);
 if(e[1]){el.setAttribute('fill','currentColor');el.setAttribute('stroke','none')}else{el.setAttribute('fill','none');el.setAttribute('stroke','currentColor');el.setAttribute('stroke-width','2')}
 el.setAttribute('fill-rule',e[2]||'nonzero')}
function Face(g){
 this.g=g;this.bl=g.querySelector('.bl');this.bq=g.querySelector('.bq');this.e1=g.querySelector('.e1');this.e2=g.querySelector('.e2');this.mo=g.querySelector('.mo');
 this.hist=[];this.cur=null;this.blinking=false;this.on=true}
Face.prototype.apply=function(p){
 this.cur=p;var b=BR[p[3]];this.bl.setAttribute('d',b[0]);this.bq.setAttribute('d',b[1]);
 setEye(this.e1,p[0],-12,p[2],-1);setEye(this.e2,p[1],12,p[2],1);
 var m=MO[p[4]];this.mo.setAttribute('d',m[0]);
 if(m[1]){this.mo.setAttribute('fill','currentColor');this.mo.setAttribute('fill-rule',m[2]||'nonzero')}else this.mo.setAttribute('fill','none');
 this.mo.setAttribute('stroke','currentColor');this.mo.setAttribute('stroke-width',(p[4]=='grin'||p[4]=='laugh'||p[4]=='bigO'||p[4]=='oh')?1.6:2)};
Face.prototype.pick=function(){
 var key,tries=0,p;
 do{
  if(Math.random()<.35){var a=rnd(P),b=rnd(P),c=rnd(P),d=rnd(P);p=[a[0],a[1],b[2],c[3],d[4]]}
  else p=rnd(P);
  key=p.join();tries++;
 }while(this.hist.indexOf(key)>=0&&tries<40);
 this.hist.push(key);if(this.hist.length>24)this.hist.shift();return p};
Face.prototype.step=function(){
 if(!this.on)return;
 this.apply(this.pick());
 var r=Math.random(),t=r<.15?rr(3500,7000):r<.55?rr(1200,2800):rr(450,1200);
 var me=this;setTimeout(function(){me.step()},t)};
Face.prototype.blink=function(){
 var me=this;
 if(this.on&&this.cur&&this.cur[0]!='shut'&&this.cur[0]!='happy'&&this.cur[0]!='line'&&this.cur[0]!='cross'){
  var o1=this.e1.getAttribute('d'),o2=this.e2.getAttribute('d'),c=this.cur,s1=this.e1.cloneNode(),s2=this.e2.cloneNode();
  setEye(this.e1,'line',-12,'c',-1);setEye(this.e2,'line',12,'c',1);
  setTimeout(function(){if(me.cur===c){setEye(me.e1,c[0],-12,c[2],-1);setEye(me.e2,c[1],12,c[2],1)}},rr(90,160))}
 setTimeout(function(){me.blink()},Math.random()<.2?rr(300,700):rr(1800,6500))};
var faces=[];
var uses=document.querySelectorAll('.crowd use[href="#f1"]');
uses.forEach(function(u){
 var g=document.createElementNS('http://www.w3.org/2000/svg','g');
 g.setAttribute('transform',u.getAttribute('transform')||'');
 Array.prototype.forEach.call(src.childNodes,function(n){g.appendChild(n.cloneNode(true))});
 u.parentNode.replaceChild(g,u);
 var f=new Face(g);faces.push(f);
 setTimeout(function(){f.step()},rr(0,2500));setTimeout(function(){f.blink()},rr(500,4000));
});
if('IntersectionObserver'in window){
 var io=new IntersectionObserver(function(es){es.forEach(function(e){
  var f=faces.filter(function(x){return e.target.contains(x.g)});
  f.forEach(function(x){var was=x.on;x.on=e.isIntersecting&&!document.hidden;if(x.on&&!was)x.step()})})});
 document.querySelectorAll('.crowd').forEach(function(c){io.observe(c)});
}
document.addEventListener('visibilitychange',function(){faces.forEach(function(x){var was=x.on;x.on=!document.hidden;if(x.on&&!was)x.step()})});
})();
