/* 위젯 모음 1: 공용 도우미 + 1부 (극한 · 0/0 · 기울기와 미분) */
var W={},DUELS={};
(function(){
'use strict';
var NS='http://www.w3.org/2000/svg';
function E(tag,at,par){var e=document.createElementNS(NS,tag);for(var k in at)e.setAttribute(k,at[k]);if(par)par.appendChild(e);return e;}
function H(tag,cls,html,par){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;if(par)par.appendChild(e);return e;}
function svg(el,w,h,label){var s=E('svg',{viewBox:'0 0 '+w+' '+h,width:'100%',role:'img','aria-label':label||'Explanatory figure'});s.style.maxWidth=w+'px';el.appendChild(s);return s;}
function ctrl(el){return H('div','ctrl',null,el);}
function btn(par,label,on,pressed){var b=H('button','bt',label,par);b.type='button';if(pressed!=null)b.setAttribute('aria-pressed',pressed?'true':'false');b.onclick=function(){on(b);};return b;}
function radio(par,label,opts,cur,on){if(label)H('span','glabel',label,par);var bs=opts.map(function(o){return btn(par,o[1],function(b){bs.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});on(o[0]);},o[0]===cur);});return bs;}
function slider(par,label,min,max,step,val,on){H('span','glabel',label,par);var r=H('input',null,null,par);r.type='range';r.min=min;r.max=max;r.step=step;r.value=val;r.setAttribute('aria-label',label);var v=H('span','val','',par);function u(){v.textContent=on(+r.value)||'';}r.oninput=u;Promise.resolve().then(u);return r;}
function out(el){var o=H('div','insight',null,el);o.setAttribute('aria-live','polite');return o;}
function tx(s,x,y,t,at){var e=E('text',Object.assign({x:x,y:y,'font-size':13,fill:'#16212b','font-family':'inherit'},at||{}),s);e.textContent=t;return e;}
var C={g:'#13733a',m:'#9b3fb5',r:'#c9302c',a:'#a35c00',b:'#1e55c8',k:'#16212b',mu:'#5b6874',rule:'#d5dbe2',acc:'#2f6f8f'};
window.WC=C;

/* 숫자 보기 좋게 */
function nf(v,d){if(v===Infinity)return '∞';if(v===-Infinity)return '−∞';if(v!==v)return 'NaN (not a number)';d=d==null?5:d;var a=Math.abs(v);
  if(a!==0&&(a<1e-4||a>=1e7))return v.toExponential(2).replace('e','×10^').replace('+','');return (+v.toFixed(d)).toString().replace('-','−');}
window.NF=nf;

/* 좌표평면 그리기: cfg={w,h,xr,yr,fns:[{f,col,w,dash}],label} → {s,X,Y,inX,inY} */
function plot(el,cfg){
  var w=cfg.w||620,h=cfg.h||300,p=36,s=svg(el,w,h,cfg.label||'Graph');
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
  xx:{t:'xˣ (x to the power x)',a:0,f:function(x){return x>0?Math.pow(x,x):NaN;},lim:1,yr:[0,1.2],xr:[0,1.5],side:'right'},
  notf:{t:'(x² + 1) / (x + 1)',a:1,f:function(x){return (x*x+1)/(x+1);},lim:1,yr:[0,2],xr:[0,2]}
};
window.FN=FN;

/* ① 1/n 수열: 0에 가까워지지만 0이 되지 않음 */
W.seq=function(el,o){
  var s=svg(el,640,130,'Points 1/n on the number line'),ou=out(el),N=o.N||5;
  var c=ctrl(el);slider(c,'n (up to which term)',1,6,0.25,Math.log10(N),function(v){N=Math.round(Math.pow(10,v));draw();return N.toLocaleString('ko-KR');});
  function X(v){return 40+v*560;}
  function draw(){s.innerHTML='';E('line',{x1:30,y1:70,x2:620,y2:70,stroke:C.mu,'stroke-width':2},s);
    [0,0.5,1].forEach(function(v){E('line',{x1:X(v),y1:62,x2:X(v),y2:78,stroke:C.mu},s);tx(s,X(v)-6,100,String(v));});
    var shown=Math.min(N,60);for(var k=1;k<=shown;k++)E('circle',{cx:X(1/k),cy:70,r:k===shown?6:3.5,fill:k===shown?C.r:C.b,opacity:k===shown?1:.55},s);
    if(N>60)E('circle',{cx:X(1/N),cy:70,r:6,fill:C.r},s);
    E('circle',{cx:X(0),cy:70,r:7,fill:'#fff',stroke:C.g,'stroke-width':3},s);tx(s,X(0)-8,48,'0 (intended destination)',{fill:C.g,'font-size':12,'font-weight':700});
    ou.innerHTML='<p>n = <b>'+N.toLocaleString('ko-KR')+'</b>, then 1/n = <b>'+nf(1/N,8)+'</b>. Distance from 0 is '+nf(1/N,8)+'.</p><p class="'+(N>=1000?'g':'a')+'">'+(N>=1000?'It has gotten very close to 0, but it is still not 0. "Approaching" and "being equal to" are different.':'Increase n further. The red dot moves toward 0.')+'</p>';}
  draw();
};
DUELS.seq=function(){var n=1000000,v=1/n;return {fly:true,robo:false,report:'When n = 1,000,000, 1/n = 0.000001. It is greater than 0, so "it became 0" is wrong. But the limit value (the intended destination) is 0.'};};

/* ② 다가가기 표: x를 a 쪽으로 10배씩 가깝게 */
W.table=function(el,o){
  var keys=o.keys||[o.fn||'q4'],key=keys[0],K=o.K||3,side=o.side||'both';
  if(keys.length>1){var c0=ctrl(el);radio(c0,'Expression:',keys.map(function(k){return [k,FN[k].t];}),key,function(v){key=v;draw();});}
  var g=H('div',null,null,el),tb=H('div','tw',null,el),ou=out(el);
  var c=ctrl(el);slider(c,'How close (digits)',1,o.Kmax||6,1,K,function(v){K=v;draw();return '10 to the −'+v+'up to squared';});
  function draw(){var F=FN[key],a=F.a;g.innerHTML='';
    var P=plot(g,{w:620,h:260,xr:F.xr,yr:F.yr,fns:[{f:F.f,col:C.b}],label:F.t+' graph'});
    if(F.lim!=null)E('circle',{cx:P.X(a),cy:P.Y(F.lim),r:6,fill:'#fff',stroke:C.r,'stroke-width':2.5},P.s);
    tx(P.s,P.p+8,P.p+18,'y = '+F.t+(F.lim!=null?'   (open circle = x = '+a+'at the empty spot)':''),{'font-size':12,fill:C.b});
    var rows='',sd=F.side||side;
    for(var k=1;k<=K;k++){var h=Math.pow(10,-k),L=sd!=='right'?F.f(a-h):null,R=sd!=='left'?F.f(a+h):null;
      rows+='<tr><td>10^−'+k+' = '+nf(h,8)+'</td><td>'+(L==null?'—':nf(L,7))+'</td><td>'+(R==null?'—':nf(R,7))+'</td></tr>';}
    tb.innerHTML='<table class="tb"><thead><tr><th>Distance from a</th><th>From the left (x = '+a+' − distance)</th><th>From the right (x = '+a+' + distance)</th></tr></thead><tbody>'+rows+'</tbody></table>';
    var at=F.f(a);ou.innerHTML='<p>x = '+a+'Substituting directly gives: <b>'+(at!==at?'Cannot compute (0/0)':nf(at))+'</b></p>'+
      (F.lim!=null?'<p class="g">The table values are <b>'+nf(F.lim)+'</b> direction. So the limit value is '+nf(F.lim)+'.</p>':'<p class="a">From the left '+F.L+', from the right '+F.R+'it goes. The two paths arrive at different destinations, so the limit "does not exist."</p>');}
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
  var ks=o.keys||['a','b','c','d','e'],k=ks[0],c=ctrl(el);radio(c,'Expression:',ks.map(function(x){return [x,SUBS[x].t];}),k,function(v){k=v;draw();});
  var bx=H('div',null,null,el),ou=out(el);
  function draw(){var S=SUBS[k],kind,cls;
    if(S.inf){kind='∞/∞ — indeterminate form (no fixed value)';cls='a';}
    else{var n=S.n(),d=S.d();if(d!==0){kind='Ordinary number '+nf(n/d)+' — Confirmed! This is the limit value';cls='g';}else if(n===0){kind='0/0 — indeterminate form (no fixed value)';cls='a';}else{kind=n+'/0 — nonzero ÷ number approaching 0 → grows without bound (no limit or ±∞)';cls='r';}}
    bx.innerHTML='<div class="tw"><table class="tb"><tbody><tr><th>Put in numerator</th><td>'+S.sn+'</td></tr><tr><th>Put in denominator</th><td>'+S.sd+'</td></tr></tbody></table></div>';
    ou.innerHTML='<p class="'+cls+'"><b>Verdict:</b> '+kind+'</p>'+(cls==='a'?'<p>An indeterminate form does not mean "no answer"; it means "substitution alone doesn\'t tell you." Other methods (cancellation, L\'Hôpital, …) are needed.</p>':cls==='g'?'<p>If substitution works, you\'re done. There\'s no reason to use L\'Hôpital.</p>':'');}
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
  var c=ctrl(el);radio(c,'Race:',ks.map(function(q){return [q,PAIRS[q].t];}),k,function(v){k=v;draw();});
  var s=svg(el,620,190,'Remaining-distance bars for the two runners'),ou=out(el);
  var c2=ctrl(el);slider(c2,'x (how far to the finish line at 0)',-3,0,0.05,Math.log10(x),function(v){x=Math.pow(10,v);draw();return nf(x,4);});
  function draw(){var P=PAIRS[k],fv=P.f(x),gv=P.g(x),M=Math.max(Math.abs(fv),Math.abs(gv),1e-12);s.innerHTML='';
    [['Upper term (numerator) '+P.t.split(' / ')[0],fv,C.b,40],['Bottom runner (denominator) '+P.t.split(' / ')[1],gv,C.m,110]].forEach(function(r){
      tx(s,10,r[3]-6,r[0]+' = '+nf(r[1],6),{'font-size':12,fill:r[2],'font-weight':700});
      E('rect',{x:10,y:r[3],width:Math.max(1.5,560*Math.abs(r[1])/M),height:22,rx:4,fill:r[2],opacity:.8},s);});
    E('line',{x1:10,y1:30,x2:10,y2:150,stroke:C.g,'stroke-width':3},s);tx(s,14,172,'← finish line (0). The shorter the bar, the closer to the finish line. Bar lengths are scaled to the longer of the two.',{'font-size':11,fill:C.mu});
    ou.innerHTML='<p>Current ratio (top ÷ bottom) = <b>'+nf(fv/gv,6)+'</b></p><p class="g">Both go to 0, but the ratio is <b>'+P.lim+'</b>. The answer to 0/0 is determined by "who approaches 0 faster, and by how much."</p>';}
  draw();
};
DUELS.race=function(){var x=1e-3;return {fly:true,robo:false,report:'When x = 0.001, x²/x = '+nf(x*x/x,6)+', x/x² = '+nf(x/(x*x),2)+', 3x/x = 3. The same 0/0 gives 0, ∞, or 3 depending on the problem, so "0/0 = 1" is wrong.'};};

/* 카드 묶음 (눌러서 펼치기) */
W.cards=function(el,o){var g=H('div','cardgrid',null,el);(o.cards||[]).forEach(function(cd){var d=H('details','card',null,g);H('summary',null,'<b>'+cd[0]+'</b>',d);H('div',null,cd[1],d);});};

/* ⑤ 평균 기울기 → 순간 기울기 (할선이 접선으로) */
var CURV={sq:{t:'y = x²',f:function(x){return x*x;},d:function(x){return 2*x;},xr:[-0.5,3],yr:[-0.5,6]},
  hill:{t:'Hill y = 2 + sin x',f:function(x){return 2+Math.sin(x);},d:function(x){return Math.cos(x);},xr:[-0.5,4],yr:[0,4]},
  ex:{t:'y = eˣ',f:function(x){return Math.exp(x);},d:function(x){return Math.exp(x);},xr:[-1.5,2],yr:[-0.5,6]}};
W.secant=function(el,o){
  var k=o.curve||'sq',a=o.a!=null?o.a:1,h=o.h||1.5;
  var c0=ctrl(el);radio(c0,'Curve:',Object.keys(CURV).map(function(q){return [q,CURV[q].t];}),k,function(v){k=v;draw();});
  var g=H('div',null,null,el),ou=out(el);
  var c=ctrl(el);slider(c,'Distance h between the two points',-3,0.3,0.05,Math.log10(h),function(v){h=Math.pow(10,v);draw();return nf(h,4);});
  function draw(){var F=CURV[k];g.innerHTML='';var P=plot(g,{w:620,h:300,xr:F.xr,yr:F.yr,fns:[{f:F.f,col:C.b}],label:F.t+' and the straight line through two points'});
    var y1=F.f(a),y2=F.f(a+h),m=(y2-y1)/h;
    E('line',{x1:P.X(F.xr[0]),y1:P.Y(y1+m*(F.xr[0]-a)),x2:P.X(F.xr[1]),y2:P.Y(y1+m*(F.xr[1]-a)),stroke:C.r,'stroke-width':2,'stroke-dasharray':'6 4'},P.s);
    E('circle',{cx:P.X(a),cy:P.Y(y1),r:6,fill:C.k},P.s);E('circle',{cx:P.X(a+h),cy:P.Y(y2),r:6,fill:C.r},P.s);
    tx(P.s,P.X(a)-10,P.Y(y1)+22,'A',{'font-weight':700});tx(P.s,P.X(a+h)+8,P.Y(y2)-6,'B',{'font-weight':700,fill:C.r});
    ou.innerHTML='<p>Average slope = (height difference) ÷ (horizontal distance) = ('+nf(y2,4)+' − '+nf(y1,4)+') ÷ '+nf(h,4)+' = <b>'+nf(m,5)+'</b></p><p class="'+(h<0.01?'g':'a')+'">'+(h<0.01?'As h becomes very small, the slope becomes <b>'+nf(F.d(a),4)+'</b> nearby. This is the <b>instantaneous slope</b> f′( at point A'+a+').':'Shrink h to bring B toward A. How does the red dashed line change?')+'</p>';}
  draw();
};
DUELS.slope=function(){var a=1,h=1e-4,m=((a+h)*(a+h)-a*a)/h;return {fly:true,robo:false,report:'For y = x² at x = 1, h = 0.0001, the slope = '+nf(m,6)+'. As h goes to 0 it gives 2. "Just plug in h = 0" gives 0 ÷ 0 and can\'t be computed. So you approach it rather than plug in.'};};

/* ⑥ 확대경: 확대할수록 곡선이 직선처럼 */
W.zoom=function(el,o){
  var k=o.curve||'hill',a=o.a!=null?o.a:1,z=1;
  var c0=ctrl(el);radio(c0,'Curve:',Object.keys(CURV).map(function(q){return [q,CURV[q].t];}),k,function(v){k=v;draw();});
  var g=H('div',null,null,el),ou=out(el);
  var c=ctrl(el);slider(c,'Zoom factor',0,3,0.1,0,function(v){z=Math.pow(10,v);draw();return '×'+nf(z,1);});
  function draw(){var F=CURV[k],w=1.5/z,y0=F.f(a),m=F.d(a);g.innerHTML='';
    var hy=Math.max(Math.abs(m)*w*1.3,w*0.6);
    var P=plot(g,{w:620,h:300,xr:[a-w,a+w],yr:[y0-hy,y0+hy],fns:[{f:F.f,col:C.b,w:3}],label:'Curves seen through a magnifier'});
    if(o.tan!==false)E('line',{x1:P.X(a-w),y1:P.Y(y0-m*w),x2:P.X(a+w),y2:P.Y(y0+m*w),stroke:C.a,'stroke-width':1.6,'stroke-dasharray':'5 4'},P.s);
    E('circle',{cx:P.X(a),cy:P.Y(y0),r:5,fill:C.k},P.s);
    var dev=Math.max(Math.abs(F.f(a+w)-y0-m*w),Math.abs(F.f(a-w)-y0+m*w))/(2*hy);
    ou.innerHTML='<p>Magnification ×'+nf(z,1)+': the maximum gap between the blue curve and the orange dashed line (straight line) is <b>'+nf(100*dev,2)+'%</b></p><p class="'+(dev<0.01?'g':'a')+'">'+(dev<0.01?'The curve is nearly a straight line. The slope of this line '+nf(m,4)+' is the instantaneous slope at that point.':'Zoom in further. The curve looks increasingly straight.')+'</p>';}
  draw();
};

/* ⑦ 미분 공식 카드 + 숫자로 확인 */
var DF=[['xn','x³','3x²',function(x){return x*x*x;},function(x){return 3*x*x;}],['c','5 (constant)','0',function(){return 5;},function(){return 0;}],
  ['sin','sin x','cos x',Math.sin,Math.cos],['cos','cos x','−sin x',Math.cos,function(x){return -Math.sin(x);}],
  ['exp','eˣ','eˣ',Math.exp,Math.exp],['ln','ln x','1/x',Math.log,function(x){return 1/x;}],['lin','3x + 1','3',function(x){return 3*x+1;},function(){return 3;}]];
W.dcards=function(el,o){
  var k=0,x0=o.x0||0.5;var c=ctrl(el);radio(c,'Function:',DF.map(function(d,i){return [i,d[1]];}),0,function(v){k=v;draw();});
  var c2=ctrl(el);slider(c2,'Point x to check',0.1,2,0.1,x0,function(v){x0=v;draw();return nf(v,2);});var ou=out(el);
  function draw(){var d=DF[k],h=1e-5,num=(d[3](x0+h)-d[3](x0-h))/(2*h),fm=d[4](x0);
    ou.innerHTML='<div class="tw"><table class="tb"><tbody><tr><th>Function f(x)</th><td><b>'+d[1]+'</b></td></tr><tr><th>Derivative f′(x) from the formula</th><td><b>'+d[2]+'</b> → x = '+nf(x0,2)+'at '+nf(fm,5)+'</td></tr><tr><th>Slope measured numerically (h = 0.00001)</th><td>'+nf(num,5)+'</td></tr></tbody></table></div><p class="g">The formula and the numerically measured slope agree. The formula is a results table that does the "shrink h and measure each time" work in advance.</p>';}
  draw();
};
DUELS.dcards=function(){var x=0,h=1e-6,s=(Math.sin(x+h)-Math.sin(x-h))/(2*h);return {fly:true,robo:false,report:'Measuring the slope of sin x at x = 0 numerically gives '+nf(s,6)+', formula cos 0 = 1. AbaBot\'s answer "the derivative of sin x is sin x" is wrong (that is a property of eˣ).'};};
})();

/* 위젯 모음 2: 2~4부 (접선 근사 · 로피탈 걸음 · ∞/∞ · 변신 · 오용 · 컴퓨터와 AI · 종합) */
(function(){
'use strict';
var U=window.WU,C=window.WC,E=U.E,H=U.H,svg=U.svg,ctrl=U.ctrl,btn=U.btn,radio=U.radio,slider=U.slider,out=U.out,tx=U.tx,plot=U.plot,nf=U.nf;

/* ① 접선 근사: f(x) ≈ f(a) + f′(a)(x − a) */
W.tangent=function(el,o){
  var F={f:Math.sin,d:Math.cos,t:'sin x'},a=0,x=0.5;
  var g=H('div',null,null,el),ou=out(el);
  var c=ctrl(el);slider(c,'x (how far from a = 0)',0.01,1.5,0.01,x,function(v){x=v;draw();return nf(v,2);});
  function draw(){g.innerHTML='';var P=plot(g,{w:620,h:280,xr:[-0.5,1.6],yr:[-0.5,1.6],fns:[{f:F.f,col:C.b,w:3},{f:function(t){return F.f(a)+F.d(a)*(t-a);},col:C.a,dash:'6 4'}],label:'sin x and the tangent line y = x'});
    var y=F.f(x),l=F.f(a)+F.d(a)*(x-a);E('line',{x1:P.X(x),y1:P.Y(y),x2:P.X(x),y2:P.Y(l),stroke:C.r,'stroke-width':3},P.s);
    tx(P.s,P.p+8,P.p+18,'Blue: y = sin x     Orange dashed: tangent line y = x (slope at 0, cos 0 = 1)',{'font-size':12});
    ou.innerHTML='<p>x = '+nf(x,2)+': true value sin x = <b>'+nf(y,5)+'</b>, linear approximation = <b>'+nf(l,5)+'</b>, difference (red line) = '+nf(l-y,5)+' (of x '+nf(100*(l-y)/x,2)+'%)</p><p class="'+(x<0.2?'g':'a')+'">'+(x<0.2?'The closer to a, the more the linear approximation matches the true value. This is the tangent-line (first-order) approximation.':'Shrink x toward 0. The difference shrinks much faster than x does.')+'</p>';}
  draw();
};

/* ② 두 함수가 같은 점에서 0일 때: 값의 비 ≈ 기울기의 비 (원자료 그림의 확대경) */
var TW={
  ex:{t:'f = sin x,  g = eˣ − 1',f:Math.sin,g:function(x){return Math.exp(x)-1;},fd:Math.cos,gd:Math.exp,a:0},
  q:{t:'f = x² − 4,  g = x − 2',f:function(x){return x*x-4;},g:function(x){return x-2;},fd:function(x){return 2*x;},gd:function(){return 1;},a:2},
  run:{t:'f = top runner 3t + t²,  g = bottom runner 2t',f:function(t){return 3*t+t*t;},g:function(t){return 2*t;},fd:function(t){return 3+2*t;},gd:function(){return 2;},a:0}
};
W.twoline=function(el,o){
  var k=o.pick||'ex',z=1;var c0=ctrl(el);radio(c0,'Two functions:',(o.keys||['ex','q']).map(function(q){return [q,TW[q].t];}),k,function(v){k=v;draw();});
  var g=H('div',null,null,el),ou=out(el);var c=ctrl(el);slider(c,'Zoom factor',0,3,0.1,0,function(v){z=Math.pow(10,v);draw();return '×'+nf(z,1);});
  function draw(){var T=TW[k],a=T.a,w=1.2/z,h=w*Math.max(T.fd(a),T.gd(a))*1.3;g.innerHTML='';
    var P=plot(g,{w:620,h:300,xr:[a-w,a+w],yr:[-h,h],fns:[{f:T.f,col:C.g,w:3},{f:T.g,col:C.r,w:3}],label:'Two functions and zoom'});
    var x=a+w*0.6,fv=T.f(x),gv=T.g(x);E('line',{x1:P.X(x),y1:P.Y(0),x2:P.X(x),y2:P.Y(fv),stroke:C.g,'stroke-width':5,opacity:.5},P.s);E('line',{x1:P.X(x)+6,y1:P.Y(0),x2:P.X(x)+6,y2:P.Y(gv),stroke:C.r,'stroke-width':5,opacity:.5},P.s);
    E('circle',{cx:P.X(a),cy:P.Y(0),r:5,fill:C.k},P.s);tx(P.s,P.p+8,P.p+18,'Green = f, red = g. Vertical bars = values of f and g at the right point',{'font-size':12});
    ou.innerHTML='<p>Right point x = '+nf(x,5)+'at: f ÷ g = '+nf(fv,5)+' ÷ '+nf(gv,5)+' = <b>'+nf(fv/gv,5)+'</b></p><p>a = '+a+'slope ratio at the point f′(a) ÷ g′(a) = '+nf(T.fd(a),4)+' ÷ '+nf(T.gd(a),4)+' = <b>'+nf(T.fd(a)/T.gd(a),5)+'</b></p><p class="'+(z>20?'g':'a')+'">'+(z>20?'Zoomed in, both curves look like straight lines, and the ratio of values is nearly equal to the ratio of slopes.':'Increase the magnification. The two curves flatten into straight lines and the two ratios get closer.')+'</p>';}
  draw();
};
DUELS.twoline=function(){var x=1e-3,r=Math.sin(x)/(Math.exp(x)-1);return {fly:true,robo:false,report:'At x = 0.001, sin x ÷ (eˣ − 1) = '+nf(r,5)+'. The slope ratio cos 0 ÷ e⁰ = 1 is nearly the same. The answer "0 ÷ 0, so 0" is wrong.'};};

/* ③ 로피탈 걸음 엔진: 매 걸음마다 「대입」 → 0/0(∞/∞)이면 「위아래 따로 미분」, 아니면 「멈추고 답」 */
var LH={
  q4:{t:'(x² − 4)/(x − 2), x → 2',s:[{e:'(x² − 4) / (x − 2)',v:'0 / 0',d:1,dn:'(x² − 4)′ = 2x',dd:'(x − 2)′ = 1'},{e:'2x / 1',v:'4 / 1 = 4',ans:'4'}],qbad:'Using the quotient rule gives ((2x)(x − 2) − (x² − 4)·1)/(x − 2)², which is 0/0 again and only makes the expression messier.'},
  ex1:{t:'(eˣ − 1)/x, x → 0',s:[{e:'(eˣ − 1) / x',v:'0 / 0',d:1,dn:'(eˣ − 1)′ = eˣ',dd:'(x)′ = 1'},{e:'eˣ / 1',v:'1 / 1 = 1',ans:'1'}]},
  sinc:{t:'sin x / x, x → 0 (practice calculation)',s:[{e:'sin x / x',v:'0 / 0',d:1,dn:'(sin x)′ = cos x',dd:'(x)′ = 1'},{e:'cos x / 1',v:'1 / 1 = 1',ans:'1'}],note:'The calculation is correct. However, this limit is already used when proving that the derivative of sin x is cos x. For a proof problem, see the circular reasoning in Chapter 10.'},
  cos2:{t:'(1 − cos x)/x², x → 0',s:[{e:'(1 − cos x) / x²',v:'0 / 0',d:1,dn:'(1 − cos x)′ = 0 − (−sin x) = sin x',dd:'(x²)′ = 2x'},{e:'sin x / (2x)',v:'0 / 0',d:1,dn:'(sin x)′ = cos x',dd:'(2x)′ = 2'},{e:'cos x / 2',v:'1 / 2',ans:'1/2'}]},
  ex2:{t:'(eˣ − 1 − x)/x², x → 0',s:[{e:'(eˣ − 1 − x) / x²',v:'0 / 0',d:1,dn:'(eˣ − 1 − x)′ = eˣ − 1',dd:'(x²)′ = 2x'},{e:'(eˣ − 1) / (2x)',v:'0 / 0',d:1,dn:'(eˣ − 1)′ = eˣ',dd:'(2x)′ = 2'},{e:'eˣ / 2',v:'1 / 2',ans:'1/2'}]},
  exq:{t:'(eˣ − 1)/(x² + x), x → 0',s:[{e:'(eˣ − 1) / (x² + x)',v:'0 / 0',d:1,dn:'(eˣ − 1)′ = eˣ',dd:'(x² + x)′ = 2x + 1'},{e:'eˣ / (2x + 1)',v:'1 / 1 = 1',ans:'1',bad:'eˣ / 2 → 1/2 (wrong). It wasn\'t 0/0, yet you differentiated again.'}]},
  meme:{t:'(1 − x¹⁰⁰)/(1 − x²), x → 1',s:[{e:'(1 − x¹⁰⁰) / (1 − x²)',v:'0 / 0',d:1,dn:'(1 − x¹⁰⁰)′ = −100x⁹⁹',dd:'(1 − x²)′ = −2x'},{e:'(−100x⁹⁹) / (−2x)',v:'−100 / −2 = 50',ans:'50'}],note:'Without L\'Hôpital, factoring 1 − x¹⁰⁰ = (1 − x²)(1 + x² + x⁴ + … + x⁹⁸) and cancelling gives 50 ones → 50. Same answer.'},
  lin:{t:'(x + 1)/(x + 2), x → 0',s:[{e:'(x + 1) / (x + 2)',v:'1 / 2',ans:'1/2',bad:'1 / 1 → 1 (wrong). It was never 0/0 to begin with.'}]},
  notf:{t:'(x² + 1)/(x + 1), x → 1',s:[{e:'(x² + 1) / (x + 1)',v:'2 / 2 = 1',ans:'1',bad:'2x / 1 → 2 (wrong). It was never 0/0 to begin with.'}]},
  lnx:{t:'ln x / x, x → ∞',s:[{e:'ln x / x',v:'∞ / ∞',d:1,dn:'(ln x)′ = 1/x',dd:'(x)′ = 1'},{e:'(1/x) / 1',v:'0 / 1 = 0',ans:'0'}]},
  x2e:{t:'x² / eˣ, x → ∞',s:[{e:'x² / eˣ',v:'∞ / ∞',d:1,dn:'(x²)′ = 2x',dd:'(eˣ)′ = eˣ'},{e:'2x / eˣ',v:'∞ / ∞',d:1,dn:'(2x)′ = 2',dd:'(eˣ)′ = eˣ'},{e:'2 / eˣ',v:'2 / ∞ → 0',ans:'0'}]},
  loop:{t:'x / √(x² + 1), x → ∞',s:[{e:'x / √(x² + 1)',v:'∞ / ∞',d:1,dn:'(x)′ = 1',dd:'(√(x² + 1))′ = x/√(x² + 1) → simplifies to √(x² + 1)/x'},{e:'√(x² + 1) / x',v:'∞ / ∞',d:1,dn:'(√(x² + 1))′ = x/√(x² + 1)',dd:'(x)′ = 1 → simplifies to x/√(x² + 1)'},{e:'x / √(x² + 1)',v:'∞ / ∞ (the same expression as before!)',d:1,loop:1}]}
};
W.lh=function(el,o){
  var ks=o.keys||['q4'],k=ks[0],i,log,done,c0;
  if(ks.length>1){c0=ctrl(el);radio(c0,'Problem:',ks.map(function(q){return [q,LH[q].t];}),k,function(v){k=v;reset();});}
  var box=H('div','lhbox',null,el),c=ctrl(el),ou=out(el);
  var bS=btn(c,'① Try substitution',function(){act('s');}),bD=btn(c,'② Differentiate top and bottom separately',function(){act('d');}),bA=btn(c,'③ Stop and write the answer',function(){act('a');}),bR=btn(c,'From the beginning',function(){reset();});
  var subbed;
  function reset(){i=0;log=[];done=false;subbed=false;render('Try substitution first. L\'Hôpital\'s rule is only for 0/0 or ∞/∞.','');}
  function render(msg,cls){var P=LH[k],h='<ol class="lhsteps">';
    for(var j=0;j<=Math.min(i,P.s.length-1);j++){var st=P.s[j],last=j===i;h+='<li'+(last?' class="now"':'')+'><b>'+st.e+'</b>'+((j<i||(last&&subbed))?' <span class="note">→ substitute: '+st.v+'</span>':'')+'</li>';}
    h+='</ol>'+log.map(function(l){return '<p class="'+l[1]+'">'+l[0]+'</p>';}).join('');box.innerHTML=h;ou.innerHTML='<p class="'+(cls||'')+'">'+msg+'</p>';}
  function act(a){if(done){render('Finished. Choose another problem or press "Start over."','');return;}var P=LH[k],st=P.s[i];
    if(a==='s'){subbed=true;render(st.d?'Substitution result '+st.v+' — it is an indeterminate form. What next?':'Substitution result '+st.v+' — you got an ordinary number. What next?',st.d?'a':'g');return;}
    if(!subbed){render('First, ① try substitution! Differentiating without checking the form is the most common mistake.','r');return;}
    if(a==='d'){if(st.d){if(st.loop){log.push(['The expression became identical to the original. An infinite loop! L\'Hôpital gives no answer. Dividing numerator and denominator by x gives x/√(x² + 1) = 1/√(1 + 1/x²) → <b>1</b>.','a']);done=true;render('L\'Hôpital isn\'t wrong; it\'s signaling "this route can\'t reach the destination."','a');return;}
        i++;subbed=false;log.push([(i)+'th derivative — top (numerator): <b>'+(st.dn||'')+'</b> · below (denominator): <b>'+(st.dd||'')+'</b> <span class="note">(Chapter 03 formula card)</span>','']);render('A new expression appeared. Back to ① substitution!','');}
      else{log.push(['🚫 '+(st.bad||'If it is not 0/0 and you differentiate anyway, you get a wrong answer.'),'r']);render('Substitution already gives an ordinary number. Do not differentiate here. Press ③.','r');}return;}
    if(a==='a'){if(st.d){render('Not yet '+st.v+' form, so no answer can be written.','r');return;}done=true;log.push(['Answer: <b>'+st.ans+'</b>'+(P.note?' — '+P.note:''),'g']);render('Correct. You followed the order: substitute → check the form → differentiate only when needed.'+(P.qbad?' Note: '+P.qbad:''),'g');}}
  reset();
};
window.LHDATA=LH;
DUELS.lh5=function(){var x=1e-4;return {fly:true,robo:false,report:'At x = 1.9999, (x² − 4)/(x − 2) = '+nf(((2-x)*(2-x)-4)/(-x),5)+'. It matches the L\'Hôpital answer 2x/1 → 4. Using the quotient rule ((f/g)′) gives 0/0 again and no answer. These are different rules.'};};
DUELS.rep=function(){var x=1e-3,v=(1-Math.cos(x))/(x*x);return {fly:true,robo:false,report:'At x = 0.001, (1 − cos x)/x² = '+nf(v,6)+'. It matches the answer 1/2 from differentiating twice. Differentiating once and saying "plug 0 into sin x/(2x) to get 0" is wrong — that is still 0/0.'};};
DUELS.notform=function(){var v=(1*1+1)/(1+1);return {fly:true,robo:false,report:'Plugging in x = 1 directly gives (1 + 1)/(1 + 1) = '+v+'. The 2 obtained by differentiating is a wrong answer, because it was never 0/0 to begin with.'};};

/* ④ 자라는 속도 경주: 분자·분모가 함께 ∞ */
var GR={ln:['ln x',Math.log],x:['x',function(x){return x;}],x2:['x²',function(x){return x*x;}],x5:['x⁵',function(x){return Math.pow(x,5);}],ex:['eˣ',Math.exp]};
W.growth=function(el,o){
  var a=o.a||'x2',b=o.b||'ex',X=o.X||10;
  var c=ctrl(el);radio(c,'Upper (numerator):',Object.keys(GR).map(function(q){return [q,GR[q][0]];}),a,function(v){a=v;draw();});
  var c2=ctrl(el);radio(c2,'Bottom (denominator):',Object.keys(GR).map(function(q){return [q,GR[q][0]];}),b,function(v){b=v;draw();});
  var tb=H('div','tw',null,el),ou=out(el);var c3=ctrl(el);slider(c3,'Size of x',1,3,0.05,Math.log10(X),function(v){X=Math.pow(10,v);draw();return nf(X,0);});
  function draw(){var A=GR[a],B=GR[b],rows='';[10,50,100,X].forEach(function(x,i){var va=A[1](x),vb=B[1](x);rows+='<tr'+(i===3?' style="font-weight:700"':'')+'><td>'+nf(x,0)+'</td><td>'+nf(va,3)+'</td><td>'+nf(vb,3)+'</td><td>'+nf(va/vb,6)+'</td></tr>';});
    tb.innerHTML='<table class="tb"><thead><tr><th>x</th><th>'+A[0]+'</th><th>'+B[0]+'</th><th>Ratio '+A[0]+' ÷ '+B[0]+'</th></tr></thead><tbody>'+rows+'</tbody></table>';
    var rank={ln:0,x:1,x2:2,x5:3,ex:4},ra=rank[a],rb=rank[b];
    ou.innerHTML='<p class="g">'+(ra<rb?'The bottom grows much faster → the ratio goes to <b>0</b>':ra>rb?'The upper term grows much faster → the ratio goes to <b>∞</b>':'Same expression, so the ratio is 1')+'. Order of growth speed: ln x &lt; x &lt; x² &lt; x⁵ &lt; eˣ</p>'+(a==='x5'&&b==='ex'?'<p class="a">When x is small, x⁵ seems to win. Push x all the way up. In the end eˣ wins.</p>':'');}
  draw();
};
DUELS.growth=function(){var x=50,v=Math.pow(x,5)/Math.exp(x);return {fly:true,robo:false,report:'At x = 10, x⁵/eˣ = '+nf(Math.pow(10,5)/Math.exp(10),2)+'is large, but at x = 50 '+nf(v,3)+', at x = 100 '+nf(Math.pow(100,5)/Math.exp(100),2)+'. Applying L\'Hôpital five times gives 120/eˣ → 0. In the end the exponential wins.'};};

/* ⑤ 줄다리기 0 · ∞ : x ln x */
W.tug=function(el,o){
  var x=0.1,g=H('div',null,null,el),ou=out(el);var c=ctrl(el);slider(c,'x (how close to 0)',-6,0,0.1,-1,function(v){x=Math.pow(10,v);draw();return nf(x,6);});
  function draw(){g.innerHTML='';var P=plot(g,{w:620,h:260,xr:[0,1.1],yr:[-0.45,0.15],fns:[{f:function(t){return t>0?t*Math.log(t):NaN;},col:C.b,w:3}],label:'Graph of x ln x'});
    var xs=Math.max(x,0.002);E('circle',{cx:P.X(xs),cy:P.Y(xs*Math.log(xs)),r:6,fill:C.r},P.s);E('circle',{cx:P.X(0),cy:P.Y(0),r:6,fill:'#fff',stroke:C.g,'stroke-width':3},P.s);
    ou.innerHTML='<div class="tw"><table class="tb"><tbody><tr><th>x (pulled toward 0)</th><td>'+nf(x,7)+'</td></tr><tr><th>ln x (pulled toward −∞)</th><td>'+nf(Math.log(x),4)+'</td></tr><tr><th>Product x · ln x</th><td><b>'+nf(x*Math.log(x),7)+'</b></td></tr></tbody></table></div><p class="g">In the tug-of-war, x wins. The product goes to 0. To see it via L\'Hôpital, rewrite as ln x ÷ (1/x) (∞/∞): (1/x) ÷ (−1/x²) = −x → 0.</p>';}
  draw();
};

/* ⑥ 복리: (1 + 1/n)ⁿ → e */
W.compound=function(el,o){
  var n=o.n||12,s=svg(el,620,180,'Bars for the amount after 1 year by compounding frequency'),ou=out(el);
  var c=ctrl(el);slider(c,'Number of times per year interest is split and added, n',0,6,0.05,Math.log10(n),function(v){n=Math.round(Math.pow(10,v));draw();return n.toLocaleString('ko-KR')+'times';});
  function draw(){s.innerHTML='';var v=Math.pow(1+1/n,n),M=2.9,cases=[[1,'1 time'],[12,'Monthly'],[365,'Daily'],[n,'Current n']];
    cases.forEach(function(cs,i){var val=Math.pow(1+1/cs[0],cs[0]),y=14+i*38;tx(s,6,y+16,cs[1],{'font-size':12});E('rect',{x:70,y:y,width:500*val/M,height:24,rx:4,fill:i===3?C.b:C.mu,opacity:i===3?.85:.45},s);tx(s,76+500*val/M,y+16,nf(val,6)+'times',{'font-size':12,fill:i===3?C.b:C.k});});
    E('line',{x1:70+500*Math.E/M,y1:6,x2:70+500*Math.E/M,y2:166,stroke:C.g,'stroke-width':2,'stroke-dasharray':'5 4'},s);tx(s,70+500*Math.E/M-80,176,'e = 2.71828… (the wall it never crosses)',{'font-size':11,fill:C.g});
    ou.innerHTML='<p>With 100% annual interest, split and added n times, the amount after 1 year is (1 + 1/n)ⁿ = <b>'+nf(v,7)+'times</b>. Difference from e '+nf(Math.E-v,7)+'</p><p class="'+(n>=1000?'g':'a')+'">No matter how large n gets, it never exceeds e. The answer to the 1^∞ form, raising a number close to 1 (1 + 1/n) to an ever larger power, is e.</p>';}
  draw();
};
DUELS.comp=function(){var v=Math.pow(1+1/1e6,1e6);return {fly:true,robo:false,report:'If n = 1,000,000, (1 + 1/n)ⁿ = '+nf(v,6)+'. "Multiplying 1 by itself any number of times gives 1" is wrong. It is a race of multiplying a number just slightly above 1 an enormous number of times, so the answer is e = 2.71828…'};};

/* ⑦ 미분한 비가 흔들릴 때: (x + sin x)/x 와 1 + cos x */
W.osc=function(el,o){
  var R=o.R||60,g=H('div',null,null,el),ou=out(el);var c=ctrl(el);slider(c,'End of x range',20,200,5,R,function(v){R=v;draw();return nf(v,0);});
  function draw(){g.innerHTML='';plot(g,{w:620,h:280,xr:[1,R],yr:[-0.2,2.2],n:900,fns:[{f:function(x){return 1+Math.cos(x);},col:C.r,w:1.6},{f:function(x){return (x+Math.sin(x))/x;},col:C.b,w:3}],label:'Original ratio vs. derivative ratio'});
    ou.innerHTML='<p><span style="color:var(--info)">Blue</span>: original ratio (x + sin x)/x → x = '+R+'at '+nf((R+Math.sin(R))/R,5)+' (converges to 1)</p><p><span style="color:#c9302c">Red</span>: differentiated ratio (1 + cos x)/1 → keeps swinging between 0 and 2 forever</p><p class="a">If the limit of the differentiated ratio does not exist, L\'Hôpital\'s rule says nothing. That does not mean the original limit fails to exist — in this example the original limit is a perfectly fine 1.</p>';}
  draw();
};
DUELS.osc=function(){var x=1000;return {fly:true,robo:false,report:'At x = 1000, the original ratio = '+nf((x+Math.sin(x))/x,5)+'. As x grows it gathers at 1. The differentiated ratio 1 + cos x oscillates, but concluding "the original limit doesn\'t exist" from that is wrong.'};};

/* ⑧ 슈톨츠 반례: g′가 끝없이 0이 되는 함정 */
W.stolz=function(el,o){
  var R=o.R||40,g=H('div',null,null,el),ou=out(el);var c=ctrl(el);slider(c,'End of x range',15,120,5,R,function(v){R=v;draw();return nf(v,0);});
  function f(x){return x+Math.sin(x)*Math.cos(x);}function gg(x){return Math.exp(Math.sin(x))*f(x);}
  function fd(x){return 2*Math.cos(x)*Math.cos(x);}function gd(x){return Math.exp(Math.sin(x))*Math.cos(x)*(f(x)+2*Math.cos(x));}
  function draw(){g.innerHTML='';plot(g,{w:620,h:280,xr:[1,R],yr:[-0.6,3],n:1200,fns:[{f:function(x){return f(x)/gg(x);},col:C.b,w:3},{f:function(x){var d=gd(x);return Math.abs(d)<1e-9?NaN:fd(x)/d;},col:C.r,w:1.6}],label:'Stolz counterexample'});
    ou.innerHTML='<p><span style="color:var(--info)">Blue</span>: original ratio f/g = e^(−sin x) → keeps swinging between 0.37 and 2.72 (no limit)</p><p><span style="color:#c9302c">Red</span>: differentiated ratio f′/g′ → increasingly sticks to 0</p><p class="a">The differentiated ratio goes to 0, yet the original ratio has no limit! The culprit is that points where g′(x) = 0 keep appearing endlessly (where cos x = 0). That is why the condition "g′(x) ≠ 0" is essential.</p>';}
  draw();
};

/* ⑨ 컴퓨터의 0/0: 자릿수 잃기 */
W.float=function(el,o){
  var k=o.k||4,ou=out(el);var c=ctrl(el);slider(c,'x = 10 to the −k power, k',1,9,1,k,function(v){k=v;draw();return 'x = 10^−'+v;});
  var tb=H('div','tw',null,el);
  function draw(){var rows='';for(var j=1;j<=9;j++){var x=Math.pow(10,-j),naive=(1-Math.cos(x))/(x*x),s=Math.sin(x/2),safe=2*s*s/(x*x);
      rows+='<tr'+(j===k?' style="font-weight:700;background:var(--info-soft)"':'')+'><td>10^−'+j+'</td><td'+(Math.abs(naive-0.5)>1e-6?' style="color:#c9302c"':'')+'>'+nf(naive,9)+'</td><td>'+nf(safe,9)+'</td></tr>';}
    tb.innerHTML='<table class="tb"><thead><tr><th>x</th><th>Computed directly (1 − cos x)/x²</th><th>Rewritten form 2 sin²(x/2)/x²</th></tr></thead><tbody>'+rows+'</tbody></table>';
    var x=Math.pow(10,-k),cx=Math.cos(x);ou.innerHTML='<p>x = 10^−'+k+'when x is in the computer, cos x = '+cx.toPrecision(17)+' → 1 − cos x = '+nf(1-cx,3)+'</p><p class="'+(k>=7?'r':'g')+'">'+(k>=8?'cos x is indistinguishable from 1, so 1 − cos x became 0. The true answer is 0.5, but the computer outputs 0!':k>=6?'Significant digits are shrinking and the error starts growing (red text).':'Still close to 0.5.')+'</p><p>Rewriting the same expression without subtraction, as in the right column, keeps 0.5 all the way. The mathematical limit and the computer\'s calculation can differ.</p>';}
  draw();
};
DUELS.float=function(){var x=1e-8,v=(1-Math.cos(x))/(x*x);return {fly:true,robo:false,report:'Plugging x = 10^−8 into the computer gives (1 − cos x)/x² = '+nf(v,3)+'. But the true limit is 0.5. "Smaller x is always more accurate" can be wrong on a computer.'};};

/* ⑩ AI 채점표: 0 · log 0 */
W.entropy=function(el,o){
  var rule='lim',p=0;var c=ctrl(el);radio(c,'0 · log 0 handling:',[['nan','Computed directly (NaN)'],['lim','Limit value set to 0'],['eps','Add a tiny number ε']],rule,function(v){rule=v;draw();});
  var c2=ctrl(el);slider(c2,'Probability p the model assigns to "cat"',0,1,0.01,p,function(v){p=v;draw();return nf(v,2);});var ou=out(el);
  function term(q,y){if(y===0)return 0;if(q===0){if(rule==='nan')return NaN;if(rule==='eps')return -y*Math.log(q+1e-7);return Infinity;}return -y*Math.log(q);}
  function plogp(q){if(q===0)return rule==='nan'?NaN:rule==='eps'?(q*Math.log(q+1e-7)):0;return q*Math.log(q);}
  function draw(){var dist=[p,1-p],H0=-(plogp(dist[0])+plogp(dist[1]));var L=term(1-p,1);
    ou.innerHTML='<div class="tw"><table class="tb"><tbody><tr><th>Model\'s prediction</th><td>cat '+nf(p,2)+' · dog '+nf(1-p,2)+' (the answer is dog)</td></tr><tr><th>Entropy of the prediction −Σ p log p</th><td><b>'+nf(H0,5)+'</b></td></tr><tr><th>Cross-entropy loss −log(dog probability)</th><td><b>'+nf(L,5)+'</b></td></tr></tbody></table></div>'+
      (p===0||p===1?'<p class="'+(rule==='nan'?'r':'g')+'">'+(rule==='nan'?'When a probability of 0 appeared, NaN spread through the calculation 0 · log 0 = 0 · (−∞). This causes training to stall.':rule==='lim'?'Based on the limit x · ln x → 0, we set the convention 0 · log 0 = 0. The entropy now comes out correctly.':'Adding ε avoids NaN. The trade-off is that a tiny error creeps in.')+'</p>':'<p>Push p all the way to 0 or 1. The moment a probability of 0 appears, a problem arises.</p>');}
  draw();
};

/* ⑪ 기말 쪽지시험 (여러 문항, 점수) */
W.exam=function(el,o){var qs=o.qs||[],ans={},box=H('div',null,null,el),ou=out(el);
  qs.forEach(function(q,i){var d=H('div','item',null,box);H('p','qq','Q'+(i+1)+'. '+q[0],d);var g=H('div','opts',null,d),fb=H('div','fb',null,d);
    q[1].forEach(function(t,j){var b=btn(g,t,function(){[].forEach.call(g.children,function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});ans[i]=j;fb.innerHTML=j===q[2]?'<b style="color:var(--gfp)">Correct.</b> '+q[3]:'<b style="color:var(--eye)">Want to review?</b> '+q[3];score();},false);});});
  function score(){var n=0,m=0;qs.forEach(function(q,i){if(ans[i]!=null){m++;if(ans[i]===q[2])n++;}});ou.innerHTML='<p>Problems solved '+m+' / '+qs.length+', solved problems <b>'+n+'</b>'+(m===qs.length?(n>=Math.ceil(qs.length*0.7)?' — <span class="g">Qualified for the graduation presentation!</span>':' — <span class="a">Below 70%. Go back to the chapter with the wrong problems, review, and return. Your record is not saved.</span>'):'')+'</p>';}
  score();};
DUELS.final=function(){return {fly:true,robo:false,report:'(x² + 1)/(x + 1) gives 2/2 = 1 when substituted at x = 1; (x + sin x)/x has a differentiated ratio that oscillates; and using sin x/x in its own proof is circular. "Always use L\'Hôpital" was wrong in all three. Verdict order: ① substitute first.'};};
})();

