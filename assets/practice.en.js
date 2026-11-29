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
SC.speed={title:'Drone speedometer factory',ch:'03_slope_derivative.html',chn:'Chapter 03: Slope and Derivative',
  st:{sensor:'double',k:2},
  intro:'We build a speedometer that measures the altitude of a drone s(t) = eᵗ m (educational model) and shows the <b>instantaneous speed</b> at t = 1 second. The speedometer computes (s(1 + h) − s(1)) ÷ h. The true answer is e ≈ 2.71828 m/s. The sensor (green) is a part bought on the market, and the time interval h (blue) is yours to set.',
  controls:function(st){return grp('Market environment · altitude sensor','env',btns('sensor',[['double','Precision sensor (raw computer numbers)'],['cheap','Budget sensor (rounded to 0.000001 m)']],st.sensor))+grp('My decision · time interval h = 10 to the −k power seconds','dec',rng('k','k',1,14,0.25,st.k));},
  calc:function(st){var r=speedErr(st.k,st.sensor);r.good=st.sensor==='double'?r.err<1e-6:r.err<0.005;return r;},
  scores:function(r,st){return kpi('m',nf(r.v,7),'Speed shown by the speedometer (m/s)')+kpi('a','2.7182818','True instantaneous speed e')+kpi(r.good?'g':'r',nf(r.err,3),'Error')+kpi(r.good?'g':'r',r.good?'Pass':'Not passed','Shipping verdict (criterion '+(st.sensor==='double'?'10^−6':'0.005')+' below)');},
  graphs:function(r,st,g1,g2){var pts=[];for(var k=1;k<=14;k+=0.25)pts.push([k,Math.log10(Math.max(1e-12,speedErr(k,st.sensor).err))]);
    mini(g1,'Error versus h (higher is worse, log scale)',pts,[st.k,Math.log10(Math.max(1e-12,r.err))],{x0:1,x1:14,y0:-10,y1:1,xl0:'h = 0.1',xl1:'h = 10^−14',xl:'Make h small →',yl1:'10',yl0:'10^−10',hline:Math.log10(st.sensor==='double'?1e-6:0.005)});
    var s=svg(g2,320,210,'Altitude graph and two points'),X=function(t){return 30+(t-0.8)/0.6*270;},Y=function(v){return 190-(v-2)/2.2*170;};tx(s,8,16,'Altitude s(t) = eᵗ and two measurement points (h drawn large for clarity)',{'font-size':12,fill:C.mu});
    var d='';for(var t=0.8;t<=1.4;t+=0.01)d+=(d?'L':'M')+X(t).toFixed(1)+','+Y(Math.exp(t)).toFixed(1);E('path',{d:d,fill:'none',stroke:C.b,'stroke-width':2.5},s);
    var hv=Math.min(0.3,Math.max(0.03,r.h*30));E('circle',{cx:X(1),cy:Y(Math.E),r:5,fill:C.k},s);E('circle',{cx:X(1+hv),cy:Y(Math.exp(1+hv)),r:5,fill:C.r},s);
    E('line',{x1:X(0.85),y1:Y(Math.E-0.15*Math.E),x2:X(1.35),y2:Y(Math.E+0.35*Math.E),stroke:C.a,'stroke-dasharray':'5 4'},s);},
  talk:function(r,st){var cheap=st.sensor==='cheap';return [['doc',r.good?'judge':'think',r.good?'Pass. h is neither too large nor too small.':st.k<3?'h is too large. If the two points are far apart, you get the "average" speed.':'h is too small. Subtracting two nearly equal numbers wrecks the digits.'],
    ['asst','report','h = '+nf(r.h,3)+'at '+nf(r.v,6)+' m/s, error '+nf(r.err,3)+'.'],
    ['fly','magnify',cheap&&st.k>=6?'The sensor rounds, so the two altitudes read the same. 0 ÷ h = 0, so it looks like the drone has stopped!':'Shrink h all the way. Will it really keep getting better?'],
    ['robo','calc',st.k>=12?'The smaller h is, the more accurate! Because in mathematics h → 0!':'Shrinking h further will definitely make it more accurate!']];},
  missions:[{t:'Find the optimum: Build a passing speedometer with error under 0.005 using the budget sensor',chk:function(st,r){return st.sensor==='cheap'&&r.err<0.005;}},
    {t:'Trap check: Even with the precision sensor, see that if h is reduced below 10^−13.5, the error exceeds 0.001',chk:function(st,r){return st.sensor==='double'&&st.k>=13.5&&r.err>1e-3;}},
    {t:'Change the condition: Build a passing speedometer for both sensors and confirm that the good h differs by sensor',chk:function(st,r,h){return h.okD&&h.okC;}}],
  hist:function(st,r,h){if(r.good){if(st.sensor==='double')h.okD=1;else h.okC=1;}}};

/* ② 복리 은행 */
SC.bank={title:'Compound-interest bank',ch:'08_other_forms.html',chn:'Chapter 08: Rewriting the Form',
  st:{r:5,k:0},
  intro:'We design a deposit product that holds a principal of 10 million won for one year. If the annual rate r% is compounded n times per year, the amount after one year is 10 million × (1 + r/n)ⁿ won. The limit as n grows without bound (continuous compounding) is 10 million × e^(r/100). The rate (green) is set by the market, and the number of compounding periods (blue) is chosen by you.',
  controls:function(st){return grp('Market environment · annual interest rate r (%)','env',rng('r','r',1,100,1,st.r))+grp('My decision · number of compounding periods n = 10 to the k power (rounded)','dec',rng('k','k',0,5,0.05,st.k));},
  calc:function(st){var n=Math.round(Math.pow(10,st.k)),r=st.r/100,A=1e7*Math.pow(1+r/n,n),Lm=1e7*Math.exp(r);return {n:n,A:A,Lm:Lm,gap:(Lm-A)/Lm};},
  scores:function(r){return kpi('m',Math.round(r.A).toLocaleString('ko-KR')+' won','Amount after 1 year')+kpi('a',Math.round(r.Lm).toLocaleString('ko-KR')+' won','Continuous compounding limit (cannot be exceeded)')+kpi(r.gap<1e-4?'g':'r',nf(100*r.gap,4)+'%','Gap from the limit')+kpi('g',r.n.toLocaleString('ko-KR')+'times','Number of times interest is added per year');},
  graphs:function(r,st,g1,g2){var pts=[],rr=st.r/100;for(var k=0;k<=5;k+=0.05){var n=Math.round(Math.pow(10,k));pts.push([k,Math.pow(1+rr/n,n)]);}
    mini(g1,'Multiple of the amount after 1 year versus n (dashed line = e^r limit)',pts,[st.k,Math.pow(1+rr/r.n,r.n)],{x0:0,x1:5,y0:1+rr*0.95,y1:Math.exp(rr)*1.002,hline:Math.exp(rr),xl0:'n = 1',xl1:'n = 100,000',xl:'Increase n →',yl1:'',yl0:''});
    var p2=[];for(var k2=0;k2<=5;k2+=0.05){var n2=Math.round(Math.pow(10,k2));p2.push([k2,Math.log10(Math.max(1e-12,(Math.exp(rr)-Math.pow(1+rr/n2,n2))/Math.exp(rr)))]);}
    mini(g2,'Gap from the limit (log scale, green band = under 0.01%)',p2,[st.k,Math.log10(Math.max(1e-12,r.gap))],{x0:0,x1:5,y0:-9,y1:0,band:-4,xl0:'n = 1',xl1:'100,000',xl:'n',yl1:'100%',yl0:'10^−9'});},
  talk:function(r,st){return [['doc',r.gap<1e-4?'judge':'think',r.gap<1e-4?'It differs from the limit by less than 0.01%. Compounding more often gives the customer almost nothing extra.':'Increasing the count does add more, but how far can it go?'],
    ['asst','report','n = '+r.n.toLocaleString('ko-KR')+'times gives '+Math.round(r.A).toLocaleString('ko-KR')+' won, below the limit by '+Math.round(r.Lm-r.A).toLocaleString('ko-KR')+' won less.'],
    ['fly','magnify','It is a 1^∞ form: multiplying (1 + a tiny number) by itself a huge number of times. It seems it should grow forever, but there is a wall.'],
    ['robo','calc',r.n>=10000?'If interest is added every second, you\'ll get rich!':'If the count grows infinitely, the amount grows infinitely too!']];},
  missions:[{t:'Find the optimum: At a 5% rate, make the gap from the limit less than 0.01% while keeping the number of compoundings at 20 or fewer',chk:function(st,r){return st.r===5&&r.gap<1e-4&&r.n<=20;}},
    {t:'Trap check: See that even increasing the number of compoundings to 100,000, the amount cannot exceed the continuous compounding limit',chk:function(st,r){return r.n>=100000&&r.A<=r.Lm;}},
    {t:'Change the condition: Check that n = 100,000 stays below the limit at both 1% and 100% rates',chk:function(st,r,h){return h.r1&&h.r100;}}],
  hist:function(st,r,h){if(r.n>=100000&&r.A<=r.Lm){if(st.r===1)h.r1=1;if(st.r===100)h.r100=1;}}};

/* ③ AI 채점실: 0 · log 0 */
var BATCH={sure:[[1,0,0],[0.9,0.1,0],[0,1,0],[0.5,0.5,0],[0.2,0.3,0.5],[0,0,1]],soft:[[0.8,0.15,0.05],[0.6,0.3,0.1],[0.1,0.85,0.05],[0.4,0.4,0.2],[0.2,0.3,0.5],[0.05,0.05,0.9]]};
function ent(p,rule,e){var s=0;p.forEach(function(q){if(rule==='nan')s-=q*Math.log(q);else if(rule==='lim')s-=q>0?q*Math.log(q):0;else s-=q*Math.log(q+e);});return s;}
SC.loss={title:'AI Grading Room',ch:'11_history_ai.html',chn:'Chapter 11: History and AI',
  st:{model:'sure',rule:'nan',k:6},
  intro:'A grading room that computes the <b>entropy</b> (how confused the model is) of the probabilities (cat, dog, bird) an AI classification model outputs for 6 photos, and records it in the training log. Entropy = −Σ p · log p. But when a probability is 0, we get 0 · log 0 = 0 · (−∞). The model (green) is set by the research team, and the rule for handling 0 · log 0 (blue) is yours to set.',
  controls:function(st){return grp('Market environment · model type','env',btns('model',[['sure','Confident type (often outputs 0)'],['soft','Cautious type (never outputs 0)']],st.model))+grp('My decision · 0 · log 0 handling','dec',btns('rule',[['nan','Computed directly'],['lim','Limit value convention 0'],['eps','log(p + ε)']],st.rule)+rng('k','ε = 10 to the −k power, k',1,9,1,st.k));},
  calc:function(st){var B=BATCH[st.model],e=Math.pow(10,-st.k),vals=B.map(function(p){return ent(p,st.rule,e);}),ex=B.map(function(p){return ent(p,'lim',0);}),nan=vals.filter(function(v){return v!==v;}).length,err=0;
    vals.forEach(function(v,i){if(v===v)err=Math.max(err,Math.abs(v-ex[i]));});var avg=nan?NaN:vals.reduce(function(a,b){return a+b;},0)/vals.length;return {vals:vals,ex:ex,nan:nan,err:nan?Infinity:err,avg:avg};},
  scores:function(r){return kpi(r.nan?'r':'m',nf(r.avg,5),'Average entropy')+kpi(r.nan?'r':'g',r.nan+'items','Photos that produced NaN')+kpi(r.err<1e-4?'g':'r',r.err===Infinity?'Cannot compute':nf(r.err,3),'Maximum difference from the exact value')+kpi(r.nan?'r':'g',r.nan?'Training stalled':'Normal record','Training status');},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,210,'Entropy bars per photo');tx(s,8,16,'Entropy per photo (red = NaN)',{'font-size':12,fill:C.mu});
    r.vals.forEach(function(v,i){var x=30+i*48,h=v===v?Math.max(2,v/1.1*150):150;E('rect',{x:x,y:185-h,width:34,height:h,fill:v===v?C.b:C.r,opacity:v===v?.8:.35},s);tx(s,x+2,200,v===v?nf(v,2):'NaN',{'font-size':11,fill:v===v?C.k:C.r});});
    var pts=[],B=BATCH[st.model];for(var k=1;k<=9;k+=0.25){var e=Math.pow(10,-k),m=0;B.forEach(function(p){m=Math.max(m,Math.abs(ent(p,'eps',e)-ent(p,'lim',0)));});pts.push([k,Math.log10(Math.max(1e-12,m))]);}
    mini(g2,'log(p + ε) rule: error versus ε (log scale)',pts,st.rule==='eps'?[st.k,Math.log10(Math.max(1e-12,r.err))]:null,{x0:1,x1:9,y0:-9,y1:0,band:-4,xl0:'ε = 0.1',xl1:'ε = 10^−9',xl:'Make ε small →',yl1:'1',yl0:'10^−9'});},
  talk:function(r,st){return [['doc',r.nan?'think':'judge',r.nan?'A single NaN turned the entire average into NaN. The training log is corrupted.':st.rule==='lim'?'The limit x · ln x → 0 is the basis for the convention "0 · log 0 = 0." It is accurate and safe.':'NaN is avoided. Instead, the value is slightly shifted by ε.'],
    ['asst','report','NaN '+r.nan+'items, maximum difference '+(r.err===Infinity?'Cannot compute':nf(r.err,3))+'.'],
    ['fly','magnify',st.model==='soft'?'Being fine with the cautious model isn\'t the end. Test it with the confident model too.':'0 · (−∞) is an indeterminate form. Computed directly, the computer can\'t produce an answer.'],
    ['robo','calc',st.rule==='eps'&&st.k<=2?'The larger ε is, the safer! At 0.1 it feels reassuring!':'Anything times 0 is 0, so there\'s no problem!']];},
  missions:[{t:'Find the optimum: Find a rule with 0 NaN values and zero difference from the exact value in the confident model',chk:function(st,r){return st.model==='sure'&&r.nan===0&&r.err<1e-12;}},
    {t:'Trap check: Watch NaN spread when the confident model is computed \'as is\'',chk:function(st,r){return st.model==='sure'&&st.rule==='nan'&&r.nan>0;}},
    {t:'Change the condition: In the log(p + ε) rule, find an ε that makes the difference less than 0.0001 for both models',chk:function(st,r,h){return h.es&&h.eo;}}],
  hist:function(st,r,h){if(st.rule==='eps'&&r.err<1e-4){if(st.model==='sure')h.es=1;else h.eo=1;}}};

var ORDER=['speed','bank','loss'],cur=null,touched={},done={},hist={};
var tabs=H('div','ctrl',null,root);tabs.setAttribute('role','tablist');
ORDER.forEach(function(k){var b=H('button','bt',SC[k].title,tabs);b.type='button';b.setAttribute('role','tab');b.dataset.t=k;b.onclick=function(){open(k);};});
var body=H('div',null,null,root);
function open(k){cur=k;[].forEach.call(tabs.children,function(b){b.setAttribute('aria-pressed',b.dataset.t===k);b.setAttribute('aria-selected',b.dataset.t===k);});
  try{history.replaceState(null,'','#'+k);}catch(e){}
  var S=SC[k];body.innerHTML='<h2>'+S.title+'</h2><div class="sitbox">'+S.intro+'</div><div class="simgrid"><div class="simctl">'+S.controls(S.st)+'</div><div class="simout"><div class="kpis"></div><div class="graphs"><div class="g1"></div><div class="g2"></div></div></div></div><div class="talkbox"></div><h3>Missions</h3><ol class="missions"></ol><p class="note">Review what you learned → <a href="../'+S.ch+'">'+S.chn+'</a></p>';
  [].forEach.call(body.querySelectorAll('[data-k] button'),function(b){b.onclick=function(){var key=b.parentNode.dataset.k;S.st[key]=b.dataset.v;[].forEach.call(b.parentNode.children,function(x){x.setAttribute('aria-pressed',x===b);});touched[k]=1;update();};});
  [].forEach.call(body.querySelectorAll('input[data-k]'),function(r){r.oninput=function(){S.st[r.dataset.k]=+r.value;touched[k]=1;update();};});
  update();}
function update(){var S=SC[cur],st=S.st,r=S.calc(st);hist[cur]=hist[cur]||{};if(touched[cur]&&S.hist)S.hist(st,r,hist[cur]);
  [].forEach.call(body.querySelectorAll('.val[data-v]'),function(v){v.textContent=st[v.dataset.v];});
  body.querySelector('.kpis').innerHTML=S.scores(r,st);var g1=body.querySelector('.g1'),g2=body.querySelector('.g2');g1.innerHTML='';g2.innerHTML='';S.graphs(r,st,g1,g2);
  body.querySelector('.talkbox').innerHTML=S.talk(r,st).map(function(t){return sayH(t[0],t[1],t[2]);}).join('');Cast.fill(body);
  done[cur]=done[cur]||{};var ml=body.querySelector('.missions');ml.innerHTML='';
  S.missions.forEach(function(m,i){var ok=touched[cur]&&m.chk(st,r,hist[cur]);if(ok)done[cur][i]=1;var li=document.createElement('li');li.innerHTML=(done[cur][i]?'<b style="color:var(--gfp)">Passed ✓</b> ':'<span class="note">In progress</span> ')+m.t;ml.appendChild(li);});}
window.PRACTICE={open:open,set:function(k,st){if(cur!==k)open(k);Object.assign(SC[k].st,st);touched[k]=1;update();return SC[k].missions.map(function(m,i){return !!done[k][i];});},status:function(k){return SC[k].missions.map(function(m,i){return !!(done[k]||{})[i];});},calc:function(k){return SC[k].calc(SC[k].st);}};
var h=(location.hash||'').slice(1);open(SC[h]?h:'speed');
})();
