/* 실전 연습장: 로피탈 교실 사업장 시뮬레이터 (외부 라이브러리 없음, 기록은 현재 탭에만) */
(function(){
'use strict';
var U=window.WU,C=window.WC,E=U.E,H=U.H,svg=U.svg,tx=U.tx,nf=U.nf;
var root=document.getElementById('sim');if(!root)return;
var SC={};
function kpi(cls,val,label){return '<div class="kpi '+cls+'"><b>'+val+'</b><span>'+label+'</span></div>';}
function sayH(who,mood,text){return '<div class="say" data-who="'+who+'"><img class="who" data-who="'+who+'" data-mood="'+mood+'" alt="" aria-hidden="true"><div><b class="name">'+Cast.names[who]+'</b><p>'+text+'</p></div></div>';}
function grp(title,cls,inner){return '<div class="cgrp '+cls+'"><div class="ct">'+title+'</div>'+inner+'</div>';}
function btns(id,opts,cur){return '<div class="ctrl" data-k="'+id+'">'+opts.map(function(o){return '<button type="button" class="bt" data-v="'+o[0]+'" aria-pressed="'+(String(o[0])===String(cur))+'">'+o[1]+'</button>';}).join('')+'</div>';}
function rng(id,label,min,max,step,val){return '<div class="ctrl"><span class="glabel">'+label+'</span><input type="range" data-k="'+id+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+val+'" aria-label="'+label+'"><span class="val" data-v="'+id+'"></span></div>';}
/* 작은 그래프: 가로축 로그(10의 거듭제곱 지수), 세로축 로그 또는 보통 */
function mini(el,title,pts,cur,opt){var s=svg(el,320,210,title),L=40,R=310,T=26,B=180;tx(s,8,16,title,{'font-size':12,fill:C.mu});
  var xs=pts.map(function(p){return p[0];}),ys=pts.map(function(p){return p[1];}).filter(isFinite);
  var x0=opt.x0!=null?opt.x0:Math.min.apply(null,xs),x1=opt.x1!=null?opt.x1:Math.max.apply(null,xs),y0=opt.y0!=null?opt.y0:Math.min.apply(null,ys),y1=opt.y1!=null?opt.y1:Math.max.apply(null,ys);
  function X(v){return L+(v-x0)/(x1-x0)*(R-L);}function Y(v){return B-(Math.max(y0,Math.min(y1,v))-y0)/(y1-y0)*(B-T);}
  E('rect',{x:L,y:T,width:R-L,height:B-T,fill:'#fff',stroke:C.rule},s);
  if(opt.band)E('rect',{x:L,y:Y(opt.band),width:R-L,height:B-Y(opt.band),fill:'rgba(19,115,58,.10)'},s);
  E('polyline',{points:pts.filter(function(p){return isFinite(p[1]);}).map(function(p){return X(p[0]).toFixed(1)+','+Y(p[1]).toFixed(1);}).join(' '),fill:'none',stroke:C.b,'stroke-width':2},s);
  if(opt.hline!=null){E('line',{x1:L,y1:Y(opt.hline),x2:R,y2:Y(opt.hline),stroke:C.g,'stroke-width':1.5,'stroke-dasharray':'5 4'},s);}
  if(cur)E('circle',{cx:X(cur[0]),cy:Y(cur[1]),r:6,fill:C.r},s);
  tx(s,L,B+16,opt.xl0||'',{'font-size':11,fill:C.mu});tx(s,R,B+16,opt.xl1||'',{'font-size':11,fill:C.mu,'text-anchor':'end'});tx(s,(L+R)/2,B+28,opt.xl||'',{'font-size':11,fill:C.mu,'text-anchor':'middle'});
  tx(s,L-4,T+8,opt.yl1||'',{'font-size':10,fill:C.mu,'text-anchor':'end'});tx(s,L-4,B,opt.yl0||'',{'font-size':10,fill:C.mu,'text-anchor':'end'});return s;}

/* ① 드론 속도계 공장 */
var RES=1e-6;function qz(v){return Math.round(v/RES)*RES;}
function speedErr(k,sensor){var h=Math.pow(10,-k),a=Math.exp(1+h),b=Math.exp(1);if(sensor==='cheap'){a=qz(a);b=qz(b);}var v=(a-b)/h;return {v:v,err:Math.abs(v-Math.E),h:h};}
SC.speed={title:'Фабрика спидометров для дронов',ch:'03_slope_derivative.html',chn:'Глава 03. Наклон и производная',
  st:{sensor:'double',k:2},
  intro:'Создаём спидометр, который измеряет высоту дрона s(t) = eᵗ м (учебная модель) и показывает <b>мгновенную скорость</b> в t = 1 с. Спидометр вычисляет (s(1 + h) − s(1)) ÷ h. Истинный ответ e ≈ 2.71828 м/с. Датчик (зелёный) — деталь, которую покупают на рынке, а интервал времени h (синий) задаёте вы.',
  controls:function(st){return grp('Рыночные условия · датчик высоты','env',btns('sensor',[['double','Прецизионный датчик (числа компьютера без округления)'],['cheap','Бюджетный датчик (округление до 0.000001 м)']],st.sensor))+grp('Ваше решение · интервал времени h = 10 в степени −k секунд','dec',rng('k','k',1,14,0.25,st.k));},
  calc:function(st){var r=speedErr(st.k,st.sensor);r.good=st.sensor==='double'?r.err<1e-6:r.err<0.005;return r;},
  scores:function(r,st){return kpi('m',nf(r.v,7),'Скорость, показанная спидометром (м/с)')+kpi('a','2.7182818','Истинная мгновенная скорость e')+kpi(r.good?'g':'r',nf(r.err,3),'Погрешность')+kpi(r.good?'g':'r',r.good?'Прошло':'Не допущен','Приёмочная проверка (порог '+(st.sensor==='double'?'10^−6':'0.005')+' меньше)');},
  graphs:function(r,st,g1,g2){var pts=[];for(var k=1;k<=14;k+=0.25)pts.push([k,Math.log10(Math.max(1e-12,speedErr(k,st.sensor).err))]);
    mini(g1,'Погрешность в зависимости от h (чем выше, тем хуже, логарифмическая шкала)',pts,[st.k,Math.log10(Math.max(1e-12,r.err))],{x0:1,x1:14,y0:-10,y1:1,xl0:'h = 0.1',xl1:'h = 10^−14',xl:'h уменьшаем →',yl1:'10',yl0:'10^−10',hline:Math.log10(st.sensor==='double'?1e-6:0.005)});
    var s=svg(g2,320,210,'График высоты и две точки'),X=function(t){return 30+(t-0.8)/0.6*270;},Y=function(v){return 190-(v-2)/2.2*170;};tx(s,8,16,'Высота s(t) = eᵗ и две точки измерения (h нарисовано крупно для наглядности)',{'font-size':12,fill:C.mu});
    var d='';for(var t=0.8;t<=1.4;t+=0.01)d+=(d?'L':'M')+X(t).toFixed(1)+','+Y(Math.exp(t)).toFixed(1);E('path',{d:d,fill:'none',stroke:C.b,'stroke-width':2.5},s);
    var hv=Math.min(0.3,Math.max(0.03,r.h*30));E('circle',{cx:X(1),cy:Y(Math.E),r:5,fill:C.k},s);E('circle',{cx:X(1+hv),cy:Y(Math.exp(1+hv)),r:5,fill:C.r},s);
    E('line',{x1:X(0.85),y1:Y(Math.E-0.15*Math.E),x2:X(1.35),y2:Y(Math.E+0.35*Math.E),stroke:C.a,'stroke-dasharray':'5 4'},s);},
  talk:function(r,st){var cheap=st.sensor==='cheap';return [['doc',r.good?'judge':'think',r.good?'Проверка пройдена. h не слишком большое и не слишком маленькое.':st.k<3?'h слишком велико. Если точки далеко, получается «средняя» скорость.':'h слишком мало. При вычитании почти равных чисел результат портится.'],
    ['asst','report','h = '+nf(r.h,3)+' с: '+nf(r.v,6)+' м/с, погрешность '+nf(r.err,3)+'.'],
    ['fly','magnify',cheap&&st.k>=6?'Датчик округляет, и обе высоты показывают одно и то же. 0 ÷ h = 0 — выйдет, будто дрон стоит!':'Уменьшайте h до конца. Точно ли будет становиться всё лучше?'],
    ['robo','calc',st.k>=12?'Чем меньше h, тем точнее! Ведь в математике h → 0!':'Если уменьшать h дальше, точность обязательно вырастет!']];},
  missions:[{t:'Поиск оптимума: создайте спидометр с погрешностью менее 0.005 на бюджетном датчике',chk:function(st,r){return st.sensor==='cheap'&&r.err<0.005;}},
    {t:'Ловушка: даже на прецизионном датчике при уменьшении h до 10^−13.5 и ниже погрешность становится больше 0.001',chk:function(st,r){return st.sensor==='double'&&st.k>=13.5&&r.err>1e-3;}},
    {t:'Изменение условия: создайте прошедший проверку спидометр для обоих датчиков и убедитесь, что для разных датчиков подходит разное h',chk:function(st,r,h){return h.okD&&h.okC;}}],
  hist:function(st,r,h){if(r.good){if(st.sensor==='double')h.okD=1;else h.okC=1;}}};

/* ② 복리 은행 */
SC.bank={title:'Банк со сложными процентами',ch:'08_other_forms.html',chn:'Глава 08. Преобразование записи',
  st:{r:5,k:0},
  intro:'Вы разрабатываете депозитный продукт с суммой вклада 10 000 000 вон на 1 год. Если годовую ставку r%, разделённую на n частей, начисляют n раз в год, то через год сумма составит 10 000 000 × (1 + r/n)ⁿ вон. Предел при бесконечном увеличении n (непрерывное начисление) равен 10 000 000 × e^(r/100). Ставку (зелёный) задаёт рынок, а число начислений (синий) определяете вы.',
  controls:function(st){return grp('Рыночные условия · годовая ставка r (%)','env',rng('r','r',1,100,1,st.r))+grp('Ваше решение · число начислений n = 10 в степени k раз (округлённо)','dec',rng('k','k',0,5,0.05,st.k));},
  calc:function(st){var n=Math.round(Math.pow(10,st.k)),r=st.r/100,A=1e7*Math.pow(1+r/n,n),Lm=1e7*Math.exp(r);return {n:n,A:A,Lm:Lm,gap:(Lm-A)/Lm};},
  scores:function(r){return kpi('m',Math.round(r.A).toLocaleString('ko-KR')+' вон','Сумма через 1 год')+kpi('a',Math.round(r.Lm).toLocaleString('ko-KR')+' вон','Предел непрерывного начисления (превысить нельзя)')+kpi(r.gap<1e-4?'g':'r',nf(100*r.gap,4)+'%','Отклонение от предела')+kpi('g',r.n.toLocaleString('ko-KR')+'раз','Число начислений процентов за год');},
  graphs:function(r,st,g1,g2){var pts=[],rr=st.r/100;for(var k=0;k<=5;k+=0.05){var n=Math.round(Math.pow(10,k));pts.push([k,Math.pow(1+rr/n,n)]);}
    mini(g1,'Кратность суммы через год в зависимости от n (пунктир = предел e^r)',pts,[st.k,Math.pow(1+rr/r.n,r.n)],{x0:0,x1:5,y0:1+rr*0.95,y1:Math.exp(rr)*1.002,hline:Math.exp(rr),xl0:'n = 1',xl1:'n = 100,000',xl:'Увеличиваем n →',yl1:'',yl0:''});
    var p2=[];for(var k2=0;k2<=5;k2+=0.05){var n2=Math.round(Math.pow(10,k2));p2.push([k2,Math.log10(Math.max(1e-12,(Math.exp(rr)-Math.pow(1+rr/n2,n2))/Math.exp(rr)))]);}
    mini(g2,'Отклонение от предела (логарифмическая шкала, зелёная полоса = менее 0.01%)',p2,[st.k,Math.log10(Math.max(1e-12,r.gap))],{x0:0,x1:5,y0:-9,y1:0,band:-4,xl0:'n = 1',xl1:'100,000',xl:'n',yl1:'100%',yl0:'10^−9'});},
  talk:function(r,st){return [['doc',r.gap<1e-4?'judge':'think',r.gap<1e-4?'Отличие от предела даже не 0.01%. Более частое начисление почти ничего не даёт клиенту.':'При увеличении числа начислений сумма растёт, но до каких пор?'],
    ['asst','report','n = '+r.n.toLocaleString('ko-KR')+' раз — '+Math.round(r.A).toLocaleString('ko-KR')+' вон, на '+Math.round(r.Lm-r.A).toLocaleString('ko-KR')+' вон меньше предела.'],
    ['fly','magnify','Вид 1^∞: очень много раз умножаем (1 + очень маленькое число). Кажется, будет расти без конца, но есть предел.'],
    ['robo','calc',r.n>=10000?'Если начислять проценты каждую секунду — станете богаты!':'Если бесконечно увеличивать число начислений, сумма станет бесконечной!']];},
  missions:[{t:'Поиск оптимума: при ставке 5% добейтесь отклонения от предела менее 0.01%, но не более 20 начислений',chk:function(st,r){return st.r===5&&r.gap<1e-4&&r.n<=20;}},
    {t:'Ловушка: даже при 100 000 начислений сумма не превышает предел непрерывного начисления',chk:function(st,r){return r.n>=100000&&r.A<=r.Lm;}},
    {t:'Изменение условия: проверьте, что при ставке 1% и 100% и n = 100 000 результат остаётся ниже предела',chk:function(st,r,h){return h.r1&&h.r100;}}],
  hist:function(st,r,h){if(r.n>=100000&&r.A<=r.Lm){if(st.r===1)h.r1=1;if(st.r===100)h.r100=1;}}};

/* ③ AI 채점실: 0 · log 0 */
var BATCH={sure:[[1,0,0],[0.9,0.1,0],[0,1,0],[0.5,0.5,0],[0.2,0.3,0.5],[0,0,1]],soft:[[0.8,0.15,0.05],[0.6,0.3,0.1],[0.1,0.85,0.05],[0.4,0.4,0.2],[0.2,0.3,0.5],[0.05,0.05,0.9]]};
function ent(p,rule,e){var s=0;p.forEach(function(q){if(rule==='nan')s-=q*Math.log(q);else if(rule==='lim')s-=q>0?q*Math.log(q):0;else s-=q*Math.log(q+e);});return s;}
SC.loss={title:'Проверочная комната ИИ',ch:'11_history_ai.html',chn:'Глава 11. История и ИИ',
  st:{model:'sure',rule:'nan',k:6},
  intro:'Это проверочная комната, где вычисляется <b>энтропия</b> (степень неуверенности) вероятностей, которые модель ИИ-классификации выдала для 6 фото (кошка·собака·птица), и она записывается в журнал обучения. Энтропия = −Σ p · log p. Но если вероятность равна 0, возникает вид 0 · log 0 = 0 · (−∞). Модель (зелёная) задаётся исследовательской группой, а правило обработки 0 · log 0 (синее) — вами.',
  controls:function(st){return grp('Рыночные условия · характер модели','env',btns('model',[['sure','Уверенная (часто выдаёт 0)'],['soft','Осторожная (не выдаёт 0)']],st.model))+grp('Ваше решение · обработка 0 · log 0','dec',btns('rule',[['nan','Прямое вычисление'],['lim','Соглашение: значение предела 0'],['eps','log(p + ε)']],st.rule)+rng('k','ε = 10 в степени −k, k',1,9,1,st.k));},
  calc:function(st){var B=BATCH[st.model],e=Math.pow(10,-st.k),vals=B.map(function(p){return ent(p,st.rule,e);}),ex=B.map(function(p){return ent(p,'lim',0);}),nan=vals.filter(function(v){return v!==v;}).length,err=0;
    vals.forEach(function(v,i){if(v===v)err=Math.max(err,Math.abs(v-ex[i]));});var avg=nan?NaN:vals.reduce(function(a,b){return a+b;},0)/vals.length;return {vals:vals,ex:ex,nan:nan,err:nan?Infinity:err,avg:avg};},
  scores:function(r){return kpi(r.nan?'r':'m',nf(r.avg,5),'Средняя энтропия')+kpi(r.nan?'r':'g',r.nan+'шт.','Фото, давшее NaN')+kpi(r.err<1e-4?'g':'r',r.err===Infinity?'Вычислить нельзя':nf(r.err,3),'Максимальное отклонение от точного значения')+kpi(r.nan?'r':'g',r.nan?'Обучение остановлено':'Нормальная запись','Состояние обучения');},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,210,'Полоски энтропии по фото');tx(s,8,16,'Энтропия по фото (красный = NaN)',{'font-size':12,fill:C.mu});
    r.vals.forEach(function(v,i){var x=30+i*48,h=v===v?Math.max(2,v/1.1*150):150;E('rect',{x:x,y:185-h,width:34,height:h,fill:v===v?C.b:C.r,opacity:v===v?.8:.35},s);tx(s,x+2,200,v===v?nf(v,2):'NaN',{'font-size':11,fill:v===v?C.k:C.r});});
    var pts=[],B=BATCH[st.model];for(var k=1;k<=9;k+=0.25){var e=Math.pow(10,-k),m=0;B.forEach(function(p){m=Math.max(m,Math.abs(ent(p,'eps',e)-ent(p,'lim',0)));});pts.push([k,Math.log10(Math.max(1e-12,m))]);}
    mini(g2,'Правило log(p + ε): погрешность в зависимости от ε (логарифмическая шкала)',pts,st.rule==='eps'?[st.k,Math.log10(Math.max(1e-12,r.err))]:null,{x0:1,x1:9,y0:-9,y1:0,band:-4,xl0:'ε = 0.1',xl1:'ε = 10^−9',xl:'ε уменьшаем →',yl1:'1',yl0:'10^−9'});},
  talk:function(r,st){return [['doc',r.nan?'think':'judge',r.nan?'Один NaN сделал всё среднее NaN. Журнал обучения испорчен.':st.rule==='lim'?'Предел x · ln x → 0 — основание соглашения «0 · log 0 = 0». Это точно и безопасно.':'NaN удалось избежать. Зато значение слегка искажено на ε.'],
    ['asst','report','NaN '+r.nan+'шт., максимальная разница '+(r.err===Infinity?'Вычислить нельзя':nf(r.err,3))+'.'],
    ['fly','magnify',st.model==='soft'?'Того, что осторожная модель работает, недостаточно. Проверьте и на модели уверенного типа.':'0 · (−∞) — неопределённый вид. Компьютер так не вычислит.'],
    ['robo','calc',st.rule==='eps'&&st.k<=2?'Чем больше ε, тем безопаснее! 0.1 — надёжно!':'Ноль, умноженный на что угодно, даёт ноль, так что проблем нет!']];},
  missions:[{t:'Поиск оптимума: найдите правило, при котором в модели уверенного типа 0 NaN и отклонение от точного значения 0',chk:function(st,r){return st.model==='sure'&&r.nan===0&&r.err<1e-12;}},
    {t:'Ловушка: при «прямом вычислении» в модели уверенного типа наблюдайте распространение NaN',chk:function(st,r){return st.model==='sure'&&st.rule==='nan'&&r.nan>0;}},
    {t:'Изменение условия: найдите ε в правиле log(p + ε), при котором у обеих моделей разница меньше 0.0001',chk:function(st,r,h){return h.es&&h.eo;}}],
  hist:function(st,r,h){if(st.rule==='eps'&&r.err<1e-4){if(st.model==='sure')h.es=1;else h.eo=1;}}};

var ORDER=['speed','bank','loss'],cur=null,touched={},done={},hist={};
var tabs=H('div','ctrl',null,root);tabs.setAttribute('role','tablist');
ORDER.forEach(function(k){var b=H('button','bt',SC[k].title,tabs);b.type='button';b.setAttribute('role','tab');b.dataset.t=k;b.onclick=function(){open(k);};});
var body=H('div',null,null,root);
function open(k){cur=k;[].forEach.call(tabs.children,function(b){b.setAttribute('aria-pressed',b.dataset.t===k);b.setAttribute('aria-selected',b.dataset.t===k);});
  try{history.replaceState(null,'','#'+k);}catch(e){}
  var S=SC[k];body.innerHTML='<h2>'+S.title+'</h2><div class="sitbox">'+S.intro+'</div><div class="simgrid"><div class="simctl">'+S.controls(S.st)+'</div><div class="simout"><div class="kpis"></div><div class="graphs"><div class="g1"></div><div class="g2"></div></div></div></div><div class="talkbox"></div><h3>Миссия</h3><ol class="missions"></ol><p class="note">Вернуться к изученному → <a href="../'+S.ch+'">'+S.chn+'</a></p>';
  [].forEach.call(body.querySelectorAll('[data-k] button'),function(b){b.onclick=function(){var key=b.parentNode.dataset.k;S.st[key]=b.dataset.v;[].forEach.call(b.parentNode.children,function(x){x.setAttribute('aria-pressed',x===b);});touched[k]=1;update();};});
  [].forEach.call(body.querySelectorAll('input[data-k]'),function(r){r.oninput=function(){S.st[r.dataset.k]=+r.value;touched[k]=1;update();};});
  update();}
function update(){var S=SC[cur],st=S.st,r=S.calc(st);hist[cur]=hist[cur]||{};if(touched[cur]&&S.hist)S.hist(st,r,hist[cur]);
  [].forEach.call(body.querySelectorAll('.val[data-v]'),function(v){v.textContent=st[v.dataset.v];});
  body.querySelector('.kpis').innerHTML=S.scores(r,st);var g1=body.querySelector('.g1'),g2=body.querySelector('.g2');g1.innerHTML='';g2.innerHTML='';S.graphs(r,st,g1,g2);
  body.querySelector('.talkbox').innerHTML=S.talk(r,st).map(function(t){return sayH(t[0],t[1],t[2]);}).join('');Cast.fill(body);
  done[cur]=done[cur]||{};var ml=body.querySelector('.missions');ml.innerHTML='';
  S.missions.forEach(function(m,i){var ok=touched[cur]&&m.chk(st,r,hist[cur]);if(ok)done[cur][i]=1;var li=document.createElement('li');li.innerHTML=(done[cur][i]?'<b style="color:var(--gfp)">Зачёт ✓</b> ':'<span class="note">В процессе</span> ')+m.t;ml.appendChild(li);});}
window.PRACTICE={open:open,set:function(k,st){if(cur!==k)open(k);Object.assign(SC[k].st,st);touched[k]=1;update();return SC[k].missions.map(function(m,i){return !!done[k][i];});},status:function(k){return SC[k].missions.map(function(m,i){return !!(done[k]||{})[i];});},calc:function(k){return SC[k].calc(SC[k].st);}};
var h=(location.hash||'').slice(1);open(SC[h]?h:'speed');
})();
