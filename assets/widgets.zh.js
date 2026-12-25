/* 위젯 모음 1: 공용 도우미 + 1부 (극한 · 0/0 · 기울기와 미분) */
var W={},DUELS={};
(function(){
'use strict';
var NS='http://www.w3.org/2000/svg';
function E(tag,at,par){var e=document.createElementNS(NS,tag);for(var k in at)e.setAttribute(k,at[k]);if(par)par.appendChild(e);return e;}
function H(tag,cls,html,par){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;if(par)par.appendChild(e);return e;}
function svg(el,w,h,label){var s=E('svg',{viewBox:'0 0 '+w+' '+h,width:'100%',role:'img','aria-label':label||'说明图'});s.style.maxWidth=w+'px';el.appendChild(s);return s;}
function ctrl(el){return H('div','ctrl',null,el);}
function btn(par,label,on,pressed){var b=H('button','bt',label,par);b.type='button';if(pressed!=null)b.setAttribute('aria-pressed',pressed?'true':'false');b.onclick=function(){on(b);};return b;}
function radio(par,label,opts,cur,on){if(label)H('span','glabel',label,par);var bs=opts.map(function(o){return btn(par,o[1],function(b){bs.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});on(o[0]);},o[0]===cur);});return bs;}
function slider(par,label,min,max,step,val,on){H('span','glabel',label,par);var r=H('input',null,null,par);r.type='range';r.min=min;r.max=max;r.step=step;r.value=val;r.setAttribute('aria-label',label);var v=H('span','val','',par);function u(){v.textContent=on(+r.value)||'';}r.oninput=u;Promise.resolve().then(u);return r;}
function out(el){var o=H('div','insight',null,el);o.setAttribute('aria-live','polite');return o;}
function tx(s,x,y,t,at){var e=E('text',Object.assign({x:x,y:y,'font-size':13,fill:'#16212b','font-family':'inherit'},at||{}),s);e.textContent=t;return e;}
var C={g:'#13733a',m:'#9b3fb5',r:'#c9302c',a:'#a35c00',b:'#1e55c8',k:'#16212b',mu:'#5b6874',rule:'#d5dbe2',acc:'#2f6f8f'};
window.WC=C;

/* 숫자 보기 좋게 */
function nf(v,d){if(v===Infinity)return '∞';if(v===-Infinity)return '−∞';if(v!==v)return 'NaN（非数字）';d=d==null?5:d;var a=Math.abs(v);
  if(a!==0&&(a<1e-4||a>=1e7))return v.toExponential(2).replace('e','×10^').replace('+','');return (+v.toFixed(d)).toString().replace('-','−');}
window.NF=nf;

/* 좌표평면 그리기: cfg={w,h,xr,yr,fns:[{f,col,w,dash}],label} → {s,X,Y,inX,inY} */
function plot(el,cfg){
  var w=cfg.w||620,h=cfg.h||300,p=36,s=svg(el,w,h,cfg.label||'图像');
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
  xx:{t:'xˣ (x의 x제곱)',a:0,f:function(x){return x>0?Math.pow(x,x):NaN;},lim:1,yr:[0,1.2],xr:[0,1.5],side:'right'},
  notf:{t:'(x² + 1) / (x + 1)',a:1,f:function(x){return (x*x+1)/(x+1);},lim:1,yr:[0,2],xr:[0,2]}
};
window.FN=FN;

/* ① 1/n 수열: 0에 가까워지지만 0이 되지 않음 */
W.seq=function(el,o){
  var s=svg(el,640,130,'数轴上的 1/n 点'),ou=out(el),N=o.N||5;
  var c=ctrl(el);slider(c,'n（到第几次）',1,6,0.25,Math.log10(N),function(v){N=Math.round(Math.pow(10,v));draw();return N.toLocaleString('ko-KR');});
  function X(v){return 40+v*560;}
  function draw(){s.innerHTML='';E('line',{x1:30,y1:70,x2:620,y2:70,stroke:C.mu,'stroke-width':2},s);
    [0,0.5,1].forEach(function(v){E('line',{x1:X(v),y1:62,x2:X(v),y2:78,stroke:C.mu},s);tx(s,X(v)-6,100,String(v));});
    var shown=Math.min(N,60);for(var k=1;k<=shown;k++)E('circle',{cx:X(1/k),cy:70,r:k===shown?6:3.5,fill:k===shown?C.r:C.b,opacity:k===shown?1:.55},s);
    if(N>60)E('circle',{cx:X(1/N),cy:70,r:6,fill:C.r},s);
    E('circle',{cx:X(0),cy:70,r:7,fill:'#fff',stroke:C.g,'stroke-width':3},s);tx(s,X(0)-8,48,'0 (预定终点)',{fill:C.g,'font-size':12,'font-weight':700});
    ou.innerHTML='<p>n = <b>'+N.toLocaleString('ko-KR')+'</b>时 1/n = <b>'+nf(1/N,8)+'</b>。与0的距离为 '+nf(1/N,8)+'。</p><p class="'+(N>=1000?'g':'a')+'">'+(N>=1000?'已经非常接近0，但仍然不是0。「趋近」与「等于」是不同的。':'再增大n看看。红点正向0靠近。')+'</p>';}
  draw();
};
DUELS.seq=function(){var n=1000000,v=1/n;return {fly:true,robo:false,report:'n = 1,000,000 时 1/n = 0.000001。它大于0，所以「变成了0」是错误的。但极限值（预定终点）是0。'};};

/* ② 다가가기 표: x를 a 쪽으로 10배씩 가깝게 */
W.table=function(el,o){
  var keys=o.keys||[o.fn||'q4'],key=keys[0],K=o.K||3,side=o.side||'both';
  if(keys.length>1){var c0=ctrl(el);radio(c0,'式：',keys.map(function(k){return [k,FN[k].t];}),key,function(v){key=v;draw();});}
  var g=H('div',null,null,el),tb=H('div','tw',null,el),ou=out(el);
  var c=ctrl(el);slider(c,'有多接近（位数）',1,o.Kmax||6,1,K,function(v){K=v;draw();return '10的−'+v+'平方为止';});
  function draw(){var F=FN[key],a=F.a;g.innerHTML='';
    var P=plot(g,{w:620,h:260,xr:F.xr,yr:F.yr,fns:[{f:F.f,col:C.b}],label:F.t+'的图像'});
    if(F.lim!=null)E('circle',{cx:P.X(a),cy:P.Y(F.lim),r:6,fill:'#fff',stroke:C.r,'stroke-width':2.5},P.s);
    tx(P.s,P.p+8,P.p+18,'y = '+F.t+(F.lim!=null?'   (空心圆 = x = '+a+'处的空位)':''),{'font-size':12,fill:C.b});
    var rows='',sd=F.side||side;
    for(var k=1;k<=K;k++){var h=Math.pow(10,-k),L=sd!=='right'?F.f(a-h):null,R=sd!=='left'?F.f(a+h):null;
      rows+='<tr><td>10^−'+k+' = '+nf(h,8)+'</td><td>'+(L==null?'—':nf(L,7))+'</td><td>'+(R==null?'—':nf(R,7))+'</td></tr>';}
    tb.innerHTML='<table class="tb"><thead><tr><th>距a的距离</th><th>从左侧 (x = '+a+' − 距离)</th><th>从右侧 (x = '+a+' + 距离)</th></tr></thead><tbody>'+rows+'</tbody></table>';
    var at=F.f(a);ou.innerHTML='<p>x = '+a+'直接代入：<b>'+(at!==at?'无法计算（0/0）':nf(at))+'</b></p>'+
      (F.lim!=null?'<p class="g">表中的值为 <b>'+nf(F.lim)+'</b> 方向聚拢。因此极限值为 '+nf(F.lim)+'.</p>':'<p class="a">从左侧 '+F.L+', 从右侧 '+F.R+'。两条路径的终点不同，因此极限「不存在」。</p>');}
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
  var ks=o.keys||['a','b','c','d','e'],k=ks[0],c=ctrl(el);radio(c,'式：',ks.map(function(x){return [x,SUBS[x].t];}),k,function(v){k=v;draw();});
  var bx=H('div',null,null,el),ou=out(el);
  function draw(){var S=SUBS[k],kind,cls;
    if(S.inf){kind='∞/∞ — 不定型（未定式）';cls='a';}
    else{var n=S.n(),d=S.d();if(d!==0){kind='普通数值 '+nf(n/d)+' — 确定！这就是极限值';cls='g';}else if(n===0){kind='0/0 — 不定型（未定式）';cls='a';}else{kind=n+'/0 — 非零数 ÷ 趋近于0的数 → 无限增大 (无极限或±∞)';cls='r';}}
    bx.innerHTML='<div class="tw"><table class="tb"><tbody><tr><th>放入分子（上方）</th><td>'+S.sn+'</td></tr><tr><th>放入分母（下方）</th><td>'+S.sd+'</td></tr></tbody></table></div>';
    ou.innerHTML='<p class="'+cls+'"><b>判定：</b> '+kind+'</p>'+(cls==='a'?'<p>不定型并不意味着「没有答案」，而是「仅靠代入无法得知」。需要其他方法（约分、洛必达……）。</p>':cls==='g'?'<p>能代入就到此为止，没有必要使用洛必达法则。</p>':'');}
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
  var c=ctrl(el);radio(c,'比赛：',ks.map(function(q){return [q,PAIRS[q].t];}),k,function(v){k=v;draw();});
  var s=svg(el,620,190,'两位选手剩余距离的棒'),ou=out(el);
  var c2=ctrl(el);slider(c2,'x（距终点0的剩余距离）',-3,0,0.05,Math.log10(x),function(v){x=Math.pow(10,v);draw();return nf(x,4);});
  function draw(){var P=PAIRS[k],fv=P.f(x),gv=P.g(x),M=Math.max(Math.abs(fv),Math.abs(gv),1e-12);s.innerHTML='';
    [['上方选手（分子） '+P.t.split(' / ')[0],fv,C.b,40],['下方选手（分母） '+P.t.split(' / ')[1],gv,C.m,110]].forEach(function(r){
      tx(s,10,r[3]-6,r[0]+' = '+nf(r[1],6),{'font-size':12,fill:r[2],'font-weight':700});
      E('rect',{x:10,y:r[3],width:Math.max(1.5,560*Math.abs(r[1])/M),height:22,rx:4,fill:r[2],opacity:.8},s);});
    E('line',{x1:10,y1:30,x2:10,y2:150,stroke:C.g,'stroke-width':3},s);tx(s,14,172,'← 终点（0）。棒越短越接近终点。棒长按两者中较长者拉伸绘制',{'font-size':11,fill:C.mu});
    ou.innerHTML='<p>当前比值（上 ÷ 下）= <b>'+nf(fv/gv,6)+'</b></p><p class="g">两者都趋于0，但比值为 <b>'+P.lim+'</b>。0/0的答案由「谁以多快的速度趋近于0」决定。</p>';}
  draw();
};
DUELS.race=function(){var x=1e-3;return {fly:true,robo:false,report:'当 x = 0.001 时 x²/x = '+nf(x*x/x,6)+', x/x² = '+nf(x/(x*x),2)+', 3x/x = 3。同样是0/0，答案却分别为0、∞、3。所以「0/0 = 1」是错误的。'};};

/* 카드 묶음 (눌러서 펼치기) */
W.cards=function(el,o){var g=H('div','cardgrid',null,el);(o.cards||[]).forEach(function(cd){var d=H('details','card',null,g);H('summary',null,'<b>'+cd[0]+'</b>',d);H('div',null,cd[1],d);});};

/* ⑤ 평균 기울기 → 순간 기울기 (할선이 접선으로) */
var CURV={sq:{t:'y = x²',f:function(x){return x*x;},d:function(x){return 2*x;},xr:[-0.5,3],yr:[-0.5,6]},
  hill:{t:'山丘 y = 2 + sin x',f:function(x){return 2+Math.sin(x);},d:function(x){return Math.cos(x);},xr:[-0.5,4],yr:[0,4]},
  ex:{t:'y = eˣ',f:function(x){return Math.exp(x);},d:function(x){return Math.exp(x);},xr:[-1.5,2],yr:[-0.5,6]}};
W.secant=function(el,o){
  var k=o.curve||'sq',a=o.a!=null?o.a:1,h=o.h||1.5;
  var c0=ctrl(el);radio(c0,'曲线：',Object.keys(CURV).map(function(q){return [q,CURV[q].t];}),k,function(v){k=v;draw();});
  var g=H('div',null,null,el),ou=out(el);
  var c=ctrl(el);slider(c,'两点间距离 h',-3,0.3,0.05,Math.log10(h),function(v){h=Math.pow(10,v);draw();return nf(h,4);});
  function draw(){var F=CURV[k];g.innerHTML='';var P=plot(g,{w:620,h:300,xr:F.xr,yr:F.yr,fns:[{f:F.f,col:C.b}],label:F.t+'与连接两点的直线'});
    var y1=F.f(a),y2=F.f(a+h),m=(y2-y1)/h;
    E('line',{x1:P.X(F.xr[0]),y1:P.Y(y1+m*(F.xr[0]-a)),x2:P.X(F.xr[1]),y2:P.Y(y1+m*(F.xr[1]-a)),stroke:C.r,'stroke-width':2,'stroke-dasharray':'6 4'},P.s);
    E('circle',{cx:P.X(a),cy:P.Y(y1),r:6,fill:C.k},P.s);E('circle',{cx:P.X(a+h),cy:P.Y(y2),r:6,fill:C.r},P.s);
    tx(P.s,P.X(a)-10,P.Y(y1)+22,'A',{'font-weight':700});tx(P.s,P.X(a+h)+8,P.Y(y2)-6,'B',{'font-weight':700,fill:C.r});
    ou.innerHTML='<p>平均斜率 =（高度差）÷（水平距离）= ('+nf(y2,4)+' − '+nf(y1,4)+') ÷ '+nf(h,4)+' = <b>'+nf(m,5)+'</b></p><p class="'+(h<0.01?'g':'a')+'">'+(h<0.01?'h变得非常小，斜率为 <b>'+nf(F.d(a),4)+'</b> 附近停下。这就是 A 位置的 <b>瞬时斜率</b> f′('+a+')。':'缩小h，把B拉向A。红色虚线会如何变化？')+'</p>';}
  draw();
};
DUELS.slope=function(){var a=1,h=1e-4,m=((a+h)*(a+h)-a*a)/h;return {fly:true,robo:false,report:'对于 y = x²，若 x = 1，h = 0.0001，则斜率 = '+nf(m,6)+'. 令h趋于0，结果为2。如果「代入h = 0即可」，就会变成0 ÷ 0而无法计算。所以不是代入，而是要「逼近」。'};};

/* ⑥ 확대경: 확대할수록 곡선이 직선처럼 */
W.zoom=function(el,o){
  var k=o.curve||'hill',a=o.a!=null?o.a:1,z=1;
  var c0=ctrl(el);radio(c0,'曲线：',Object.keys(CURV).map(function(q){return [q,CURV[q].t];}),k,function(v){k=v;draw();});
  var g=H('div',null,null,el),ou=out(el);
  var c=ctrl(el);slider(c,'放大倍数',0,3,0.1,0,function(v){z=Math.pow(10,v);draw();return '×'+nf(z,1);});
  function draw(){var F=CURV[k],w=1.5/z,y0=F.f(a),m=F.d(a);g.innerHTML='';
    var hy=Math.max(Math.abs(m)*w*1.3,w*0.6);
    var P=plot(g,{w:620,h:300,xr:[a-w,a+w],yr:[y0-hy,y0+hy],fns:[{f:F.f,col:C.b,w:3}],label:'放大镜下的曲线'});
    if(o.tan!==false)E('line',{x1:P.X(a-w),y1:P.Y(y0-m*w),x2:P.X(a+w),y2:P.Y(y0+m*w),stroke:C.a,'stroke-width':1.6,'stroke-dasharray':'5 4'},P.s);
    E('circle',{cx:P.X(a),cy:P.Y(y0),r:5,fill:C.k},P.s);
    var dev=Math.max(Math.abs(F.f(a+w)-y0-m*w),Math.abs(F.f(a-w)-y0+m*w))/(2*hy);
    ou.innerHTML='<p>倍率 ×'+nf(z,1)+'：蓝色曲线与橙色虚线（直线）之间的最大差距占画面高度的 <b>'+nf(100*dev,2)+'%</b></p><p class="'+(dev<0.01?'g':'a')+'">'+(dev<0.01?'曲线几乎是直线。这条直线的斜率为 '+nf(m,4)+'就是该处的瞬时斜率。':'再放大看看。曲线会越来越显得笔直。')+'</p>';}
  draw();
};

/* ⑦ 미분 공식 카드 + 숫자로 확인 */
var DF=[['xn','x³','3x²',function(x){return x*x*x;},function(x){return 3*x*x;}],['c','5（常数）','0',function(){return 5;},function(){return 0;}],
  ['sin','sin x','cos x',Math.sin,Math.cos],['cos','cos x','−sin x',Math.cos,function(x){return -Math.sin(x);}],
  ['exp','eˣ','eˣ',Math.exp,Math.exp],['ln','ln x','1/x',Math.log,function(x){return 1/x;}],['lin','3x + 1','3',function(x){return 3*x+1;},function(){return 3;}]];
W.dcards=function(el,o){
  var k=0,x0=o.x0||0.5;var c=ctrl(el);radio(c,'函数：',DF.map(function(d,i){return [i,d[1]];}),0,function(v){k=v;draw();});
  var c2=ctrl(el);slider(c2,'待检查的位置 x',0.1,2,0.1,x0,function(v){x0=v;draw();return nf(v,2);});var ou=out(el);
  function draw(){var d=DF[k],h=1e-5,num=(d[3](x0+h)-d[3](x0-h))/(2*h),fm=d[4](x0);
    ou.innerHTML='<div class="tw"><table class="tb"><tbody><tr><th>函数 f(x)</th><td><b>'+d[1]+'</b></td></tr><tr><th>用公式求得的导数 f′(x)</th><td><b>'+d[2]+'</b> → x = '+nf(x0,2)+'在 '+nf(fm,5)+'</td></tr><tr><th>数值测得的斜率 (h = 0.00001)</th><td>'+nf(num,5)+'</td></tr></tbody></table></div><p class="g">公式与数值测得的斜率相同。公式就是提前完成「每次缩小h去测量」这件事的结果表。</p>';}
  draw();
};
DUELS.dcards=function(){var x=0,h=1e-6,s=(Math.sin(x+h)-Math.sin(x-h))/(2*h);return {fly:true,robo:false,report:'用数值测量 sin x 在 x = 0 处的斜率为 '+nf(s,6)+', 公式 cos 0 = 1。算盘机器人「sin x的导数是sin x」的答案是错的（那是eˣ的性质）。'};};
})();

/* 위젯 모음 2: 2~4부 (접선 근사 · 로피탈 걸음 · ∞/∞ · 변신 · 오용 · 컴퓨터와 AI · 종합) */
(function(){
'use strict';
var U=window.WU,C=window.WC,E=U.E,H=U.H,svg=U.svg,ctrl=U.ctrl,btn=U.btn,radio=U.radio,slider=U.slider,out=U.out,tx=U.tx,plot=U.plot,nf=U.nf;

/* ① 접선 근사: f(x) ≈ f(a) + f′(a)(x − a) */
W.tangent=function(el,o){
  var F={f:Math.sin,d:Math.cos,t:'sin x'},a=0,x=0.5;
  var g=H('div',null,null,el),ou=out(el);
  var c=ctrl(el);slider(c,'x（距a = 0有多远）',0.01,1.5,0.01,x,function(v){x=v;draw();return nf(v,2);});
  function draw(){g.innerHTML='';var P=plot(g,{w:620,h:280,xr:[-0.5,1.6],yr:[-0.5,1.6],fns:[{f:F.f,col:C.b,w:3},{f:function(t){return F.f(a)+F.d(a)*(t-a);},col:C.a,dash:'6 4'}],label:'sin x 与切线 y = x'});
    var y=F.f(x),l=F.f(a)+F.d(a)*(x-a);E('line',{x1:P.X(x),y1:P.Y(y),x2:P.X(x),y2:P.Y(l),stroke:C.r,'stroke-width':3},P.s);
    tx(P.s,P.p+8,P.p+18,'蓝色：y = sin x     橙色虚线：切线 y = x（在 0 处的斜率 cos 0 = 1）',{'font-size':12});
    ou.innerHTML='<p>x = '+nf(x,2)+'：真实值 sin x = <b>'+nf(y,5)+'</b>，直线近似 = <b>'+nf(l,5)+'</b>，差值（红线）= '+nf(l-y,5)+' (x的'+nf(100*(l-y)/x,2)+'%)</p><p class="'+(x<0.2?'g':'a')+'">'+(x<0.2?'越接近a，直线近似与真实值就越接近。这就是切线近似（一阶近似）。':'把x缩向0。差值会比x减小得快得多。')+'</p>';}
  draw();
};

/* ② 두 함수가 같은 점에서 0일 때: 값의 비 ≈ 기울기의 비 (원자료 그림의 확대경) */
var TW={
  ex:{t:'f = sin x,  g = eˣ − 1',f:Math.sin,g:function(x){return Math.exp(x)-1;},fd:Math.cos,gd:Math.exp,a:0},
  q:{t:'f = x² − 4,  g = x − 2',f:function(x){return x*x-4;},g:function(x){return x-2;},fd:function(x){return 2*x;},gd:function(){return 1;},a:2},
  run:{t:'f = 上方选手 3t + t²，g = 下方选手 2t',f:function(t){return 3*t+t*t;},g:function(t){return 2*t;},fd:function(t){return 3+2*t;},gd:function(){return 2;},a:0}
};
W.twoline=function(el,o){
  var k=o.pick||'ex',z=1;var c0=ctrl(el);radio(c0,'两个函数：',(o.keys||['ex','q']).map(function(q){return [q,TW[q].t];}),k,function(v){k=v;draw();});
  var g=H('div',null,null,el),ou=out(el);var c=ctrl(el);slider(c,'放大倍数',0,3,0.1,0,function(v){z=Math.pow(10,v);draw();return '×'+nf(z,1);});
  function draw(){var T=TW[k],a=T.a,w=1.2/z,h=w*Math.max(T.fd(a),T.gd(a))*1.3;g.innerHTML='';
    var P=plot(g,{w:620,h:300,xr:[a-w,a+w],yr:[-h,h],fns:[{f:T.f,col:C.g,w:3},{f:T.g,col:C.r,w:3}],label:'两个函数与放大'});
    var x=a+w*0.6,fv=T.f(x),gv=T.g(x);E('line',{x1:P.X(x),y1:P.Y(0),x2:P.X(x),y2:P.Y(fv),stroke:C.g,'stroke-width':5,opacity:.5},P.s);E('line',{x1:P.X(x)+6,y1:P.Y(0),x2:P.X(x)+6,y2:P.Y(gv),stroke:C.r,'stroke-width':5,opacity:.5},P.s);
    E('circle',{cx:P.X(a),cy:P.Y(0),r:5,fill:C.k},P.s);tx(P.s,P.p+8,P.p+18,'绿色 = f，红色 = g。竖线 = 右侧点处 f 值与 g 值',{'font-size':12});
    ou.innerHTML='<p>右侧点 x = '+nf(x,5)+'在 f ÷ g = '+nf(fv,5)+' ÷ '+nf(gv,5)+' = <b>'+nf(fv/gv,5)+'</b></p><p>a = '+a+'处的斜率之比 f′(a) ÷ g′(a) = '+nf(T.fd(a),4)+' ÷ '+nf(T.gd(a),4)+' = <b>'+nf(T.fd(a)/T.gd(a),5)+'</b></p><p class="'+(z>20?'g':'a')+'">'+(z>20?'放大后两条曲线看起来都像直线，数值之比与斜率之比几乎相同。':'提高倍率看看。两条曲线会逐渐变得像直线，两个比值也会越来越接近。')+'</p>';}
  draw();
};
DUELS.twoline=function(){var x=1e-3,r=Math.sin(x)/(Math.exp(x)-1);return {fly:true,robo:false,report:'在 x = 0.001 处 sin x ÷ (eˣ − 1) = '+nf(r,5)+'. 斜率之比 cos 0 ÷ e⁰ = 1，与此非常接近。「0 ÷ 0所以为0」的答案是错误的。'};};

/* ③ 로피탈 걸음 엔진: 매 걸음마다 「대입」 → 0/0(∞/∞)이면 「위아래 따로 미분」, 아니면 「멈추고 답」 */
var LH={
  q4:{t:'(x² − 4)/(x − 2), x → 2',s:[{e:'(x² − 4) / (x − 2)',v:'0 / 0',d:1,dn:'(x² − 4)′ = 2x',dd:'(x − 2)′ = 1'},{e:'2x / 1',v:'4 / 1 = 4',ans:'4'}],qbad:'若用商的导数，会得到 ((2x)(x − 2) − (x² − 4)·1)/(x − 2)²，又变成0/0，只是式子更复杂了。'},
  ex1:{t:'(eˣ − 1)/x, x → 0',s:[{e:'(eˣ − 1) / x',v:'0 / 0',d:1,dn:'(eˣ − 1)′ = eˣ',dd:'(x)′ = 1'},{e:'eˣ / 1',v:'1 / 1 = 1',ans:'1'}]},
  sinc:{t:'sin x / x，x → 0（计算练习）',s:[{e:'sin x / x',v:'0 / 0',d:1,dn:'(sin x)′ = cos x',dd:'(x)′ = 1'},{e:'cos x / 1',v:'1 / 1 = 1',ans:'1'}],note:'计算没有问题。但在证明「sin x 的导数是 cos x」时，我们已经用到了这个极限。若是证明题，请参考第10章的循环论证。'},
  cos2:{t:'(1 − cos x)/x², x → 0',s:[{e:'(1 − cos x) / x²',v:'0 / 0',d:1,dn:'(1 − cos x)′ = 0 − (−sin x) = sin x',dd:'(x²)′ = 2x'},{e:'sin x / (2x)',v:'0 / 0',d:1,dn:'(sin x)′ = cos x',dd:'(2x)′ = 2'},{e:'cos x / 2',v:'1 / 2',ans:'1/2'}]},
  ex2:{t:'(eˣ − 1 − x)/x², x → 0',s:[{e:'(eˣ − 1 − x) / x²',v:'0 / 0',d:1,dn:'(eˣ − 1 − x)′ = eˣ − 1',dd:'(x²)′ = 2x'},{e:'(eˣ − 1) / (2x)',v:'0 / 0',d:1,dn:'(eˣ − 1)′ = eˣ',dd:'(2x)′ = 2'},{e:'eˣ / 2',v:'1 / 2',ans:'1/2'}]},
  exq:{t:'(eˣ − 1)/(x² + x), x → 0',s:[{e:'(eˣ − 1) / (x² + x)',v:'0 / 0',d:1,dn:'(eˣ − 1)′ = eˣ',dd:'(x² + x)′ = 2x + 1'},{e:'eˣ / (2x + 1)',v:'1 / 1 = 1',ans:'1',bad:'eˣ / 2 → 1/2（错误）。它不是0/0却又求了一次导。'}]},
  meme:{t:'(1 − x¹⁰⁰)/(1 − x²), x → 1',s:[{e:'(1 − x¹⁰⁰) / (1 − x²)',v:'0 / 0',d:1,dn:'(1 − x¹⁰⁰)′ = −100x⁹⁹',dd:'(1 − x²)′ = −2x'},{e:'(−100x⁹⁹) / (−2x)',v:'−100 / −2 = 50',ans:'50'}],note:'不用洛必达，将 1 − x¹⁰⁰ = (1 − x²)(1 + x² + x⁴ + … + x⁹⁸) 约分，得到50个1 → 50。答案相同。'},
  lin:{t:'(x + 1)/(x + 2), x → 0',s:[{e:'(x + 1) / (x + 2)',v:'1 / 2',ans:'1/2',bad:'1 / 1 → 1 (오답). 처음부터 0/0이 아니었어요.'}]},
  notf:{t:'(x² + 1)/(x + 1), x → 1',s:[{e:'(x² + 1) / (x + 1)',v:'2 / 2 = 1',ans:'1',bad:'2x / 1 → 2（错误）。它一开始就不是0/0。'}]},
  lnx:{t:'ln x / x, x → ∞',s:[{e:'ln x / x',v:'∞ / ∞',d:1,dn:'(ln x)′ = 1/x',dd:'(x)′ = 1'},{e:'(1/x) / 1',v:'0 / 1 = 0',ans:'0'}]},
  x2e:{t:'x² / eˣ, x → ∞',s:[{e:'x² / eˣ',v:'∞ / ∞',d:1,dn:'(x²)′ = 2x',dd:'(eˣ)′ = eˣ'},{e:'2x / eˣ',v:'∞ / ∞',d:1,dn:'(2x)′ = 2',dd:'(eˣ)′ = eˣ'},{e:'2 / eˣ',v:'2 / ∞ → 0',ans:'0'}]},
  loop:{t:'x / √(x² + 1), x → ∞',s:[{e:'x / √(x² + 1)',v:'∞ / ∞',d:1,dn:'(x)′ = 1',dd:'(√(x² + 1))′ = x/√(x² + 1) → 整理后得 √(x² + 1)/x'},{e:'√(x² + 1) / x',v:'∞ / ∞',d:1,dn:'(√(x² + 1))′ = x/√(x² + 1)',dd:'(x)′ = 1 → 整理后得 x/√(x² + 1)'},{e:'x / √(x² + 1)',v:'∞ / ∞（与最初相同的式子！）',d:1,loop:1}]}
};
W.lh=function(el,o){
  var ks=o.keys||['q4'],k=ks[0],i,log,done,c0;
  if(ks.length>1){c0=ctrl(el);radio(c0,'题目：',ks.map(function(q){return [q,LH[q].t];}),k,function(v){k=v;reset();});}
  var box=H('div','lhbox',null,el),c=ctrl(el),ou=out(el);
  var bS=btn(c,'① 先试代入',function(){act('s');}),bD=btn(c,'② 上下分别求导',function(){act('d');}),bA=btn(c,'③ 停止并写出答案',function(){act('a');}),bR=btn(c,'从头开始',function(){reset();});
  var subbed;
  function reset(){i=0;log=[];done=false;subbed=false;render('先试着代入。洛必达法则只在0/0或∞/∞时使用。','');}
  function render(msg,cls){var P=LH[k],h='<ol class="lhsteps">';
    for(var j=0;j<=Math.min(i,P.s.length-1);j++){var st=P.s[j],last=j===i;h+='<li'+(last?' class="now"':'')+'><b>'+st.e+'</b>'+((j<i||(last&&subbed))?' <span class="note">→ 代入: '+st.v+'</span>':'')+'</li>';}
    h+='</ol>'+log.map(function(l){return '<p class="'+l[1]+'">'+l[0]+'</p>';}).join('');box.innerHTML=h;ou.innerHTML='<p class="'+(cls||'')+'">'+msg+'</p>';}
  function act(a){if(done){render('已完成。请选择其他题目或点击「从头开始」。','');return;}var P=LH[k],st=P.s[i];
    if(a==='s'){subbed=true;render(st.d?'代入结果 '+st.v+' — 这是不定型。接下来做什么？':'代入结果 '+st.v+' — 得到了普通数值。接下来做什么？',st.d?'a':'g');return;}
    if(!subbed){render('先做 ① 试代入！不检查形式就求导，是最常见的错误。','r');return;}
    if(a==='d'){if(st.d){if(st.loop){log.push(['式子又变回了最初的样子。无限循环！用洛必达无法得到答案。将分子分母同除以x，得 x/√(x² + 1) = 1/√(1 + 1/x²) → <b>1</b>。','a']);done=true;render('这并不是洛必达法则错了，而是在告诉你「走这条路无法到达」。','a');return;}
        i++;subbed=false;log.push([(i)+'次求导 — 上（分子）：<b>'+(st.dn||'')+'</b> · 下方（分母）：<b>'+(st.dd||'')+'</b> <span class="note">（第03章公式卡）</span>','']);render('出现了新的式子。再次从 ① 代入开始！','');}
      else{log.push(['🚫 '+(st.bad||'不是0/0却去求导，会得到错误的答案。'),'r']);render('代入结果已经是普通数值。这里不能求导。请点击③看看。','r');}return;}
    if(a==='a'){if(st.d){render('尚未 '+st.v+' 型，无法给出答案。','r');return;}done=true;log.push(['答案：<b>'+st.ans+'</b>'+(P.note?' — '+P.note:''),'g']);render('回答正确。您遵循了「代入 → 检查形式 → 仅在需要时求导」的顺序。'+(P.qbad?' 参考: '+P.qbad:''),'g');}}
  reset();
};
window.LHDATA=LH;
DUELS.lh5=function(){var x=1e-4;return {fly:true,robo:false,report:'在 x = 1.9999 处 (x² − 4)/(x − 2) = '+nf(((2-x)*(2-x)-4)/(-x),5)+'. 与洛必达的答案2x/1 → 4一致。若用商的导数((f/g)′)求解，又会得到0/0而无法给出答案。两者是不同的规则。'};};
DUELS.rep=function(){var x=1e-3,v=(1-Math.cos(x))/(x*x);return {fly:true,robo:false,report:'在 x = 0.001 处 (1 − cos x)/x² = '+nf(v,6)+'. 与两次求导的答案1/2一致。如果只求一次导就说「把0代入sin x/(2x)得0」，那就错了——那仍然是0/0。'};};
DUELS.notform=function(){var v=(1*1+1)/(1+1);return {fly:true,robo:false,report:'直接代入 x = 1 得 (1 + 1)/(1 + 1) = '+v+'. 求导得到的2是错误的答案，因为它本来就不是0/0。'};};

/* ④ 자라는 속도 경주: 분자·분모가 함께 ∞ */
var GR={ln:['ln x',Math.log],x:['x',function(x){return x;}],x2:['x²',function(x){return x*x;}],x5:['x⁵',function(x){return Math.pow(x,5);}],ex:['eˣ',Math.exp]};
W.growth=function(el,o){
  var a=o.a||'x2',b=o.b||'ex',X=o.X||10;
  var c=ctrl(el);radio(c,'上方（分子）：',Object.keys(GR).map(function(q){return [q,GR[q][0]];}),a,function(v){a=v;draw();});
  var c2=ctrl(el);radio(c2,'下方（分母）：',Object.keys(GR).map(function(q){return [q,GR[q][0]];}),b,function(v){b=v;draw();});
  var tb=H('div','tw',null,el),ou=out(el);var c3=ctrl(el);slider(c3,'x 大小',1,3,0.05,Math.log10(X),function(v){X=Math.pow(10,v);draw();return nf(X,0);});
  function draw(){var A=GR[a],B=GR[b],rows='';[10,50,100,X].forEach(function(x,i){var va=A[1](x),vb=B[1](x);rows+='<tr'+(i===3?' style="font-weight:700"':'')+'><td>'+nf(x,0)+'</td><td>'+nf(va,3)+'</td><td>'+nf(vb,3)+'</td><td>'+nf(va/vb,6)+'</td></tr>';});
    tb.innerHTML='<table class="tb"><thead><tr><th>x</th><th>'+A[0]+'</th><th>'+B[0]+'</th><th>比 '+A[0]+' ÷ '+B[0]+'</th></tr></thead><tbody>'+rows+'</tbody></table>';
    var rank={ln:0,x:1,x2:2,x5:3,ex:4},ra=rank[a],rb=rank[b];
    ou.innerHTML='<p class="g">'+(ra<rb?'下方增长得快得多 → 比值趋于 <b>0</b>':ra>rb?'上方增长得快得多 → 比值趋向 <b>∞</b>':'式子相同，比值为1')+'. 增长速度顺序：ln x &lt; x &lt; x² &lt; x⁵ &lt; eˣ</p>'+(a==='x5'&&b==='ex'?'<p class="a">x较小时看起来像x⁵占优。把x一直增大看看。最终eˣ获胜。</p>':'');}
  draw();
};
DUELS.growth=function(){var x=50,v=Math.pow(x,5)/Math.exp(x);return {fly:true,robo:false,report:'在 x = 10 处 x⁵/eˣ = '+nf(Math.pow(10,5)/Math.exp(10),2)+'很大，但若 x = 50，则 '+nf(v,3)+', 当x = 100时 '+nf(Math.pow(100,5)/Math.exp(100),2)+'. 连续使用五次洛必达得到120/eˣ → 0。最终指数函数获胜。'};};

/* ⑤ 줄다리기 0 · ∞ : x ln x */
W.tug=function(el,o){
  var x=0.1,g=H('div',null,null,el),ou=out(el);var c=ctrl(el);slider(c,'x（距0有多近）',-6,0,0.1,-1,function(v){x=Math.pow(10,v);draw();return nf(x,6);});
  function draw(){g.innerHTML='';var P=plot(g,{w:620,h:260,xr:[0,1.1],yr:[-0.45,0.15],fns:[{f:function(t){return t>0?t*Math.log(t):NaN;},col:C.b,w:3}],label:'x ln x 图像'});
    var xs=Math.max(x,0.002);E('circle',{cx:P.X(xs),cy:P.Y(xs*Math.log(xs)),r:6,fill:C.r},P.s);E('circle',{cx:P.X(0),cy:P.Y(0),r:6,fill:'#fff',stroke:C.g,'stroke-width':3},P.s);
    ou.innerHTML='<div class="tw"><table class="tb"><tbody><tr><th>x（被拉向0）</th><td>'+nf(x,7)+'</td></tr><tr><th>ln x（被拉向−∞）</th><td>'+nf(Math.log(x),4)+'</td></tr><tr><th>乘积 x · ln x</th><td><b>'+nf(x*Math.log(x),7)+'</b></td></tr></tbody></table></div><p class="g">拔河比赛中x获胜。乘积趋于0。若要用洛必达来看，可改写为 ln x ÷ (1/x)（∞/∞），则 (1/x) ÷ (−1/x²) = −x → 0。</p>';}
  draw();
};

/* ⑥ 복리: (1 + 1/n)ⁿ → e */
W.compound=function(el,o){
  var n=o.n||12,s=svg(el,620,180,'随复利次数变化的一年后金额棒'),ou=out(el);
  var c=ctrl(el);slider(c,'一年内分次计息的次数 n',0,6,0.05,Math.log10(n),function(v){n=Math.round(Math.pow(10,v));draw();return n.toLocaleString('ko-KR')+'次';});
  function draw(){s.innerHTML='';var v=Math.pow(1+1/n,n),M=2.9,cases=[[1,'1次'],[12,'每月'],[365,'每天'],[n,'当前 n']];
    cases.forEach(function(cs,i){var val=Math.pow(1+1/cs[0],cs[0]),y=14+i*38;tx(s,6,y+16,cs[1],{'font-size':12});E('rect',{x:70,y:y,width:500*val/M,height:24,rx:4,fill:i===3?C.b:C.mu,opacity:i===3?.85:.45},s);tx(s,76+500*val/M,y+16,nf(val,6)+'倍',{'font-size':12,fill:i===3?C.b:C.k});});
    E('line',{x1:70+500*Math.E/M,y1:6,x2:70+500*Math.E/M,y2:166,stroke:C.g,'stroke-width':2,'stroke-dasharray':'5 4'},s);tx(s,70+500*Math.E/M-80,176,'e = 2.71828…（无法超越的上限）',{'font-size':11,fill:C.g});
    ou.innerHTML='<p>年利率100%，分n次计息，一年后本金的 (1 + 1/n)ⁿ = <b>'+nf(v,7)+'倍</b>。与e的差距 '+nf(Math.E-v,7)+'</p><p class="'+(n>=1000?'g':'a')+'">无论n增至多大，都无法超过e。对接近1的数(1 + 1/n)不断求幂的「1^∞」型，答案是e。</p>';}
  draw();
};
DUELS.comp=function(){var v=Math.pow(1+1/1e6,1e6);return {fly:true,robo:false,report:'若 n = 1,000,000，则 (1 + 1/n)ⁿ = '+nf(v,6)+'. 「无论乘多少次1都是1」是错误的。这是一场比赛，不断连乘略大于1的数，答案是e = 2.71828…。'};};

/* ⑦ 미분한 비가 흔들릴 때: (x + sin x)/x 와 1 + cos x */
W.osc=function(el,o){
  var R=o.R||60,g=H('div',null,null,el),ou=out(el);var c=ctrl(el);slider(c,'x 范围终点',20,200,5,R,function(v){R=v;draw();return nf(v,0);});
  function draw(){g.innerHTML='';plot(g,{w:620,h:280,xr:[1,R],yr:[-0.2,2.2],n:900,fns:[{f:function(x){return 1+Math.cos(x);},col:C.r,w:1.6},{f:function(x){return (x+Math.sin(x))/x;},col:C.b,w:3}],label:'原始比值与求导后的比值'});
    ou.innerHTML='<p><span style="color:var(--info)">蓝色</span>: 原比值 (x + sin x)/x → x = '+R+'在 '+nf((R+Math.sin(R))/R,5)+' (收敛到1)</p><p><span style="color:#c9302c">红色</span>: 求导之比 (1 + cos x)/1 → 在0与2之间无休止地来回摆动</p><p class="a">如果求导之比没有极限，洛必达法则就无法给出任何结论。这并不意味着「原本的极限也不存在」——在这个例子中，原本的极限明明好好地存在，为1。</p>';}
  draw();
};
DUELS.osc=function(){var x=1000;return {fly:true,robo:false,report:'在 x = 1000 处原比值 = '+nf((x+Math.sin(x))/x,5)+'. x越大越趋近于1。求导之比1 + cos x虽然振荡，但若由此得出「原极限也不存在」的结论，那是错误的。'};};

/* ⑧ 슈톨츠 반례: g′가 끝없이 0이 되는 함정 */
W.stolz=function(el,o){
  var R=o.R||40,g=H('div',null,null,el),ou=out(el);var c=ctrl(el);slider(c,'x 范围终点',15,120,5,R,function(v){R=v;draw();return nf(v,0);});
  function f(x){return x+Math.sin(x)*Math.cos(x);}function gg(x){return Math.exp(Math.sin(x))*f(x);}
  function fd(x){return 2*Math.cos(x)*Math.cos(x);}function gd(x){return Math.exp(Math.sin(x))*Math.cos(x)*(f(x)+2*Math.cos(x));}
  function draw(){g.innerHTML='';plot(g,{w:620,h:280,xr:[1,R],yr:[-0.6,3],n:1200,fns:[{f:function(x){return f(x)/gg(x);},col:C.b,w:3},{f:function(x){var d=gd(x);return Math.abs(d)<1e-9?NaN:fd(x)/d;},col:C.r,w:1.6}],label:'施托尔茨反例'});
    ou.innerHTML='<p><span style="color:var(--info)">蓝色</span>: 原比值 f/g = e^(−sin x) → 在0.37与2.72之间不断来回（无极限）</p><p><span style="color:#c9302c">红色</span>: 求导之比 f′/g′ → 越来越贴近0</p><p class="a">求导之比趋于0，但原比值却没有极限！罪魁祸首是 g′(x) = 0 的点无穷多（即cos x = 0处）。所以条件「g′(x) ≠ 0」是必不可少的。</p>';}
  draw();
};

/* ⑨ 컴퓨터의 0/0: 자릿수 잃기 */
W.float=function(el,o){
  var k=o.k||4,ou=out(el);var c=ctrl(el);slider(c,'x = 10 的 −k 次方，k',1,9,1,k,function(v){k=v;draw();return 'x = 10^−'+v;});
  var tb=H('div','tw',null,el);
  function draw(){var rows='';for(var j=1;j<=9;j++){var x=Math.pow(10,-j),naive=(1-Math.cos(x))/(x*x),s=Math.sin(x/2),safe=2*s*s/(x*x);
      rows+='<tr'+(j===k?' style="font-weight:700;background:var(--info-soft)"':'')+'><td>10^−'+j+'</td><td'+(Math.abs(naive-0.5)>1e-6?' style="color:#c9302c"':'')+'>'+nf(naive,9)+'</td><td>'+nf(safe,9)+'</td></tr>';}
    tb.innerHTML='<table class="tb"><thead><tr><th>x</th><th>直接计算 (1 − cos x)/x²</th><th>改写后的式子 2 sin²(x/2)/x²</th></tr></thead><tbody>'+rows+'</tbody></table>';
    var x=Math.pow(10,-k),cx=Math.cos(x);ou.innerHTML='<p>x = 10^−'+k+'时，计算机中 cos x = '+cx.toPrecision(17)+' → 1 − cos x = '+nf(1-cx,3)+'</p><p class="'+(k>=7?'r':'g')+'">'+(k>=8?'cos x与1无法区分，导致 1 − cos x 变成了0。真正的答案是0.5，但计算机却给出了0！':k>=6?'有效数字减少，误差开始变大（红色文字）。':'目前仍接近0.5。')+'</p><p>像右侧一列那样把同一个式子改写而不做减法，就能一直保持0.5。数学中的极限与计算机计算可能不同。</p>';}
  draw();
};
DUELS.float=function(){var x=1e-8,v=(1-Math.cos(x))/(x*x);return {fly:true,robo:false,report:'用计算机代入 x = 10^−8，则 (1 − cos x)/x² = '+nf(v,3)+'. 但真正的极限是0.5。「x越小越精确」在计算机中可能是错的。'};};

/* ⑩ AI 채점표: 0 · log 0 */
W.entropy=function(el,o){
  var rule='lim',p=0;var c=ctrl(el);radio(c,'0 · log 0 处理：',[['nan','直接计算（NaN）'],['lim','极限值取0'],['eps','加上极小的数 ε']],rule,function(v){rule=v;draw();});
  var c2=ctrl(el);slider(c2,'模型给「猫」的概率 p',0,1,0.01,p,function(v){p=v;draw();return nf(v,2);});var ou=out(el);
  function term(q,y){if(y===0)return 0;if(q===0){if(rule==='nan')return NaN;if(rule==='eps')return -y*Math.log(q+1e-7);return Infinity;}return -y*Math.log(q);}
  function plogp(q){if(q===0)return rule==='nan'?NaN:rule==='eps'?(q*Math.log(q+1e-7)):0;return q*Math.log(q);}
  function draw(){var dist=[p,1-p],H0=-(plogp(dist[0])+plogp(dist[1]));var L=term(1-p,1);
    ou.innerHTML='<div class="tw"><table class="tb"><tbody><tr><th>模型的预测</th><td>猫 '+nf(p,2)+' · 小狗 '+nf(1-p,2)+' (正确答案是小狗)</td></tr><tr><th>预测的熵 −Σ p log p</th><td><b>'+nf(H0,5)+'</b></td></tr><tr><th>交叉熵损失 −log(小狗概率)</th><td><b>'+nf(L,5)+'</b></td></tr></tbody></table></div>'+
      (p===0||p===1?'<p class="'+(rule==='nan'?'r':'g')+'">'+(rule==='nan'?'出现概率 0 后，计算 0 · log 0 = 0 · (−∞) 产生了 NaN 并扩散，这会导致学习停止。':rule==='lim'?'依据极限 x · ln x → 0，约定 0 · log 0 = 0。熵能够正确计算出来。':'加上ε避开了NaN。代价是会混入极小的误差。')+'</p>':'<p>把p一直推向0或1看看。一旦出现概率0，就会出问题。</p>');}
  draw();
};

/* ⑪ 기말 쪽지시험 (여러 문항, 점수) */
W.exam=function(el,o){var qs=o.qs||[],ans={},box=H('div',null,null,el),ou=out(el);
  qs.forEach(function(q,i){var d=H('div','item',null,box);H('p','qq','Q'+(i+1)+'. '+q[0],d);var g=H('div','opts',null,d),fb=H('div','fb',null,d);
    q[1].forEach(function(t,j){var b=btn(g,t,function(){[].forEach.call(g.children,function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});ans[i]=j;fb.innerHTML=j===q[2]?'<b style="color:var(--gfp)">答对了。</b> '+q[3]:'<b style="color:var(--eye)">要再看一遍吗？</b> '+q[3];score();},false);});});
  function score(){var n=0,m=0;qs.forEach(function(q,i){if(ans[i]!=null){m++;if(ans[i]===q[2])n++;}});ou.innerHTML='<p>已解题目 '+m+' / '+qs.length+', 答对的题目 <b>'+n+'</b>'+(m===qs.length?(n>=Math.ceil(qs.length*0.7)?' — <span class="g">通过毕业答辩资格！</span>':' — <span class="a">未达到70%。请返回错题章节重新复习后再来。成绩不会被保存。</span>'):'')+'</p>';}
  score();};
DUELS.final=function(){return {fly:true,robo:false,report:'(x² + 1)/(x + 1)在x = 1处代入得 2/2 = 1；(x + sin x)/x 的求导之比会振荡；在证明中使用 sin x/x 则会形成循环论证。「无条件使用洛必达」三题全部做错了。判定顺序：①先代入。'};};
})();

