/* 위젯 모음 1: 공용 도우미 + 1부 (극한 · 0/0 · 기울기와 미분) */
var W={},DUELS={};
(function(){
'use strict';
var NS='http://www.w3.org/2000/svg';
function E(tag,at,par){var e=document.createElementNS(NS,tag);for(var k in at)e.setAttribute(k,at[k]);if(par)par.appendChild(e);return e;}
function H(tag,cls,html,par){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;if(par)par.appendChild(e);return e;}
function svg(el,w,h,label){var s=E('svg',{viewBox:'0 0 '+w+' '+h,width:'100%',role:'img','aria-label':label||'Hình minh họa'});s.style.maxWidth=w+'px';el.appendChild(s);return s;}
function ctrl(el){return H('div','ctrl',null,el);}
function btn(par,label,on,pressed){var b=H('button','bt',label,par);b.type='button';if(pressed!=null)b.setAttribute('aria-pressed',pressed?'true':'false');b.onclick=function(){on(b);};return b;}
function radio(par,label,opts,cur,on){if(label)H('span','glabel',label,par);var bs=opts.map(function(o){return btn(par,o[1],function(b){bs.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});on(o[0]);},o[0]===cur);});return bs;}
function slider(par,label,min,max,step,val,on){H('span','glabel',label,par);var r=H('input',null,null,par);r.type='range';r.min=min;r.max=max;r.step=step;r.value=val;r.setAttribute('aria-label',label);var v=H('span','val','',par);function u(){v.textContent=on(+r.value)||'';}r.oninput=u;Promise.resolve().then(u);return r;}
function out(el){var o=H('div','insight',null,el);o.setAttribute('aria-live','polite');return o;}
function tx(s,x,y,t,at){var e=E('text',Object.assign({x:x,y:y,'font-size':13,fill:'#16212b','font-family':'inherit'},at||{}),s);e.textContent=t;return e;}
var C={g:'#13733a',m:'#9b3fb5',r:'#c9302c',a:'#a35c00',b:'#1e55c8',k:'#16212b',mu:'#5b6874',rule:'#d5dbe2',acc:'#2f6f8f'};
window.WC=C;

/* 숫자 보기 좋게 */
function nf(v,d){if(v===Infinity)return '∞';if(v===-Infinity)return '−∞';if(v!==v)return 'NaN (không phải số)';d=d==null?5:d;var a=Math.abs(v);
  if(a!==0&&(a<1e-4||a>=1e7))return v.toExponential(2).replace('e','×10^').replace('+','');return (+v.toFixed(d)).toString().replace('-','−');}
window.NF=nf;

/* 좌표평면 그리기: cfg={w,h,xr,yr,fns:[{f,col,w,dash}],label} → {s,X,Y,inX,inY} */
function plot(el,cfg){
  var w=cfg.w||620,h=cfg.h||300,p=36,s=svg(el,w,h,cfg.label||'Đồ thị');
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
  xx:{t:'xˣ (x mũ x)',a:0,f:function(x){return x>0?Math.pow(x,x):NaN;},lim:1,yr:[0,1.2],xr:[0,1.5],side:'right'},
  notf:{t:'(x² + 1) / (x + 1)',a:1,f:function(x){return (x*x+1)/(x+1);},lim:1,yr:[0,2],xr:[0,2]}
};
window.FN=FN;

/* ① 1/n 수열: 0에 가까워지지만 0이 되지 않음 */
W.seq=function(el,o){
  var s=svg(el,640,130,'Các điểm 1/n trên trục số'),ou=out(el),N=o.N||5;
  var c=ctrl(el);slider(c,'n (đến lần thứ mấy)',1,6,0.25,Math.log10(N),function(v){N=Math.round(Math.pow(10,v));draw();return N.toLocaleString('ko-KR');});
  function X(v){return 40+v*560;}
  function draw(){s.innerHTML='';E('line',{x1:30,y1:70,x2:620,y2:70,stroke:C.mu,'stroke-width':2},s);
    [0,0.5,1].forEach(function(v){E('line',{x1:X(v),y1:62,x2:X(v),y2:78,stroke:C.mu},s);tx(s,X(v)-6,100,String(v));});
    var shown=Math.min(N,60);for(var k=1;k<=shown;k++)E('circle',{cx:X(1/k),cy:70,r:k===shown?6:3.5,fill:k===shown?C.r:C.b,opacity:k===shown?1:.55},s);
    if(N>60)E('circle',{cx:X(1/N),cy:70,r:6,fill:C.r},s);
    E('circle',{cx:X(0),cy:70,r:7,fill:'#fff',stroke:C.g,'stroke-width':3},s);tx(s,X(0)-8,48,'0 (điểm đến dự kiến)',{fill:C.g,'font-size':12,'font-weight':700});
    ou.innerHTML='<p>n = <b>'+N.toLocaleString('ko-KR')+'</b> khi 1/n = <b>'+nf(1/N,8)+'</b>. Khoảng cách tới 0 là '+nf(1/N,8)+'là.</p><p class="'+(N>=1000?'g':'a')+'">'+(N>=1000?'Đã rất gần 0 nhưng vẫn chưa bằng 0. «Tiến gần» và «bằng» là khác nhau.':'Hãy tăng n thêm nữa. Chấm đỏ tiến về 0.')+'</p>';}
  draw();
};
DUELS.seq=function(){var n=1000000,v=1/n;return {fly:true,robo:false,report:'Khi n = 1,000,000 thì 1/n = 0.000001. Vì lớn hơn 0 nên «đã thành 0» là sai. Nhưng giá trị giới hạn (điểm đến dự kiến) là 0.'};};

/* ② 다가가기 표: x를 a 쪽으로 10배씩 가깝게 */
W.table=function(el,o){
  var keys=o.keys||[o.fn||'q4'],key=keys[0],K=o.K||3,side=o.side||'both';
  if(keys.length>1){var c0=ctrl(el);radio(c0,'Biểu thức:',keys.map(function(k){return [k,FN[k].t];}),key,function(v){key=v;draw();});}
  var g=H('div',null,null,el),tb=H('div','tw',null,el),ou=out(el);
  var c=ctrl(el);slider(c,'Gần đến mức nào (số chữ số)',1,o.Kmax||6,1,K,function(v){K=v;draw();return '10 mũ −'+v+'đến bình phương';});
  function draw(){var F=FN[key],a=F.a;g.innerHTML='';
    var P=plot(g,{w:620,h:260,xr:F.xr,yr:F.yr,fns:[{f:F.f,col:C.b}],label:F.t+'đồ thị của'});
    if(F.lim!=null)E('circle',{cx:P.X(a),cy:P.Y(F.lim),r:6,fill:'#fff',stroke:C.r,'stroke-width':2.5},P.s);
    tx(P.s,P.p+8,P.p+18,'y = '+F.t+(F.lim!=null?'   (vòng tròn rỗng = x = '+a+'ở chỗ trống)':''),{'font-size':12,fill:C.b});
    var rows='',sd=F.side||side;
    for(var k=1;k<=K;k++){var h=Math.pow(10,-k),L=sd!=='right'?F.f(a-h):null,R=sd!=='left'?F.f(a+h):null;
      rows+='<tr><td>10^−'+k+' = '+nf(h,8)+'</td><td>'+(L==null?'—':nf(L,7))+'</td><td>'+(R==null?'—':nf(R,7))+'</td></tr>';}
    tb.innerHTML='<table class="tb"><thead><tr><th>Khoảng cách từ a</th><th>Từ bên trái (x = '+a+' − khoảng cách)</th><th>Từ bên phải (x = '+a+' + khoảng cách)</th></tr></thead><tbody>'+rows+'</tbody></table>';
    var at=F.f(a);ou.innerHTML='<p>x = '+a+'nếu thay trực tiếp: <b>'+(at!==at?'Không tính được (0/0)':nf(at))+'</b></p>'+
      (F.lim!=null?'<p class="g">Giá trị trong bảng là <b>'+nf(F.lim)+'</b> về phía đó. Vì vậy giới hạn là '+nf(F.lim)+'.</p>':'<p class="a">Từ bên trái thì '+F.L+', từ bên phải thì '+F.R+'Tiến về đó. Hai đường có điểm đến khác nhau nên giới hạn là «không có».</p>');}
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
  var ks=o.keys||['a','b','c','d','e'],k=ks[0],c=ctrl(el);radio(c,'Biểu thức:',ks.map(function(x){return [x,SUBS[x].t];}),k,function(v){k=v;draw();});
  var bx=H('div',null,null,el),ou=out(el);
  function draw(){var S=SUBS[k],kind,cls;
    if(S.inf){kind='∞/∞ — dạng không xác định (dạng chưa định trước)';cls='a';}
    else{var n=S.n(),d=S.d();if(d!==0){kind='Số bình thường '+nf(n/d)+' — Xác định! Đây là giá trị giới hạn';cls='g';}else if(n===0){kind='0/0 — dạng không xác định (dạng chưa định trước)';cls='a';}else{kind=n+'/0 — số khác 0 ÷ số tiến gần 0 → tăng vô hạn (không có giới hạn hoặc ±∞)';cls='r';}}
    bx.innerHTML='<div class="tw"><table class="tb"><tbody><tr><th>Đưa vào tử số (trên)</th><td>'+S.sn+'</td></tr><tr><th>Đưa vào mẫu số (dưới)</th><td>'+S.sd+'</td></tr></tbody></table></div>';
    ou.innerHTML='<p class="'+cls+'"><b>Phán định:</b> '+kind+'</p>'+(cls==='a'?'<p>Dạng không xác định không có nghĩa là «không có đáp số» mà là «chỉ thay thế thì chưa biết». Cần phương pháp khác (rút gọn, L\'Hôpital…).</p>':cls==='g'?'<p>Nếu thay thế được thì dừng ở đó. Không có lí do gì để dùng L\'Hôpital.</p>':'');}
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
  var c=ctrl(el);radio(c,'Cuộc đua:',ks.map(function(q){return [q,PAIRS[q].t];}),k,function(v){k=v;draw();});
  var s=svg(el,620,190,'Thanh khoảng cách còn lại của hai vận động viên'),ou=out(el);
  var c2=ctrl(el);slider(c2,'x (còn cách vạch đích 0 bao nhiêu)',-3,0,0.05,Math.log10(x),function(v){x=Math.pow(10,v);draw();return nf(x,4);});
  function draw(){var P=PAIRS[k],fv=P.f(x),gv=P.g(x),M=Math.max(Math.abs(fv),Math.abs(gv),1e-12);s.innerHTML='';
    [['Bên trên (tử số) '+P.t.split(' / ')[0],fv,C.b,40],['Vận động viên dưới (mẫu số) '+P.t.split(' / ')[1],gv,C.m,110]].forEach(function(r){
      tx(s,10,r[3]-6,r[0]+' = '+nf(r[1],6),{'font-size':12,fill:r[2],'font-weight':700});
      E('rect',{x:10,y:r[3],width:Math.max(1.5,560*Math.abs(r[1])/M),height:22,rx:4,fill:r[2],opacity:.8},s);});
    E('line',{x1:10,y1:30,x2:10,y2:150,stroke:C.g,'stroke-width':3},s);tx(s,14,172,'← Vạch đích (0). Thanh càng ngắn càng gần vạch đích. Độ dài thanh được vẽ kéo dài theo thanh dài hơn trong hai thanh',{'font-size':11,fill:C.mu});
    ou.innerHTML='<p>Tỉ số hiện tại (trên ÷ dưới) = <b>'+nf(fv/gv,6)+'</b></p><p class="g">Cả hai đều tiến về 0, nhưng tỉ số là <b>'+P.lim+'</b> tiến về. Đáp số của 0/0 được quyết định bởi «ai tiến về 0 nhanh hơn và nhanh bao nhiêu».</p>';}
  draw();
};
DUELS.race=function(){var x=1e-3;return {fly:true,robo:false,report:'Khi x = 0.001 thì x²/x = '+nf(x*x/x,6)+', x/x² = '+nf(x/(x*x),2)+', 3x/x = 3. Cùng là 0/0 nhưng đáp số lại là 0, ∞, 3. Vì vậy «0/0 = 1» là sai.'};};

/* 카드 묶음 (눌러서 펼치기) */
W.cards=function(el,o){var g=H('div','cardgrid',null,el);(o.cards||[]).forEach(function(cd){var d=H('details','card',null,g);H('summary',null,'<b>'+cd[0]+'</b>',d);H('div',null,cd[1],d);});};

/* ⑤ 평균 기울기 → 순간 기울기 (할선이 접선으로) */
var CURV={sq:{t:'y = x²',f:function(x){return x*x;},d:function(x){return 2*x;},xr:[-0.5,3],yr:[-0.5,6]},
  hill:{t:'Ngọn đồi y = 2 + sin x',f:function(x){return 2+Math.sin(x);},d:function(x){return Math.cos(x);},xr:[-0.5,4],yr:[0,4]},
  ex:{t:'y = eˣ',f:function(x){return Math.exp(x);},d:function(x){return Math.exp(x);},xr:[-1.5,2],yr:[-0.5,6]}};
W.secant=function(el,o){
  var k=o.curve||'sq',a=o.a!=null?o.a:1,h=o.h||1.5;
  var c0=ctrl(el);radio(c0,'Đường cong:',Object.keys(CURV).map(function(q){return [q,CURV[q].t];}),k,function(v){k=v;draw();});
  var g=H('div',null,null,el),ou=out(el);
  var c=ctrl(el);slider(c,'Khoảng cách h giữa hai điểm',-3,0.3,0.05,Math.log10(h),function(v){h=Math.pow(10,v);draw();return nf(h,4);});
  function draw(){var F=CURV[k];g.innerHTML='';var P=plot(g,{w:620,h:300,xr:F.xr,yr:F.yr,fns:[{f:F.f,col:C.b}],label:F.t+'và đường thẳng nối hai điểm'});
    var y1=F.f(a),y2=F.f(a+h),m=(y2-y1)/h;
    E('line',{x1:P.X(F.xr[0]),y1:P.Y(y1+m*(F.xr[0]-a)),x2:P.X(F.xr[1]),y2:P.Y(y1+m*(F.xr[1]-a)),stroke:C.r,'stroke-width':2,'stroke-dasharray':'6 4'},P.s);
    E('circle',{cx:P.X(a),cy:P.Y(y1),r:6,fill:C.k},P.s);E('circle',{cx:P.X(a+h),cy:P.Y(y2),r:6,fill:C.r},P.s);
    tx(P.s,P.X(a)-10,P.Y(y1)+22,'A',{'font-weight':700});tx(P.s,P.X(a+h)+8,P.Y(y2)-6,'B',{'font-weight':700,fill:C.r});
    ou.innerHTML='<p>Độ dốc trung bình = (chênh lệch chiều cao) ÷ (khoảng cách ngang) = ('+nf(y2,4)+' − '+nf(y1,4)+') ÷ '+nf(h,4)+' = <b>'+nf(m,5)+'</b></p><p class="'+(h<0.01?'g':'a')+'">'+(h<0.01?'h trở nên rất nhỏ nên độ dốc là <b>'+nf(F.d(a),4)+'</b> gần đó. Đây là <b>độ dốc tức thời</b> f′( của vị trí A '+a+').':'Hãy thu nhỏ h để đưa B lại gần A. Đường chấm đỏ thay đổi thế nào?')+'</p>';}
  draw();
};
DUELS.slope=function(){var a=1,h=1e-4,m=((a+h)*(a+h)-a*a)/h;return {fly:true,robo:false,report:'Với y = x² tại x = 1, h = 0.0001 thì độ dốc = '+nf(m,6)+'. Khi h tiến về 0 thì kết quả là 2. Nếu «thay h = 0 vào» thì được 0 ÷ 0 và không tính được. Vì vậy không phải thay vào, mà phải «tiến dần» tới.'};};

/* ⑥ 확대경: 확대할수록 곡선이 직선처럼 */
W.zoom=function(el,o){
  var k=o.curve||'hill',a=o.a!=null?o.a:1,z=1;
  var c0=ctrl(el);radio(c0,'Đường cong:',Object.keys(CURV).map(function(q){return [q,CURV[q].t];}),k,function(v){k=v;draw();});
  var g=H('div',null,null,el),ou=out(el);
  var c=ctrl(el);slider(c,'Tỉ lệ phóng đại',0,3,0.1,0,function(v){z=Math.pow(10,v);draw();return '×'+nf(z,1);});
  function draw(){var F=CURV[k],w=1.5/z,y0=F.f(a),m=F.d(a);g.innerHTML='';
    var hy=Math.max(Math.abs(m)*w*1.3,w*0.6);
    var P=plot(g,{w:620,h:300,xr:[a-w,a+w],yr:[y0-hy,y0+hy],fns:[{f:F.f,col:C.b,w:3}],label:'Đường cong nhìn qua kính lúp'});
    if(o.tan!==false)E('line',{x1:P.X(a-w),y1:P.Y(y0-m*w),x2:P.X(a+w),y2:P.Y(y0+m*w),stroke:C.a,'stroke-width':1.6,'stroke-dasharray':'5 4'},P.s);
    E('circle',{cx:P.X(a),cy:P.Y(y0),r:5,fill:C.k},P.s);
    var dev=Math.max(Math.abs(F.f(a+w)-y0-m*w),Math.abs(F.f(a-w)-y0+m*w))/(2*hy);
    ou.innerHTML='<p>Hệ số phóng đại ×'+nf(z,1)+': Chênh lệch lớn nhất giữa đường cong xanh và đường chấm cam (đường thẳng) bằng <b>'+nf(100*dev,2)+'%</b></p><p class="'+(dev<0.01?'g':'a')+'">'+(dev<0.01?'Đường cong gần như đường thẳng. Độ dốc của đường thẳng này '+nf(m,4)+'là độ dốc tức thời tại vị trí đó.':'Hãy phóng to hơn. Đường cong trông ngày càng thẳng.')+'</p>';}
  draw();
};

/* ⑦ 미분 공식 카드 + 숫자로 확인 */
var DF=[['xn','x³','3x²',function(x){return x*x*x;},function(x){return 3*x*x;}],['c','5 (hằng số)','0',function(){return 5;},function(){return 0;}],
  ['sin','sin x','cos x',Math.sin,Math.cos],['cos','cos x','−sin x',Math.cos,function(x){return -Math.sin(x);}],
  ['exp','eˣ','eˣ',Math.exp,Math.exp],['ln','ln x','1/x',Math.log,function(x){return 1/x;}],['lin','3x + 1','3',function(x){return 3*x+1;},function(){return 3;}]];
W.dcards=function(el,o){
  var k=0,x0=o.x0||0.5;var c=ctrl(el);radio(c,'Hàm số:',DF.map(function(d,i){return [i,d[1]];}),0,function(v){k=v;draw();});
  var c2=ctrl(el);slider(c2,'Vị trí x cần kiểm tra',0.1,2,0.1,x0,function(v){x0=v;draw();return nf(v,2);});var ou=out(el);
  function draw(){var d=DF[k],h=1e-5,num=(d[3](x0+h)-d[3](x0-h))/(2*h),fm=d[4](x0);
    ou.innerHTML='<div class="tw"><table class="tb"><tbody><tr><th>Hàm f(x)</th><td><b>'+d[1]+'</b></td></tr><tr><th>Đạo hàm f′(x) tính theo công thức</th><td><b>'+d[2]+'</b> → x = '+nf(x0,2)+'ở '+nf(fm,5)+'</td></tr><tr><th>Độ dốc đo bằng số (h = 0.00001)</th><td>'+nf(num,5)+'</td></tr></tbody></table></div><p class="g">Độ dốc tính bằng công thức và bằng số giống nhau. Công thức là bảng kết quả đã làm sẵn việc «mỗi lần thu nhỏ h rồi đo».</p>';}
  draw();
};
DUELS.dcards=function(){var x=0,h=1e-6,s=(Math.sin(x+h)-Math.sin(x-h))/(2*h);return {fly:true,robo:false,report:'Đo độ dốc của sin x tại x = 0 bằng số được '+nf(s,6)+', công thức cos 0 = 1. Đáp án của AbaBot «đạo hàm của sin x là sin x» là sai (đó là tính chất của eˣ).'};};
})();

/* 위젯 모음 2: 2~4부 (접선 근사 · 로피탈 걸음 · ∞/∞ · 변신 · 오용 · 컴퓨터와 AI · 종합) */
(function(){
'use strict';
var U=window.WU,C=window.WC,E=U.E,H=U.H,svg=U.svg,ctrl=U.ctrl,btn=U.btn,radio=U.radio,slider=U.slider,out=U.out,tx=U.tx,plot=U.plot,nf=U.nf;

/* ① 접선 근사: f(x) ≈ f(a) + f′(a)(x − a) */
W.tangent=function(el,o){
  var F={f:Math.sin,d:Math.cos,t:'sin x'},a=0,x=0.5;
  var g=H('div',null,null,el),ou=out(el);
  var c=ctrl(el);slider(c,'x (cách a = 0 bao xa)',0.01,1.5,0.01,x,function(v){x=v;draw();return nf(v,2);});
  function draw(){g.innerHTML='';var P=plot(g,{w:620,h:280,xr:[-0.5,1.6],yr:[-0.5,1.6],fns:[{f:F.f,col:C.b,w:3},{f:function(t){return F.f(a)+F.d(a)*(t-a);},col:C.a,dash:'6 4'}],label:'sin x và tiếp tuyến y = x'});
    var y=F.f(x),l=F.f(a)+F.d(a)*(x-a);E('line',{x1:P.X(x),y1:P.Y(y),x2:P.X(x),y2:P.Y(l),stroke:C.r,'stroke-width':3},P.s);
    tx(P.s,P.p+8,P.p+18,'Xanh dương: y = sin x     Chấm cam: tiếp tuyến y = x (độ dốc tại 0 là cos 0 = 1)',{'font-size':12});
    ou.innerHTML='<p>x = '+nf(x,2)+': giá trị thật sin x = <b>'+nf(y,5)+'</b>, xấp xỉ đường thẳng = <b>'+nf(l,5)+'</b>, chênh lệch (đường đỏ) = '+nf(l-y,5)+' (của x '+nf(100*(l-y)/x,2)+'%)</p><p class="'+(x<0.2?'g':'a')+'">'+(x<0.2?'Càng gần a, xấp xỉ đường thẳng càng gần giá trị thật. Đây là xấp xỉ tiếp tuyến (xấp xỉ tuyến tính).':'Hãy giảm x về 0. Chênh lệch giảm nhanh hơn x rất nhiều.')+'</p>';}
  draw();
};

/* ② 두 함수가 같은 점에서 0일 때: 값의 비 ≈ 기울기의 비 (원자료 그림의 확대경) */
var TW={
  ex:{t:'f = sin x,  g = eˣ − 1',f:Math.sin,g:function(x){return Math.exp(x)-1;},fd:Math.cos,gd:Math.exp,a:0},
  q:{t:'f = x² − 4,  g = x − 2',f:function(x){return x*x-4;},g:function(x){return x-2;},fd:function(x){return 2*x;},gd:function(){return 1;},a:2},
  run:{t:'f = vận động viên trên 3t + t²,  g = vận động viên dưới 2t',f:function(t){return 3*t+t*t;},g:function(t){return 2*t;},fd:function(t){return 3+2*t;},gd:function(){return 2;},a:0}
};
W.twoline=function(el,o){
  var k=o.pick||'ex',z=1;var c0=ctrl(el);radio(c0,'Hai hàm số:',(o.keys||['ex','q']).map(function(q){return [q,TW[q].t];}),k,function(v){k=v;draw();});
  var g=H('div',null,null,el),ou=out(el);var c=ctrl(el);slider(c,'Tỉ lệ phóng đại',0,3,0.1,0,function(v){z=Math.pow(10,v);draw();return '×'+nf(z,1);});
  function draw(){var T=TW[k],a=T.a,w=1.2/z,h=w*Math.max(T.fd(a),T.gd(a))*1.3;g.innerHTML='';
    var P=plot(g,{w:620,h:300,xr:[a-w,a+w],yr:[-h,h],fns:[{f:T.f,col:C.g,w:3},{f:T.g,col:C.r,w:3}],label:'Hai hàm số và phóng to'});
    var x=a+w*0.6,fv=T.f(x),gv=T.g(x);E('line',{x1:P.X(x),y1:P.Y(0),x2:P.X(x),y2:P.Y(fv),stroke:C.g,'stroke-width':5,opacity:.5},P.s);E('line',{x1:P.X(x)+6,y1:P.Y(0),x2:P.X(x)+6,y2:P.Y(gv),stroke:C.r,'stroke-width':5,opacity:.5},P.s);
    E('circle',{cx:P.X(a),cy:P.Y(0),r:5,fill:C.k},P.s);tx(P.s,P.p+8,P.p+18,'Xanh lá = f, đỏ = g. Thanh dọc = giá trị của f và g tại điểm bên phải',{'font-size':12});
    ou.innerHTML='<p>Điểm bên phải x = '+nf(x,5)+'ở f ÷ g = '+nf(fv,5)+' ÷ '+nf(gv,5)+' = <b>'+nf(fv/gv,5)+'</b></p><p>a = '+a+'ở tỉ số độ dốc f′(a) ÷ g′(a) = '+nf(T.fd(a),4)+' ÷ '+nf(T.gd(a),4)+' = <b>'+nf(T.fd(a)/T.gd(a),5)+'</b></p><p class="'+(z>20?'g':'a')+'">'+(z>20?'Khi phóng to lớn, cả hai đường cong đều trông như đường thẳng, và tỉ số giá trị gần bằng tỉ số độ dốc.':'Hãy tăng hệ số phóng đại. Hai đường cong duỗi thẳng như đường thẳng và hai tỉ số tiến gần nhau.')+'</p>';}
  draw();
};
DUELS.twoline=function(){var x=1e-3,r=Math.sin(x)/(Math.exp(x)-1);return {fly:true,robo:false,report:'Tại x = 0.001, sin x ÷ (eˣ − 1) = '+nf(r,5)+'. Tỉ số độ dốc cos 0 ÷ e⁰ = 1 gần như bằng nhau. Đáp án «0 ÷ 0 nên bằng 0» là sai.'};};

/* ③ 로피탈 걸음 엔진: 매 걸음마다 「대입」 → 0/0(∞/∞)이면 「위아래 따로 미분」, 아니면 「멈추고 답」 */
var LH={
  q4:{t:'(x² − 4)/(x − 2), x → 2',s:[{e:'(x² − 4) / (x − 2)',v:'0 / 0',d:1,dn:'(x² − 4)′ = 2x',dd:'(x − 2)′ = 1'},{e:'2x / 1',v:'4 / 1 = 4',ans:'4'}],qbad:'Nếu lấy đạo hàm thương thì được ((2x)(x − 2) − (x² − 4)·1)/(x − 2)², lại là 0/0 và biểu thức chỉ thêm phức tạp.'},
  ex1:{t:'(eˣ − 1)/x, x → 0',s:[{e:'(eˣ − 1) / x',v:'0 / 0',d:1,dn:'(eˣ − 1)′ = eˣ',dd:'(x)′ = 1'},{e:'eˣ / 1',v:'1 / 1 = 1',ans:'1'}]},
  sinc:{t:'sin x / x, x → 0 (để luyện tính toán)',s:[{e:'sin x / x',v:'0 / 0',d:1,dn:'(sin x)′ = cos x',dd:'(x)′ = 1'},{e:'cos x / 1',v:'1 / 1 = 1',ans:'1'}],note:'Phép tính là đúng. Tuy nhiên, giới hạn này đã được dùng khi chứng minh «đạo hàm của sin x là cos x». Nếu là bài chứng minh, hãy xem lập luận vòng tròn ở chương 10.'},
  cos2:{t:'(1 − cos x)/x², x → 0',s:[{e:'(1 − cos x) / x²',v:'0 / 0',d:1,dn:'(1 − cos x)′ = 0 − (−sin x) = sin x',dd:'(x²)′ = 2x'},{e:'sin x / (2x)',v:'0 / 0',d:1,dn:'(sin x)′ = cos x',dd:'(2x)′ = 2'},{e:'cos x / 2',v:'1 / 2',ans:'1/2'}]},
  ex2:{t:'(eˣ − 1 − x)/x², x → 0',s:[{e:'(eˣ − 1 − x) / x²',v:'0 / 0',d:1,dn:'(eˣ − 1 − x)′ = eˣ − 1',dd:'(x²)′ = 2x'},{e:'(eˣ − 1) / (2x)',v:'0 / 0',d:1,dn:'(eˣ − 1)′ = eˣ',dd:'(2x)′ = 2'},{e:'eˣ / 2',v:'1 / 2',ans:'1/2'}]},
  exq:{t:'(eˣ − 1)/(x² + x), x → 0',s:[{e:'(eˣ − 1) / (x² + x)',v:'0 / 0',d:1,dn:'(eˣ − 1)′ = eˣ',dd:'(x² + x)′ = 2x + 1'},{e:'eˣ / (2x + 1)',v:'1 / 1 = 1',ans:'1',bad:'eˣ / 2 → 1/2 (sai). Không phải 0/0 mà vẫn lấy đạo hàm tiếp.'}]},
  meme:{t:'(1 − x¹⁰⁰)/(1 − x²), x → 1',s:[{e:'(1 − x¹⁰⁰) / (1 − x²)',v:'0 / 0',d:1,dn:'(1 − x¹⁰⁰)′ = −100x⁹⁹',dd:'(1 − x²)′ = −2x'},{e:'(−100x⁹⁹) / (−2x)',v:'−100 / −2 = 50',ans:'50'}],note:'Không cần L\'Hôpital, rút gọn 1 − x¹⁰⁰ = (1 − x²)(1 + x² + x⁴ + … + x⁹⁸) ta được 50 số 1 → 50. Đáp số giống nhau.'},
  lin:{t:'(x + 1)/(x + 2), x → 0',s:[{e:'(x + 1) / (x + 2)',v:'1 / 2',ans:'1/2',bad:'1 / 1 → 1 (sai). Ngay từ đầu đã không phải 0/0.'}]},
  notf:{t:'(x² + 1)/(x + 1), x → 1',s:[{e:'(x² + 1) / (x + 1)',v:'2 / 2 = 1',ans:'1',bad:'2x / 1 → 2 (sai). Ngay từ đầu nó đã không phải 0/0.'}]},
  lnx:{t:'ln x / x, x → ∞',s:[{e:'ln x / x',v:'∞ / ∞',d:1,dn:'(ln x)′ = 1/x',dd:'(x)′ = 1'},{e:'(1/x) / 1',v:'0 / 1 = 0',ans:'0'}]},
  x2e:{t:'x² / eˣ, x → ∞',s:[{e:'x² / eˣ',v:'∞ / ∞',d:1,dn:'(x²)′ = 2x',dd:'(eˣ)′ = eˣ'},{e:'2x / eˣ',v:'∞ / ∞',d:1,dn:'(2x)′ = 2',dd:'(eˣ)′ = eˣ'},{e:'2 / eˣ',v:'2 / ∞ → 0',ans:'0'}]},
  loop:{t:'x / √(x² + 1), x → ∞',s:[{e:'x / √(x² + 1)',v:'∞ / ∞',d:1,dn:'(x)′ = 1',dd:'(√(x² + 1))′ = x/√(x² + 1) → rút gọn thành √(x² + 1)/x'},{e:'√(x² + 1) / x',v:'∞ / ∞',d:1,dn:'(√(x² + 1))′ = x/√(x² + 1)',dd:'(x)′ = 1 → rút gọn thành x/√(x² + 1)'},{e:'x / √(x² + 1)',v:'∞ / ∞ (biểu thức giống hệt ban đầu!)',d:1,loop:1}]}
};
W.lh=function(el,o){
  var ks=o.keys||['q4'],k=ks[0],i,log,done,c0;
  if(ks.length>1){c0=ctrl(el);radio(c0,'Bài:',ks.map(function(q){return [q,LH[q].t];}),k,function(v){k=v;reset();});}
  var box=H('div','lhbox',null,el),c=ctrl(el),ou=out(el);
  var bS=btn(c,'① Thử thay thế',function(){act('s');}),bD=btn(c,'② Lấy đạo hàm riêng trên và dưới',function(){act('d');}),bA=btn(c,'③ Dừng lại và ghi đáp số',function(){act('a');}),bR=btn(c,'Từ đầu',function(){reset();});
  var subbed;
  function reset(){i=0;log=[];done=false;subbed=false;render('Hãy thử thay thế trước. L\'Hôpital chỉ là công cụ dùng khi là 0/0 hoặc ∞/∞.','');}
  function render(msg,cls){var P=LH[k],h='<ol class="lhsteps">';
    for(var j=0;j<=Math.min(i,P.s.length-1);j++){var st=P.s[j],last=j===i;h+='<li'+(last?' class="now"':'')+'><b>'+st.e+'</b>'+((j<i||(last&&subbed))?' <span class="note">→ Thay vào: '+st.v+'</span>':'')+'</li>';}
    h+='</ol>'+log.map(function(l){return '<p class="'+l[1]+'">'+l[0]+'</p>';}).join('');box.innerHTML=h;ou.innerHTML='<p class="'+(cls||'')+'">'+msg+'</p>';}
  function act(a){if(done){render('Xong rồi. Hãy chọn bài khác hoặc nhấn «Từ đầu».','');return;}var P=LH[k],st=P.s[i];
    if(a==='s'){subbed=true;render(st.d?'Kết quả thay thế '+st.v+' — Đây là dạng không xác định. Bây giờ bạn muốn làm gì?':'Kết quả thay thế '+st.v+' — Ra một số bình thường. Bây giờ bạn muốn làm gì?',st.d?'a':'g');return;}
    if(!subbed){render('Trước hết ① hãy thử thay thế! Lấy đạo hàm mà không kiểm tra dạng là lỗi phổ biến nhất.','r');return;}
    if(a==='d'){if(st.d){if(st.loop){log.push(['Biểu thức lại giống hệt ban đầu. Vòng lặp vô hạn! L\'Hôpital không cho ra đáp số. Chia tử và mẫu cho x thì x/√(x² + 1) = 1/√(1 + 1/x²) → <b>1</b>.','a']);done=true;render('L\'Hôpital không sai, đó là tín hiệu «đi đường này thì không tới đích được».','a');return;}
        i++;subbed=false;log.push([(i)+'đạo hàm lần thứ — trên (tử số): <b>'+(st.dn||'')+'</b> · Dưới (mẫu số): <b>'+(st.dd||'')+'</b> <span class="note">(Thẻ công thức chương 03)</span>','']);render('Đã ra biểu thức mới. Lại bắt đầu từ ① thay thế!','');}
      else{log.push(['🚫 '+(st.bad||'Nếu lấy đạo hàm khi không phải 0/0 thì sẽ ra đáp số sai.'),'r']);render('Kết quả thay thế đã là một số bình thường. Ở đây không được lấy đạo hàm. Hãy nhấn ③.','r');}return;}
    if(a==='a'){if(st.d){render('Vẫn chưa '+st.v+' nên không thể ghi đáp số.','r');return;}done=true;log.push(['Đáp số: <b>'+st.ans+'</b>'+(P.note?' — '+P.note:''),'g']);render('Đúng rồi. Bạn đã làm theo thứ tự «thay vào → kiểm tra dạng → chỉ lấy đạo hàm khi cần».'+(P.qbad?' Tham khảo: '+P.qbad:''),'g');}}
  reset();
};
window.LHDATA=LH;
DUELS.lh5=function(){var x=1e-4;return {fly:true,robo:false,report:'Tại x = 1.9999, (x² − 4)/(x − 2) = '+nf(((2-x)*(2-x)-4)/(-x),5)+'. Trùng với đáp số L\'Hôpital 2x/1 → 4. Nếu tính bằng đạo hàm thương ((f/g)′) thì lại ra 0/0 và không có đáp số. Đây là hai quy tắc khác nhau.'};};
DUELS.rep=function(){var x=1e-3,v=(1-Math.cos(x))/(x*x);return {fly:true,robo:false,report:'Tại x = 0.001, (1 − cos x)/x² = '+nf(v,6)+'. Trùng với đáp số 1/2 khi đạo hàm hai lần. Nếu chỉ làm một lần rồi nói «thay 0 vào sin x/(2x) được 0» thì sai — vì vẫn còn là 0/0.'};};
DUELS.notform=function(){var v=(1*1+1)/(1+1);return {fly:true,robo:false,report:'Nếu thay x = 1 thẳng vào thì (1 + 1)/(1 + 1) = '+v+'. Số 2 thu được khi lấy đạo hàm là đáp án sai, vì ngay từ đầu nó đã không phải 0/0.'};};

/* ④ 자라는 속도 경주: 분자·분모가 함께 ∞ */
var GR={ln:['ln x',Math.log],x:['x',function(x){return x;}],x2:['x²',function(x){return x*x;}],x5:['x⁵',function(x){return Math.pow(x,5);}],ex:['eˣ',Math.exp]};
W.growth=function(el,o){
  var a=o.a||'x2',b=o.b||'ex',X=o.X||10;
  var c=ctrl(el);radio(c,'Bên trên (tử số):',Object.keys(GR).map(function(q){return [q,GR[q][0]];}),a,function(v){a=v;draw();});
  var c2=ctrl(el);radio(c2,'Dưới (mẫu số):',Object.keys(GR).map(function(q){return [q,GR[q][0]];}),b,function(v){b=v;draw();});
  var tb=H('div','tw',null,el),ou=out(el);var c3=ctrl(el);slider(c3,'Độ lớn của x',1,3,0.05,Math.log10(X),function(v){X=Math.pow(10,v);draw();return nf(X,0);});
  function draw(){var A=GR[a],B=GR[b],rows='';[10,50,100,X].forEach(function(x,i){var va=A[1](x),vb=B[1](x);rows+='<tr'+(i===3?' style="font-weight:700"':'')+'><td>'+nf(x,0)+'</td><td>'+nf(va,3)+'</td><td>'+nf(vb,3)+'</td><td>'+nf(va/vb,6)+'</td></tr>';});
    tb.innerHTML='<table class="tb"><thead><tr><th>x</th><th>'+A[0]+'</th><th>'+B[0]+'</th><th>Tỉ số '+A[0]+' ÷ '+B[0]+'</th></tr></thead><tbody>'+rows+'</tbody></table>';
    var rank={ln:0,x:1,x2:2,x5:3,ex:4},ra=rank[a],rb=rank[b];
    ou.innerHTML='<p class="g">'+(ra<rb?'Phía dưới tăng nhanh hơn nhiều → tỉ số tiến về <b>0</b>':ra>rb?'tử số tăng nhanh hơn nhiều → tỉ số tiến tới <b>∞</b>':'Vì là cùng một biểu thức nên tỉ số là 1')+'. Thứ tự tốc độ tăng: ln x &lt; x &lt; x² &lt; x⁵ &lt; eˣ</p>'+(a==='x5'&&b==='ex'?'<p class="a">Khi x nhỏ, có vẻ x⁵ thắng. Hãy tăng x đến cùng. Cuối cùng eˣ thắng.</p>':'');}
  draw();
};
DUELS.growth=function(){var x=50,v=Math.pow(x,5)/Math.exp(x);return {fly:true,robo:false,report:'Tại x = 10, x⁵/eˣ = '+nf(Math.pow(10,5)/Math.exp(10),2)+'nhưng với x = 50 thì '+nf(v,3)+', với x = 100 thì '+nf(Math.pow(100,5)/Math.exp(100),2)+'. Áp dụng L\'Hôpital năm lần thì được 120/eˣ → 0. Cuối cùng hàm mũ thắng.'};};

/* ⑤ 줄다리기 0 · ∞ : x ln x */
W.tug=function(el,o){
  var x=0.1,g=H('div',null,null,el),ou=out(el);var c=ctrl(el);slider(c,'x (gần 0 đến mức nào)',-6,0,0.1,-1,function(v){x=Math.pow(10,v);draw();return nf(x,6);});
  function draw(){g.innerHTML='';var P=plot(g,{w:620,h:260,xr:[0,1.1],yr:[-0.45,0.15],fns:[{f:function(t){return t>0?t*Math.log(t):NaN;},col:C.b,w:3}],label:'Đồ thị x ln x'});
    var xs=Math.max(x,0.002);E('circle',{cx:P.X(xs),cy:P.Y(xs*Math.log(xs)),r:6,fill:C.r},P.s);E('circle',{cx:P.X(0),cy:P.Y(0),r:6,fill:'#fff',stroke:C.g,'stroke-width':3},P.s);
    ou.innerHTML='<div class="tw"><table class="tb"><tbody><tr><th>x (kéo về 0)</th><td>'+nf(x,7)+'</td></tr><tr><th>ln x (kéo về −∞)</th><td>'+nf(Math.log(x),4)+'</td></tr><tr><th>Tích x · ln x</th><td><b>'+nf(x*Math.log(x),7)+'</b></td></tr></tbody></table></div><p class="g">Trong cuộc kéo co, x thắng. Tích tiến về 0. Để xem bằng L\'Hôpital, viết lại thành ln x ÷ (1/x) (∞/∞) thì được (1/x) ÷ (−1/x²) = −x → 0.</p>';}
  draw();
};

/* ⑥ 복리: (1 + 1/n)ⁿ → e */
W.compound=function(el,o){
  var n=o.n||12,s=svg(el,620,180,'Thanh số tiền sau 1 năm theo số lần tính lãi kép'),ou=out(el);
  var c=ctrl(el);slider(c,'Số lần chia nhỏ tiền lãi trong 1 năm n',0,6,0.05,Math.log10(n),function(v){n=Math.round(Math.pow(10,v));draw();return n.toLocaleString('ko-KR')+'lần';});
  function draw(){s.innerHTML='';var v=Math.pow(1+1/n,n),M=2.9,cases=[[1,'1 lần'],[12,'mỗi tháng'],[365,'mỗi ngày'],[n,'n hiện tại']];
    cases.forEach(function(cs,i){var val=Math.pow(1+1/cs[0],cs[0]),y=14+i*38;tx(s,6,y+16,cs[1],{'font-size':12});E('rect',{x:70,y:y,width:500*val/M,height:24,rx:4,fill:i===3?C.b:C.mu,opacity:i===3?.85:.45},s);tx(s,76+500*val/M,y+16,nf(val,6)+'lần',{'font-size':12,fill:i===3?C.b:C.k});});
    E('line',{x1:70+500*Math.E/M,y1:6,x2:70+500*Math.E/M,y2:166,stroke:C.g,'stroke-width':2,'stroke-dasharray':'5 4'},s);tx(s,70+500*Math.E/M-80,176,'e = 2.71828… (bức tường không vượt qua được)',{'font-size':11,fill:C.g});
    ou.innerHTML='<p>Lãi suất năm 100%, chia nhỏ tính lãi n lần thì sau 1 năm, số tiền gốc nhân (1 + 1/n)ⁿ = <b>'+nf(v,7)+'lần</b>. Chênh lệch với e '+nf(Math.E-v,7)+'</p><p class="'+(n>=1000?'g':'a')+'">Dù tăng n bao nhiêu cũng không vượt được e. Đáp số của dạng «1^∞» — lũy thừa vô hạn lần số gần 1 (1 + 1/n) — là e.</p>';}
  draw();
};
DUELS.comp=function(){var v=Math.pow(1+1/1e6,1e6);return {fly:true,robo:false,report:'Nếu n = 1,000,000 thì (1 + 1/n)ⁿ = '+nf(v,6)+'. «Nhân 1 bao nhiêu lần cũng vẫn là 1» là sai. Đây là cuộc đua nhân rất nhiều lần một số lớn hơn 1 một chút, nên đáp số là e = 2.71828…'};};

/* ⑦ 미분한 비가 흔들릴 때: (x + sin x)/x 와 1 + cos x */
W.osc=function(el,o){
  var R=o.R||60,g=H('div',null,null,el),ou=out(el);var c=ctrl(el);slider(c,'Hết phạm vi x',20,200,5,R,function(v){R=v;draw();return nf(v,0);});
  function draw(){g.innerHTML='';plot(g,{w:620,h:280,xr:[1,R],yr:[-0.2,2.2],n:900,fns:[{f:function(x){return 1+Math.cos(x);},col:C.r,w:1.6},{f:function(x){return (x+Math.sin(x))/x;},col:C.b,w:3}],label:'Tỉ số ban đầu và tỉ số sau khi lấy đạo hàm'});
    ou.innerHTML='<p><span style="color:var(--info)">Xanh</span>: tỉ số gốc (x + sin x)/x → x = '+R+'ở '+nf((R+Math.sin(R))/R,5)+' (hội tụ về 1)</p><p><span style="color:#c9302c">Đỏ</span>: tỉ số đã đạo hàm (1 + cos x)/1 → dao động liên tục giữa 0 và 2</p><p class="a">Nếu giới hạn của tỉ số đã đạo hàm không tồn tại, quy tắc L\'Hôpital không cho biết gì cả. Điều đó không có nghĩa là «giới hạn gốc cũng không tồn tại» — trong ví dụ này, giới hạn gốc vẫn bằng 1 một cách bình thường.</p>';}
  draw();
};
DUELS.osc=function(){var x=1000;return {fly:true,robo:false,report:'Tại x = 1000, tỉ số gốc = '+nf((x+Math.sin(x))/x,5)+'. Khi x tăng, tỉ số hội tụ về 1. Tỉ số đã đạo hàm 1 + cos x dao động, nhưng kết luận «giới hạn gốc cũng không tồn tại» từ đó là sai.'};};

/* ⑧ 슈톨츠 반례: g′가 끝없이 0이 되는 함정 */
W.stolz=function(el,o){
  var R=o.R||40,g=H('div',null,null,el),ou=out(el);var c=ctrl(el);slider(c,'Hết phạm vi x',15,120,5,R,function(v){R=v;draw();return nf(v,0);});
  function f(x){return x+Math.sin(x)*Math.cos(x);}function gg(x){return Math.exp(Math.sin(x))*f(x);}
  function fd(x){return 2*Math.cos(x)*Math.cos(x);}function gd(x){return Math.exp(Math.sin(x))*Math.cos(x)*(f(x)+2*Math.cos(x));}
  function draw(){g.innerHTML='';plot(g,{w:620,h:280,xr:[1,R],yr:[-0.6,3],n:1200,fns:[{f:function(x){return f(x)/gg(x);},col:C.b,w:3},{f:function(x){var d=gd(x);return Math.abs(d)<1e-9?NaN:fd(x)/d;},col:C.r,w:1.6}],label:'Phản ví dụ của Stolz'});
    ou.innerHTML='<p><span style="color:var(--info)">Xanh</span>: tỉ số gốc f/g = e^(−sin x) → dao động giữa 0.37 và 2.72 (không có giới hạn)</p><p><span style="color:#c9302c">Đỏ</span>: tỉ số đã đạo hàm f′/g′ → dần bám sát 0</p><p class="a">Tỉ số đã đạo hàm tiến về 0 nhưng tỉ số gốc không có giới hạn! Thủ phạm là các điểm g′(x) = 0 xuất hiện vô hạn (chỗ cos x = 0). Vì vậy điều kiện «g′(x) ≠ 0» là bắt buộc.</p>';}
  draw();
};

/* ⑨ 컴퓨터의 0/0: 자릿수 잃기 */
W.float=function(el,o){
  var k=o.k||4,ou=out(el);var c=ctrl(el);slider(c,'x = 10 mũ −k, k',1,9,1,k,function(v){k=v;draw();return 'x = 10^−'+v;});
  var tb=H('div','tw',null,el);
  function draw(){var rows='';for(var j=1;j<=9;j++){var x=Math.pow(10,-j),naive=(1-Math.cos(x))/(x*x),s=Math.sin(x/2),safe=2*s*s/(x*x);
      rows+='<tr'+(j===k?' style="font-weight:700;background:var(--info-soft)"':'')+'><td>10^−'+j+'</td><td'+(Math.abs(naive-0.5)>1e-6?' style="color:#c9302c"':'')+'>'+nf(naive,9)+'</td><td>'+nf(safe,9)+'</td></tr>';}
    tb.innerHTML='<table class="tb"><thead><tr><th>x</th><th>Tính trực tiếp (1 − cos x)/x²</th><th>Biểu thức viết lại 2 sin²(x/2)/x²</th></tr></thead><tbody>'+rows+'</tbody></table>';
    var x=Math.pow(10,-k),cx=Math.cos(x);ou.innerHTML='<p>x = 10^−'+k+'khi đó trong máy tính cos x = '+cx.toPrecision(17)+' → 1 − cos x = '+nf(1-cx,3)+'</p><p class="'+(k>=7?'r':'g')+'">'+(k>=8?'cos x không còn phân biệt được với 1 nên 1 − cos x thành 0. Đáp số thật là 0.5 nhưng máy tính lại cho ra 0!':k>=6?'Số chữ số có nghĩa giảm nên sai số bắt đầu tăng (chữ màu đỏ).':'Hiện tại vẫn gần 0.5.')+'</p><p>Như cột bên phải, nếu viết lại cùng biểu thức mà không có phép trừ thì giữ được 0.5 đến cùng. Giới hạn toán học và phép tính trên máy tính có thể khác nhau.</p>';}
  draw();
};
DUELS.float=function(){var x=1e-8,v=(1-Math.cos(x))/(x*x);return {fly:true,robo:false,report:'Nếu đưa x = 10^−8 vào máy tính thì (1 − cos x)/x² = '+nf(v,3)+'. Nhưng giới hạn thật là 0.5. «x càng nhỏ thì càng chính xác» có thể sai trên máy tính.'};};

/* ⑩ AI 채점표: 0 · log 0 */
W.entropy=function(el,o){
  var rule='lim',p=0;var c=ctrl(el);radio(c,'Xử lý 0 · log 0:',[['nan','Tính trực tiếp (NaN)'],['lim','Đưa giá trị giới hạn về 0'],['eps','Cộng một số ε rất nhỏ']],rule,function(v){rule=v;draw();});
  var c2=ctrl(el);slider(c2,'Xác suất p mà mô hình gán cho «mèo»',0,1,0.01,p,function(v){p=v;draw();return nf(v,2);});var ou=out(el);
  function term(q,y){if(y===0)return 0;if(q===0){if(rule==='nan')return NaN;if(rule==='eps')return -y*Math.log(q+1e-7);return Infinity;}return -y*Math.log(q);}
  function plogp(q){if(q===0)return rule==='nan'?NaN:rule==='eps'?(q*Math.log(q+1e-7)):0;return q*Math.log(q);}
  function draw(){var dist=[p,1-p],H0=-(plogp(dist[0])+plogp(dist[1]));var L=term(1-p,1);
    ou.innerHTML='<div class="tw"><table class="tb"><tbody><tr><th>Dự đoán của mô hình</th><td>Mèo '+nf(p,2)+' · chó con '+nf(1-p,2)+' (đáp án là chó con)</td></tr><tr><th>Entropy của dự đoán −Σ p log p</th><td><b>'+nf(H0,5)+'</b></td></tr><tr><th>Mất mát entropy chéo −log(xác suất chó con)</th><td><b>'+nf(L,5)+'</b></td></tr></tbody></table></div>'+
      (p===0||p===1?'<p class="'+(rule==='nan'?'r':'g')+'">'+(rule==='nan'?'Khi xác suất bằng 0, phép tính 0 · log 0 = 0 · (−∞) làm NaN lan rộng. Đây là nguyên nhân khiến việc học bị dừng lại.':rule==='lim'?'Dựa trên giới hạn x · ln x → 0, quy ước 0 · log 0 = 0 đã được đặt ra. Entropy được tính đúng.':'Đã tránh NaN nhờ cộng thêm ε. Đổi lại, một sai số rất nhỏ bị trộn vào.')+'</p>':'<p>Hãy đẩy p đến 0 hoặc 1. Khoảnh khắc xác suất bằng 0 là lúc phát sinh vấn đề.</p>');}
  draw();
};

/* ⑪ 기말 쪽지시험 (여러 문항, 점수) */
W.exam=function(el,o){var qs=o.qs||[],ans={},box=H('div',null,null,el),ou=out(el);
  qs.forEach(function(q,i){var d=H('div','item',null,box);H('p','qq','Q'+(i+1)+'. '+q[0],d);var g=H('div','opts',null,d),fb=H('div','fb',null,d);
    q[1].forEach(function(t,j){var b=btn(g,t,function(){[].forEach.call(g.children,function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});ans[i]=j;fb.innerHTML=j===q[2]?'<b style="color:var(--gfp)">Chính xác.</b> '+q[3]:'<b style="color:var(--eye)">Xem lại nhé?</b> '+q[3];score();},false);});});
  function score(){var n=0,m=0;qs.forEach(function(q,i){if(ans[i]!=null){m++;if(ans[i]===q[2])n++;}});ou.innerHTML='<p>Số câu đã giải '+m+' / '+qs.length+', số câu đã đúng <b>'+n+'</b>'+(m===qs.length?(n>=Math.ceil(qs.length*0.7)?' — <span class="g">Đạt tư cách thuyết trình tốt nghiệp!</span>':' — <span class="a">Dưới 70% nhé. Hãy quay lại chương có câu sai, xem lại rồi quay về. Kết quả sẽ không được lưu.</span>'):'')+'</p>';}
  score();};
DUELS.final=function(){return {fly:true,robo:false,report:'(x² + 1)/(x + 1) thay x = 1 được 2/2 = 1; (x + sin x)/x có tỉ số đã đạo hàm dao động; dùng sin x/x để chứng minh thì bị vòng lặp. «Cứ áp dụng L\'Hôpital» sai cả ba trường hợp. Thứ tự phán định: ① thay thế trước.'};};
})();

