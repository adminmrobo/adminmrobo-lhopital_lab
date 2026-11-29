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
SC.speed={title:'无人机速度计工厂',ch:'03_slope_derivative.html',chn:'第03章 斜率与导数',
  st:{sensor:'double',k:2},
  intro:'测量无人机高度 s(t) = eᵗ m（教学模型），制作一个显示 t = 1秒时 <b>瞬时速度</b> 的速度计。速度计计算 (s(1 + h) − s(1)) ÷ h。真实答案是 e ≈ 2.71828 m/s。传感器（绿色）是从市场上购买的部件，时间间隔 h（蓝色）由你们决定。',
  controls:function(st){return grp('市场环境 · 高度传感器','env',btns('sensor',[['double','精密传感器（保留计算机原始数值）'],['cheap','普及型传感器（按0.000001 m 单位四舍五入）']],st.sensor))+grp('我的决定 · 时间间隔 h = 10 的 −k 次方 秒','dec',rng('k','k',1,14,0.25,st.k));},
  calc:function(st){var r=speedErr(st.k,st.sensor);r.good=st.sensor==='double'?r.err<1e-6:r.err<0.005;return r;},
  scores:function(r,st){return kpi('m',nf(r.v,7),'速度计显示的速度（m/s）')+kpi('a','2.7182818','真实瞬时速度 e')+kpi(r.good?'g':'r',nf(r.err,3),'误差')+kpi(r.good?'g':'r',r.good?'合格':'不合格','出货判定（标准 '+(st.sensor==='double'?'10^−6':'0.005')+' 以下)');},
  graphs:function(r,st,g1,g2){var pts=[];for(var k=1;k<=14;k+=0.25)pts.push([k,Math.log10(Math.max(1e-12,speedErr(k,st.sensor).err))]);
    mini(g1,'随h变化的误差（越往上越差，对数刻度）',pts,[st.k,Math.log10(Math.max(1e-12,r.err))],{x0:1,x1:14,y0:-10,y1:1,xl0:'h = 0.1',xl1:'h = 10^−14',xl:'把h变小 →',yl1:'10',yl0:'10^−10',hline:Math.log10(st.sensor==='double'?1e-6:0.005)});
    var s=svg(g2,320,210,'高度图像与两个点'),X=function(t){return 30+(t-0.8)/0.6*270;},Y=function(v){return 190-(v-2)/2.2*170;};tx(s,8,16,'高度 s(t) = eᵗ 与两个测量点（h 为便于观察而放大绘制）',{'font-size':12,fill:C.mu});
    var d='';for(var t=0.8;t<=1.4;t+=0.01)d+=(d?'L':'M')+X(t).toFixed(1)+','+Y(Math.exp(t)).toFixed(1);E('path',{d:d,fill:'none',stroke:C.b,'stroke-width':2.5},s);
    var hv=Math.min(0.3,Math.max(0.03,r.h*30));E('circle',{cx:X(1),cy:Y(Math.E),r:5,fill:C.k},s);E('circle',{cx:X(1+hv),cy:Y(Math.exp(1+hv)),r:5,fill:C.r},s);
    E('line',{x1:X(0.85),y1:Y(Math.E-0.15*Math.E),x2:X(1.35),y2:Y(Math.E+0.35*Math.E),stroke:C.a,'stroke-dasharray':'5 4'},s);},
  talk:function(r,st){var cheap=st.sensor==='cheap';return [['doc',r.good?'judge':'think',r.good?'合格。h 既不太大，也不太小。':st.k<3?'h太大了。两点相距太远，得到的是「平均」速度。':'h太小了。两个几乎相同的数相减，数值会失真。'],
    ['asst','report','h = '+nf(r.h,3)+'秒时 '+nf(r.v,6)+' m/s，误差 '+nf(r.err,3)+'。'],
    ['fly','magnify',cheap&&st.k>=6?'传感器四舍五入后，两个高度读数完全相同。0 ÷ h = 0，结果显示无人机静止了！':'把h一直缩小看看。真的会一直变好吗？'],
    ['robo','calc',st.k>=12?'h越小越精确！因为在数学中 h → 0 嘛！':'h再小一点，一定会更精确！']];},
  missions:[{t:'寻找最优：用基础型传感器制作误差小于 0.005 的合格测速计',chk:function(st,r){return st.sensor==='cheap'&&r.err<0.005;}},
    {t:'陷阱观察：即使使用精密传感器，若将 h 减小到 10^−13.5 以下，也会看到误差大于 0.001',chk:function(st,r){return st.sensor==='double'&&st.k>=13.5&&r.err>1e-3;}},
    {t:'改变条件：在两种传感器上都制作合格的测速计，确认不同传感器下合适的 h 不同',chk:function(st,r,h){return h.okD&&h.okC;}}],
  hist:function(st,r,h){if(r.good){if(st.sensor==='double')h.okD=1;else h.okC=1;}}};

/* ② 복리 은행 */
SC.bank={title:'复利银行',ch:'08_other_forms.html',chn:'第08章 变形改写',
  st:{r:5,k:0},
  intro:'我们要设计一款本金为1,000万元、存期1年的存款产品。若年利率为r%，一年内分n次计息，那么一年后的金额为 1,000万 × (1 + r/n)ⁿ 元。让n无限增大的极限（连续复利）为 1,000万 × e^(r/100)。利率（绿色）由市场决定，计息次数（蓝色）由您来决定。',
  controls:function(st){return grp('市场环境 · 年利率 r (%)','env',rng('r','r',1,100,1,st.r))+grp('我的决定 · 计息次数 n = 10 的 k 次方 次（四舍五入）','dec',rng('k','k',0,5,0.05,st.k));},
  calc:function(st){var n=Math.round(Math.pow(10,st.k)),r=st.r/100,A=1e7*Math.pow(1+r/n,n),Lm=1e7*Math.exp(r);return {n:n,A:A,Lm:Lm,gap:(Lm-A)/Lm};},
  scores:function(r){return kpi('m',Math.round(r.A).toLocaleString('ko-KR')+'元','一年后的金额')+kpi('a',Math.round(r.Lm).toLocaleString('ko-KR')+'元','连续复利极限（不可超过）')+kpi(r.gap<1e-4?'g':'r',nf(100*r.gap,4)+'%','与极限的差异')+kpi('g',r.n.toLocaleString('ko-KR')+'次','一年内计息的次数');},
  graphs:function(r,st,g1,g2){var pts=[],rr=st.r/100;for(var k=0;k<=5;k+=0.05){var n=Math.round(Math.pow(10,k));pts.push([k,Math.pow(1+rr/n,n)]);}
    mini(g1,'随n变化的一年后金额倍数（虚线 = e^r 极限）',pts,[st.k,Math.pow(1+rr/r.n,r.n)],{x0:0,x1:5,y0:1+rr*0.95,y1:Math.exp(rr)*1.002,hline:Math.exp(rr),xl0:'n = 1',xl1:'n = 100,000',xl:'增大n →',yl1:'',yl0:''});
    var p2=[];for(var k2=0;k2<=5;k2+=0.05){var n2=Math.round(Math.pow(10,k2));p2.push([k2,Math.log10(Math.max(1e-12,(Math.exp(rr)-Math.pow(1+rr/n2,n2))/Math.exp(rr)))]);}
    mini(g2,'与极限的差异（对数刻度，绿色带 = 小于 0.01%）',p2,[st.k,Math.log10(Math.max(1e-12,r.gap))],{x0:0,x1:5,y0:-9,y1:0,band:-4,xl0:'n = 1',xl1:'100,000',xl:'n',yl1:'100%',yl0:'10^−9'});},
  talk:function(r,st){return [['doc',r.gap<1e-4?'judge':'think',r.gap<1e-4?'与极限相差甚至不到 0.01%。即使计息更频繁，客户也几乎得不到什么好处。':'增加次数确实会让金额增长，但它能增长到哪里呢？'],
    ['asst','report','n = '+r.n.toLocaleString('ko-KR')+'次时 '+Math.round(r.A).toLocaleString('ko-KR')+'元，比极限少 '+Math.round(r.Lm-r.A).toLocaleString('ko-KR')+'元。'],
    ['fly','magnify','这是把(1 + 极小的数)连乘很多次的1^∞型。看似会无限增大，但其实有一个上限。'],
    ['robo','calc',r.n>=10000?'每秒计一次息，就能成为富翁了吧！':'若次数无限增加，金额也会无限增长！']];},
  missions:[{t:'寻找最优：在利率 5% 下使与极限的差异小于 0.01%，且次数不超过 20 次',chk:function(st,r){return st.r===5&&r.gap<1e-4&&r.n<=20;}},
    {t:'陷阱观察：观察即使将次数增至 100,000 次，金额也无法超过连续复利极限',chk:function(st,r){return r.n>=100000&&r.A<=r.Lm;}},
    {t:'改变条件：确认在利率 1% 和 100% 下，n = 100,000 次时结果是否都保持在极限之下',chk:function(st,r,h){return h.r1&&h.r100;}}],
  hist:function(st,r,h){if(r.n>=100000&&r.A<=r.Lm){if(st.r===1)h.r1=1;if(st.r===100)h.r100=1;}}};

/* ③ AI 채점실: 0 · log 0 */
var BATCH={sure:[[1,0,0],[0.9,0.1,0],[0,1,0],[0.5,0.5,0],[0.2,0.3,0.5],[0,0,1]],soft:[[0.8,0.15,0.05],[0.6,0.3,0.1],[0.1,0.85,0.05],[0.4,0.4,0.2],[0.2,0.3,0.5],[0.05,0.05,0.9]]};
function ent(p,rule,e){var s=0;p.forEach(function(q){if(rule==='nan')s-=q*Math.log(q);else if(rule==='lim')s-=q>0?q*Math.log(q):0;else s-=q*Math.log(q+e);});return s;}
SC.loss={title:'AI评分室',ch:'11_history_ai.html',chn:'第11章 历史与AI',
  st:{model:'sure',rule:'nan',k:6},
  intro:'这是一个评分室，计算AI分类模型对6张照片给出的概率（猫、狗、鸟）的<b>熵</b>（即模型有多「犹豫」），并将其记入学习记录。熵 = −Σ p · log p。但如果概率为0，就会出现 0 · log 0 = 0 · (−∞) 的形式。模型（绿色）由研究团队确定，0 · log 0 的处理规则（蓝色）则由你们来决定。',
  controls:function(st){return grp('市场环境 · 模型特性','env',btns('model',[['sure','自信型（经常输出 0）'],['soft','谨慎型（从不输出 0）']],st.model))+grp('我的决定 · 0 · log 0 处理','dec',btns('rule',[['nan','直接计算'],['lim','约定极限值为0'],['eps','log(p + ε)']],st.rule)+rng('k','ε = 10 的 −k 次方，k',1,9,1,st.k));},
  calc:function(st){var B=BATCH[st.model],e=Math.pow(10,-st.k),vals=B.map(function(p){return ent(p,st.rule,e);}),ex=B.map(function(p){return ent(p,'lim',0);}),nan=vals.filter(function(v){return v!==v;}).length,err=0;
    vals.forEach(function(v,i){if(v===v)err=Math.max(err,Math.abs(v-ex[i]));});var avg=nan?NaN:vals.reduce(function(a,b){return a+b;},0)/vals.length;return {vals:vals,ex:ex,nan:nan,err:nan?Infinity:err,avg:avg};},
  scores:function(r){return kpi(r.nan?'r':'m',nf(r.avg,5),'平均熵')+kpi(r.nan?'r':'g',r.nan+'个','出现NaN的照片')+kpi(r.err<1e-4?'g':'r',r.err===Infinity?'无法计算':nf(r.err,3),'与精确值的最大差异')+kpi(r.nan?'r':'g',r.nan?'学习停止':'正常记录','学习状态');},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,210,'各照片熵的棒');tx(s,8,16,'各照片的熵（红色 = NaN）',{'font-size':12,fill:C.mu});
    r.vals.forEach(function(v,i){var x=30+i*48,h=v===v?Math.max(2,v/1.1*150):150;E('rect',{x:x,y:185-h,width:34,height:h,fill:v===v?C.b:C.r,opacity:v===v?.8:.35},s);tx(s,x+2,200,v===v?nf(v,2):'NaN',{'font-size':11,fill:v===v?C.k:C.r});});
    var pts=[],B=BATCH[st.model];for(var k=1;k<=9;k+=0.25){var e=Math.pow(10,-k),m=0;B.forEach(function(p){m=Math.max(m,Math.abs(ent(p,'eps',e)-ent(p,'lim',0)));});pts.push([k,Math.log10(Math.max(1e-12,m))]);}
    mini(g2,'log(p + ε) 规则：随ε变化的误差（对数刻度）',pts,st.rule==='eps'?[st.k,Math.log10(Math.max(1e-12,r.err))]:null,{x0:1,x1:9,y0:-9,y1:0,band:-4,xl0:'ε = 0.1',xl1:'ε = 10^−9',xl:'把ε变小 →',yl1:'1',yl0:'10^−9'});},
  talk:function(r,st){return [['doc',r.nan?'think':'judge',r.nan?'一个NaN使整体平均值变成了NaN。学习记录已经损坏。':st.rule==='lim'?'极限 x · ln x → 0 是约定「0 · log 0 = 0」的依据。既准确又安全。':'避开了NaN。代价是数值会因ε而稍有偏差。'],
    ['asst','report','NaN '+r.nan+'个，最大差值 '+(r.err===Infinity?'无法计算':nf(r.err,3))+'。'],
    ['fly','magnify',st.model==='soft'?'在谨慎型模型中没问题并不代表结束，也请用自信型模型试一试。':'0 · (−∞)是不定型。直接计算的话，计算机无法给出答案。'],
    ['robo','calc',st.rule==='eps'&&st.k<=2?'ε越大越安全！取0.1就很稳妥！':'0乘以任何数都是0，没有问题！']];},
  missions:[{t:'寻找最优：在自信型模型中找到 NaN 数量为 0、与精确值差异为 0 的规则',chk:function(st,r){return st.model==='sure'&&r.nan===0&&r.err<1e-12;}},
    {t:'陷阱观察：观察自信型模型「直接计算」时 NaN 如何扩散',chk:function(st,r){return st.model==='sure'&&st.rule==='nan'&&r.nan>0;}},
    {t:'改变条件：在 log(p + ε) 规则下，找到使两个模型差异都小于 0.0001 的 ε',chk:function(st,r,h){return h.es&&h.eo;}}],
  hist:function(st,r,h){if(st.rule==='eps'&&r.err<1e-4){if(st.model==='sure')h.es=1;else h.eo=1;}}};

var ORDER=['speed','bank','loss'],cur=null,touched={},done={},hist={};
var tabs=H('div','ctrl',null,root);tabs.setAttribute('role','tablist');
ORDER.forEach(function(k){var b=H('button','bt',SC[k].title,tabs);b.type='button';b.setAttribute('role','tab');b.dataset.t=k;b.onclick=function(){open(k);};});
var body=H('div',null,null,root);
function open(k){cur=k;[].forEach.call(tabs.children,function(b){b.setAttribute('aria-pressed',b.dataset.t===k);b.setAttribute('aria-selected',b.dataset.t===k);});
  try{history.replaceState(null,'','#'+k);}catch(e){}
  var S=SC[k];body.innerHTML='<h2>'+S.title+'</h2><div class="sitbox">'+S.intro+'</div><div class="simgrid"><div class="simctl">'+S.controls(S.st)+'</div><div class="simout"><div class="kpis"></div><div class="graphs"><div class="g1"></div><div class="g2"></div></div></div></div><div class="talkbox"></div><h3>任务</h3><ol class="missions"></ol><p class="note">回顾所学内容 → <a href="../'+S.ch+'">'+S.chn+'</a></p>';
  [].forEach.call(body.querySelectorAll('[data-k] button'),function(b){b.onclick=function(){var key=b.parentNode.dataset.k;S.st[key]=b.dataset.v;[].forEach.call(b.parentNode.children,function(x){x.setAttribute('aria-pressed',x===b);});touched[k]=1;update();};});
  [].forEach.call(body.querySelectorAll('input[data-k]'),function(r){r.oninput=function(){S.st[r.dataset.k]=+r.value;touched[k]=1;update();};});
  update();}
function update(){var S=SC[cur],st=S.st,r=S.calc(st);hist[cur]=hist[cur]||{};if(touched[cur]&&S.hist)S.hist(st,r,hist[cur]);
  [].forEach.call(body.querySelectorAll('.val[data-v]'),function(v){v.textContent=st[v.dataset.v];});
  body.querySelector('.kpis').innerHTML=S.scores(r,st);var g1=body.querySelector('.g1'),g2=body.querySelector('.g2');g1.innerHTML='';g2.innerHTML='';S.graphs(r,st,g1,g2);
  body.querySelector('.talkbox').innerHTML=S.talk(r,st).map(function(t){return sayH(t[0],t[1],t[2]);}).join('');Cast.fill(body);
  done[cur]=done[cur]||{};var ml=body.querySelector('.missions');ml.innerHTML='';
  S.missions.forEach(function(m,i){var ok=touched[cur]&&m.chk(st,r,hist[cur]);if(ok)done[cur][i]=1;var li=document.createElement('li');li.innerHTML=(done[cur][i]?'<b style="color:var(--gfp)">通过 ✓</b> ':'<span class="note">挑战中</span> ')+m.t;ml.appendChild(li);});}
window.PRACTICE={open:open,set:function(k,st){if(cur!==k)open(k);Object.assign(SC[k].st,st);touched[k]=1;update();return SC[k].missions.map(function(m,i){return !!done[k][i];});},status:function(k){return SC[k].missions.map(function(m,i){return !!(done[k]||{})[i];});},calc:function(k){return SC[k].calc(SC[k].st);}};
var h=(location.hash||'').slice(1);open(SC[h]?h:'speed');
})();
