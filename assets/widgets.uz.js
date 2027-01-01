/* 위젯 모음 1: 공용 도우미 + 1부 (극한 · 0/0 · 기울기와 미분) */
var W={},DUELS={};
(function(){
'use strict';
var NS='http://www.w3.org/2000/svg';
function E(tag,at,par){var e=document.createElementNS(NS,tag);for(var k in at)e.setAttribute(k,at[k]);if(par)par.appendChild(e);return e;}
function H(tag,cls,html,par){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;if(par)par.appendChild(e);return e;}
function svg(el,w,h,label){var s=E('svg',{viewBox:'0 0 '+w+' '+h,width:'100%',role:'img','aria-label':label||'Tushuntirish rasmi'});s.style.maxWidth=w+'px';el.appendChild(s);return s;}
function ctrl(el){return H('div','ctrl',null,el);}
function btn(par,label,on,pressed){var b=H('button','bt',label,par);b.type='button';if(pressed!=null)b.setAttribute('aria-pressed',pressed?'true':'false');b.onclick=function(){on(b);};return b;}
function radio(par,label,opts,cur,on){if(label)H('span','glabel',label,par);var bs=opts.map(function(o){return btn(par,o[1],function(b){bs.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});on(o[0]);},o[0]===cur);});return bs;}
function slider(par,label,min,max,step,val,on){H('span','glabel',label,par);var r=H('input',null,null,par);r.type='range';r.min=min;r.max=max;r.step=step;r.value=val;r.setAttribute('aria-label',label);var v=H('span','val','',par);function u(){v.textContent=on(+r.value)||'';}r.oninput=u;Promise.resolve().then(u);return r;}
function out(el){var o=H('div','insight',null,el);o.setAttribute('aria-live','polite');return o;}
function tx(s,x,y,t,at){var e=E('text',Object.assign({x:x,y:y,'font-size':13,fill:'#16212b','font-family':'inherit'},at||{}),s);e.textContent=t;return e;}
var C={g:'#13733a',m:'#9b3fb5',r:'#c9302c',a:'#a35c00',b:'#1e55c8',k:'#16212b',mu:'#5b6874',rule:'#d5dbe2',acc:'#2f6f8f'};
window.WC=C;

/* 숫자 보기 좋게 */
function nf(v,d){if(v===Infinity)return '∞';if(v===-Infinity)return '−∞';if(v!==v)return 'NaN (son emas)';d=d==null?5:d;var a=Math.abs(v);
  if(a!==0&&(a<1e-4||a>=1e7))return v.toExponential(2).replace('e','×10^').replace('+','');return (+v.toFixed(d)).toString().replace('-','−');}
window.NF=nf;

/* 좌표평면 그리기: cfg={w,h,xr,yr,fns:[{f,col,w,dash}],label} → {s,X,Y,inX,inY} */
function plot(el,cfg){
  var w=cfg.w||620,h=cfg.h||300,p=36,s=svg(el,w,h,cfg.label||'Grafik');
  var xr=cfg.xr,yr=cfg.yr;function X(x){return p+(x-xr[0])/(xr[1]-xr[0])*(w-2*p);}function Y(y){return h-p+(-(y-yr[0])/(yr[1]-yr[0]))*(h-2*p);}
  E('rect',{x:p,y:p,width:w-2*p,height:h-2*p,fill:'#fff',stroke:C.rule},s);
  if(yr[0]<0&&yr[1]>0)E('line',{x1:p,y1:Y(0),x2:w-p,y2:Y(0),stroke:C.mu,'stroke-width':1.2},s);
  if(xr[0]<0&&xr[1]>0)E('line',{x1:X(0),y1:p,x2:X(0),y2:h-p,stroke:C.mu,'stroke-width':1.2},s);
  tx(s,w-p-4,h-p+18,cfg.xl||'x',{'text-anchor':'end',fill:C.mu,'font-size':12});tx(s,p-30,p+4,cfg.yl||'y',{fill:C.mu,'font-size':12});
  tx(s,p,h-p+18,nf(xr[0],3),{fill:C.mu,'font-size':11});tx(s,X(xr[1])-2,h-p+30,nf(xr[1],3),{fill:C.mu,'font-size':11,'text-anchor':'end'});
  tx(s,p-4,Y(yr[1])+4,nf(yr[1],3),{fill:C.mu,'font-size':11,'text-anchor':'end'});tx(s,p-4,Y(yr[0]),nf(yr[0],3),{fill:C.mu,'font-size':11,'text-anchor':'end'});
  (cfg.fns||[]).forEach(function(F){curve(s,F,xr,yr,X,Y,F.n||360);});
  return {s:s,X:X,Y:Y,w:w,h:h,p:p};
}
function curve(s,F,xr,yr,X,Y,n){var d='',pen=false,span=yr[1]-yr[0];
  for(var i=0;i<=n;i++){var x=xr[0]+(xr[1]-xr[0])*i/n,y=F.f(x);
    if(!isFinite(y)||y<yr[0]-span*2||y>yr[1]+span*2){pen=false;continue;}
    var yy=Math.max(yr[0]-span*0.2,Math.min(yr[1]+span*0.2,y));d+=(pen?'L':'M')+X(x).toFixed(1)+','+Y(yy).toFixed(1);pen=true;}
  return E('path',{d:d,fill:'none',stroke:F.col||C.b,'stroke-width':F.w||2.5,'stroke-dasharray':F.dash||'','clip-path':''},s);}
window.WU={E:E,H:H,svg:svg,ctrl:ctrl,btn:btn,radio:radio,slider:slider,out:out,tx:tx,plot:plot,curve:curve,nf:nf};

/* 함수 모음 (식 이름 → 계산). 문자열 식을 실행하지 않는다 */
var FN={
  q4:{t:'(x² − 4) / (x − 2)',a:2,f:function(x){return (x*x-4)/(x-2);},lim:4,yr:[2,6],xr:[0,4]},
  sign:{t:'|x| / x',a:0,f:function(x){return Math.abs(x)/x;},lim:null,yr:[-1.6,1.6],xr:[-2,2],L:-1,R:1},
  cos2:{t:'(1 − cos x) / x²',a:0,f:function(x){return (1-Math.cos(x))/(x*x);},lim:0.5,yr:[0,0.7],xr:[-3,3]},
  ex1:{t:'(eˣ − 1) / x',a:0,f:function(x){return (Math.exp(x)-1)/x;},lim:1,yr:[0,2.2],xr:[-2,2]},
  ex2:{t:'(eˣ − 1 − x) / x²',a:0,f:function(x){return (Math.exp(x)-1-x)/(x*x);},lim:0.5,yr:[0,1.2],xr:[-2,2]},
  exq:{t:'(eˣ − 1) / (x² + x)',a:0,f:function(x){return (Math.exp(x)-1)/(x*x+x);},lim:1,yr:[0,2],xr:[-0.8,1.5]},
  sinc:{t:'sin x / x',a:0,f:function(x){return Math.sin(x)/x;},lim:1,yr:[-0.3,1.2],xr:[-10,10]},
  sub:{t:'1/x − 1/sin x',a:0,f:function(x){return 1/x-1/Math.sin(x);},lim:0,yr:[-0.5,0.5],xr:[-2.5,2.5]},
  xlnx:{t:'x · ln x',a:0,f:function(x){return x>0?x*Math.log(x):NaN;},lim:0,yr:[-0.5,0.5],xr:[0,1.2],side:'right'},
  meme:{t:'(1 − x¹⁰⁰) / (1 − x²)',a:1,f:function(x){return (1-Math.pow(x,100))/(1-x*x);},lim:50,yr:[0,60],xr:[0.6,1.03]},
  xx:{t:'xˣ (x ning x-darajasi)',a:0,f:function(x){return x>0?Math.pow(x,x):NaN;},lim:1,yr:[0,1.2],xr:[0,1.5],side:'right'},
  notf:{t:'(x² + 1) / (x + 1)',a:1,f:function(x){return (x*x+1)/(x+1);},lim:1,yr:[0,2],xr:[0,2]}
};
window.FN=FN;

/* ① 1/n 수열: 0에 가까워지지만 0이 되지 않음 */
W.seq=function(el,o){
  var s=svg(el,640,130,'Sonlar o‘qidagi 1/n nuqtalari'),ou=out(el),N=o.N||5;
  var c=ctrl(el);slider(c,'n (nechanchigacha)',1,6,0.25,Math.log10(N),function(v){N=Math.round(Math.pow(10,v));draw();return N.toLocaleString('ko-KR');});
  function X(v){return 40+v*560;}
  function draw(){s.innerHTML='';E('line',{x1:30,y1:70,x2:620,y2:70,stroke:C.mu,'stroke-width':2},s);
    [0,0.5,1].forEach(function(v){E('line',{x1:X(v),y1:62,x2:X(v),y2:78,stroke:C.mu},s);tx(s,X(v)-6,100,String(v));});
    var shown=Math.min(N,60);for(var k=1;k<=shown;k++)E('circle',{cx:X(1/k),cy:70,r:k===shown?6:3.5,fill:k===shown?C.r:C.b,opacity:k===shown?1:.55},s);
    if(N>60)E('circle',{cx:X(1/N),cy:70,r:6,fill:C.r},s);
    E('circle',{cx:X(0),cy:70,r:7,fill:'#fff',stroke:C.g,'stroke-width':3},s);tx(s,X(0)-8,48,'0 (yetib borish joyi)',{fill:C.g,'font-size':12,'font-weight':700});
    ou.innerHTML='<p>n = <b>'+N.toLocaleString('ko-KR')+'</b> bo‘lganda 1/n = <b>'+nf(1/N,8)+'</b>. 0 dan masofa '+nf(1/N,8)+'dir.</p><p class="'+(N>=1000?'g':'a')+'">'+(N>=1000?'0ga juda yaqinlashdi, lekin hali ham 0 emas. «Yaqinlashmoq» va «teng bo‘lmoq» bir xil narsa emas.':'n ni yana oshiring. Qizil nuqta 0 tomon yaqinlashadi.')+'</p>';}
  draw();
};
DUELS.seq=function(){var n=1000000,v=1/n;return {fly:true,robo:false,report:'n = 1,000,000 bo‘lganda 1/n = 0.000001. U 0 dan katta, shuning uchun «0 bo‘ldi» deyish noto‘g‘ri. Ammo limit qiymati (kelinadigan manzil) 0 ga teng.'};};

/* ② 다가가기 표: x를 a 쪽으로 10배씩 가깝게 */
W.table=function(el,o){
  var keys=o.keys||[o.fn||'q4'],key=keys[0],K=o.K||3,side=o.side||'both';
  if(keys.length>1){var c0=ctrl(el);radio(c0,'Ifoda:',keys.map(function(k){return [k,FN[k].t];}),key,function(v){key=v;draw();});}
  var g=H('div',null,null,el),tb=H('div','tw',null,el),ou=out(el);
  var c=ctrl(el);slider(c,'Qanchalik yaqin (raqamlar soni)',1,o.Kmax||6,1,K,function(v){K=v;draw();return '10 ning −'+v+'kvadratgacha';});
  function draw(){var F=FN[key],a=F.a;g.innerHTML='';
    var P=plot(g,{w:620,h:260,xr:F.xr,yr:F.yr,fns:[{f:F.f,col:C.b}],label:F.t+'ning grafigi'});
    if(F.lim!=null)E('circle',{cx:P.X(a),cy:P.Y(F.lim),r:6,fill:'#fff',stroke:C.r,'stroke-width':2.5},P.s);
    tx(P.s,P.p+8,P.p+18,'y = '+F.t+(F.lim!=null?'   (bo\'sh doira = x = '+a+' da boʻsh turgan joy)':''),{'font-size':12,fill:C.b});
    var rows='',sd=F.side||side;
    for(var k=1;k<=K;k++){var h=Math.pow(10,-k),L=sd!=='right'?F.f(a-h):null,R=sd!=='left'?F.f(a+h):null;
      rows+='<tr><td>10^−'+k+' = '+nf(h,8)+'</td><td>'+(L==null?'—':nf(L,7))+'</td><td>'+(R==null?'—':nf(R,7))+'</td></tr>';}
    tb.innerHTML='<table class="tb"><thead><tr><th>a dan uzoqlik</th><th>Chapdan (x = '+a+' − masofa)</th><th>O\'ngdan (x = '+a+' + masofa)</th></tr></thead><tbody>'+rows+'</tbody></table>';
    var at=F.f(a);ou.innerHTML='<p>x = '+a+'ni bevosita qoʻysak: <b>'+(at!==at?'Hisoblab bo‘lmaydi (0/0)':nf(at))+'</b></p>'+
      (F.lim!=null?'<p class="g">Jadvaldagi qiymat <b>'+nf(F.lim)+'</b> tomon yig‘iladi. Shuning uchun limit qiymati '+nf(F.lim)+'.</p>':'<p class="a">Chapda '+F.L+', o\'ngdan esa '+F.R+'ga boramiz. Ikki yo‘lning manzili turlicha, shuning uchun limit “mavjud emas”.</p>');}
  draw();
};

/* ③ 대입해 보기: 분자·분모에 넣고 꼴 판정 */
var SUBS={
  a:{t:'(x² − 4) / (x − 2), x → 2',n:function(){return 0;},d:function(){return 0;},sn:'2² − 4 = 0',sd:'2 − 2 = 0'},
  b:{t:'(x² + 1) / (x + 1), x → 1',n:function(){return 2;},d:function(){return 2;},sn:'1 + 1 = 2',sd:'1 + 1 = 2'},
  c:{t:'sin x / x, x → 0',n:function(){return 0;},d:function(){return 0;},sn:'sin 0 = 0',sd:'0'},
  d:{t:'(x + 3) / x, x → 0',n:function(){return 3;},d:function(){return 0;},sn:'0 + 3 = 3',sd:'0'},
  e:{t:'(1 − cos x) / x², x → 0',n:function(){return 0;},d:function(){return 0;},sn:'1 − cos 0 = 1 − 1 = 0',sd:'0² = 0'},
  f:{t:'ln x / x, x → ∞',inf:true,sn:'ln x → ∞',sd:'x → ∞'}
};
W.subst=function(el,o){
  var ks=o.keys||['a','b','c','d','e'],k=ks[0],c=ctrl(el);radio(c,'Ifoda:',ks.map(function(x){return [x,SUBS[x].t];}),k,function(v){k=v;draw();});
  var bx=H('div',null,null,el),ou=out(el);
  function draw(){var S=SUBS[k],kind,cls;
    if(S.inf){kind='∞/∞ — noaniq shakl (aniqlanmagan ko‘rinish)';cls='a';}
    else{var n=S.n(),d=S.d();if(d!==0){kind='Oddiy son '+nf(n/d)+' — aniq! Bu limit qiymati';cls='g';}else if(n===0){kind='0/0 — aniqlanmagan ko\'rinish (aniqlanmagan shakl)';cls='a';}else{kind=n+'/0 — 0 dan farqli son ÷ 0 ga yaqin son → cheksiz katta bo\'ladi (limit yo\'q yoki ±∞)';cls='r';}}
    bx.innerHTML='<div class="tw"><table class="tb"><tbody><tr><th>suratga (yuqoriga) qo‘yish</th><td>'+S.sn+'</td></tr><tr><th>maxrajga (pastga) qo‘yish</th><td>'+S.sd+'</td></tr></tbody></table></div>';
    ou.innerHTML='<p class="'+cls+'"><b>Xulosa:</b> '+kind+'</p>'+(cls==='a'?'<p>Noaniq shakl «javob yo‘q» degani emas, balki «faqat o‘rniga qo‘yish bilan bilib bo‘lmaydi» degani. Boshqa usul (qisqartirish, Lopital…) kerak bo‘ladi.</p>':cls==='g'?'<p>Qiymat qo‘yish mumkin bo‘lsa, o‘sha yerda tugaydi. Lopital qoidasini qo‘llashga ehtiyoj yo‘q.</p>':'');}
  draw();
};

/* ④ 동시 도착 경주: f(x), g(x)가 함께 0으로 갈 때 비 */
var PAIRS={
  xx:{t:'x / x',f:function(x){return x;},g:function(x){return x;},lim:'1'},
  sq:{t:'x² / x',f:function(x){return x*x;},g:function(x){return x;},lim:'0'},
  inv:{t:'x / x²',f:function(x){return x;},g:function(x){return x*x;},lim:'∞'},
  k3:{t:'3x / x',f:function(x){return 3*x;},g:function(x){return x;},lim:'3'},
  sin:{t:'sin x / x',f:function(x){return Math.sin(x);},g:function(x){return x;},lim:'1'}
};
W.race=function(el,o){
  var ks=o.keys||['xx','sq','inv','k3'],k=o.pick||ks[0],x=o.x||1;
  var c=ctrl(el);radio(c,'Poyga:',ks.map(function(q){return [q,PAIRS[q].t];}),k,function(v){k=v;draw();});
  var s=svg(el,620,190,'Ikki sportchining qolgan masofasi tayoqchalari'),ou=out(el);
  var c2=ctrl(el);slider(c2,'x (finish chizig‘i 0 gacha qolgan masofa)',-3,0,0.05,Math.log10(x),function(v){x=Math.pow(10,v);draw();return nf(x,4);});
  function draw(){var P=PAIRS[k],fv=P.f(x),gv=P.g(x),M=Math.max(Math.abs(fv),Math.abs(gv),1e-12);s.innerHTML='';
    [['yuqoridagi 1-o ʻrin (surat) '+P.t.split(' / ')[0],fv,C.b,40],['Pastki sportchi (maxraj) '+P.t.split(' / ')[1],gv,C.m,110]].forEach(function(r){
      tx(s,10,r[3]-6,r[0]+' = '+nf(r[1],6),{'font-size':12,fill:r[2],'font-weight':700});
      E('rect',{x:10,y:r[3],width:Math.max(1.5,560*Math.abs(r[1])/M),height:22,rx:4,fill:r[2],opacity:.8},s);});
    E('line',{x1:10,y1:30,x2:10,y2:150,stroke:C.g,'stroke-width':3},s);tx(s,14,172,'← Finish chizig‘i (0). Tayoq qanchalik qisqa bo‘lsa, finishga shunchalik yaqin. Tayoq uzunligi ikkisidan kattasiga moslab cho‘zilgan',{'font-size':11,fill:C.mu});
    ou.innerHTML='<p>Hozirgi nisbat (yuqori ÷ pastki) = <b>'+nf(fv/gv,6)+'</b></p><p class="g">Ikkalasi ham 0 ga intiladi, lekin nisbat <b>'+P.lim+'</b> ga intiladi. 0/0 javobi «kim nolga qanchalik tez yaqinlashadi» orqali aniqlanadi.</p>';}
  draw();
};
DUELS.race=function(){var x=1e-3;return {fly:true,robo:false,report:'x = 0.001 bo‘lganda x²/x = '+nf(x*x/x,6)+', x/x² = '+nf(x/(x*x),2)+', 3x/x = 3. Bir xil 0/0 bo\'lsa ham javob 0, ∞, 3 bo\'lishi mumkin. Shuning uchun «0/0 = 1» noto\'g\'ri.'};};

/* 카드 묶음 (눌러서 펼치기) */
W.cards=function(el,o){var g=H('div','cardgrid',null,el);(o.cards||[]).forEach(function(cd){var d=H('details','card',null,g);H('summary',null,'<b>'+cd[0]+'</b>',d);H('div',null,cd[1],d);});};

/* ⑤ 평균 기울기 → 순간 기울기 (할선이 접선으로) */
var CURV={sq:{t:'y = x²',f:function(x){return x*x;},d:function(x){return 2*x;},xr:[-0.5,3],yr:[-0.5,6]},
  hill:{t:'Tepalik y = 2 + sin x',f:function(x){return 2+Math.sin(x);},d:function(x){return Math.cos(x);},xr:[-0.5,4],yr:[0,4]},
  ex:{t:'y = eˣ',f:function(x){return Math.exp(x);},d:function(x){return Math.exp(x);},xr:[-1.5,2],yr:[-0.5,6]}};
W.secant=function(el,o){
  var k=o.curve||'sq',a=o.a!=null?o.a:1,h=o.h||1.5;
  var c0=ctrl(el);radio(c0,'Egri chiziq:',Object.keys(CURV).map(function(q){return [q,CURV[q].t];}),k,function(v){k=v;draw();});
  var g=H('div',null,null,el),ou=out(el);
  var c=ctrl(el);slider(c,'Ikki nuqta orasidagi masofa h',-3,0.3,0.05,Math.log10(h),function(v){h=Math.pow(10,v);draw();return nf(h,4);});
  function draw(){var F=CURV[k];g.innerHTML='';var P=plot(g,{w:620,h:300,xr:F.xr,yr:F.yr,fns:[{f:F.f,col:C.b}],label:F.t+' va ikki nuqtani tutashtiruvchi toʻgʻri chiziq'});
    var y1=F.f(a),y2=F.f(a+h),m=(y2-y1)/h;
    E('line',{x1:P.X(F.xr[0]),y1:P.Y(y1+m*(F.xr[0]-a)),x2:P.X(F.xr[1]),y2:P.Y(y1+m*(F.xr[1]-a)),stroke:C.r,'stroke-width':2,'stroke-dasharray':'6 4'},P.s);
    E('circle',{cx:P.X(a),cy:P.Y(y1),r:6,fill:C.k},P.s);E('circle',{cx:P.X(a+h),cy:P.Y(y2),r:6,fill:C.r},P.s);
    tx(P.s,P.X(a)-10,P.Y(y1)+22,'A',{'font-weight':700});tx(P.s,P.X(a+h)+8,P.Y(y2)-6,'B',{'font-weight':700,fill:C.r});
    ou.innerHTML='<p>O‘rtacha qiyalik = (balandlik farqi) ÷ (gorizontal masofa) = ('+nf(y2,4)+' − '+nf(y1,4)+') ÷ '+nf(h,4)+' = <b>'+nf(m,5)+'</b></p><p class="'+(h<0.01?'g':'a')+'">'+(h<0.01?'h juda kichik bo‘lgani uchun qiyalik <b>'+nf(F.d(a),4)+'</b> yaqinida to‘xtaydi. Bu A nuqtadagi <b>oniy og‘ishish</b> f′('+a+') ga teng.':'h ni kamaytirib, B ni A tomonga olib keling. Qizil nuqtali chiziq qanday o‘zgaradi?')+'</p>';}
  draw();
};
DUELS.slope=function(){var a=1,h=1e-4,m=((a+h)*(a+h)-a*a)/h;return {fly:true,robo:false,report:'y = x² da x = 1, h = 0.0001 bo‘lsa, og‘ish = '+nf(m,6)+'. h ni 0 ga yuborsak 2 bo\'ladi. «h = 0 ni qo\'yish kerak» desak 0 ÷ 0 bo\'lib hisob bo\'lmaydi. Shuning uchun qo\'yish emas, «yaqinlashish» kerak.'};};

/* ⑥ 확대경: 확대할수록 곡선이 직선처럼 */
W.zoom=function(el,o){
  var k=o.curve||'hill',a=o.a!=null?o.a:1,z=1;
  var c0=ctrl(el);radio(c0,'Egri chiziq:',Object.keys(CURV).map(function(q){return [q,CURV[q].t];}),k,function(v){k=v;draw();});
  var g=H('div',null,null,el),ou=out(el);
  var c=ctrl(el);slider(c,'Kattalashtirish darajasi',0,3,0.1,0,function(v){z=Math.pow(10,v);draw();return '×'+nf(z,1);});
  function draw(){var F=CURV[k],w=1.5/z,y0=F.f(a),m=F.d(a);g.innerHTML='';
    var hy=Math.max(Math.abs(m)*w*1.3,w*0.6);
    var P=plot(g,{w:620,h:300,xr:[a-w,a+w],yr:[y0-hy,y0+hy],fns:[{f:F.f,col:C.b,w:3}],label:'Bbdiyuq orqali koʻrilgan egri chiziq'});
    if(o.tan!==false)E('line',{x1:P.X(a-w),y1:P.Y(y0-m*w),x2:P.X(a+w),y2:P.Y(y0+m*w),stroke:C.a,'stroke-width':1.6,'stroke-dasharray':'5 4'},P.s);
    E('circle',{cx:P.X(a),cy:P.Y(y0),r:5,fill:C.k},P.s);
    var dev=Math.max(Math.abs(F.f(a+w)-y0-m*w),Math.abs(F.f(a-w)-y0+m*w))/(2*hy);
    ou.innerHTML='<p>Koeffitsiyent ×'+nf(z,1)+': ko‘k egri chiziq bilan to‘q sariq nuqtir chiziq (to‘g‘ri chiziq) o‘rtasidagi eng katta farq ekran balandligining <b>'+nf(100*dev,2)+'%</b></p><p class="'+(dev<0.01?'g':'a')+'">'+(dev<0.01?'Egri chiziq deyarli to‘g‘ri chiziq. Bu to‘g‘ri chiziqning og‘ishi '+nf(m,4)+' — shu nuqtadagi oniy og‘ish.':'Yanada kattalashtirib ko‘ring. Egri chiziq tobora to‘g‘ri ko‘rinadi.')+'</p>';}
  draw();
};

/* ⑦ 미분 공식 카드 + 숫자로 확인 */
var DF=[['xn','x³','3x²',function(x){return x*x*x;},function(x){return 3*x*x;}],['c','5 (doimiy son)','0',function(){return 5;},function(){return 0;}],
  ['sin','sin x','cos x',Math.sin,Math.cos],['cos','cos x','−sin x',Math.cos,function(x){return -Math.sin(x);}],
  ['exp','eˣ','eˣ',Math.exp,Math.exp],['ln','ln x','1/x',Math.log,function(x){return 1/x;}],['lin','3x + 1','3',function(x){return 3*x+1;},function(){return 3;}]];
W.dcards=function(el,o){
  var k=0,x0=o.x0||0.5;var c=ctrl(el);radio(c,'Funksiya:',DF.map(function(d,i){return [i,d[1]];}),0,function(v){k=v;draw();});
  var c2=ctrl(el);slider(c2,'Tekshiriladigan nuqta x',0.1,2,0.1,x0,function(v){x0=v;draw();return nf(v,2);});var ou=out(el);
  function draw(){var d=DF[k],h=1e-5,num=(d[3](x0+h)-d[3](x0-h))/(2*h),fm=d[4](x0);
    ou.innerHTML='<div class="tw"><table class="tb"><tbody><tr><th>funksiya f(x)</th><td><b>'+d[1]+'</b></td></tr><tr><th>formula bilan topilgan hosila f′(x)</th><td><b>'+d[2]+'</b> → x = '+nf(x0,2)+' da '+nf(fm,5)+'</td></tr><tr><th>sonlar bilan o‘lchangan og‘ishish (h = 0.00001)</th><td>'+nf(num,5)+'</td></tr></tbody></table></div><p class="g">Formula va sonlar bilan o‘lchangan og‘ishish bir xil. Formula — «har safar h ni kamaytirib o‘lchash» ishini oldindan bajarib qo‘yilgan natijalar jadvalidir.</p>';}
  draw();
};
DUELS.dcards=function(){var x=0,h=1e-6,s=(Math.sin(x+h)-Math.sin(x-h))/(2*h);return {fly:true,robo:false,report:'sin x ning x = 0 dagi qiyaligini raqam bilan o‘lchasak '+nf(s,6)+', formula cos 0 = 1. «sin x ni differensiallasak sin x» degan AbaBot javobi noto\'g\'ri (bu eˣ ning xossasi).'};};
})();

/* 위젯 모음 2: 2~4부 (접선 근사 · 로피탈 걸음 · ∞/∞ · 변신 · 오용 · 컴퓨터와 AI · 종합) */
(function(){
'use strict';
var U=window.WU,C=window.WC,E=U.E,H=U.H,svg=U.svg,ctrl=U.ctrl,btn=U.btn,radio=U.radio,slider=U.slider,out=U.out,tx=U.tx,plot=U.plot,nf=U.nf;

/* ① 접선 근사: f(x) ≈ f(a) + f′(a)(x − a) */
W.tangent=function(el,o){
  var F={f:Math.sin,d:Math.cos,t:'sin x'},a=0,x=0.5;
  var g=H('div',null,null,el),ou=out(el);
  var c=ctrl(el);slider(c,'x (a = 0 dan qanchalik uzoqda)',0.01,1.5,0.01,x,function(v){x=v;draw();return nf(v,2);});
  function draw(){g.innerHTML='';var P=plot(g,{w:620,h:280,xr:[-0.5,1.6],yr:[-0.5,1.6],fns:[{f:F.f,col:C.b,w:3},{f:function(t){return F.f(a)+F.d(a)*(t-a);},col:C.a,dash:'6 4'}],label:'sin x va urinma y = x'});
    var y=F.f(x),l=F.f(a)+F.d(a)*(x-a);E('line',{x1:P.X(x),y1:P.Y(y),x2:P.X(x),y2:P.Y(l),stroke:C.r,'stroke-width':3},P.s);
    tx(P.s,P.p+8,P.p+18,'Ko ʻk: y = sin x     To ʻq sariq nuqtali: urinma y = x (0 dagi qiyalik cos 0 = 1)',{'font-size':12});
    ou.innerHTML='<p>x = '+nf(x,2)+': haqiqiy qiymat sin x = <b>'+nf(y,5)+'</b>, to‘g‘ri chiziqli yaqinlashish = <b>'+nf(l,5)+'</b>, farq (qizil chiziq) = '+nf(l-y,5)+' (x ning '+nf(100*(l-y)/x,2)+'%)</p><p class="'+(x<0.2?'g':'a')+'">'+(x<0.2?'a ga yaqinlashgan sari to‘g‘ri chiziqli yaqinlashish haqiqiy qiymatga deyarli teng bo‘ladi. Bu urinma yaqinlashishi (birinchi darajali yaqinlashish).':'x ni 0 tomon kamaytirib ko‘ring. Farq x ga qaraganda ancha tez kamayadi.')+'</p>';}
  draw();
};

/* ② 두 함수가 같은 점 da 0일 때: 값의 비 ≈ 기울기의 비 (원자료 그림의 확대경) */
var TW={
  ex:{t:'f = sin x,  g = eˣ − 1',f:Math.sin,g:function(x){return Math.exp(x)-1;},fd:Math.cos,gd:Math.exp,a:0},
  q:{t:'f = x² − 4,  g = x − 2',f:function(x){return x*x-4;},g:function(x){return x-2;},fd:function(x){return 2*x;},gd:function(){return 1;},a:2},
  run:{t:'f = yuqoridagi sportchi 3t + t²,  g = pastdagi sportchi 2t',f:function(t){return 3*t+t*t;},g:function(t){return 2*t;},fd:function(t){return 3+2*t;},gd:function(){return 2;},a:0}
};
W.twoline=function(el,o){
  var k=o.pick||'ex',z=1;var c0=ctrl(el);radio(c0,'Ikki funksiya:',(o.keys||['ex','q']).map(function(q){return [q,TW[q].t];}),k,function(v){k=v;draw();});
  var g=H('div',null,null,el),ou=out(el);var c=ctrl(el);slider(c,'Kattalashtirish darajasi',0,3,0.1,0,function(v){z=Math.pow(10,v);draw();return '×'+nf(z,1);});
  function draw(){var T=TW[k],a=T.a,w=1.2/z,h=w*Math.max(T.fd(a),T.gd(a))*1.3;g.innerHTML='';
    var P=plot(g,{w:620,h:300,xr:[a-w,a+w],yr:[-h,h],fns:[{f:T.f,col:C.g,w:3},{f:T.g,col:C.r,w:3}],label:'Ikki funksiya va kattalashtirish'});
    var x=a+w*0.6,fv=T.f(x),gv=T.g(x);E('line',{x1:P.X(x),y1:P.Y(0),x2:P.X(x),y2:P.Y(fv),stroke:C.g,'stroke-width':5,opacity:.5},P.s);E('line',{x1:P.X(x)+6,y1:P.Y(0),x2:P.X(x)+6,y2:P.Y(gv),stroke:C.r,'stroke-width':5,opacity:.5},P.s);
    E('circle',{cx:P.X(a),cy:P.Y(0),r:5,fill:C.k},P.s);tx(P.s,P.p+8,P.p+18,'Yashil = f, qizil = g. Vertikal chiziqlar = oʻng nuqtadagi f va g qiymatlari',{'font-size':12});
    ou.innerHTML='<p>O‘ng nuqta x = '+nf(x,5)+' da f ÷ g = '+nf(fv,5)+' ÷ '+nf(gv,5)+' = <b>'+nf(fv/gv,5)+'</b></p><p>a = '+a+' da qiyaliklar nisbati f′(a) ÷ g′(a) = '+nf(T.fd(a),4)+' ÷ '+nf(T.gd(a),4)+' = <b>'+nf(T.fd(a)/T.gd(a),5)+'</b></p><p class="'+(z>20?'g':'a')+'">'+(z>20?'Katta kattalashtirilganda ikkala egri chiziq ham toʻgʻri chiziqqa oʻxshab koʻrindi va qiymatlar nisbati qiyalik nisbatiga deyarli teng boʻldi.':'Masshtabni oshiring. Ikki egri chiziq to‘g‘ri chiziqqa o‘xshab tekislanadi va ikki nisbat bir-biriga yaqinlashadi.')+'</p>';}
  draw();
};
DUELS.twoline=function(){var x=1e-3,r=Math.sin(x)/(Math.exp(x)-1);return {fly:true,robo:false,report:'x = 0.001 da sin x ÷ (eˣ − 1) = '+nf(r,5)+'. Qiyalik nisbati cos 0 ÷ e⁰ = 1 ga deyarli teng. «0 ÷ 0 bo\'lgani uchun 0» degan javob noto\'g\'ri.'};};

/* ③ 로피탈 걸음 엔진: 매 걸음마다 「대입」 → 0/0(∞/∞)이면 「위아래 따로 미분」, 아니면 「멈추고 답」 */
var LH={
  q4:{t:'(x² − 4)/(x − 2), x → 2',s:[{e:'(x² − 4) / (x − 2)',v:'0 / 0',d:1,dn:'(x² − 4)′ = 2x',dd:'(x − 2)′ = 1'},{e:'2x / 1',v:'4 / 1 = 4',ans:'4'}],qbad:'Bo‘linmaning hosilasi bilan hisoblasak ((2x)(x − 2) − (x² − 4)·1)/(x − 2)² bo‘lib, yana 0/0 chiqadi va ifoda faqat murakkablashadi.'},
  ex1:{t:'(eˣ − 1)/x, x → 0',s:[{e:'(eˣ − 1) / x',v:'0 / 0',d:1,dn:'(eˣ − 1)′ = eˣ',dd:'(x)′ = 1'},{e:'eˣ / 1',v:'1 / 1 = 1',ans:'1'}]},
  sinc:{t:'sin x / x, x → 0 (hisoblash mashqi uchun)',s:[{e:'sin x / x',v:'0 / 0',d:1,dn:'(sin x)′ = cos x',dd:'(x)′ = 1'},{e:'cos x / 1',v:'1 / 1 = 1',ans:'1'}],note:'Hisob to‘g‘ri. Biroq «sin x ning hosilasi cos x» ekanini isbotlashda bu limitdan allaqachon foydalanilgan. Isbot masalasi bo‘lsa, 10-bobdagi aylanma mulohazaga qarang.'},
  cos2:{t:'(1 − cos x)/x², x → 0',s:[{e:'(1 − cos x) / x²',v:'0 / 0',d:1,dn:'(1 − cos x)′ = 0 − (−sin x) = sin x',dd:'(x²)′ = 2x'},{e:'sin x / (2x)',v:'0 / 0',d:1,dn:'(sin x)′ = cos x',dd:'(2x)′ = 2'},{e:'cos x / 2',v:'1 / 2',ans:'1/2'}]},
  ex2:{t:'(eˣ − 1 − x)/x², x → 0',s:[{e:'(eˣ − 1 − x) / x²',v:'0 / 0',d:1,dn:'(eˣ − 1 − x)′ = eˣ − 1',dd:'(x²)′ = 2x'},{e:'(eˣ − 1) / (2x)',v:'0 / 0',d:1,dn:'(eˣ − 1)′ = eˣ',dd:'(2x)′ = 2'},{e:'eˣ / 2',v:'1 / 2',ans:'1/2'}]},
  exq:{t:'(eˣ − 1)/(x² + x), x → 0',s:[{e:'(eˣ − 1) / (x² + x)',v:'0 / 0',d:1,dn:'(eˣ − 1)′ = eˣ',dd:'(x² + x)′ = 2x + 1'},{e:'eˣ / (2x + 1)',v:'1 / 1 = 1',ans:'1',bad:'eˣ / 2 → 1/2 (noto‘g‘ri). 0/0 emas edi, yana differentsiallab yubordingiz.'}]},
  meme:{t:'(1 − x¹⁰⁰)/(1 − x²), x → 1',s:[{e:'(1 − x¹⁰⁰) / (1 − x²)',v:'0 / 0',d:1,dn:'(1 − x¹⁰⁰)′ = −100x⁹⁹',dd:'(1 − x²)′ = −2x'},{e:'(−100x⁹⁹) / (−2x)',v:'−100 / −2 = 50',ans:'50'}],note:'Lopital qoidasiz ham 1 − x¹⁰⁰ = (1 − x²)(1 + x² + x⁴ + … + x⁹⁸) ko‘rinishida qisqartirsak, 1 ta 50 ta → 50. Javob xuddi shunday.'},
  lin:{t:'(x + 1)/(x + 2), x → 0',s:[{e:'(x + 1) / (x + 2)',v:'1 / 2',ans:'1/2',bad:'1 / 1 → 1 (notoʻgʻri). Boshidanoq 0/0 emas edi.'}]},
  notf:{t:'(x² + 1)/(x + 1), x → 1',s:[{e:'(x² + 1) / (x + 1)',v:'2 / 2 = 1',ans:'1',bad:'2x / 1 → 2 (noto‘g‘ri javob). Boshidanoq 0/0 bo‘lmagan edi.'}]},
  lnx:{t:'ln x / x, x → ∞',s:[{e:'ln x / x',v:'∞ / ∞',d:1,dn:'(ln x)′ = 1/x',dd:'(x)′ = 1'},{e:'(1/x) / 1',v:'0 / 1 = 0',ans:'0'}]},
  x2e:{t:'x² / eˣ, x → ∞',s:[{e:'x² / eˣ',v:'∞ / ∞',d:1,dn:'(x²)′ = 2x',dd:'(eˣ)′ = eˣ'},{e:'2x / eˣ',v:'∞ / ∞',d:1,dn:'(2x)′ = 2',dd:'(eˣ)′ = eˣ'},{e:'2 / eˣ',v:'2 / ∞ → 0',ans:'0'}]},
  loop:{t:'x / √(x² + 1), x → ∞',s:[{e:'x / √(x² + 1)',v:'∞ / ∞',d:1,dn:'(x)′ = 1',dd:'(√(x² + 1))′ = x/√(x² + 1) → soddalashtirsak √(x² + 1)/x'},{e:'√(x² + 1) / x',v:'∞ / ∞',d:1,dn:'(√(x² + 1))′ = x/√(x² + 1)',dd:'(x)′ = 1 → soddalashtirsak x/√(x² + 1)'},{e:'x / √(x² + 1)',v:'∞ / ∞ (boshidagi ifoda bilan bir xil!)',d:1,loop:1}]}
};
W.lh=function(el,o){
  var ks=o.keys||['q4'],k=ks[0],i,log,done,c0;
  if(ks.length>1){c0=ctrl(el);radio(c0,'Masala:',ks.map(function(q){return [q,LH[q].t];}),k,function(v){k=v;reset();});}
  var box=H('div','lhbox',null,el),c=ctrl(el),ou=out(el);
  var bS=btn(c,'① Qo‘yib ko‘rish',function(){act('s');}),bD=btn(c,'② Surat va maxrajni alohida differensiallash',function(){act('d');}),bA=btn(c,'③ To‘xtatib javobni yozish',function(){act('a');}),bR=btn(c,'boshidan',function(){reset();});
  var subbed;
  function reset(){i=0;log=[];done=false;subbed=false;render('Avval qo‘yib ko‘ring. L’Hôpital qoidasi faqat 0/0 yoki ∞/∞ bo‘lganda qo‘llaniladigan vositadir.','');}
  function render(msg,cls){var P=LH[k],h='<ol class="lhsteps">';
    for(var j=0;j<=Math.min(i,P.s.length-1);j++){var st=P.s[j],last=j===i;h+='<li'+(last?' class="now"':'')+'><b>'+st.e+'</b>'+((j<i||(last&&subbed))?' <span class="note">→ qo\'yish: '+st.v+'</span>':'')+'</li>';}
    h+='</ol>'+log.map(function(l){return '<p class="'+l[1]+'">'+l[0]+'</p>';}).join('');box.innerHTML=h;ou.innerHTML='<p class="'+(cls||'')+'">'+msg+'</p>';}
  function act(a){if(done){render('Tugadi. Boshqa masalani tanlang yoki «Boshidan» tugmasini bosing.','');return;}var P=LH[k],st=P.s[i];
    if(a==='s'){subbed=true;render(st.d?'Qo‘yish natijasi '+st.v+' — aniqlanmagan ko\'rinish. Endi nima qilamiz?':'Qo‘yish natijasi '+st.v+' — oddiy son chiqdi. Endi nima qilamiz?',st.d?'a':'g');return;}
    if(!subbed){render('Avval ① o‘rniga qo‘yib ko‘ring! Ko‘rinishni tekshirmasdan differensiallash eng keng tarqalgan xato.','r');return;}
    if(a==='d'){if(st.d){if(st.loop){log.push(['Ifoda boshidagi bilan bir xil bo‘lib qoldi. Cheksiz sikl! Lopital bilan javob chiqmaydi. Surat va maxrajni x ga bo‘lsak x/√(x² + 1) = 1/√(1 + 1/x²) → <b>1</b>.','a']);done=true;render('Lopital qoidasi noto‘g‘ri emas, bu “bu yo‘l bilan yetib bo‘lmaydi” degan belgi.','a');return;}
        i++;subbed=false;log.push([(i)+'-tartibli hosila — yuqori (surat): <b>'+(st.dn||'')+'</b> · pastki (maxraj): <b>'+(st.dd||'')+'</b> <span class="note">(03-bob formula kartasi)</span>','']);render('Yangi ifoda chiqdi. Yana ① o‘rniga qo‘yishdan boshlang!','');}
      else{log.push(['🚫 '+(st.bad||'0/0 bo\'lmasa ham differensiallasak noto\'g\'ri javob chiqadi.'),'r']);render('Qo‘yish natijasi allaqachon oddiy son. Bu yerda differensiallash mumkin emas. ③ ni bosib ko‘ring.','r');}return;}
    if(a==='a'){if(st.d){render('Hali '+st.v+' ko\'rinishida bo\'lgani uchun javob yozib bo\'lmaydi.','r');return;}done=true;log.push(['Javob: <b>'+st.ans+'</b>'+(P.note?' — '+P.note:''),'g']);render('To ʻgʻri javob. «Qoʻyish → koʻrinishni tekshirish → faqat zarur boʻlganda differensiallash» tartibiga amal qildingiz.'+(P.qbad?' Eslatma: '+P.qbad:''),'g');}}
  reset();
};
window.LHDATA=LH;
DUELS.lh5=function(){var x=1e-4;return {fly:true,robo:false,report:'x = 1.9999 da (x² − 4)/(x − 2) = '+nf(((2-x)*(2-x)-4)/(-x),5)+'. Lopital javobi 2x/1 → 4 ga mos. Bo\'linmaning differensiali ((f/g)′) bilan hisoblasak yana 0/0 chiqib javob bermaydi. Ular boshqa qoidalar.'};};
DUELS.rep=function(){var x=1e-3,v=(1-Math.cos(x))/(x*x);return {fly:true,robo:false,report:'x = 0.001 da (1 − cos x)/x² = '+nf(v,6)+'. Ikki marta differensiallangan javob 1/2 ga mos. Faqat bir marta qilib «sin x/(2x) ga 0 qo\'ysak 0» desak noto\'g\'ri — bu hali 0/0.'};};
DUELS.notform=function(){var v=(1*1+1)/(1+1);return {fly:true,robo:false,report:'x = 1 ni to‘g‘ridan-to‘g‘ri qo‘ysak (1 + 1)/(1 + 1) = '+v+'. Differensiallab olingan 2 noto\'g\'ri javob. Chunki boshidan 0/0 emas edi.'};};

/* ④ 자라는 속도 경주: 분자·분모가 함께 ∞ */
var GR={ln:['ln x',Math.log],x:['x',function(x){return x;}],x2:['x²',function(x){return x*x;}],x5:['x⁵',function(x){return Math.pow(x,5);}],ex:['eˣ',Math.exp]};
W.growth=function(el,o){
  var a=o.a||'x2',b=o.b||'ex',X=o.X||10;
  var c=ctrl(el);radio(c,'o ʻrin (surat):',Object.keys(GR).map(function(q){return [q,GR[q][0]];}),a,function(v){a=v;draw();});
  var c2=ctrl(el);radio(c2,'Pastki (maxraj):',Object.keys(GR).map(function(q){return [q,GR[q][0]];}),b,function(v){b=v;draw();});
  var tb=H('div','tw',null,el),ou=out(el);var c3=ctrl(el);slider(c3,'x kattaligi',1,3,0.05,Math.log10(X),function(v){X=Math.pow(10,v);draw();return nf(X,0);});
  function draw(){var A=GR[a],B=GR[b],rows='';[10,50,100,X].forEach(function(x,i){var va=A[1](x),vb=B[1](x);rows+='<tr'+(i===3?' style="font-weight:700"':'')+'><td>'+nf(x,0)+'</td><td>'+nf(va,3)+'</td><td>'+nf(vb,3)+'</td><td>'+nf(va/vb,6)+'</td></tr>';});
    tb.innerHTML='<table class="tb"><thead><tr><th>x</th><th>'+A[0]+'</th><th>'+B[0]+'</th><th>nisbat '+A[0]+' ÷ '+B[0]+'</th></tr></thead><tbody>'+rows+'</tbody></table>';
    var rank={ln:0,x:1,x2:2,x5:3,ex:4},ra=rank[a],rb=rank[b];
    ou.innerHTML='<p class="g">'+(ra<rb?'Pastki ancha tez o‘sadi → nisbat <b>0</b> ga':ra>rb?'o ʻrin ancha tez oʻsadi → nisbat <b>∞</b> ga':'Ifoda bir xil, shuning uchun nisbat 1')+'. O\'sish tezligi tartibi: ln x &lt; x &lt; x² &lt; x⁵ &lt; eˣ</p>'+(a==='x5'&&b==='ex'?'<p class="a">x kichik bo‘lganda x⁵ g‘alaba qilgandek ko‘rinadi. x ni oxirigacha oshirib ko‘ring. Oxir-oqibat eˣ g‘alaba qiladi.</p>':'');}
  draw();
};
DUELS.growth=function(){var x=50,v=Math.pow(x,5)/Math.exp(x);return {fly:true,robo:false,report:'x = 10 da x⁵/eˣ = '+nf(Math.pow(10,5)/Math.exp(10),2)+'ga teng, lekin x = 50 bo‘lsa '+nf(v,3)+', x = 100 bo\'lsa '+nf(Math.pow(100,5)/Math.exp(100),2)+'. Lopitalni besh marta qo\'llasak 120/eˣ → 0. Oxir-oqibat darajali ko\'rsatkich g\'alaba qozonadi.'};};

/* ⑤ 줄다리기 0 · ∞ : x ln x */
W.tug=function(el,o){
  var x=0.1,g=H('div',null,null,el),ou=out(el);var c=ctrl(el);slider(c,'x (0 ga qanchalik yaqin)',-6,0,0.1,-1,function(v){x=Math.pow(10,v);draw();return nf(x,6);});
  function draw(){g.innerHTML='';var P=plot(g,{w:620,h:260,xr:[0,1.1],yr:[-0.45,0.15],fns:[{f:function(t){return t>0?t*Math.log(t):NaN;},col:C.b,w:3}],label:'x ln x grafigi'});
    var xs=Math.max(x,0.002);E('circle',{cx:P.X(xs),cy:P.Y(xs*Math.log(xs)),r:6,fill:C.r},P.s);E('circle',{cx:P.X(0),cy:P.Y(0),r:6,fill:'#fff',stroke:C.g,'stroke-width':3},P.s);
    ou.innerHTML='<div class="tw"><table class="tb"><tbody><tr><th>x (0 tomon tortadi)</th><td>'+nf(x,7)+'</td></tr><tr><th>ln x (−∞ tomon tortadi)</th><td>'+nf(Math.log(x),4)+'</td></tr><tr><th>ko‘paytma x · ln x</th><td><b>'+nf(x*Math.log(x),7)+'</b></td></tr></tbody></table></div><p class="g">Arqon o‘yinida x g‘alaba qiladi. Ko‘paytma 0 ga intiladi. Lopital qoidasi bilan ko‘rish uchun ln x ÷ (1/x) (∞/∞) shaklida yozsak, (1/x) ÷ (−1/x²) = −x → 0 bo‘ladi.</p>';}
  draw();
};

/* ⑥ 복리: (1 + 1/n)ⁿ → e */
W.compound=function(el,o){
  var n=o.n||12,s=svg(el,620,180,'Yillik foiz soniga qarab 1 yildan keyingi summa ustunlari'),ou=out(el);
  var c=ctrl(el);slider(c,'Yil davomida foizni bo‘lib hisoblash soni n',0,6,0.05,Math.log10(n),function(v){n=Math.round(Math.pow(10,v));draw();return n.toLocaleString('ko-KR')+'marta';});
  function draw(){s.innerHTML='';var v=Math.pow(1+1/n,n),M=2.9,cases=[[1,'1-chi'],[12,'Har oy'],[365,'Har kuni'],[n,'hozirgi n']];
    cases.forEach(function(cs,i){var val=Math.pow(1+1/cs[0],cs[0]),y=14+i*38;tx(s,6,y+16,cs[1],{'font-size':12});E('rect',{x:70,y:y,width:500*val/M,height:24,rx:4,fill:i===3?C.b:C.mu,opacity:i===3?.85:.45},s);tx(s,76+500*val/M,y+16,nf(val,6)+'marta',{'font-size':12,fill:i===3?C.b:C.k});});
    E('line',{x1:70+500*Math.E/M,y1:6,x2:70+500*Math.E/M,y2:166,stroke:C.g,'stroke-width':2,'stroke-dasharray':'5 4'},s);tx(s,70+500*Math.E/M-80,176,'e = 2.71828… (oshib bo‘lmaydigan to‘siq)',{'font-size':11,fill:C.g});
    ou.innerHTML='<p>Yillik foiz stavkasi 100%, n marta bo‘lib qo‘shilsa, 1 yildan keyin asosiy summaning (1 + 1/n)ⁿ = <b>'+nf(v,7)+'marta</b>. e dan farqi '+nf(Math.E-v,7)+'</p><p class="'+(n>=1000?'g':'a')+'">n ni qancha oshirmang, e dan oshib keta olmaydi. 1 ga yaqin son (1 + 1/n) ni cheksiz darajaga oshirish «1^∞» ko\'rinishidagi javob e dir.</p>';}
  draw();
};
DUELS.comp=function(){var v=Math.pow(1+1/1e6,1e6);return {fly:true,robo:false,report:'n = 1,000,000 bo‘lsa (1 + 1/n)ⁿ = '+nf(v,6)+'. «1 ni qancha ko\'paytirsang ham 1» degan fikr noto\'g\'ri. 1 dan juda oz katta sonni juda ko\'p marta ko\'paytirish poygasi bo\'lgani uchun javob e = 2.71828… dir.'};};

/* ⑦ 미분한 비가 흔들릴 때: (x + sin x)/x 와 1 + cos x */
W.osc=function(el,o){
  var R=o.R||60,g=H('div',null,null,el),ou=out(el);var c=ctrl(el);slider(c,'x oralig‘i oxiri',20,200,5,R,function(v){R=v;draw();return nf(v,0);});
  function draw(){g.innerHTML='';plot(g,{w:620,h:280,xr:[1,R],yr:[-0.2,2.2],n:900,fns:[{f:function(x){return 1+Math.cos(x);},col:C.r,w:1.6},{f:function(x){return (x+Math.sin(x))/x;},col:C.b,w:3}],label:'Dastlabki nisbat va hosilalar nisbati'});
    ou.innerHTML='<p><span style="color:var(--info)">Ko‘k</span>: asl nisbat (x + sin x)/x → x = '+R+' da '+nf((R+Math.sin(R))/R,5)+' (1 ga yig\'iladi)</p><p><span style="color:#c9302c">qizil</span>: differensiallangan nisbat (1 + cos x)/1 → 0 va 2 orasida cheksiz gidib-kelaveradi</p><p class="a">Differensiallangan nisbatning limiti bo\'lmasa, Lopital qoidasi hech narsa demaydi. Bu «asl limit ham yo\'q» degani emas — bu misolda asl limit 1 ga teng va bor.</p>';}
  draw();
};
DUELS.osc=function(){var x=1000;return {fly:true,robo:false,report:'x = 1000 da asl nisbat = '+nf((x+Math.sin(x))/x,5)+'. x ni oshirgan sari 1 ga yig\'iladi. Differensiallangan nisbat 1 + cos x tebransa ham, buni «asl limit ham yo\'q» deb xulosa qilish noto\'g\'ri.'};};

/* ⑧ 슈톨츠 반례: g′가 끝없이 0이 되는 함정 */
W.stolz=function(el,o){
  var R=o.R||40,g=H('div',null,null,el),ou=out(el);var c=ctrl(el);slider(c,'x oralig‘i oxiri',15,120,5,R,function(v){R=v;draw();return nf(v,0);});
  function f(x){return x+Math.sin(x)*Math.cos(x);}function gg(x){return Math.exp(Math.sin(x))*f(x);}
  function fd(x){return 2*Math.cos(x)*Math.cos(x);}function gd(x){return Math.exp(Math.sin(x))*Math.cos(x)*(f(x)+2*Math.cos(x));}
  function draw(){g.innerHTML='';plot(g,{w:620,h:280,xr:[1,R],yr:[-0.6,3],n:1200,fns:[{f:function(x){return f(x)/gg(x);},col:C.b,w:3},{f:function(x){var d=gd(x);return Math.abs(d)<1e-9?NaN:fd(x)/d;},col:C.r,w:1.6}],label:'Shtolts qarshi misoli'});
    ou.innerHTML='<p><span style="color:var(--info)">Ko‘k</span>: asl nisbat f/g = e^(−sin x) → 0.37 bilan 2.72 orasida doimo almashinadi (limit yo‘q)</p><p><span style="color:#c9302c">Qizil</span>: hosilalar nisbati f′/g′ → tobora 0 ga yopishadi</p><p class="a">Hosilalar nisbati 0 ga intiladi, lekin asl nisbatning limiti yo‘q! Sababchi — g′(x) = 0 bo‘ladigan nuqtalar cheksiz ko‘p chiqishi (cos x = 0 bo‘lgan joylar). Shuning uchun «g′(x) ≠ 0» sharti juda zarur.</p>';}
  draw();
};

/* ⑨ 컴퓨터의 0/0: 자릿수 잃기 */
W.float=function(el,o){
  var k=o.k||4,ou=out(el);var c=ctrl(el);slider(c,'x = 10 ning −k darajasi, k',1,9,1,k,function(v){k=v;draw();return 'x = 10^−'+v;});
  var tb=H('div','tw',null,el);
  function draw(){var rows='';for(var j=1;j<=9;j++){var x=Math.pow(10,-j),naive=(1-Math.cos(x))/(x*x),s=Math.sin(x/2),safe=2*s*s/(x*x);
      rows+='<tr'+(j===k?' style="font-weight:700;background:var(--info-soft)"':'')+'><td>10^−'+j+'</td><td'+(Math.abs(naive-0.5)>1e-6?' style="color:#c9302c"':'')+'>'+nf(naive,9)+'</td><td>'+nf(safe,9)+'</td></tr>';}
    tb.innerHTML='<table class="tb"><thead><tr><th>x</th><th>To‘g‘ridan-to‘g‘ri hisoblash (1 − cos x)/x²</th><th>Almashtirilgan ifoda 2 sin²(x/2)/x²</th></tr></thead><tbody>'+rows+'</tbody></table>';
    var x=Math.pow(10,-k),cx=Math.cos(x);ou.innerHTML='<p>x = 10^−'+k+'bo ʻlganda kompyuterdagi cos x = '+cx.toPrecision(17)+' → 1 − cos x = '+nf(1-cx,3)+'</p><p class="'+(k>=7?'r':'g')+'">'+(k>=8?'cos x 1 dan farqlanmagani uchun 1 − cos x 0 bo‘lib qoldi. Haqiqiy javob 0.5, lekin kompyuter 0 beradi!':k>=6?'Muhim raqamlar kamayib, xatolik ortishni boshladi (qizil matn).':'Hozircha 0.5 ga yaqin.')+'</p><p>O‘ng ustundagi kabi, xuddi shu ifodani ayirmasiz qayta yozsak, oxirigacha 0.5 saqlanadi. Matematik limit va kompyuter hisoblashi farq qilishi mumkin.</p>';}
  draw();
};
DUELS.float=function(){var x=1e-8,v=(1-Math.cos(x))/(x*x);return {fly:true,robo:false,report:'Kompyuterda x = 10^−8 qoʻyilsa (1 − cos x)/x² = '+nf(v,3)+'. Lekin haqiqiy limit 0.5. «x ni kichik qilsak aniqroq» degan fikr kompyuterda noto\'g\'ri bo\'lishi mumkin.'};};

/* ⑩ AI 채점표: 0 · log 0 */
W.entropy=function(el,o){
  var rule='lim',p=0;var c=ctrl(el);radio(c,'0 · log 0 ishlov berish:',[['nan','To‘g‘ridan-to‘g‘ri hisoblash (NaN)'],['lim','Limit qiymati 0 ga'],['eps','Juda kichik ε son qo‘shish']],rule,function(v){rule=v;draw();});
  var c2=ctrl(el);slider(c2,'Model “mushuk”ga bergan ehtimollik p',0,1,0.01,p,function(v){p=v;draw();return nf(v,2);});var ou=out(el);
  function term(q,y){if(y===0)return 0;if(q===0){if(rule==='nan')return NaN;if(rule==='eps')return -y*Math.log(q+1e-7);return Infinity;}return -y*Math.log(q);}
  function plogp(q){if(q===0)return rule==='nan'?NaN:rule==='eps'?(q*Math.log(q+1e-7)):0;return q*Math.log(q);}
  function draw(){var dist=[p,1-p],H0=-(plogp(dist[0])+plogp(dist[1]));var L=term(1-p,1);
    ou.innerHTML='<div class="tw"><table class="tb"><tbody><tr><th>Modelning bashorati</th><td>Mushuk '+nf(p,2)+' · it '+nf(1-p,2)+' (javob — it)</td></tr><tr><th>Bashoratning entropiyasi −Σ p log p</th><td><b>'+nf(H0,5)+'</b></td></tr><tr><th>krossentropiya yo‘qotishi −log(it ehtimoli)</th><td><b>'+nf(L,5)+'</b></td></tr></tbody></table></div>'+
      (p===0||p===1?'<p class="'+(rule==='nan'?'r':'g')+'">'+(rule==='nan'?'Ehtimollik 0 chiqqach, 0 · log 0 = 0 · (−∞) hisobida NaN tarqaldi. Bu oʻqitishning toʻxtashiga sabab boʻladi.':rule==='lim'?'x · ln x → 0 limitiga asoslanib 0 · log 0 = 0 deb kelishdik. Entropiya to‘g‘ri chiqadi.':'ε qo‘shib NaN dan qochdik. Evaziga juda kichik xato aralashadi.')+'</p>':'<p>p ni oxirigacha 0 yoki 1 ga suring. Ehtimollik 0 bo‘lib qolgan onda muammo paydo bo‘ladi.</p>');}
  draw();
};

/* ⑪ 기말 쪽지시험 (여러 문항, 점수) */
W.exam=function(el,o){var qs=o.qs||[],ans={},box=H('div',null,null,el),ou=out(el);
  qs.forEach(function(q,i){var d=H('div','item',null,box);H('p','qq','Q'+(i+1)+'. '+q[0],d);var g=H('div','opts',null,d),fb=H('div','fb',null,d);
    q[1].forEach(function(t,j){var b=btn(g,t,function(){[].forEach.call(g.children,function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});ans[i]=j;fb.innerHTML=j===q[2]?'<b style="color:var(--gfp)">To‘g‘ri javob.</b> '+q[3]:'<b style="color:var(--eye)">Yana ko‘rib chiqamizmi?</b> '+q[3];score();},false);});});
  function score(){var n=0,m=0;qs.forEach(function(q,i){if(ans[i]!=null){m++;if(ans[i]===q[2])n++;}});ou.innerHTML='<p>Yechilgan masalalar '+m+' / '+qs.length+', to\'g\'ri topilgan savollar <b>'+n+'</b>'+(m===qs.length?(n>=Math.ceil(qs.length*0.7)?' — <span class="g">Bitiruv taqdimoti uchun malaka o\'tildi!</span>':' — <span class="a">70% dan kam. Xato qilingan savollar bo\'limiga qaytib, qayta ko\'rib keling. Natija saqlanmaydi.</span>'):'')+'</p>';}
  score();};
DUELS.final=function(){return {fly:true,robo:false,report:'(x² + 1)/(x + 1) x = 1 da 2/2 = 1 ga qo\'yiladi, (x + sin x)/x esa differensiallangan nisbati tebranadi, sin x/x ni isbotda ishlatish esa aylanma bo\'ladi. «Har doim Lopital» uch holatda ham noto\'g\'ri bo\'ldi. Xulosa tartibi ① avval qo\'yish.'};};
})();

