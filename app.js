/* fsrs.js */
(()=>{var K=Object.defineProperty;var V=(n,t,e)=>t in n?K(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var _=(n,t,e)=>V(n,typeof t!="symbol"?t+"":t,e);var G=class n extends Error{constructor(t="FSRS Error"){var e;super(t),this.name="FSRSError",(e=Error.captureStackTrace)==null||e.call(Error,this,n)}},f=class n extends G{constructor(t){var e;super(t),this.name="FSRSValidationError",(e=Error.captureStackTrace)==null||e.call(Error,this,n)}},h=(n=>(n[n.New=0]="New",n[n.Learning=1]="Learning",n[n.Review=2]="Review",n[n.Relearning=3]="Relearning",n))(h||{}),o=(n=>(n[n.Manual=0]="Manual",n[n.Again=1]="Again",n[n.Hard=2]="Hard",n[n.Good=3]="Good",n[n.Easy=4]="Easy",n))(o||{}),d=class n{static card(t){return{...t,state:n.state(t.state),due:n.time(t.due),last_review:t.last_review?n.time(t.last_review):void 0}}static rating(t){if(typeof t=="string"){let e=t.charAt(0).toUpperCase(),s=t.slice(1).toLowerCase(),i=o[`${e}${s}`];if(i===void 0)throw new f(`Invalid rating:[${t}]`);return i}else if(typeof t=="number")return t;throw new f(`Invalid rating:[${t}]`)}static state(t){if(typeof t=="string"){let e=t.charAt(0).toUpperCase(),s=t.slice(1).toLowerCase(),i=h[`${e}${s}`];if(i===void 0)throw new f(`Invalid state:[${t}]`);return i}else if(typeof t=="number")return t;throw new f(`Invalid state:[${t}]`)}static time(t){if(t instanceof Date)return t;let e=new Date(t);if(typeof t=="object"&&t!==null&&!Number.isNaN(Date.parse(t)||+e))return e;if(typeof t=="string"){let s=Date.parse(t);if(Number.isNaN(s))throw new f(`Invalid date:[${t}]`);return new Date(s)}else if(typeof t=="number")return new Date(t);throw new f(`Invalid date:[${t}]`)}static review_log(t){return{...t,due:n.time(t.due),rating:n.rating(t.rating),state:n.state(t.state),review:n.time(t.review)}}};/* istanbul ignore next -- @preserve */Date.prototype.scheduler=function(n,t){return p(this,n,t)};/* istanbul ignore next -- @preserve */Date.prototype.diff=function(n,t){return M(this,n,t)};/* istanbul ignore next -- @preserve */Date.prototype.format=function(){return J(this)};/* istanbul ignore next -- @preserve */Date.prototype.dueFormat=function(n,t,e){return Q(this,n,t,e)};function p(n,t,e){return new Date(e?d.time(n).getTime()+t*24*60*60*1e3:d.time(n).getTime()+t*60*1e3)}function M(n,t,e){if(!n||!t)throw new f("Invalid date");let s=d.time(n).getTime()-d.time(t).getTime(),i=0;switch(e){case"days":i=Math.floor(s/(1440*60*1e3));break;case"minutes":i=Math.floor(s/(60*1e3));break}return i}function J(n){let t=d.time(n),e=t.getFullYear(),s=t.getMonth()+1,i=t.getDate(),r=t.getHours(),a=t.getMinutes(),l=t.getSeconds();return`${e}-${N(s)}-${N(i)} ${N(r)}:${N(a)}:${N(l)}`}function N(n){return n<10?`0${n}`:`${n}`}var H=[60,60,24,31,12],z=["second","min","hour","day","month","year"];function Q(n,t,e,s=z){n=d.time(n),t=d.time(t),s.length!==z.length&&(s=z);let i=n.getTime()-t.getTime(),r=0;for(i/=1e3,r=0;r<H.length&&!(i<H[r]);r++)i/=H[r];return`${Math.floor(i)}${e?s[r]:""}`}/* istanbul ignore next -- @preserve *//* istanbul ignore next -- @preserve *//* istanbul ignore next -- @preserve */var tt=Object.freeze([o.Again,o.Hard,o.Good,o.Easy]),et=[{start:2.5,end:7,factor:.15},{start:7,end:20,factor:.1},{start:20,end:1/0,factor:.05}];function st(n,t,e){let s=1;for(let a of et)s+=a.factor*Math.max(Math.min(n,a.end)-a.start,0);n=Math.min(n,e);let i=Math.max(2,Math.round(n-s)),r=Math.min(Math.round(n+s),e);return n>t&&(i=Math.max(i,t+1)),i=Math.min(i,r),{min_ivl:i,max_ivl:r}}function x(n,t,e){return Math.min(Math.max(n,t),e)}function w(n,t){let e=10**t;return Math.round(n*e)/e}function it(n,t){let e=Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate()),s=Date.UTC(t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate());return Math.floor((s-e)/864e5)}var nt=n=>{let t=n.slice(-1),e=parseInt(n.slice(0,-1),10);if(Number.isNaN(e)||!Number.isFinite(e)||e<0)throw new f(`Invalid step value: ${n}`);switch(t){case"m":return e;case"h":return e*60;case"d":return e*1440;default:throw new f(`Invalid step unit: ${n}, expected m/h/d`)}},rt=(n,t,e)=>{let s=t===h.Relearning||t===h.Review?n.relearning_steps:n.learning_steps,i=s.length;if(i===0||e>=i)return{};let r=s[0],a=nt,l=()=>a(r),c=()=>{if(i===1)return Math.round(a(r)*1.5);let y=s[1];return Math.round((a(r)+a(y))/2)},u=y=>y<0||y>=i?null:s[y],m=y=>a(y),g={},v=u(Math.max(0,e));if(t===h.Review)return g[o.Again]={scheduled_minutes:a(v),next_step:0},g;{g[o.Again]={scheduled_minutes:l(),next_step:0},g[o.Hard]={scheduled_minutes:c(),next_step:e};let y=u(e+1);if(y){let A=m(y);A&&(g[o.Good]={scheduled_minutes:Math.round(A),next_step:e+1})}}return g};function at(){let n=this.review_time.getTime(),t=this.current.reps,e=this.current.difficulty*this.current.stability;return`${n}_${t}_${e}`}var T=(n=>(n.SCHEDULER="Scheduler",n.LEARNING_STEPS="LearningSteps",n.SEED="Seed",n))(T||{}),D=class{constructor(t,e,s,i){_(this,"last");_(this,"current");_(this,"review_time");_(this,"next",new Map);_(this,"algorithm");_(this,"strategies");_(this,"elapsed_days",0);this.algorithm=s,this.last=d.card(t),this.current=d.card(t),this.review_time=d.time(e),this.strategies=i,this.init()}checkGrade(t){if(!Number.isFinite(t)||t<1||t>4)throw new f(`Invalid grade "${t}",expected 1-4`)}init(){let{state:t,last_review:e}=this.current,s=0;t!==h.New&&e&&(s=it(e,this.review_time)),this.current.last_review=this.review_time,this.elapsed_days=s,this.current.elapsed_days=s,this.current.reps+=1;let i=at;if(this.strategies){let r=this.strategies.get(T.SEED);r&&(i=r)}this.algorithm.seed=i.call(this)}preview(){return{[o.Again]:this.review(o.Again),[o.Hard]:this.review(o.Hard),[o.Good]:this.review(o.Good),[o.Easy]:this.review(o.Easy),[Symbol.iterator]:this.previewIterator.bind(this)}}*previewIterator(){for(let t of tt)yield this.review(t)}review(t){let{state:e}=this.last,s;switch(this.checkGrade(t),e){case h.New:s=this.newState(t);break;case h.Learning:case h.Relearning:s=this.learningState(t);break;case h.Review:s=this.reviewState(t);break}return s}buildLog(t){let{last_review:e,due:s,elapsed_days:i}=this.last;return{rating:t,state:this.current.state,due:e||s,stability:this.current.stability,difficulty:this.current.difficulty,elapsed_days:this.elapsed_days,last_elapsed_days:i,scheduled_days:this.current.scheduled_days,learning_steps:this.current.learning_steps,review:this.review_time}}},k=class{constructor(t){_(this,"c");_(this,"s0");_(this,"s1");_(this,"s2");let e=lt();this.c=1,this.s0=e(" "),this.s1=e(" "),this.s2=e(" "),t==null&&(t=Date.now()),this.s0-=e(t),this.s0<0&&(this.s0+=1),this.s1-=e(t),this.s1<0&&(this.s1+=1),this.s2-=e(t),this.s2<0&&(this.s2+=1)}next(){let t=2091639*this.s0+this.c*23283064365386963e-26;return this.s0=this.s1,this.s1=this.s2,this.c=t|0,this.s2=t-this.c,this.s2}set state(t){this.c=t.c,this.s0=t.s0,this.s1=t.s1,this.s2=t.s2}get state(){return{c:this.c,s0:this.s0,s1:this.s1,s2:this.s2}}};function lt(){let n=4022871197;return function(e){e=String(e);for(let s=0;s<e.length;s++){n+=e.charCodeAt(s);let i=.02519603282416938*n;n=i>>>0,i-=n,i*=n,n=i>>>0,i-=n,n+=i*4294967296}return(n>>>0)*23283064365386963e-26}}function ot(n){let t=new k(n),e=()=>t.next();return e.int32=()=>t.next()*4294967296|0,e.double=()=>e()+(e()*2097152|0)*11102230246251565e-32,e.state=()=>t.state,e.importState=s=>(t.state=s,e),e}var ct="5.4.2",ht=.9,ut=36500,dt=!1,F=!0,_t=Object.freeze(["1m","10m"]),ft=Object.freeze(["10m"]),xt=`v${ct} using FSRS-6.0`,b=.001;var L=100,j=.5,gt=.1542,Y=Object.freeze([.212,1.2931,2.3065,8.2956,6.4133,.8334,3.0194,.001,1.8722,.1666,.796,1.4835,.0614,.2629,1.6483,.6014,1.8729,.5425,.0912,.0658,gt]),W=2,mt=(n,t=F)=>[[b,L],[b,L],[b,L],[b,L],[1,10],[.001,4],[.001,4],[.001,.75],[0,4.5],[0,.8],[.001,3.5],[.001,5],[.001,.25],[.001,.9],[0,4],[0,1],[1,6],[0,n],[0,n],[t?.01:0,.8],[.1,.8]],S=(n,t,e=F)=>{let s=mt(W,e).slice(0,n.length);if(Math.max(0,t)>1){let i=x(n[11]||0,s[11][0],s[11][1]),r=x(n[13]||0,s[13][0],s[13][1]),a=x(n[14]||0,s[14][0],s[14][1]),l=-(Math.log(i)+Math.log(Math.pow(2,r)-1)+a*.3)/t,c=x(w(Math.sqrt(Math.max(l,0)),8),.01,W);s[17]&&(s[17]=[s[17][0],c]),s[18]&&(s[18]=[s[18][0],c])}return s.map(([i,r],a)=>x(n[a]||0,i,r))};var O=(n,t=0,e=F)=>{if(n===void 0)return[...Y];switch(n.length){case 21:return S(Array.from(n),t,e);case 19:return console.debug("[FSRS-6]auto fill w from 19 to 21 length"),S(Array.from(n),t,e).concat([0,j]);case 17:{let s=S(Array.from(n),t,e);return s[4]=+(s[5]*2+s[4]).toFixed(8),s[5]=+(Math.log(s[5]*3+1)/3).toFixed(8),s[6]=+(s[6]+.5).toFixed(8),console.debug("[FSRS-6]auto fill w from 17 to 21 length"),s.concat([0,0,0,j])}default:return console.warn("[FSRS]Invalid parameters length, using default parameters"),[...Y]}},yt=n=>{var r,a;let t=Array.isArray(n==null?void 0:n.learning_steps)?n.learning_steps:_t,e=Array.isArray(n==null?void 0:n.relearning_steps)?n.relearning_steps:ft,s=(r=n==null?void 0:n.enable_short_term)!=null?r:F,i=O(n==null?void 0:n.w,e.length,s);return{request_retention:(n==null?void 0:n.request_retention)||ht,maximum_interval:(n==null?void 0:n.maximum_interval)||ut,w:i,enable_fuzz:(a=n==null?void 0:n.enable_fuzz)!=null?a:dt,enable_short_term:s,learning_steps:t,relearning_steps:e}};function I(n,t){let e={due:n?d.time(n):new Date,stability:0,difficulty:0,elapsed_days:0,scheduled_days:0,reps:0,lapses:0,learning_steps:0,state:h.New,last_review:void 0};return t&&typeof t=="function"?t(e):e}var Z=n=>{let t=typeof n=="number"?-n:-n[20],e=Math.exp(Math.pow(t,-1)*Math.log(.9))-1;return{decay:t,factor:w(e,8)}};function C(n,t,e){let{decay:s,factor:i}=Z(n);return w(Math.pow(1+i*t/e,s),8)}var U=class{constructor(t){_(this,"param");_(this,"intervalModifier");_(this,"_seed");_(this,"prepare_parameters",t=>{let e=yt(t);return e.w=S(Array.from(e.w),e.relearning_steps.length,e.enable_short_term),e});_(this,"forgetting_curve");this.param=new Proxy(this.prepare_parameters(t),this.params_handler_proxy()),this.intervalModifier=this.calculate_interval_modifier(this.param.request_retention),this.forgetting_curve=C.bind(this,this.param.w)}get interval_modifier(){return this.intervalModifier}set seed(t){this._seed=t}calculate_interval_modifier(t){if(t<=0||t>1)throw new f("Requested retention rate should be in the range (0,1]");let{decay:e,factor:s}=Z(this.param.w);return w((Math.pow(t,1/e)-1)/s,8)}get parameters(){return this.param}set parameters(t){this.update_parameters(t)}params_handler_proxy(){let t=this;return{set:function(e,s,i){return s==="request_retention"&&Number.isFinite(i)?t.intervalModifier=t.calculate_interval_modifier(Number(i)):s==="w"&&(i=O(i,e.relearning_steps.length,e.enable_short_term),i=S(Array.from(i),e.relearning_steps.length,e.enable_short_term),t.forgetting_curve=C.bind(this,i),t.intervalModifier=t.calculate_interval_modifier(Number(e.request_retention))),Reflect.set(e,s,i),!0}}}update_parameters(t){let e=this.prepare_parameters(t);for(let s in e){let i=s;this.param[i]=e[i]}}init_stability(t){return Math.max(this.param.w[t-1],.1)}init_difficulty(t){let e=this.param.w,s=e[4]-Math.exp((t-1)*e[5])+1;return w(s,8)}apply_fuzz(t,e){if(!this.param.enable_fuzz||t<2.5)return Math.round(t);let i=ot(this._seed)(),{min_ivl:r,max_ivl:a}=st(t,e,this.param.maximum_interval);return Math.floor(i*(a-r+1)+r)}next_interval(t,e){let s=Math.min(Math.max(1,Math.round(t*this.intervalModifier)),this.param.maximum_interval);return this.apply_fuzz(s,e)}linear_damping(t,e){return w(t*(10-e)/9,8)}next_difficulty(t,e){let s=-this.param.w[6]*(e-3),i=t+this.linear_damping(s,t);return x(this.mean_reversion(this.init_difficulty(o.Easy),i),1,10)}mean_reversion(t,e){let s=this.param.w;return w(s[7]*t+(1-s[7])*e,8)}next_recall_stability(t,e,s,i){let r=this.param.w,a=o.Hard===i?r[15]:1,l=o.Easy===i?r[16]:1;return w(x(e*(1+Math.exp(r[8])*(11-t)*Math.pow(e,-r[9])*(Math.exp((1-s)*r[10])-1)*a*l),b,36500),8)}next_forget_stability(t,e,s){let i=this.param.w;return w(x(i[11]*Math.pow(t,-i[12])*(Math.pow(e+1,i[13])-1)*Math.exp((1-s)*i[14]),b,36500),8)}next_short_term_stability(t,e){let s=this.param.w,i=Math.pow(t,-s[19])*Math.exp(s[17]*(e-3+s[18])),r=e>=o.Hard?Math.max(i,1):i;return w(x(t*r,b,36500),8)}next_state(t,e,s,i){let{difficulty:r,stability:a}=t!=null?t:{difficulty:0,stability:0};if(e<0)throw new f(`Invalid delta_t "${e}"`);if(s<0||s>4)throw new f(`Invalid grade "${s}"`);if(r===0&&a===0)return{difficulty:x(this.init_difficulty(s),1,10),stability:this.init_stability(s)};if(s===0)return{difficulty:r,stability:a};if(r<1||a<b)throw new f(`Invalid memory state { difficulty: ${r}, stability: ${a} }`);let l=this.param.w;i=typeof i=="number"?i:this.forgetting_curve(e,a);let c;if(e===0&&this.param.enable_short_term)c=this.next_short_term_stability(a,s);else if(s===1){let m=this.next_forget_stability(r,a,i),[g,v]=[0,0];this.param.enable_short_term&&(g=l[17],v=l[18]);let y=a/Math.exp(g*v);c=x(w(y,8),b,m)}else c=this.next_recall_stability(r,a,i,s);return{difficulty:this.next_difficulty(r,s),stability:c}}},R=class extends D{constructor(e,s,i,r){super(e,s,i,r);_(this,"learningStepsStrategy");let a=rt;if(this.strategies){let l=this.strategies.get(T.LEARNING_STEPS);l&&(a=l)}this.learningStepsStrategy=a}getLearningInfo(e,s){var c,u,m,g;let i=this.algorithm.parameters;e.learning_steps=e.learning_steps||0;let r=this.learningStepsStrategy(i,e.state,e.learning_steps),a=Math.max(0,(u=(c=r[s])==null?void 0:c.scheduled_minutes)!=null?u:0),l=Math.max(0,(g=(m=r[s])==null?void 0:m.next_step)!=null?g:0);return{scheduled_minutes:a,next_steps:l}}applyLearningSteps(e,s,i){let{scheduled_minutes:r,next_steps:a}=this.getLearningInfo(this.current,s);if(r>0&&r<1440)e.learning_steps=a,e.scheduled_days=0,e.state=i,e.due=p(this.review_time,Math.round(r),!1);else if(e.state=h.Review,r>=1440)e.learning_steps=a,e.due=p(this.review_time,Math.round(r),!1),e.scheduled_days=Math.floor(r/1440);else{e.learning_steps=0;let l=this.algorithm.next_interval(e.stability,this.elapsed_days);e.scheduled_days=l,e.due=p(this.review_time,l,!0)}}newState(e){let s=this.next.get(e);if(s)return s;let i=this.next_ds(this.elapsed_days,e);this.applyLearningSteps(i,e,h.Learning);let r={card:i,log:this.buildLog(e)};return this.next.set(e,r),r}learningState(e){let s=this.next.get(e);if(s)return s;let i=this.next_ds(this.elapsed_days,e);this.applyLearningSteps(i,e,this.last.state);let r={card:i,log:this.buildLog(e)};return this.next.set(e,r),r}reviewState(e){let s=this.next.get(e);if(s)return s;let i=this.elapsed_days,r=this.algorithm.forgetting_curve(i,this.current.stability),a=this.next_ds(i,o.Again,r),l=this.next_ds(i,o.Hard,r),c=this.next_ds(i,o.Good,r),u=this.next_ds(i,o.Easy,r);this.next_interval(l,c,u,i),this.next_state(l,c,u),this.applyLearningSteps(a,o.Again,h.Relearning),a.lapses+=1;let m={card:a,log:this.buildLog(o.Again)},g={card:l,log:super.buildLog(o.Hard)},v={card:c,log:super.buildLog(o.Good)},y={card:u,log:super.buildLog(o.Easy)};return this.next.set(o.Again,m),this.next.set(o.Hard,g),this.next.set(o.Good,v),this.next.set(o.Easy,y),this.next.get(e)}next_ds(e,s,i){let r=this.algorithm.next_state({difficulty:this.current.difficulty,stability:this.current.stability},e,s,i),a=d.card(this.current);return a.difficulty=r.difficulty,a.stability=r.stability,a}next_interval(e,s,i,r){let a,l;a=this.algorithm.next_interval(e.stability,r),l=this.algorithm.next_interval(s.stability,r),a=Math.min(a,l),l=Math.max(l,a+1);let c=Math.max(this.algorithm.next_interval(i.stability,r),l+1);e.scheduled_days=a,e.due=p(this.review_time,a,!0),s.scheduled_days=l,s.due=p(this.review_time,l,!0),i.scheduled_days=c,i.due=p(this.review_time,c,!0)}next_state(e,s,i){e.state=h.Review,e.learning_steps=0,s.state=h.Review,s.learning_steps=0,i.state=h.Review,i.learning_steps=0}},$=class extends D{newState(t){let e=this.next.get(t);if(e)return e;this.current.scheduled_days=0,this.current.elapsed_days=0;let s=0,i=this.next_ds(s,o.Again),r=this.next_ds(s,o.Hard),a=this.next_ds(s,o.Good),l=this.next_ds(s,o.Easy);return this.next_interval(i,r,a,l,s),this.next_state(i,r,a,l),this.update_next(i,r,a,l),this.next.get(t)}next_ds(t,e,s){let i=this.algorithm.next_state({difficulty:this.current.difficulty,stability:this.current.stability},t,e,s),r=d.card(this.current);return r.difficulty=i.difficulty,r.stability=i.stability,r}learningState(t){return this.reviewState(t)}reviewState(t){let e=this.next.get(t);if(e)return e;let s=this.elapsed_days,i=this.algorithm.forgetting_curve(s,this.current.stability),r=this.next_ds(s,o.Again,i),a=this.next_ds(s,o.Hard,i),l=this.next_ds(s,o.Good,i),c=this.next_ds(s,o.Easy,i);return this.next_interval(r,a,l,c,s),this.next_state(r,a,l,c),r.lapses+=1,this.update_next(r,a,l,c),this.next.get(t)}next_interval(t,e,s,i,r){let a,l,c,u;a=this.algorithm.next_interval(t.stability,r),l=this.algorithm.next_interval(e.stability,r),c=this.algorithm.next_interval(s.stability,r),u=this.algorithm.next_interval(i.stability,r),a=Math.min(a,l),l=Math.max(l,a+1),c=Math.max(c,l+1),u=Math.max(u,c+1),t.scheduled_days=a,t.due=p(this.review_time,a,!0),e.scheduled_days=l,e.due=p(this.review_time,l,!0),s.scheduled_days=c,s.due=p(this.review_time,c,!0),i.scheduled_days=u,i.due=p(this.review_time,u,!0)}next_state(t,e,s,i){t.state=h.Review,t.learning_steps=0,e.state=h.Review,e.learning_steps=0,s.state=h.Review,s.learning_steps=0,i.state=h.Review,i.learning_steps=0}update_next(t,e,s,i){let r={card:t,log:this.buildLog(o.Again)},a={card:e,log:super.buildLog(o.Hard)},l={card:s,log:super.buildLog(o.Good)},c={card:i,log:super.buildLog(o.Easy)};this.next.set(o.Again,r),this.next.set(o.Hard,a),this.next.set(o.Good,l),this.next.set(o.Easy,c)}},q=class{constructor(t){_(this,"fsrs");this.fsrs=t}replay(t,e,s){return this.fsrs.next(t,e,s)}handleManualRating(t,e,s,i,r,a,l){if(typeof e=="undefined")throw new f("reschedule: state is required for manual rating");let c,u;if(e===h.New)c={rating:o.Manual,state:e,due:l!=null?l:s,stability:t.stability,difficulty:t.difficulty,elapsed_days:i,last_elapsed_days:t.elapsed_days,scheduled_days:t.scheduled_days,learning_steps:t.learning_steps,review:s},u=I(s),u.last_review=s;else{if(typeof l=="undefined")throw new f("reschedule: due is required for manual rating");let m=M(l,s,"days");c={rating:o.Manual,state:t.state,due:t.last_review||t.due,stability:t.stability,difficulty:t.difficulty,elapsed_days:i,last_elapsed_days:t.elapsed_days,scheduled_days:t.scheduled_days,learning_steps:t.learning_steps,review:s},u={...t,state:e,due:l,last_review:s,stability:r||t.stability,difficulty:a||t.difficulty,elapsed_days:i,scheduled_days:m,reps:t.reps+1}}return{card:u,log:c}}reschedule(t,e){let s=[],i=I(t.due);for(let r of e){let a;if(r.review=d.time(r.review),r.rating===o.Manual){let l=0;i.state!==h.New&&i.last_review&&(l=M(r.review,i.last_review,"days")),a=this.handleManualRating(i,r.state,r.review,l,r.stability,r.difficulty,r.due?d.time(r.due):void 0)}else a=this.replay(i,r.review,r.rating);s.push(a),i=a.card}return s}calculateManualRecord(t,e,s,i){if(!s)return null;let{card:r,log:a}=s,l=d.card(t);return l.due.getTime()===r.due.getTime()?null:(l.scheduled_days=M(r.due,l.due,"days"),this.handleManualRating(l,r.state,d.time(e),a.elapsed_days,i?r.stability:void 0,i?r.difficulty:void 0,r.due))}};function E(n,t){return typeof t=="function"?t(n):n}var P=class extends U{constructor(e){super(e);_(this,"strategyHandler",new Map);_(this,"Scheduler");let{enable_short_term:s}=this.parameters;this.Scheduler=s?R:$}params_handler_proxy(){let e=this;return{set:function(s,i,r){return i==="request_retention"&&Number.isFinite(r)?e.intervalModifier=e.calculate_interval_modifier(Number(r)):i==="enable_short_term"?e.Scheduler=r===!0?R:$:i==="w"&&(r=O(r,s.relearning_steps.length,s.enable_short_term),r=S(Array.from(r),s.relearning_steps.length,s.enable_short_term),e.forgetting_curve=C.bind(this,r),e.intervalModifier=e.calculate_interval_modifier(Number(s.request_retention))),Reflect.set(s,i,r),!0}}}useStrategy(e,s){return this.strategyHandler.set(e,s),this}clearStrategy(e){return e?this.strategyHandler.delete(e):this.strategyHandler.clear(),this}getScheduler(e,s){let r=this.strategyHandler.get(T.SCHEDULER)||this.Scheduler;return new r(e,s,this,this.strategyHandler)}repeat(e,s,i){let a=this.getScheduler(e,s).preview();return E(a,i)}next(e,s,i,r){let a=this.getScheduler(e,s),l=d.rating(i);if(l===o.Manual)throw new f("Cannot review a manual rating");let c=a.review(l);return E(c,r)}get_retrievability(e,s,i=!0){let r=d.card(e);s=s?d.time(s):new Date;let a=r.state!==h.New?Math.max(M(s,r.last_review,"days"),0):0,l=r.state!==h.New?this.forgetting_curve(a,+r.stability.toFixed(8)):0;return i?`${(l*100).toFixed(2)}%`:l}rollback(e,s,i){let r=d.card(e),a=d.review_log(s);if(a.rating===o.Manual)throw new f("Cannot rollback a manual rating");let l,c,u;switch(a.state){case h.New:l=a.due,c=void 0,u=0;break;case h.Learning:case h.Relearning:case h.Review:l=a.review,c=a.due,u=r.lapses-(a.rating===o.Again&&a.state===h.Review?1:0);break}let m={...r,due:l,stability:a.stability,difficulty:a.difficulty,elapsed_days:a.last_elapsed_days,scheduled_days:a.scheduled_days,reps:Math.max(0,r.reps-1),lapses:Math.max(0,u),learning_steps:a.learning_steps,state:a.state,last_review:c};return E(m,i)}forget(e,s,i=!1,r){let a=d.card(e);s=d.time(s);let l=a.state===h.New?0:M(s,a.due,"days"),c={rating:o.Manual,state:a.state,due:a.due,stability:a.stability,difficulty:a.difficulty,elapsed_days:0,last_elapsed_days:a.elapsed_days,scheduled_days:l,learning_steps:a.learning_steps,review:s},m={card:{...a,due:s,stability:0,difficulty:0,elapsed_days:0,scheduled_days:0,reps:i?0:a.reps,lapses:i?0:a.lapses,learning_steps:0,state:h.New,last_review:a.last_review},log:c};return E(m,r)}reschedule(e,s=[],i={}){let{recordLogHandler:r,reviewsOrderBy:a,skipManual:l=!0,now:c=new Date,update_memory_state:u=!1}=i;a&&typeof a=="function"&&s.sort(a),l&&(s=s.filter(B=>B.rating!==o.Manual));let m=new q(this),g=m.reschedule(i.first_card||I(),s),v=g.length,y=d.card(e),A=m.calculateManualRecord(y,c,v?g[v-1]:void 0,u);return{collections:typeof r=="function"?g.map(r):g,reschedule_item:A?E(A,r):null}}},X=n=>new P(n||{});var wt={\uC220\uC220:o.Good,\uBC84\uBC85:o.Hard,\uB9C9\uD798:o.Again};window.StackUpFsrs={interval(stability,retention){return X({request_retention:retention,enable_short_term:!1,enable_fuzz:!1}).next_interval(stability,0)},rate(n,t,e,s){var l,c;let i=new Date(e),a=X({request_retention:s,enable_short_term:!1,enable_fuzz:!1}).next(n||I(i),i,wt[t]).card;return{...a,due:a.due.getTime(),last_review:(c=(l=a.last_review)==null?void 0:l.getTime())!=null?c:null}}};})();

;
/* test-mode.js */
const requestedTestMode = new URL(location.href).searchParams.get('test') === '1';
const beginnerCourse = window.StackUpBeginner?.course === true;
const coursePreference = key => beginnerCourse ? 'stackup_beginner_' + key : key;
let testMode = false;
let testDay = '';
const DEFAULT_TEST_TIME = '01:00';
let testTime = DEFAULT_TEST_TIME;

function testStorageKey(kind) {
    const prefix = beginnerCourse ? 'stackup_beginner_test_' : 'stackup_test_';
    return prefix + currentUserUid + '_' + kind;
}

function simulatedNow() {
    return testMode && testDay ? Date.parse(testDay + 'T' + testTime + ':00+09:00') : Date.now();
}

function loadTestDate() {
    if (!testMode) return;
    const bar = document.getElementById('test-controls');
    const firstDay = beginnerCourse ? StackUpBeginnerCourses.firstDay : FIRST_MISSION;
    testDay = localStorage.getItem(testStorageKey('date')) || firstDay;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(testDay) || !Number.isFinite(utcDay(testDay))) testDay = firstDay;
    document.getElementById('test-date').value = testDay;
    const savedTime = localStorage.getItem(testStorageKey('time'));
    testTime = savedTime && /^([01]\d|2[0-3]):[0-5]\d$/.test(savedTime) ? savedTime : DEFAULT_TEST_TIME;
    document.getElementById('test-time').value = testTime;
    bar.hidden = false;
    updateStackClock();
}

function setTestDate(value) {
    if (!testMode || !currentUserUid) return;
    const input = document.getElementById('test-date');
    if (!value || !Number.isFinite(utcDay(value))) { input.value = testDay; return; }
    if (activeCapture) {
        input.value = testDay;
        alert('녹음을 마친 뒤 날짜를 바꿔 주세요.');
        return;
    }
    testDay = value;
    input.value = testDay;
    localStorage.setItem(testStorageKey('date'), testDay);
    updateStackClock();
    calendarMonth = testDay.slice(0, 7);
    showEntryScreen();
}

function setTestTime(value) {
    const input = document.getElementById('test-time');
    if (!testMode || !currentUserUid || activeCapture || !/^([01]\d|2[0-3]):[0-5]\d$/.test(value)) {
        input.value = testTime;
        return;
    }
    testTime = value;
    localStorage.setItem(testStorageKey('time'), value);
    updateStackClock();
    showEntryScreen();
}

function moveTestDate(days) {
    setTestDate(isoDay(utcDay(testDay) + days * DAY_MS));
}

function switchTestMode(enabled) {
    if (enabled && !adminAllowed) return;
    const url = new URL(location.href);
    if (enabled) url.searchParams.set('test', '1');
    else url.searchParams.delete('test');
    location.assign(url.toString());
}

async function clearTestProgress() {
    if (!testMode || !currentUserUid || activeCapture) return;
    if (!confirm('이 브라우저에 저장된 테스트 미션·복습·회독·줍줍 기록을 초기화할까요?')) return;
    localStorage.removeItem(testStorageKey('progress'));
    localStorage.removeItem(testStorageKey('admin-members'));
    sessionRecordCache.forEach(releaseQuizRecordingSource);
    sessionRecordCache.clear();
    clearMissionState();
    await readLocalMissionRecordings(currentUserUid, true);
    showEntryScreen();
    fetchUserProgressFromFirestore();
}

function readTestProgress() {
    const raw = localStorage.getItem(testStorageKey('progress'));
    return raw ? JSON.parse(raw) : {};
}

function writeTestProgress(data, patch) {
    localStorage.setItem(testStorageKey('progress'), JSON.stringify(mergeMissionMaps(data, patch)));
}

async function readProgressDocument(uid) {
    if (testMode) return readTestProgress();
    return (await userDocument(uid).get()).data() || {};
}

async function saveProgressFields(uid, patch) {
    if (testMode) writeTestProgress(readTestProgress(), patch);
    else await userDocument(uid).set(patch, { merge: true });
}

async function transactProgress(uid, build) {
    if (testMode) {
        const data = readTestProgress();
        const { patch, value } = build(data);
        if (patch) writeTestProgress(data, patch);
        return value;
    }
    const ref = userDocument(uid);
    return db.runTransaction(async transaction => {
        const data = (await transaction.get(ref)).data() || {};
        const { patch, value } = build(data);
        if (patch) transaction.set(ref, patch, { merge: true });
        return value;
    });
}

;
/* mission-recordings.js */
const missionRecordings = new Map();
let missionRecordingDatabase;
let initialMissionRecordings;

function openMissionRecordingDatabase() {
    missionRecordingDatabase ||= new Promise((resolve, reject) => {
        const request = indexedDB.open('stackup-mission-recordings', 1);
        request.onupgradeneeded = () => {
            request.result.createObjectStore('clips', { keyPath: ['scope', 'date'] }).createIndex('scope', 'scope');
        };
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    }).catch(error => {
        missionRecordingDatabase = null;
        throw error;
    });
    return missionRecordingDatabase;
}

function recordingScope(uid) {
    const prefix = beginnerCourse ? (testMode ? 'beginner-test:' : 'beginner:') : (testMode ? 'test:' : 'live:');
    return prefix + uid;
}

async function editLocalMissionRecordings(edit) {
    const database = await openMissionRecordingDatabase();
    return new Promise((resolve, reject) => {
        const transaction = database.transaction('clips', 'readwrite');
        transaction.oncomplete = () => resolve();
        transaction.onabort = () => reject(transaction.error);
        edit(transaction.objectStore('clips'));
    });
}

function keepMissionRecording(date, file, expiresAt = missionDeadline(date)) {
    const old = missionRecordings.get(date);
    if (old) URL.revokeObjectURL(old.url);
    missionRecordings.set(date, { file, expiresAt, url: URL.createObjectURL(file) });
}

async function storeMissionRecording(date, file, expiresAt = missionDeadline(date)) {
    if (!currentUserUid || simulatedNow() >= expiresAt) return false;
    const scope = recordingScope(currentUserUid);
    keepMissionRecording(date, file, expiresAt);
    try {
        await editLocalMissionRecordings(store => store.put({ scope, date, file, expiresAt }));
        return true;
    } catch {
        return false;
    }
}

async function readLocalMissionRecordings(uid, removeAll = false, restore = false) {
    const scope = recordingScope(uid);
    try {
        await editLocalMissionRecordings(store => {
            const request = store.index('scope').openCursor(IDBKeyRange.only(scope));
            request.onsuccess = () => {
                const cursor = request.result;
                if (!cursor) return;
                const { date, file, expiresAt = missionDeadline(cursor.value.date) } = cursor.value;
                if (removeAll || simulatedNow() >= expiresAt) cursor.delete();
                else if (restore && uid === currentUserUid && !missionRecordings.has(date)) keepMissionRecording(date, file, expiresAt);
                cursor.continue();
            };
        });
    } catch {
        // Recording remains usable in the open page when the browser blocks local storage.
    }
}

function restoreMissionRecordings(uid) {
    return readLocalMissionRecordings(uid, false, true);
}

function releaseMissionRecordings() {
    for (const clip of missionRecordings.values()) URL.revokeObjectURL(clip.url);
    missionRecordings.clear();
}

function expireMissionRecordings() {
    let expired = false;
    for (const [date, clip] of missionRecordings) {
        if (simulatedNow() < clip.expiresAt) continue;
        URL.revokeObjectURL(clip.url);
        missionRecordings.delete(date);
        expired = true;
    }
    if (expired && currentUserUid) void readLocalMissionRecordings(currentUserUid);
    return expired;
}

;
/* home.js */
const MISSION_PARTS = [
    ['mystory', 'MS'], ['useful_mystory', 'MS UE'], ['grammar', 'GRMR'],
    ['realconvo', 'RC'], ['useful_realconvo', 'RC UE']
];
const MISSION_PART_TITLES = {
    mystory: 'My Story',
    useful_mystory: 'Useful Expressions(MS)',
    grammar: 'Grammar',
    realconvo: 'Real Conversation',
    useful_realconvo: 'Useful Expressions(RC)'
};
const TRACKER_PARTS = beginnerCourse ? [['mystory', '본문']] : [
    ['mystory', 'MS'], ['useful_mystory', 'MS UE'], ['live_mystory', 'MS Live'], ['grammar', 'GRMR'],
    ['realconvo', 'RC'], ['useful_realconvo', 'RC UE'], ['live_realconvo', 'RC Live']
];
const DAY_MS = 86400000;
const KST_OFFSET = 9 * 3600000;
const MISSION_GRACE_MS = 2 * 3600000;
const FIRST_MISSION = '2026-12-07';
const FIRST_REVIEW_MISSION = '2026-12-08';
// Korean public holidays from the first cohort through the 2027 calendar year.
const MISSION_HOLIDAYS = new Set([
    '2026-12-25', '2027-01-01', '2027-02-06', '2027-02-07', '2027-02-08', '2027-02-09', '2027-03-01',
    '2027-05-01', '2027-05-03', '2027-05-05', '2027-05-13', '2027-06-06', '2027-07-17', '2027-07-19',
    '2027-08-15', '2027-08-16', '2027-09-14', '2027-09-15', '2027-09-16', '2027-10-03', '2027-10-04',
    '2027-10-09', '2027-10-11', '2027-12-25', '2027-12-27'
]);
function isMissionRestDay(date) {
    return isWeekend(date) || MISSION_HOLIDAYS.has(date);
}
function restDayLabel(date) {
    return MISSION_HOLIDAYS.has(date) ? '공휴일' : '주말';
}
const isoDay = value => new Date(value).toISOString().slice(0, 10);
const kstDay = (value = simulatedNow()) => isoDay(Number(value) + KST_OFFSET);
const utcDay = date => Date.parse(date + 'T00:00:00Z');
const SCHEDULE = new Map();

function isWeekend(date) {
    const weekday = new Date(utcDay(date)).getUTCDay();
    return weekday === 0 || weekday === 6;
}

function optionalReviewDay(date) {
    return date >= (beginnerCourse ? StackUpBeginnerCourses.firstDay : FIRST_MISSION) && isMissionRestDay(date);
}

function missionReviewRecord(state, date) {
    return beginnerCourse ? state.beginnerReviewPlans?.[date] : state.days?.[date]?.review;
}

function planMissionRound(start, daily = 1) {
    if (!Number.isInteger(daily) || daily < 1 || !Number.isFinite(utcDay(start)) || isoDay(utcDay(start)) !== start) return [];
    const days = [];
    const total = 12 * MISSION_PARTS.length;
    for (let time = utcDay(start), index = 0; index < total; time += DAY_MS) {
        const date = isoDay(time);
        if (isMissionRestDay(date)) continue;
        const lessons = [];
        for (let n = 0; n < daily && index < total; n++, index++) {
            const [part, label] = MISSION_PARTS[index % MISSION_PARTS.length];
            const chapter = String(Math.floor(index / MISSION_PARTS.length) + 1).padStart(2, '0');
            lessons.push({chapter, part, label, number: index + 1});
        }
        days.push({date, ...lessons[0], lessons});
    }
    return days;
}
const currentRound = planMissionRound(FIRST_MISSION);
function firstRoundDay(date) {
    return date === FIRST_MISSION || SCHEDULE.get(date)?.number === 1;
}
if (!beginnerCourse) for (const mission of currentRound) SCHEDULE.set(mission.date, mission);

const REVIEW_RETENTIONS = [80, 85, 90, 95];
const DEFAULT_REVIEW_SETTINGS = { limit: 30, retention: 90 };
const REVIEW_STATUS_WEIGHTS = { '술술': 0.1, '버벅': 0.5, '막힘': 0.4 };
let missionState = {};
let legacyRounds = new Set();
let calendarMonth = '';
let calendarDeadlineDate = '';
let makeupMissionDate = '';
let displayedMissionGraceDay = '';
let renderedHomeDate = '';
let renderedCalendarDay = '';
let studySession = null;
let pendingRecordingMission = null;
let pendingTrackerReturn = false;
let pendingBeginnerMission = null;
let trackerStudyOrigin = null;
let homeEntryId = 0;
let dailyReview = null;
const ROUND_RECORDED_MESSAGE = '1회독 추가';
let appNoticeTimer;

function showAppNotice(message, { square = false } = {}) {
    const notice = document.getElementById('app-notice');
    clearTimeout(appNoticeTimer);
    notice.classList.toggle('app-notice-square', square);
    notice.textContent = message;
    appNoticeTimer = setTimeout(() => { notice.textContent = ''; }, 2000);
}

function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
}

function missionButton(label, className, action) {
    const button = element('button', className, label);
    button.type = 'button';
    button.onclick = action;
    return button;
}

function loadMissionState(data) {
    missionState = data.stackUpHome || {};
    const legacyParts = ['mystory', 'useful_mystory', 'realconvo', 'useful_realconvo', 'grammar'];
    legacyRounds = missionState.roundsReset ? new Set() : new Set(currentRound
        .filter(mission => data['course_20261207_' + mission.number + '_firstStudy'])
        .map(mission => mission.chapter + '_' + legacyParts[(mission.number - 1) % legacyParts.length]));
}

function clearMissionState() {
    releaseMissionRecordings();
    missionState = {};
    legacyRounds.clear();
    calendarMonth = '';
    jubCalendarMonth = '';
    beginnerMissionDate = '';
    makeupMissionDate = '';
    studySession = null;
    pendingRecordingMission = null;
    pendingTrackerReturn = false;
    pendingBeginnerMission = null;
    trackerStudyOrigin = null;
    dailyReview = null;
}

async function updateMissionState(makePatch, { refreshHome = true } = {}) {
    if (!progressReady || !currentUserUid) throw new Error('회원 기록을 불러오는 중이에요.');
    const uid = currentUserUid;
    const result = await transactProgress(uid, document => {
        const data = withSharedJubProgress(document);
        const oldState = data.stackUpHome || {};
        const promotion = promotePracticeReviews(oldState);
        const state = promotion ? mergeMissionMaps(oldState, promotion) : oldState;
        const change = makePatch(state, data);
        const patch = promotion ? mergeMissionMaps({ stackUpHome: promotion }, change || {}) : change;
        if (patch?.cardStats) {
            const day = kstDay();
            const entries = [...(state.ratingHistory?.[day] || [])];
            const known = new Set(entries.map(item => item.key));
            for (const key of Object.keys(patch.cardStats)) {
                if (!known.has(key)) {
                    const rating = data.cardStats?.[key] ?? null;
                    entries.push({key, rating, ...(rating == null && {initial:patch.cardStats[key]})});
                }
            }
            patch.stackUpHome = mergeMissionMaps(patch.stackUpHome || {}, {
                ratingHistoryStart: state.ratingHistoryStart && state.ratingHistoryStart < day ? state.ratingHistoryStart : day,
                ratingHistory:{[day]:entries}
            });
        }
        return { patch, value: { state, patch } };
    });
    if (uid !== currentUserUid) throw new Error('로그인 정보가 바뀌었어요.');
    missionState = mergeMissionMaps(result.state, result.patch?.stackUpHome || {});
    if (beginnerCourse && result.patch?.stackUpHome?.rounds) expressionSearchCatalog = null;
    if (result.patch?.cardStats) Object.assign(cardStats, result.patch.cardStats);
    if (refreshHome) renderStackUpHome();
    return missionState;
}

function mergeMissionMaps(existing, patch) {
    const result = { ...existing };
    for (const [key, value] of Object.entries(patch)) {
        Object.defineProperty(result, key, {
            value: value && typeof value === 'object' && !Array.isArray(value)
                ? mergeMissionMaps(existing[key] || {}, value) : value,
            enumerable: true, configurable: true, writable: true
        });
    }
    return result;
}

function missionDeadline(date) {
    return utcDay(date) + DAY_MS - KST_OFFSET + MISSION_GRACE_MS;
}

function missionCompletionTimes(date, day) {
    return firstRoundDay(date) ? [day?.recordedAt] : [day?.recordedAt, day?.review?.completedAt];
}

function missionCertification(date, now, state = missionState) {
    if (beginnerCourse) {
        const keys = StackUpBeginnerCourses.missionKeys(date);
        if (!keys.length || date > kstDay(now)) return '';
        const entries = state.beginnerDates?.[date] || {};
        const times = keys.map(key => entries[key] === true ? utcDay(date) - KST_OFFSET : Date.parse(entries[key]));
        const deadline = missionDeadline(date);
        if (times.every(time => Number.isFinite(time) && time <= now)) {
            return times.every(time => time < deadline) ? 'complete' : 'makeup';
        }
        return now >= deadline ? 'missed' : '';
    }
    if (!SCHEDULE.has(date)) return '';
    const times = missionCompletionTimes(date, state.days?.[date]).map(time => Date.parse(time));
    const deadline = missionDeadline(date);
    if (times.every(Number.isFinite)) return times.every(time => time <= deadline) ? 'complete' : 'makeup';
    return now >= deadline ? 'missed' : '';
}

function certificationStages(date, now, state) {
    const scheduled = beginnerCourse ? StackUpBeginnerCourses.missionKeys(date) : [];
    const optional = optionalReviewDay(date);
    const deadline = missionDeadline(date);
    const progressTimes = optional ? [] : beginnerCourse
        ? scheduled.map(key => {
            const value = state.beginnerDates?.[date]?.[key];
            return value === true ? utcDay(date) - KST_OFFSET : Date.parse(value);
        })
        : [Date.parse(state.days?.[date]?.recordedAt)];
    const reviewTime = Date.parse(missionReviewRecord(state, date)?.completedAt);
    const progress = optional ? Boolean(state.weekendProgress?.[date] || state.days?.[date]?.recordedAt)
        : progressTimes.length > 0 && progressTimes.every(time => Number.isFinite(time) && time <= now);
    const review = Number.isFinite(reviewTime) && reviewTime <= now;
    const late = time => beginnerCourse ? time >= deadline : time > deadline;
    const makeup = !optional && (progress && progressTimes.some(late) || review && late(reviewTime));
    return {progress, review, makeup, optional};
}

function applyCertificationStages(number, dayCell, date, now, canOpen, certification) {
    const {progress, review, makeup, optional} = certificationStages(date, now, missionState);
    if (!progress && !review && certification !== 'missed') return;
    const labels = [
        progress && '진도 완료', review && '복습 완료', makeup && '보충',
        optional && restDayLabel(date) + ' 자율 학습', certification === 'missed' && '미션 미완료', canOpen && '미션 열기'
    ].filter(Boolean);
    (canOpen ? number : dayCell).setAttribute('aria-label', date + ' ' + labels.join(', '));
    if (!progress && !review) {
        number.classList.add('cert-missed');
        return;
    }
    number.classList.add('calendar-activity', makeup ? 'calendar-activity-makeup' : 'calendar-activity-regular');
    if (progress) number.classList.add('calendar-activity-progress');
    if (review) number.classList.add('calendar-activity-review');
}

function learningRecordSummary(state, saved, memos, now) {
    let penalties = 0;
    let completed = 0;
    const activeDays = [...SCHEDULE.keys()].filter(date => (date > currentRound.at(-1).date) ===
        Boolean(publishedRound && kstDay(now) >= publishedRound.start));
    for (const date of activeDays) {
        const times = missionCompletionTimes(date, state.days?.[date]);
        if (times.every(time => Date.parse(time) <= now)) completed++;
        if (missionDeadline(date) <= now && missionCertification(date, now, state) !== 'complete') penalties++;
    }
    const variants = saved.filter(isVariantJub).length;
    return {
        penalties, completed, totalMissions: activeDays.length,
        jubs: saved.length - variants, variants, memos: Object.values(memos).filter(Boolean).length
    };
}

function canRunMission(date, makeup = false, now = simulatedNow()) {
    return SCHEDULE.has(date) && (makeup ? now >= missionDeadline(date) : now < missionDeadline(date));
}

function selectCalendarMission(date) {
    if (beginnerCourse) {
        if (!progressReady || date > kstDay() || !StackUpBeginnerCourses.missionKeys(date).length) return;
        beginnerMissionDate = date === kstDay() ? '' : date;
        missionCalendar.close();
        renderBeginnerHome();
        document.getElementById('today-heading').focus();
        return;
    }
    if (!progressReady || !SCHEDULE.has(date) || date > kstDay()) return;
    makeupMissionDate = canRunMission(date, true) ? date : '';
    if (!makeupMissionDate) shownMissionDay = date;
    missionCalendar.close();
    renderStackUpHome();
    document.getElementById('today-heading').focus();
}

function returnToCurrentMission() {
    beginnerMissionDate = '';
    makeupMissionDate = '';
    shownMissionDay = kstDay();
    renderStackUpHome();
}

const missionCalendar = document.getElementById('mission-calendar');
let beginnerMissionDate = '';
let beginnerRoute = '';
let beginnerRouteId = 0;
let beginnerRouteIndex = 0;
let activeBeginnerRouteId = 0;
let restoringBeginnerPage = false;
const beginnerPages = new Map();

function captureBeginnerPage() {
    return {route: beginnerRoute, scrollTop: document.getElementById('main-scroll-area').scrollTop,
        chapter: lastStudyChapter, part: lastStudyType, origin: trackerStudyOrigin,
        mission: studySession?.beginnerMission, progressMission: studySession?.mission, quiz: quizOrigin,
        cards: quizPlayArea.style.display === 'block' ? quizPool : null, quizIndex: currentQuizIndex,
        date: beginnerMissionDate, round: quizRoundCards, random: isRandomQuiz, review: dailyReview};
}

function visitBeginnerPage(route) {
    if (!beginnerCourse || restoringBeginnerPage || beginnerRoute === route) return;
    try {
        if (!beginnerRoute) {
            history.replaceState({...history.state, beginnerRouteId, beginnerRouteIndex}, '');
        } else {
            beginnerPages.set(history.state.beginnerRouteId, captureBeginnerPage());
            const id = ++beginnerRouteId;
            const index = beginnerRouteIndex + 1;
            history.pushState({...history.state, beginnerRouteId: id, beginnerRouteIndex: index}, '');
            activeBeginnerRouteId = id;
            beginnerRouteIndex = index;
        }
        beginnerRoute = route;
    } catch (error) {
        console.warn('왕초보 이동 기록을 저장하지 못했어요.', error);
    }
}

function restoreBeginnerPage(page) {
    beginnerRoute = page.route;
    restoringBeginnerPage = true;
    try {
        if (page.route === 'home') {
            beginnerMissionDate = page.date;
            showEntryScreen(null, page.origin || {scrollTop: page.scrollTop});
        } else if (page.route === 'pattern' && page.quiz?.chapter) {
            StackUpBeginnerCourses.openPattern(page.quiz.chapter, page.quiz.mission);
        } else if (page.route === 'mypage') {
            if (mypageArea.style.display !== 'block') toggleMyPageView();
        } else if (page.route === 'study' && page.chapter && page.part) {
            if (page.progressMission?.program) openBeginnerProgressMission(page.progressMission);
            else if (page.origin) openTrackerStudy(page.chapter, page.part, null, page.mission);
            else {
                switchMainMode('study', true);
                loadContent(page.chapter, page.part);
            }
        } else if (['quiz', 'practice', 'review'].includes(page.route)) {
            switchMainMode('quiz');
            if (page.cards?.length) {
                quizOrigin = page.quiz;
                quizRoundCards = page.round;
                dailyReview = page.review;
                document.body.classList.toggle('mission-quiz', Boolean(dailyReview));
                isRandomQuiz = page.random;
                showQuizCards(page.cards);
                currentQuizIndex = page.quizIndex;
                if (isRandomQuiz) initQuizRandom();
                renderQuizCard();
            }
        } else switchMainMode(page.route);
        document.getElementById('main-scroll-area').scrollTop = page.scrollTop;
    } finally {
        restoringBeginnerPage = false;
    }
}

function goBackInBeginner() {
    if (!beginnerCourse) return;
    if (beginnerRouteIndex > 0) {
        history.back();
        return;
    }
    if (currentAppMode !== 'home' || mypageArea.style.display === 'block') {
        showEntryScreen(null, trackerStudyOrigin);
    } else StackUpBeginner.exit();
}

window.addEventListener('popstate', event => {
    if (!beginnerCourse || !progressReady || !Number.isInteger(event.state?.beginnerRouteId)) return;
    const target = beginnerPages.get(event.state.beginnerRouteId);
    if (!target) return;
    beginnerPages.set(activeBeginnerRouteId, captureBeginnerPage());
    activeBeginnerRouteId = event.state.beginnerRouteId;
    beginnerRouteIndex = event.state.beginnerRouteIndex;
    restoreBeginnerPage(target);
});

let calendarKind = 'certification';
let jubCalendarMonth = '';
let calendarTrigger = null;

function openMissionCalendar(kind = 'certification') {
    if (missionCalendar.open) return;
    calendarKind = kind;
    calendarTrigger = document.activeElement;
    document.getElementById('mission-calendar-heading').textContent = kind === 'jubs'
        ? '포도알 달력' : '인증 현황';
    renderMissionCalendar();
    missionCalendar.showModal();
}

missionCalendar.querySelector('.mission-calendar-close').onclick = () => missionCalendar.close();
missionCalendar.addEventListener('click', event => {
    if (event.target === missionCalendar) missionCalendar.close();
});
missionCalendar.addEventListener('close', () => {
    if (entryScreen.style.display === 'flex') renderStackUpHome();
    calendarTrigger?.focus({preventScroll: true});
});

function showMissionResult(message) {
    showEntryScreen();
    const notice = document.getElementById('home-mission-notice');
    notice.textContent = message;
    notice.hidden = false;
}

function missionForDay(date) {
    return SCHEDULE.get(date);
}

const missionDayDialog = document.getElementById('mission-day-dialog');
let shownMissionDay = '';

function previousGraceMission(now = simulatedNow()) {
    const day = kstDay(now - MISSION_GRACE_MS);
    return day === kstDay(now) ? null : SCHEDULE.get(day);
}

function displayedHomeMission(today = kstDay()) {
    if (makeupMissionDate && canRunMission(makeupMissionDate, true)) {
        return { ...missionForDay(makeupMissionDate), makeup: true };
    }
    const previous = previousGraceMission();
    if (previous?.date === shownMissionDay) return previous;
    return missionForDay(today);
}

let promptedMissionDate = '';
let missionPromptOwner = '';

function beginnerMissionPending(date) {
    const keys = StackUpBeginnerCourses.missionKeys(date);
    if (!keys.length) return false;
    const completed = missionState.beginnerDates?.[date] || {};
    if (keys.some(key => !completed[key])) return true;
    const queue = beginnerReviewQueue(date, missionState, simulatedNow() >= missionDeadline(date));
    return queue.pending.length > 0 || queue.available.length > 0;
}

function offerPreviousMission(today, previous) {
    if (!previous || utcDay(today) - KST_OFFSET + 60000 > simulatedNow()) return;
    const owner = currentUserUid;
    const route = (beginnerCourse ? 'beginner:' : '') + `${testMode ? 'test' : 'live'}:${today}`;
    const alreadyAsked = () => missionPromptOwner === owner && promptedMissionDate === route;
    if (alreadyAsked() || (beginnerCourse ? beginnerMissionDate : makeupMissionDate)) return;
    if (!beginnerCourse && missionCompletionTimes(previous.date, missionState.days?.[previous.date]).every(Boolean)) return;
    setTimeout(() => {
        if (!owner || owner !== currentUserUid || !progressReady || kstDay() !== today || alreadyAsked() ||
            entryScreen.style.display !== 'flex' || document.querySelector('dialog[open]')) return;
        if (beginnerCourse) {
            if (beginnerMissionDate || beginnerGraceDate() !== previous.date ||
                currentAppMode !== 'home' || mypageArea.style.display === 'block') return;
            if (!beginnerMissionPending(previous.date)) {
                // Skip the full review scan on subsequent clock ticks for a finished day.
                missionPromptOwner = owner;
                promptedMissionDate = route;
                return;
            }
        } else if (makeupMissionDate || previousGraceMission()?.date !== previous.date ||
            missionCompletionTimes(previous.date, missionState.days?.[previous.date]).every(Boolean)) return;
        const [, month, day] = today.split('-').map(Number);
        document.getElementById('mission-day-question').textContent =
            `오늘은 ${month}/${day}일이에요. 전날 미션을 진행하시겠어요?`;
        missionDayDialog.returnValue = '';
        missionPromptOwner = owner;
        promptedMissionDate = route;
        missionDayDialog.addEventListener('close', () => {
            if (currentUserUid !== owner || kstDay() !== today) return;
            if (beginnerCourse) {
                if (currentAppMode !== 'home' || mypageArea.style.display === 'block') return;
                beginnerMissionDate = missionDayDialog.returnValue === 'previous' &&
                    beginnerGraceDate() === previous.date && beginnerMissionPending(previous.date) ? previous.date : '';
            } else shownMissionDay = missionDayDialog.returnValue === 'previous' ? previous.date : today;
            renderStackUpHome();
        }, { once: true });
        missionDayDialog.showModal();
    }, 0);
}

function startHomeMission(action, button) {
    const mission = displayedHomeMission();
    if (!mission || !canRunMission(mission.date, mission.makeup)) {
        showAppNotice('선택한 날짜에 진행할 수 있는 미션이 없어요.');
        return;
    }
    if (action === 'record' && mission.lessons.length > 1) openCombinedMission(mission);
    else if (action === 'record') openTrackerStudy(mission.chapter, mission.part, mission);
    else if (!firstRoundDay(mission.date)) startDailyReview(mission, button);
}

const WEEKLY_PREVIEW_KEY = coursePreference('stackup.weekly-preview.v1');
const HOME_PREVIEW_KEY = coursePreference('stackup.home-preview.v4');
const HOME_PREVIEW_SECTIONS = ['today-missions', 'tracker-chapters'];
const HOME_PREVIEW_TAGS = new Set(['article', 'button', 'div', 'h3', 'p', 'section', 'span', 'strong']);

function cacheHomePreview(date) {
    function snapshot(node) {
        if (node.nodeType === Node.TEXT_NODE) return node.textContent;
        if (!HOME_PREVIEW_TAGS.has(node.localName)) return '';
        return [node.localName, node.className, node.dataset.rating || '', node.disabled === true,
            [...node.childNodes].map(snapshot)];
    }
    try {
        localStorage.setItem(HOME_PREVIEW_KEY, JSON.stringify({
            uid: currentUserUid, date,
            sections: HOME_PREVIEW_SECTIONS.map(id => [...document.getElementById(id).childNodes].map(snapshot))
        }));
    } catch {
        // The home screen still works when local storage is unavailable.
    }
}

function clearHomePreview() {
    try { localStorage.removeItem(WEEKLY_PREVIEW_KEY); localStorage.removeItem(HOME_PREVIEW_KEY); } catch { /* Local storage is optional. */ }
}

function readHomePreview(uid) {
    function restore(snapshot) {
        if (typeof snapshot === 'string') return document.createTextNode(snapshot);
        const [tag, className, rating, disabled, children] = snapshot;
        if (!HOME_PREVIEW_TAGS.has(tag)) throw new Error('Invalid home preview');
        const node = element(tag, className);
        if (rating) node.dataset.rating = rating;
        if (tag === 'button') {
            node.type = 'button';
            node.disabled = disabled === true;
        }
        node.append(...children.map(restore));
        return node;
    }
    try {
        const cached = JSON.parse(localStorage.getItem(HOME_PREVIEW_KEY));
        if (cached?.uid !== uid || cached.date !== kstDay() || cached.sections.length !== HOME_PREVIEW_SECTIONS.length) return null;
        return cached.sections.map(section => section.map(restore));
    } catch {
        return null;
    }
}

function renderStackUpHome() {
    if (beginnerCourse) return renderBeginnerHome();
    expireMissionRecordings();
    const board = document.getElementById('today-missions');
    const today = kstDay();
    const previous = previousGraceMission();
    const mission = displayedHomeMission(today);
    offerPreviousMission(today, previous);
    const date = mission?.date || today;
    displayedMissionGraceDay = previous?.date || '';
    const day = missionState.days?.[date];
    renderedHomeDate = date;
    renderedCalendarDay = today;
    const heading = document.getElementById('today-heading');
    if (heading) {
        const [, month, dayOfMonth] = date.split('-').map(Number);
        heading.textContent = mission?.makeup ? `🔥 지난 미션 (${month}/${dayOfMonth})`
            : date === today ? '🔥 오늘의 미션' : '🔥 어제의 미션';
    }
    document.getElementById('mission-back-today').hidden = !mission || date === today;
    board.replaceChildren();
    document.getElementById('review-settings-button').disabled = !progressReady;
    document.getElementById('progress-reset-button').disabled = !progressReady;
    if (!mission) {
        board.append(element('p', 'mission-empty',
            date < FIRST_MISSION ? '미션은 12월 7일에 시작해요.' : optionalReviewDay(date) ? restDayLabel(date) + '에는 진도 미션이 없어요. 누적복습은 선택이에요.' : '오늘은 미션이 없어요.'));
    } else {
        const missions = [
            [mission.lessons.length > 1 ? mission.lessons.map(l => 'CH ' + l.chapter + ' ' + l.label).join(' · ') : 'CH ' + mission.chapter + '　' + MISSION_PART_TITLES[mission.part], mission.makeup ? '진도 녹음하기' : '오늘의 진도 녹음하기', day?.recordedAt,
                event => startHomeMission('record', event.currentTarget)],
            ['누적 복습하기', '전일까지의 교재 문장', day?.review?.completedAt,
                event => startHomeMission('review', event.currentTarget)]
        ];
        if (firstRoundDay(mission.date)) missions.pop();
        for (const [index, [title, detail, savedCompletion, run]] of missions.entries()) {
            const reviewPlan = index === 1 && progressReady
                ? cumulativeReviewPlan(date, priorCards(date), missionState, cardStats, mission.makeup) : null;
            const staleFirstCompletion = date === FIRST_REVIEW_MISSION && !day?.review?.keys?.length && reviewPlan?.keys.length;
            const completedAt = staleFirstCompletion ? null : savedCompletion;
            const reviewCard = index === 1;
            const cardClass = 'home-mission' + (completedAt ? ' done' : '');
            const button = reviewCard ? element('article', cardClass + ' home-review-mission')
                : missionButton('', cardClass, run);
            if (!reviewCard) button.disabled = !progressReady;
            const details = element('div', 'home-mission-copy');
            let reviewSummary = '';
            let resumeReview = index === 0 && !completedAt && Boolean(day?.recordingStartedAt);
            let backlogRecommendation;
            details.append(element('span', 'home-mission-kicker', detail), element('strong', '', title));
            if (reviewPlan) {
                const { keys, candidateCount, existing } = reviewPlan;
                if (!mission.makeup) backlogRecommendation = recommendReviewSettings(candidateCount);
                const done = keys.filter(key => existing?.done?.[key]).length;
                resumeReview = done > 0 && done < keys.length && !completedAt;
                const counts = `전체 복습 대상 ${candidateCount}장 · ${mission.makeup ? '복습' : '오늘 학습'} ${keys.length}장`;
                const deferred = Math.max(0, candidateCount - keys.length);
                reviewSummary = counts + (deferred ? ` · 다음 복습 ${deferred}장` : '');
                const summary = element('div', 'home-mission-review-count', reviewSummary);
                if (deferred && !mission.makeup && !completedAt) {
                    summary.append(document.createTextNode(' · '), missionButton('복습재설정⚙️', 'home-review-reset', () => {
                        if (backlogRecommendation) openReviewBacklogNotice(date, backlogRecommendation);
                        else openReviewSettings();
                    }));
                }
                details.append(summary);
            }
            if (completedAt && Number.isFinite(Date.parse(completedAt))) {
                const time = new Intl.DateTimeFormat('ko-KR', {
                    timeZone: 'Asia/Seoul', month: 'long', day: 'numeric',
                    hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
                }).format(new Date(completedAt));
                details.append(element('span', 'home-mission-time', time + ' (KST) 완료'));
            }
            const stateClass = 'home-mission-state' + (resumeReview ? ' resume' : '');
            const stateText = completedAt ? '' : resumeReview ? '이어하기' : '미션 시작';
            const state = reviewCard ? missionButton(stateText, stateClass, run) : element('span', stateClass, stateText);
            if (reviewCard) {
                state.disabled = !progressReady;
                button.addEventListener('click', event => {
                    if (!event.target.closest('button')) state.click();
                });
            }
            if (completedAt) {
                if (!reviewCard) state.setAttribute('aria-hidden', 'true');
                const action = reviewCard ? state : button;
                action.title = '완료한 미션 다시 하기';
                action.setAttribute('aria-label', [detail, title, reviewSummary, '완료한 미션 다시 하기'].filter(Boolean).join(' · '));
            } else {
                const arrow = element('span', 'home-mission-arrow', '›');
                arrow.setAttribute('aria-hidden', 'true');
                state.append(arrow);
            }
            button.append(details, state);
            board.append(button);
            if (backlogRecommendation && !completedAt) scheduleReviewBacklogNotice(date, backlogRecommendation);
        }
    }

    const jubMission = missionButton('', 'home-mission home-sub-mission', () => deepStartReview());
    const jubDetails = element('div', 'home-mission-copy');
    const jubHeading = element('div', 'home-sub-mission-heading');
    const separator = element('span', '', '⎮');
    separator.setAttribute('aria-hidden', 'true');
    jubHeading.append(element('span', 'home-mission-kicker', '서브미션'), separator,
        element('strong', '', '줍줍 · Deep Dive 복습'));
    jubDetails.append(jubHeading, element('span', 'home-mission-detail'));
    const start = element('span', 'home-mission-state');
    jubMission.id='home-deep-review';
    jubMission.append(jubDetails, start);
    refreshDeepMission(jubMission);
    if (!mission?.makeup) {
        if (optionalReviewDay(today)) {
            const plan = progressReady ? cumulativeReviewPlan(today, priorCards(today)) : null;
            const left = plan?.keys.filter(key => !plan.existing?.done?.[key]).length || 0;
            appendOptionalReview(board, left, plan?.existing,
                button => startDailyReview({date: today, optional: true}, button));
        }
        board.append(jubMission);
    }

    renderHomeMissionRecording();

    renderRoundTracker([...new Set([...SCHEDULE.values()].map(item => item.chapter))]);
    if (missionCalendar.open) renderMissionCalendar();
    if (progressReady && currentUserUid && !testMode && !mission?.makeup && date === today) cacheHomePreview(today);
}

function renderRoundTracker(chapters) {
    const writingProgress = unfinishedWriting(missionState);
    renderDailyStudyChart(kstDay(), writingProgress);
    const activeWriting = writingProgress.activeParts;
    const tracker = document.getElementById('tracker-chapters');
    tracker.replaceChildren();
    for (const chapter of chapters) {
        const box = element('section', 'tracker-chapter');
        box.append(element('h3', '', beginnerCourse ? StackUpBeginner.stepLabel(chapter) : 'Chapter ' + chapter));
        if (beginnerCourse && !studyCatalog[chapter]) {
            box.append(element('p', 'mission-empty', Number(chapter) <= 2 ? '자료 준비 중' : '업데이트 예정'));
            tracker.append(box);
            continue;
        }
        const row = element('div', 'tracker-row');
        for (const [part, label] of TRACKER_PARTS) {
            const key = chapter + '_' + part;
            const rounds = missionState.rounds?.[key] ?? Number(legacyRounds.has(key));
            const button = missionButton('', 'tracker-part' + (rounds ? ' studied' : ''), () => openTrackerStudy(chapter, part));
            button.id = 'tracker-part-' + key;
            button.disabled = !studyCatalog[chapter]?.[part];
            const cards = makeChapterCards(chapter, [part]);
            const total = new Set(cards.map(cardKey)).size;
            const counts = Object.entries(statsFor(cards));
            const unrated = total - counts.reduce((sum, [, count]) => sum + count, 0);
            counts.push(['미평가', unrated]);
            const summary = counts.map(([status, count]) => status + ' ' + count + '문장').join(', ');
            button.setAttribute('aria-label', `챕터 ${chapter} ${label}, ${rounds}회독, ${total}문장, ${summary}`);
            const stamp = element('span', 'tracker-stamp', String(rounds));
            stamp.setAttribute('aria-hidden', 'true');
            const scores = element('div', 'tracker-scores');
            counts.forEach(([status, count], index) => {
                if (index) scores.append(element('span', 'tracker-divider', '/'));
                const value = element('span', 'tracker-score', String(count));
                value.dataset.rating = status === '미평가' ? 'unrated' : status;
                value.title = status;
                scores.append(value);
            });
            button.append(stamp, element('strong', 'tracker-label', label),
                element('span', 'tracker-total', total + '문장'), scores);
            if (activeWriting.has(key)) {
                const {done,total:questionCount,questions} = activeWriting.get(key);
                const cell = element('div','tracker-writing-cell');
                const resume = missionButton('', 'tracker-writing-resume', () =>
                    openStudyWriting(questions, chapter, part, false, 0, true));
                resume.title = '작문 이어 풀기 · ' + done + '/' + questionCount + '문장 채점';
                resume.setAttribute('aria-label', '챕터 ' + chapter + ' ' + label + ' ' + resume.title);
                const badge = element('span','tracker-writing-active','📝');
                badge.setAttribute('aria-hidden','true');
                resume.append(badge);
                cell.append(button, resume);
                row.append(cell);
                continue;
            }
            row.append(button);
        }
        box.append(row);
        tracker.append(box);
    }
}

function beginnerDueCards(cards, date, state) {
    const memory = reviewMemoryForDate(state, date);
    return cards.filter(card => {
        if (!StackUpBeginnerCourses.isMissionChapter(card.wk)) return false;
        const key = cardKey(card);
        if (state.practiceReviews?.[key]?.memory?.last_review >= utcDay(date) - KST_OFFSET) return false;
        const current = memory[key];
        if (!current) {
            const firstDay = state.beginnerLearned?.[key] || card.jubReviewDay;
            return Boolean(firstDay && firstDay < date);
        }
        return Number.isFinite(current.due) && kstDay(current.due) <= date &&
            Number.isFinite(current.last_review) && kstDay(current.last_review) < date;
    });
}

function beginnerReviewCards(date = kstDay(), state = missionState) {
    return beginnerDueCards([...beginnerMissionCards(date).values()], date, state);
}

function optionalReviewProgress(left, plan) {
    const keys = new Set(plan?.keys || []);
    const done = [...keys].filter(key => plan.done?.[key]).length;
    const total = done + left;
    return ['복습 대상 카드 ' + total + '장', ...(done ? [done + '/' + total + ' 복습 완료'] : [])];
}

function appendOptionalReview(board, left, plan, start) {
    const completedAt = plan?.completedAt && !left;
    const resume = plan?.keys?.length && !completedAt;
    const button = missionButton('', 'home-mission optional-review-mission' + (completedAt ? ' done' : ''),
        event => start(event.currentTarget));
    button.disabled = !progressReady || !left;
    const details = element('div', 'home-mission-copy');
    details.append(element('span', 'home-mission-kicker', restDayLabel(kstDay()) + ' 자율 학습'),
        element('strong', '', '누적복습 (FSRS) · 선택'),
        element('span','home-mission-detail',progressReady ? optionalReviewProgress(left, plan).join(' · ') : '복습 목록을 불러오는 중…'));
    button.append(details, element('span', 'home-mission-state' + (resume && left ? ' resume' : ''), left ? (resume ? '이어하기 ›' : '복습하기 ›') : ''));
    board.append(button);
}

function beginnerGraceDate(now = simulatedNow()) {
    const previous = kstDay(now - MISSION_GRACE_MS);
    return previous !== kstDay(now) && previous >= StackUpBeginnerCourses.firstDay &&
        StackUpBeginnerCourses.missionKeys(previous).length ? previous : '';
}

function renderBeginnerHome() {
    renderDailyStudyChart(kstDay());
    const now = simulatedNow();
    const date = kstDay(now);
    displayedMissionGraceDay = beginnerGraceDate(now);
    renderedHomeDate = renderedCalendarDay = date;
    const board = document.getElementById('today-missions');
    const selectedDate = beginnerMissionDate || date;
    const grace = selectedDate === displayedMissionGraceDay;
    const makeup = Boolean(beginnerMissionDate && now >= missionDeadline(selectedDate));
    document.getElementById('today-heading').textContent = beginnerMissionDate
        ? '🔥 ' + selectedDate.slice(5).replace('-', '/') + (grace ? ' 미션 · 새벽 2시 마감' : ' 보충 미션')
        : '🔥 오늘의 미션';
    const switchDay = document.getElementById('mission-back-today');
    switchDay.hidden = !beginnerMissionDate && !displayedMissionGraceDay;
    switchDay.textContent = beginnerMissionDate ? '오늘의 미션으로' : '어제 미션 · 새벽 2시까지';
    switchDay.onclick = beginnerMissionDate ? returnToCurrentMission : () => {
        const previous = beginnerGraceDate();
        if (previous) beginnerMissionDate = previous;
        renderBeginnerHome();
        document.getElementById('today-heading').focus();
    };
    document.getElementById('review-settings-button').disabled = !progressReady;
    document.getElementById('progress-reset-button').disabled = !progressReady;
    board.replaceChildren();
    if (selectedDate < StackUpBeginnerCourses.firstDay) {
        board.append(element('p', 'mission-empty', '12/28 월요일에 첫 미션이 열려요.'));
    } else if (optionalReviewDay(selectedDate)) {
        board.append(element('p', 'mission-empty', restDayLabel(selectedDate) + '에는 누적복습만 원하는 만큼 할 수 있어요.'));
    } else StackUpBeginnerCourses.addMissions(board, selectedDate);
    const recordings = document.getElementById('home-mission-audio');
    recordings.replaceChildren();
    // Audio controls are hidden by beginner.css. Image sharing is independent of recordings.
    const sharing = document.getElementById('beginner-share-actions');
    sharing.replaceChildren();
    if (StackUpBeginnerCourses.missionKeys(selectedDate).length) {
        const certify = missionButton('인증 카드 공유하기', 'study-action mission-share-button',
            () => openBeginnerCertificate(selectedDate));
        certify.disabled = !progressReady;
        certify.prepend(element('span','mission-share-icon','↑'));
        sharing.append(certify);
    }
    for (const [program, label] of [['english', '잉글리스트'], ['gabriel', '가브리엘']]) {
        const clip = missionRecordings.get(progressRecordingKey({date: selectedDate, program}));
        if (clip) recordings.append(missionButton(label + ' 음성 파일 저장', 'study-action', () => downloadMissionFile(clip)));
    }
    recordings.hidden = !recordings.childElementCount;
    const reviewDate = selectedDate;
    const queue = progressReady ? beginnerReviewQueue(reviewDate, missionState, makeup)
        : {reserved: [], pending: [], available: []};
    const left = queue.pending.length + queue.available.length;
    const count = queue.reserved.length + queue.available.length;
    const button = missionButton('', 'home-mission beginner-review-mission', () => startBeginnerReview(button, reviewDate, makeup));
    button.disabled = !left;
    const details = element('div', 'home-mission-copy');
    details.append(element('span', 'home-mission-kicker', '전일까지의 문장 카드'),
        element('strong', '', '툭탁 · FSRS 복습'),
        element('span', 'home-mission-detail', count ? (makeup ? '보충 ' : grace ? '어제 ' : '오늘 ') + count + '장 · 남은 ' + left + '장' : '복습할 카드가 없어요.'));
    button.append(details, element('span', 'home-mission-state', left ? '복습하기 ›' : count ? '완료' : ''));
    if (optionalReviewDay(selectedDate) && !makeup) {
        appendOptionalReview(board, left, missionReviewRecord(missionState, date), startBeginnerReview);
    } else if (selectedDate > StackUpBeginnerCourses.firstDay) board.append(button);
    if (missionCalendar.open && calendarKind === 'certification') renderMissionCalendar();
    const tracker = document.getElementById('tracker-chapters');
    const legend = document.querySelector('.tracker-board .tracker-score-key');
    StackUpBeginnerCourses.renderTracker(tracker);
    const toolbar = element('div', 'beginner-tracker-toolbar');
    toolbar.append(tracker.firstElementChild);
    if (legend) toolbar.append(legend);
    tracker.prepend(toolbar);
}

function makeBeginnerVariantCard(entry) {
    const card = makeJubCard(entry);
    const savedAt = Date.parse(entry.createdAt);
    if (!card.jubReviewDay && Number.isFinite(savedAt)) card.jubReviewDay = kstDay(savedAt);
    return card;
}

// Keep independent study intact. Only the selected mission's earlier assignments
// can enter a beginner FSRS queue, including when reopening a past date.
let beginnerScopeCache;
function beginnerMissionCards(date) {
    const courses = StackUpBeginnerCourses;
    const cards = new Map();
    if (!date || date <= courses.firstDay) return cards;
    if (beginnerScopeCache?.catalog !== studyCatalog || beginnerScopeCache?.date !== date) {
        const units = new Set();
        const end = utcDay(date);
        for (let t=utcDay(courses.firstDay); t<end; t+=DAY_MS) {
            for (const unit of courses.missionKeys(isoDay(t))) units.add(unit);
        }
        beginnerScopeCache = {catalog:studyCatalog, date, units};
    }
    for (const unit of beginnerScopeCache.units) {
        if (!studyCatalog[unit]?.mystory) continue;
        for (const card of makeChapterCards(unit, ['mystory'])) cards.set(cardKey(card),card);
    }
    return cards;
}

function scopedBeginnerReview(date, state, cards = beginnerMissionCards(date)) {
    const review = state.beginnerReviewPlans?.[date];
    const keys = [...new Set(review?.keys || [])].filter(key => cards.has(key));
    return {...review, keys};
}

function beginnerReviewQueue(date, state = missionState, makeup = false) {
    const cards = beginnerMissionCards(date);
    const review = scopedBeginnerReview(date,state,cards);
    const reserved = review.keys;
    const used = new Set(reserved);
    const candidates = [...cards.values()];
    const today = makeup ? kstDay() : date;
    const due = beginnerDueCards(candidates, today, state).filter(card => {
        if (!makeup) return true;
        const key = cardKey(card);
        const learned = state.beginnerLearned?.[key] || card.jubReviewDay;
        return used.has(key) || Boolean(learned && learned < date);
    });
    const order = new Map(due.map(card => [cardKey(card), card]));
    const limit = getReviewSettings(state.reviewSettings).limit;
    const memory = reviewMemoryForDate(state, today);
    const available = due.filter(card => !used.has(cardKey(card)))
        .sort((a, b) => {
            const time = card => memory[cardKey(card)]?.due ?? utcDay(state.beginnerLearned?.[cardKey(card)] || card.jubReviewDay);
            return time(a) - time(b);
        }).slice(0, Math.max(0, limit - reserved.length));
    const pending = reserved.flatMap(key => {
        const card = order.get(key);
        return card && !review?.done?.[key] ? [card] : [];
    });
    return {reserved, available, pending};
}

async function startBeginnerReview(button, date = kstDay(), makeup = false) {
    const optional = optionalReviewDay(date);
    if (!progressReady || button?.disabled || !canRunReview(date, makeup, optional)) return;
    const origin = currentAppMode;
    if (button) button.disabled = true;
    try {
        const state = await updateMissionState(previous => {
            const {reserved, available} = beginnerReviewQueue(date, previous, makeup);
            if (!available.length) return null;
            const keys = [...reserved, ...available.map(cardKey)];
            return {stackUpHome: {beginnerReviewPlans: {[date]: {keys, completedAt:null}}}};
        }, {refreshHome: false});
        if (currentAppMode !== origin || !canRunReview(date, makeup, optional)) return;
        const {pending} = beginnerReviewQueue(date, state, makeup);
        if (!pending.length) {
            showAppNotice('오늘 복습할 카드가 없어요.');
            return;
        }
        switchMainMode('quiz', false, undefined, 'review');
        quizOrigin = {view: 'beginner-review'};
        quizMemoMode = false;
        dailyReview = {date, makeup, optional, ratings: {}};
        isRandomQuiz = false;
        document.body.classList.add('mission-quiz');
        showQuizCards(pending);
    } catch (error) {
        showAppNotice(error.message);
    } finally {
        if (button) button.disabled = false;
        if (currentAppMode === 'home') renderBeginnerHome();
    }
}

function missionShareComplete(date) {
    return progressReady && missionForDay(date) &&
        missionCompletionTimes(date, missionState.days?.[date]).every(time => Number.isFinite(Date.parse(time)));
}

function appendHomeShare(audio, share) {
    const icon = element('span', 'mission-share-icon', '↑');
    icon.setAttribute('aria-hidden', 'true');
    share.prepend(icon);
    audio.append(share);
}

// Reserve the real button's space while the profile and IndexedDB recording load.
// Never restore another session's click handler, clip or completion state.
function renderHomeSharePreview(missions) {
    const audio = document.getElementById('home-mission-audio');
    audio.replaceChildren();
    const first = missions[0];
    const hasRecordMission = first?.localName === 'button' &&
        first.classList.contains('home-mission') && !first.classList.contains('home-sub-mission');
    audio.hidden = beginnerCourse || !(hasRecordMission || missionForDay(kstDay()));
    if (audio.hidden) return;
    const share = element('button', 'study-action mission-share-button', '공유하기');
    share.type = 'button';
    share.disabled = true;
    share.setAttribute('aria-disabled', 'true');
    share.setAttribute('aria-busy', 'true');
    appendHomeShare(audio, share);
}

function renderHomeMissionRecording() {
    const previous = previousGraceMission();
    const mission = displayedHomeMission();
    const date = mission?.date || kstDay();
    const audio = document.getElementById('home-mission-audio');
    const recordingDate = mission || missionRecordings.has(date) ? date
        : previous && missionRecordings.has(previous.date) ? previous.date : date;
    const clip = missionRecordings.get(recordingDate);
    audio.hidden = !clip && !mission;
    audio.replaceChildren();
    if (audio.hidden) return;
    const share = missionButton('공유하기', 'study-action mission-share-button', () => {
        if (!missionShareComplete(recordingDate)) {
            const notice = document.getElementById('mission-share-notice');
            if (!notice.open) notice.showModal();
            return;
        }
        expireMissionRecordings();
        const currentClip = missionRecordings.get(recordingDate);
        if (!currentClip) return showAppNotice('이 기기에 저장된 미션 녹음이 없어요.');
        const image = makeCertificationImage(missionForDay(recordingDate), missionState.days?.[recordingDate]);
        if (!image) return showAppNotice('인증 사진을 만들지 못했어요. 다시 시도해 주세요.');
        return shareCertification(currentClip, image);
    });
    share.setAttribute('aria-disabled', String(!clip || !missionShareComplete(recordingDate)));
    appendHomeShare(audio, share);
    if (clip) audio.append(missionButton('음성 파일 저장', 'study-action', () => downloadMissionFile(clip)));
}

function renderMissionCalendar() {
    const calendar = document.getElementById('mission-calendar-content');
    const focusedControl = document.activeElement?.dataset.calendarNavigation;
    const now = simulatedNow();
    const today = kstDay(now);
    calendarDeadlineDate = kstDay(now - MISSION_GRACE_MS);
    const jubs = calendarKind === 'jubs';
    const displayMonth = (jubs ? jubCalendarMonth : calendarMonth) || today.slice(0, 7);
    const first = new Date(utcDay(displayMonth + '-01'));
    const year = first.getUTCFullYear();
    const month = first.getUTCMonth();
    function shiftMonth(offset) {
        const target = isoDay(Date.UTC(year, month + offset, 1)).slice(0, 7);
        if (jubs) jubCalendarMonth = target;
        else calendarMonth = target;
        renderMissionCalendar();
    }
    const head = element('div', 'calendar-controls');
    const previous = missionButton('‹', '', () => shiftMonth(-1));
    const next = missionButton('›', '', () => shiftMonth(1));
    previous.dataset.calendarNavigation = 'previous';
    next.dataset.calendarNavigation = 'next';
    previous.setAttribute('aria-label', '이전 달');
    next.setAttribute('aria-label', '다음 달');
    head.append(previous, element('strong', '', year + '년 ' + (month + 1) + '월'), next);
    const grid = element('table', 'mission-calendar-grid');
    const header = grid.createTHead().insertRow();
    for (const weekday of ['일', '월', '화', '수', '목', '금', '토']) {
        const label = element('th', '', weekday);
        label.scope = 'col';
        header.append(label);
    }
    const body = grid.createTBody();
    const offset = first.getUTCDay();
    const monthLength = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
    let row;
    for (let cell = 0; cell < offset + monthLength; cell++) {
        if (cell % 7 === 0) row = body.insertRow();
        const dayNumber = cell - offset + 1;
        const dayCell = row.insertCell();
        if (dayNumber < 1) continue;
        const date = isoDay(Date.UTC(year, month, dayNumber));
        const certification = !jubs && progressReady ? missionCertification(date, now) : '';
        const scheduled = beginnerCourse ? StackUpBeginnerCourses.missionKeys(date).length : SCHEDULE.has(date);
        const canOpen = !jubs && progressReady && scheduled && date <= today;
        const number = canOpen ? missionButton(String(dayNumber), 'calendar-date-number', () => selectCalendarMission(date))
            : element('span', 'calendar-date-number', String(dayNumber));
        dayCell.append(number);
        dayCell.classList.toggle('today', date === today);
        if (jubs) {
            const count = progressReady ? grapesOnDay(jubRewards,date) : 0;
            dayCell.setAttribute('aria-label', month + 1 + '월 ' + dayNumber + '일, 포도알 ' + count + '개');
            if(count){
                number.classList.add('berry-earned');
                number.title='포도알 '+count+'개';
                number.append(element('small','berry-count',String(count)));
            }
        }
        if (canOpen) number.setAttribute('aria-label', `${month + 1}월 ${dayNumber}일 미션 열기`);
        if (!jubs && progressReady && date <= today && (scheduled || optionalReviewDay(date))) {
            applyCertificationStages(number, dayCell, date, now, canOpen, certification);
        }
        if (date === today) dayCell.setAttribute('aria-current', 'date');
    }
    const legend = element('p', 'cert-legend');
    if (jubs) legend.textContent = '보라색 숫자는 그날 모은 포도알 개수예요.';
    else {
        legend.append(element('span', 'complete', '○ 진도 · ● 복습'), element('span', 'makeup', '△ 보충 진도 · ▲ 보충 복습'),
            element('span', 'missed', '× 미완료'), element('span', '', '주말·공휴일 자율 학습도 표시돼요.'));

    }
    calendar.replaceChildren(head, grid, legend);
    if (focusedControl === 'previous') previous.focus({ preventScroll: true });
    if (focusedControl === 'next') next.focus({ preventScroll: true });
}

function openTrackerStudy(chapter, part, recordingMission = null, beginnerMission = null) {
    if (!studyCatalog[chapter]?.[part]) {
        alert('이 파트의 학습 데이터를 찾지 못했어요.');
        return;
    }
    const origin = recordingMission ? null : {
        partId: beginnerMission?.origin || 'tracker-part-' + chapter + '_' + part,
        scrollTop: document.getElementById('main-scroll-area').scrollTop
    };
    switchMainMode('study', true);
    setTrackerStudyOrigin(origin);
    if (recordingMission) {
        closeStudySidebar();
        document.body.classList.add('mission-study');
        setRecordingMissionDisplay();
        if (isDesktopRecordingDevice()) prepareQuizMic();
    }
    pendingRecordingMission = recordingMission;
    pendingBeginnerMission = beginnerMission;
    pendingTrackerReturn = !recordingMission;
    const group = document.getElementById('group-' + chapter);
    if (group && !beginnerCourse) toggleAccordion(chapter, true);
    loadContent(chapter, part, group?.querySelector('[data-part="' + part + '"]'));
}

function setTrackerStudyOrigin(origin) {
    trackerStudyOrigin = origin;
    document.body.classList.toggle('tracker-study', Boolean(origin));
}

function returnToTracker() {
    if (!trackerStudyOrigin || currentAppMode !== 'study') return;
    if (beginnerCourse) goBackInBeginner();
    else showEntryScreen(null, trackerStudyOrigin);
}

function progressMissionAllowed(mission, now = simulatedNow()) {
    if (!mission.program) return canRunMission(mission.date, mission.makeup, now);
    const scheduled = StackUpBeginnerCourses.missionKeys(mission.date);
    return mission.keys.every(key => scheduled.includes(key)) && mission.date <= kstDay(now) &&
        (mission.makeup ? now >= missionDeadline(mission.date) : now < missionDeadline(mission.date));
}

function progressRecordingKey(mission) {
    return mission.program ? mission.date + '-' + mission.program : mission.date;
}

function openCombinedMission(mission) {
    const lessons = mission.lessons;
    if (!progressMissionAllowed(mission) || lessons.some(l => !studyCatalog[l.chapter]?.[l.part])) {
        showAppNotice('배정된 학습 자료를 확인해 주세요.');
        return;
    }
    switchMainMode('study', true);
    setTrackerStudyOrigin(null);
    closeStudySidebar();
    document.body.classList.add('mission-study');
    setRecordingMissionDisplay();
    if (isDesktopRecordingDevice()) prepareQuizMic();
    mainStudyContainer.replaceChildren(...lessons.map(({chapter,part}) => {
        const section = studyChapterContent(chapter, part, false);
        section.dataset.studyChapter = chapter;
        section.dataset.missionPart = part;
        return section;
    }));
    lastStudyChapter = mission.chapter;
    lastStudyType = mission.part;
    setStudyAudio(studyCatalog[mission.chapter][mission.part].audio);
    updateStudyToolbar(mission.chapter, mission.part, false);
    pendingRecordingMission = mission;
    attachStudyTools(mission.chapter, mission.part);
    document.getElementById('main-scroll-area').scrollTop = 0;
}

function openBeginnerProgressMission(mission) {
    const keys = mission.keys.filter(key => !missionState.beginnerDates?.[mission.date]?.[key] && studyCatalog[key]?.mystory);
    if (!keys.length || !progressMissionAllowed(mission)) {
        showEntryScreen();
        return;
    }
    const part = 'mystory';
    switchMainMode('study', true);
    document.body.classList.add('mission-study', 'beginner-progress-mission');
    setRecordingMissionDisplay();
    if (isDesktopRecordingDevice()) prepareQuizMic();

    const sections = keys.map(key => {
        const section = studyChapterContent(key, part, false);
        section.dataset.studyChapter = key;
        return section;
    });
    mainStudyContainer.replaceChildren(...sections);
    lastStudyChapter = keys[0];
    lastStudyType = part;
    const audio = keys.map(key => studyCatalog[key][part].audio).find(Boolean);
    setStudyAudio(audio);
    updateStudyToolbar(keys[0], part, Boolean(audio));
    pendingRecordingMission = {...mission, keys, chapter: keys[0], part};
    attachStudyTools(keys[0], part);
    document.getElementById('main-scroll-area').scrollTop = 0;
}

function saveBeginnerProgressMission(session, ratings) {
    const {mission} = session;
    return updateMissionState(state => {
        const now = simulatedNow();
        if (!progressMissionAllowed(mission, now)) throw new Error('이 날짜의 미션을 다시 열어 주세요.');
        const keys = mission.keys.filter(key => !state.beginnerDates?.[mission.date]?.[key]);
        if (!keys.length) return null;
        const current = Object.fromEntries(session.ratingCards
            .filter(card => keys.includes(card.wk))
            .map(card => [cardKey(card), ratings[cardKey(card)]]));
        const effective = reviewMemoryForDate(state, kstDay(now));
        const retention = getReviewSettings(state.reviewSettings).retention / 100;
        const memory = {};
        for (const [key, rating] of Object.entries(current)) {
            if (window.StackUpFsrs && !(effective[key]?.last_review > now)) {
                memory[key] = StackUpFsrs.rate(effective[key], rating, now, retention);
            }
        }
        const learned = Object.fromEntries(Object.keys(current)
            .filter(key => !state.beginnerLearned?.[key])
            .map(key => [key, kstDay(now)]));
        const rounds = keys.map(key => key + '_' + mission.part);
        return {cardStats: current, stackUpHome: {
            memory,
            practiceReviews: Object.fromEntries(Object.keys(memory).filter(key => state.practiceReviews?.[key]).map(key => [key, null])),
            beginnerLearned: learned,
            beginnerDates: {[mission.date]: Object.fromEntries(keys.map(key => [key, new Date(now).toISOString()]))},
            rounds: Object.fromEntries(rounds.map(key => [key, nextPartRound(state, key)])),
            beginnerRecordingProgress: {[progressRecordingKey(mission)]: null}
        }};
    });
}

function attachStudyTools(chapter, part) {
    const key = chapter + '_' + part;
    const mission = pendingRecordingMission;
    const returnToHome = pendingTrackerReturn;
    const beginnerMission = pendingBeginnerMission;
    pendingBeginnerMission = null;
    pendingRecordingMission = null;
    pendingTrackerReturn = false;
    const session = studySession = { mission, beginnerMission, completing: false };
    if (mission) {
        session.ratingCards = mission.lessons ? mission.lessons.flatMap(l => makeChapterCards(l.chapter, [l.part])) : (mission.keys || [chapter]).flatMap(key => makeChapterCards(key, [part]));
        session.ratings = {...(mission.program
            ? missionState.beginnerRecordingProgress?.[progressRecordingKey(mission)]
            : missionState.days?.[mission.date]?.recordingRatings)};
        attachRecordingRatings(session);
    }
    if (!TRACKER_PARTS.some(([partKey]) => partKey === part)) return;

    if (mission) {
        const controls = element('div', 'study-actions mission-record-controls');
        const toggle = missionButton('🎙️ 녹음 시작', 'study-action mission-record-toggle', () => {
            if (activeCapture?.started && !activeCapture.stopping) stopRecording();
            else if (!activeCapture) startProgressRecording();
        });
        toggle.id = 'progress-record-toggle';
        const hint = element('span', 'mission-record-hint', '준비되면 시작버튼을 눌러주세요.');
        hint.id = 'mission-record-hint';
        const back = missionButton('← 뒤로가기', 'study-action', () => leaveRecordingMission(session));
        back.id = 'progress-record-back';
        controls.append(back, toggle, hint);
        mainStudyContainer.prepend(controls);
    }

    const complete = missionButton(mission ? '✅ 미션완료' : '학습 완료', 'study-action round-action', async () => {
        if (complete.disabled) return;
        complete.disabled = true;
        session.completing = true;
        syncProgressRecorder();
        try {
            if (!mission) {
                await updateMissionState(state => {
                    if (beginnerMission && state.beginnerDates?.[beginnerMission.date]?.[chapter]) return null;
                    const date = kstDay();
                    const cards = makeChapterCards(chapter, [part]);
                    const home = {
                        rounds: {[key]: nextPartRound(state, key)},
                        ...studyActivityPatch(state, date, 'study', cards.map(cardKey))
                    };
                    if (beginnerCourse) {
                        const fields = beginnerCompletionFields(state, chapter, part, beginnerMission?.date || kstDay());
                        if (!beginnerMission) delete fields.beginnerDates;
                        Object.assign(home, fields);
                    }
                    if (!beginnerMission && optionalReviewDay(kstDay())) {
                        home.weekendProgress = {[kstDay()]: true};
                    }
                    return {stackUpHome: home};
                });
                if (complete.isConnected && currentAppMode === 'study' && studySession === session) {
                    const remaining = beginnerMission?.keys.filter(item => !missionState.beginnerDates?.[beginnerMission.date]?.[item]);
                    if (remaining?.length) {
                        if (remaining[0].startsWith('g')) StackUpBeginnerCourses.openPattern(remaining[0], beginnerMission);
                        else openTrackerStudy(remaining[0], part, null, beginnerMission);
                        return;
                    }
                    if (returnToHome) showEntryScreen(null, beginnerCourse ? trackerStudyOrigin : null);
                    else complete.textContent = '✓ 학습 완료';
                    showAppNotice(ROUND_RECORDED_MESSAGE, { square: true });
                    if (!beginnerCourse) setTimeout(offerJubHarvestInvite, 2000);
                }
                return;
            }

            if (activeCapture) await new Promise(resolve => stopRecording(resolve));
            if (!missionRecordings.has(progressRecordingKey(mission)) && (mission.program || !missionState.days?.[mission.date]?.recordedAt)) {
                throw new Error('녹음을 먼저 마친 뒤 녹음 완료를 눌러 주세요.');
            }
            const ratings = recordingRatingPatch(session);
            if (Object.keys(ratings).length !== new Set(session.ratingCards.map(cardKey)).size) {
                session.completing = false;
                complete.disabled = false;
                syncProgressRecorder();
                const dialog = document.getElementById('recording-rating-required');
                dialog.addEventListener('close', () => {
                    const first = mainStudyContainer.querySelector('.recording-card-rating:not(.rated) button');
                    first?.scrollIntoView({ block: 'center' });
                    first?.focus({ preventScroll: true });
                }, { once: true });
                dialog.showModal();
                return;
            }
            const kept = await (session.recordingSaved ?? true);
            if (mission.program) {
                await saveBeginnerProgressMission(session, ratings);
                if (studySession === session) {
                    showEntryScreen();
                    if (!kept) showAppNotice('기기에 녹음을 보관하지 못했어요. 지금 홈에서 음성 파일을 저장할 수 있어요.');
                }
                return;
            }
            await updateMissionState(state => {
                const previous = state.days?.[mission.date];
                const now = simulatedNow();
                if (!canRunMission(mission.date, mission.makeup, now)) throw new Error('이 날짜의 미션을 다시 열어 주세요.');
                if (mission.makeup && previous?.recordedAt) return null;
                const effectiveMemory = reviewMemoryForDate(state, kstDay(now));
                const currentRatings = Object.fromEntries(Object.entries(ratings).filter(([key]) =>
                    (effectiveMemory[key]?.last_review ?? -Infinity) <= now &&
                    (state.practiceReviews?.[key]?.memory.last_review ?? -Infinity) <= now));
                const memory = seedRecordingMemory({ ...state, memory: effectiveMemory }, mission.date, currentRatings, now);
                if (!previous?.recordedAt && window.StackUpFsrs) {
                    const retention = getReviewSettings(state.reviewSettings).retention / 100;
                    for (const [key, status] of Object.entries(currentRatings)) {
                        if (effectiveMemory[key]) memory[key] = StackUpFsrs.rate(effectiveMemory[key], status, now, retention);
                    }
                }
                const cleared = Object.fromEntries(Object.keys(memory).filter(key => state.practiceReviews?.[key]).map(key => [key, null]));
                return {
                    ...(Object.keys(currentRatings).length && { cardStats: currentRatings }),
                    stackUpHome: {
                        ...(Object.keys(memory).length && { memory }),
                        ...(Object.keys(cleared).length && { practiceReviews: cleared }),
                        days: { [mission.date]: {
                        recordedAt: previous?.recordedAt || new Date(now).toISOString(),
                        recordingRetention: previous?.recordingRetention || getReviewSettings(state.reviewSettings).retention,
                        recordingRatings: ratings
                    } } }
                };
            });
            if (studySession === session && document.body.classList.contains('mission-study')) {
                if (kept) showEntryScreen();
                else showMissionResult('기기에 녹음을 보관하지 못했어요. 지금 홈에서 음성 파일을 저장할 수 있어요.');
                offerJubHarvestInvite();
            }
        } catch (error) {
            alert(error.message);
            session.completing = false;
            complete.disabled = false;
            if (studySession === session) syncProgressRecorder();
        }
    });
    if (mission) {
        complete.id = 'progress-record-complete';
        document.getElementById('progress-record-toggle').after(complete);
        syncProgressRecorder();
    } else {
        const footer = element('div', 'study-tools study-completion-footer');
        footer.append(complete);
        mainStudyContainer.append(footer);
    }
}

function recordingRatingPatch(session) {
    return Object.fromEntries(session.ratingCards.map(cardKey)
        .filter(key => Object.hasOwn(RATINGS, session.ratings[key]))
        .map(key => [key, session.ratings[key]]));
}

function attachRecordingRatings(session) {
    const rows = new Map([...mainStudyContainer.querySelectorAll('[data-study-memo-index]')]
        .map(button => {
            const chapter = button.closest('[data-study-chapter]')?.dataset.studyChapter || session.mission.chapter || lastStudyChapter;
            const part = button.closest('[data-mission-part]')?.dataset.missionPart || session.mission.part;
            return [chapter + ':' + part + ':' + button.dataset.studyMemoIndex, button.closest('.chat-row') || button.closest('.card-with-jub')];
        }));
    for (const card of session.ratingCards) {
        const key = cardKey(card);
        const group = element('div', 'recording-card-rating status-choice-grp');
        group.setAttribute('role', 'group');
        group.setAttribute('aria-label', '이 문장의 성취도');
        const choices = Object.keys(RATINGS).map((rating, index) => {
            const button = missionButton(rating, 'status-badge-btn ' + ['tg', 'bb', 'bg'][index], event => {
                event.stopPropagation();
                session.ratings[key] = rating;
                update();
            });
            button.dataset.rating = rating;
            return button;
        });
        function update() {
            group.classList.toggle('rated', Object.hasOwn(RATINGS, session.ratings[key]));
            for (const button of choices) {
                const selected = button.dataset.rating === session.ratings[key];
                button.classList.toggle('disabled-gray', !selected);
                button.setAttribute('aria-pressed', selected);
            }
        }
        group.append(...choices);
        update();
        rows.get(card.wk + ':' + card.type + ':' + card.idx)?.after(group);
    }
}

async function leaveRecordingMission(session) {
    if (studySession !== session || session.completing) return;
    session.completing = true;
    syncProgressRecorder();
    try {
        if (activeCapture) await new Promise(resolve => stopRecording(resolve));
        await session.recordingSaved;
        const date = session.mission.date;
        if (session.mission.program) {
            await updateMissionState(() => ({stackUpHome: {beginnerRecordingProgress: {
                [progressRecordingKey(session.mission)]: recordingRatingPatch(session)
            }}}));
        } else await updateMissionState(state => ({
            stackUpHome: { days: { [date]: {
                recordingStartedAt: state.days?.[date]?.recordingStartedAt || new Date(simulatedNow()).toISOString(),
                recordingRatings: recordingRatingPatch(session)
            } } }
        }));
        if (studySession === session) showEntryScreen();
    } catch (error) {
        showAppNotice(error.message || '진행 상태를 저장하지 못했어요. 다시 시도해 주세요.');
        session.completing = false;
        syncProgressRecorder();
    }
}

function syncProgressRecorder() {
    const toggle = document.getElementById('progress-record-toggle');
    if (!studySession?.mission || !toggle) return;
    const capture = activeCapture;
    const running = capture?.started && !capture.stopping;
    const hasRecording = missionRecordings.has(progressRecordingKey(studySession.mission));
    const phase = capture?.stopping ? 'saving' : running ? 'stop' : capture ? 'preparing' : hasRecording ? 'retry' : 'start';
    toggle.dataset.phase = phase;
    toggle.textContent = {
        start: '🎙️ 녹음 시작', stop: '⏹️ 녹음 중지', retry: '🎙️ 재녹음',
        saving: '녹음 저장 중…', preparing: '마이크 준비 중…'
    }[phase];
    toggle.disabled = Boolean(initialMissionRecordings || studySession.completing || (capture && !running));
    const complete = document.getElementById('progress-record-complete');
    const mission = studySession.mission;
    const previouslyRecorded = !mission.program && Boolean(missionState.days?.[mission.date]?.recordedAt);
    if (complete) {
        complete.disabled = Boolean(initialMissionRecordings || studySession.completing || capture ||
            (!hasRecording && !previouslyRecorded));
    }
    document.getElementById('progress-record-back').disabled = studySession.completing;
    document.getElementById('mission-record-hint').hidden = Boolean(capture || hasRecording);
}

function startProgressRecording() {
    const session = studySession;
    const mission = session?.mission;
    if (!mission || initialMissionRecordings || session.completing || activeCapture) return;
    expireMissionRecordings();
    const uid = currentUserUid;
    const start = () => {
        if (uid === currentUserUid && studySession === session && document.body.classList.contains('mission-study')) {
            beginProgressRecording(session, uid);
        }
    };
    if (missionRecordings.has(progressRecordingKey(mission))) showAppNotice('재녹음이 완료되면 이전 녹음을 교체해요.');
    start();
}

function missionRecordingFileName(mission, extension, memberId, user) {
    const account = user?.email?.split('@')[0] || '';
    const fallbackName = account.slice(0, 1).toUpperCase() + account.slice(1);
    const name = (memberId?.trim().split('@')[0] || user?.displayName?.trim() || fallbackName)
        .normalize('NFC').replace(/[^\p{L}\p{M}\p{N}._-]+/gu, '-')
        .replace(/^[._-]+|[._-]+$/g, '').slice(0, 64) || '회원';
    const date = mission.date.slice(2).replaceAll('-', '');
    const part = mission.label.replaceAll(' ', '-');
    return `SU_${name}_${date}_CH${mission.chapter}_${part}.${extension}`;
}

function beginProgressRecording(session, uid) {
    const mission = session.mission;
    if (!progressMissionAllowed(mission)) {
        showAppNotice('이 날짜의 미션을 다시 열어 주세요.');
        return;
    }
    beginCapture({
        preferM4a: true,
        includeSpeakerAudio: true,
        accept: blob => {
            if (uid !== currentUserUid || !progressMissionAllowed(mission)) return;

            const type = blob.type.split(';')[0];
            const extension = ({'audio/mp4':'m4a', 'video/mp4':'m4a', 'audio/webm':'webm', 'video/webm':'webm',
                'audio/ogg':'ogg', 'audio/wav':'wav', 'audio/aac':'aac', 'audio/mpeg':'mp3'})[type] || 'bin';
            const name = missionRecordingFileName(mission, extension, currentMemberId, auth.currentUser);
            const file = new File([blob], name, { type: type || 'application/octet-stream' });
            session.recordingSaved = storeMissionRecording(progressRecordingKey(mission), file,
                missionDeadline(mission.makeup ? kstDay() : mission.date));
        }
    });
}

function openBeginnerCertificate(date) {
    if (!progressReady || !currentUserUid || date !== (beginnerMissionDate || kstDay())) return;
    const plan = StackUpBeginnerCourses.missionForDate(date);
    const stages = certificationStages(date, simulatedNow(), missionState);
    if (!stages.progress || beginnerMissionPending(date)) {
        const notice = document.getElementById('mission-share-notice');
        if (!notice.open) notice.showModal();
        return;
    }
    const review = scopedBeginnerReview(date,missionState);
    const image = makeCertificationImage({date}, {review}, {plan, late:stages.makeup});
    if (!image) return showAppNotice('인증 카드를 만들지 못했어요. 다시 시도해 주세요.');
    const dialog = document.getElementById('beginner-certificate');
    const preview = dialog.querySelector('img');
    const share = dialog.querySelector('[data-send]');
    const save = dialog.querySelector('[data-save]');
    const status = dialog.querySelector('[role="status"]');
    const url = URL.createObjectURL(image.file);
    preview.src = url;
    status.textContent = '';
    const files = [image.file];
    share.hidden = !(navigator.share && navigator.canShare?.({files}));
    share.disabled = false;
    save.onclick = () => downloadMissionFile(image);
    share.onclick = async () => {
        share.disabled = true;
        try { await navigator.share({files}); }
        catch (err) {
            if (err.name !== 'AbortError') status.textContent = '이미지를 저장한 뒤 직접 공유해 주세요.';
        } finally { share.disabled = false; }
    };
    dialog.addEventListener('close', () => {
        preview.removeAttribute('src');
        URL.revokeObjectURL(url);
        save.onclick = share.onclick = null;
    }, {once:true});
    dialog.showModal();
}

function makeCertificationImage(mission, day, beginnerInfo = null) {
    if (!mission) return null;
    const canvas = element('canvas');
    canvas.width = 900;
    canvas.height = 480;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    ctx.fillStyle = beginnerInfo ? '#efb2c8' : '#a1bffa';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(30, 30, 840, 420);
    ctx.fillStyle = beginnerInfo ? '#90264f' : '#164a96';
    ctx.font = 'bold 32px sans-serif';
    ctx.fillText(beginnerInfo ? 'Stack Up · 왕초보' : 'Stack Up', 68, 88);
    ctx.fillStyle = beginnerInfo ? '#432339' : '#172641';
    ctx.font = 'bold 48px sans-serif';
    const user = auth.currentUser;
    const account = user?.email?.split('@')[0] || '';
    const name = user?.displayName?.trim() || (account ? account[0].toUpperCase() + account.slice(1) : '회원');
    const title = '오늘의 미션 완료 - ' + name;
    const fontSize = Math.max(30, Math.min(48, Math.floor(760 * 48 / ctx.measureText(title).width)));
    ctx.font = `bold ${fontSize}px sans-serif`;
    ctx.fillText(title, 68, 166, 760);
    ctx.font = '27px sans-serif';
    // Only completed cards in this date's mission review, never independent practice.
    const review = day?.review;
    const completed = new Set((review?.keys || []).filter(key => review.done?.[key] === true));
    if (beginnerInfo) {
        const {english, gabriel} = beginnerInfo.plan;
        const parts = [mission.date];
        if (english) parts.push('STEP ' + english.step + ' CH ' + english.id.slice(2));
        if (gabriel.length) {
            const dayNo = item => String(item.number).padStart(2,'0');
            parts.push('Day ' + dayNo(gabriel[0]) + (gabriel.length > 1 ? '–' + dayNo(gabriel.at(-1)) : ''));
        }
        parts.push('누적 ' + completed.size + '문장');
        ctx.fillText(parts.join('  ·  '), 68, 222, 760);
        ctx.fillStyle = '#a32d5e';
        ctx.font = 'bold 30px sans-serif';
        if (english) ctx.fillText('✓ 잉글리스트 녹음 완료', 68, 305);
        if (gabriel.length) ctx.fillText('✓ 가브리엘 녹음 완료', 68, english ? 363 : 305);
    } else {
        ctx.fillText(mission.date + '  ·  Chapter ' + mission.chapter + '  ·  ' + mission.label +
            '  ·  누적 ' + completed.size + '문장', 68, 222, 760);
        ctx.fillStyle = '#1557bc';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('✓ 오늘 진도 녹음', 68, 305);
        if (!firstRoundDay(mission.date)) ctx.fillText('✓ 누적 복습', 68, 363);
    }
    if (beginnerInfo ? beginnerInfo.late :
        missionCompletionTimes(mission.date, day).some(time => Date.parse(time) > missionDeadline(mission.date))) {
        ctx.fillStyle = '#785344';
        ctx.font = '23px sans-serif';
        ctx.fillText('마감 이후 완료', 68, 416);
    }
    const png = canvas.toDataURL('image/png').split(',')[1];
    if (!png) return null;
    const bytes = Uint8Array.from(atob(png), character => character.charCodeAt(0));
    const file = new File([bytes], (beginnerInfo ? 'StackUp_Beginner_' : 'StackUp_') + mission.date + '_Certification.png', { type: 'image/png' });
    return { file };
}

async function shareCertification(clip, image) {
    const files = [image.file, clip.file];
    try {
        if (navigator.share && navigator.canShare?.({ files })) {
            await navigator.share({ files });
            return;
        }
    } catch (error) {
        if (error.name === 'AbortError') return;
    }
    const notice = document.getElementById('home-mission-notice');
    const actions = element('div', 'study-actions');
    actions.append(
        missionButton('1. 인증 사진 저장', 'study-action', () => downloadMissionFile(image)),
        missionButton('2. 음성 파일 저장', 'study-action', () => downloadMissionFile(clip))
    );
    notice.replaceChildren(element('p', '', '사진과 음성을 순서대로 저장한 뒤 첨부해 주세요.'), actions);
    notice.hidden = false;
}

function downloadMissionFile(clip) {
    const link = element('a');
    const href = clip.url || URL.createObjectURL(clip.file);
    link.href = href;
    link.download = clip.file.name;
    document.body.append(link);
    link.click();
    link.remove();
    if (!clip.url) setTimeout(() => URL.revokeObjectURL(href), 30000);
}

function priorCards(date) {
    const cards = new Map();
    if (beginnerCourse) {
        for (const step of Object.keys(studyCatalog)) {
            for (const card of makeChapterCards(step)) cards.set(cardKey(card), card);
        }
        return cards;
    }
    for (const mission of SCHEDULE.values()) {
        if (mission.date >= date) break;
        if (publishedRound && date >= publishedRound.start && mission.date < publishedRound.start) continue;
        for (const card of mission.lessons.flatMap(l => makeChapterCards(l.chapter, [l.part]))) cards.set(cardKey(card), card);
    }
    // Only restore personal cards already assigned by the previous version.
    const assigned=new Set(missionState.days?.[date]?.review?.keys||[]);
    if(assigned.size)for(const jub of savedJubs){
        if(!jub?.eng||!jub.kor)continue;
        const card=makeJubCard(jub),key=cardEvaluationKey(card);
        if(assigned.has(key)&&!cards.has(key))cards.set(key,{...card,mainReviewKey:key});
    }
    return cards;
}

function getReviewSettings(settings, preserveSessionSettings = false) {
    const savedLimit = settings?.limit;
    const validLimit = Number.isInteger(savedLimit) && savedLimit >= 30 && (preserveSessionSettings || savedLimit <= 50);
    const limit = validLimit
        ? (preserveSessionSettings ? savedLimit : closestReviewLimit(savedLimit)) : DEFAULT_REVIEW_SETTINGS.limit;
    const savedRetention = settings?.retention;
    const validRetention = Number.isInteger(savedRetention) && savedRetention >= 80 && savedRetention <= 99;
    if (!validRetention) return { limit, retention: DEFAULT_REVIEW_SETTINGS.retention };
    const retention = preserveSessionSettings ? savedRetention : REVIEW_RETENTIONS.reduce((nearest, option) =>
        Math.abs(option - savedRetention) < Math.abs(nearest - savedRetention) ? option : nearest);
    return { limit, retention };
}

const REVIEW_LIMITS = [30, 35, 40, 45, 50];

function recommendReviewSettings(candidateCount) {
    if (candidateCount <= 30) return null;
    return {
        candidateCount,
        limits: REVIEW_LIMITS.filter(limit => limit > 30 && limit < candidateCount),
        adjustRetention: candidateCount > 51
    };
}


function reviewLimitValue() {
    return Number(document.querySelector('input[name="review-limit"]:checked').value);
}

function closestReviewLimit(limit) {
    return REVIEW_LIMITS.reduce((nearest, option) =>
        Math.abs(option - limit) < Math.abs(nearest - limit) ? option : nearest);
}

function selectedReviewRetention() {
    return Number(document.querySelector('input[name="review-retention"]:checked').value);
}

function renderReviewIntervalExamples(examples = document.getElementById('review-interval-examples'),
    targetRetention = selectedReviewRetention()) {
    const retention = targetRetention / 100;
    const now = simulatedNow();
    examples.replaceChildren();
    const caption = examples.closest('table').querySelector('caption');
    caption.textContent = '목표 기억률 ' + targetRetention + '% 기준';
    if (!window.StackUpFsrs) {
        const cell = examples.insertRow().insertCell();
        cell.colSpan = 5;
        cell.textContent = '복습 간격을 불러오지 못했어요.';
        return;
    }
    const grades = ['막힘', '버벅', '술술'];
    for (const grade of grades) {
        const first = StackUpFsrs.rate(null, grade, now, retention);
        const row = examples.insertRow();
        const label = element('th', '', grade);
        label.scope = 'row';
        row.append(label);
        row.insertCell().textContent = first.scheduled_days + '일 후';
        for (const next of grades) {
            const review = StackUpFsrs.rate(first, next, first.due, retention);
            row.insertCell().textContent = review.scheduled_days + '일 후';
        }
    }
}

function openReviewBacklogNotice(date, { limits, candidateCount, adjustRetention }) {
    const dialog = document.getElementById('review-backlog-dialog');
    if (dialog.open) return;
    const options = element('div', 'review-backlog-options');
    const choose = change => {
        dialog.close();
        openReviewRecommendation(change, date);
    };
    for (const limit of limits) {
        options.append(missionButton(`${limit}장`, 'study-action', () => choose({ limit })));
    }
    options.append(missionButton(`전체 ${candidateCount}장`, 'study-action', () => choose({ all: true })));
    if (adjustRetention) options.append(missionButton('목표 기억률 조정하기', 'study-action', () => choose({ chooseRetention: true })));
    document.getElementById('review-backlog-message').textContent = `전체 복습 대상 ${candidateCount}장 중 오늘 학습할 양을 선택해 주세요.`;
    document.getElementById('review-backlog-choices').replaceChildren(options);
    dialog.showModal();
    sessionStorage.setItem(reviewBacklogNoticeKey(), date);
}

function reviewBacklogNoticeKey() {
    return `stackup.backlog.${testMode ? 'test' : 'live'}.${currentUserUid}`;
}

function scheduleReviewBacklogNotice(date, recommendation) {
    const uid = currentUserUid;
    setTimeout(() => {
        if (uid !== currentUserUid || displayedHomeMission()?.date !== date || sessionStorage.getItem(reviewBacklogNoticeKey()) === date ||
            !document.body.classList.contains('stack-home') || document.querySelector('dialog[open]')) return;
        openReviewBacklogNotice(date, recommendation);
    }, 0);
}

const reviewRecommendationDialog = document.getElementById('review-recommendation-dialog');
let pendingReviewRecommendation;

function openReviewRecommendation(change, date) {
    if (!progressReady || reviewRecommendationDialog.open) return;
    pendingReviewRecommendation = { change, date };
    const settings = getReviewSettings(missionState.reviewSettings);
    const retentionOptions = document.getElementById('review-recommendation-retention');
    retentionOptions.hidden = !change.chooseRetention;
    retentionOptions.disabled = !change.chooseRetention;
    retentionOptions.querySelector(`[value="${settings.retention}"]`).checked = true;
    if (change.chooseRetention) refreshRecommendationIntervals();
    document.getElementById('review-recommendation-text').textContent = change.chooseRetention
        ? '목표 기억률을 선택하면 저장된 복습일과 오늘 남은 카드 목록을 다시 계산해요.'
        : change.all ? '오늘 복습 대상 전체를 학습할까요? 평소 하루 한도는 유지돼요.'
            : `하루 복습 한도를 ${change.limit}장으로 설정할까요? 완료하지 않은 당일 복습에도 적용돼요.`;
    reviewRecommendationDialog.querySelector('[role=alert]').textContent = '';
    reviewRecommendationDialog.showModal();
}

reviewRecommendationDialog.addEventListener('cancel', event => {
    if (reviewRecommendationDialog.querySelector('[type=submit]').disabled) event.preventDefault();
});

function refreshRecommendationIntervals() {
    const selected = document.querySelector('input[name="recommended-retention"]:checked');
    renderReviewIntervalExamples(document.getElementById('review-recommendation-examples'), Number(selected.value));
}

function rescheduleReviewMemory(memory, retention) {
    if (!window.StackUpFsrs) throw new Error('복습 계산 파일을 불러오지 못했어요.');
    return Object.fromEntries(Object.entries(memory).flatMap(([key, card]) => {
        if (!Number.isFinite(card?.last_review) || !(card.stability > 0)) return [];
        const days = StackUpFsrs.interval(card.stability, retention / 100);
        const due = card.last_review + days * DAY_MS;
        return due === card.due && days === card.scheduled_days
            ? [] : [[key, { ...card, due, scheduled_days: days }]];
    }));
}

function reviewSettingsPatch(state, ratings, change, date) {
    const previousSettings = getReviewSettings(state.reviewSettings);
    const settings = getReviewSettings({ ...previousSettings, ...change });
    const home = { reviewSettings: settings };
    const source = date ? priorCards(date) : new Map();
    const retentionChanged = settings.retention !== previousSettings.retention;
    const inputs = date ? scheduledReviewInputs(date, source, state) : { memory: state.memory || {}, cards: source };
    if (retentionChanged) {
        const baseline = date ? scheduledReviewInputs(date, source, { ...state, practiceReviews: {} }).memory : state.memory || {};
        const rescheduled = rescheduleReviewMemory(baseline, settings.retention);
        if (Object.keys(rescheduled).length) home.memory = rescheduled;
        const staged = Object.entries(state.practiceReviews || {}).filter(([, practice]) => practice);
        const rescheduledPractice = rescheduleReviewMemory(
            Object.fromEntries(staged.map(([key, practice]) => [key, practice.memory])), settings.retention);
        const practiceUpdates = staged.filter(([key]) => rescheduledPractice[key])
            .map(([key, practice]) => [key, { ...practice, memory: rescheduledPractice[key] }]);
        if (practiceUpdates.length) home.practiceReviews = Object.fromEntries(practiceUpdates);
    }

    if (!date || !canRunMission(date) || firstRoundDay(date)) return { stackUpHome: home };
    const review = state.days?.[date]?.review;
    const staleFirstReview = date === FIRST_REVIEW_MISSION && !review?.keys?.length &&
        cumulativeReviewPlan(date, source, state, ratings).keys.length > 0;
    if (review?.completedAt && !staleFirstReview) return { stackUpHome: home };
    const useAll = Boolean(change.all || (review?.all && change.limit == null));
    if (review?.keys && review.settings?.limit === settings.limit && review.settings?.retention === settings.retention &&
        !useAll && !review.all && !staleFirstReview) return { stackUpHome: home };
    const memory = reviewMemoryForDate({
        memory: { ...inputs.memory, ...home.memory },
        practiceReviews: { ...state.practiceReviews, ...home.practiceReviews }
    }, date);
    const done = new Set((review?.keys || []).filter(key => source.has(key) && review.done?.[key]));
    const extra = chooseReviewKeys(new Map([...inputs.cards].filter(([key]) => !done.has(key))),
        memory, date, reviewRatingsForDate(state, ratings, date), useAll ? Infinity : Math.max(0, settings.limit - done.size));
    const keys = [...done, ...shuffleJubPuzzle(extra.keys)];
    home.days = { [date]: { review: {
        ...(staleFirstReview && review?.completedAt ? { completedAt: null } : {}),
        all: useAll, settings: { ...settings, limit: useAll ? Math.max(1, keys.length) : settings.limit },
        keys, randomOrder: true, candidateCount: done.size + extra.candidateCount,
        deferredCount: extra.deferredCount, oldestDeferredDays: extra.oldestDeferredDays
    } } };
    return { stackUpHome: home };
}

async function saveReviewRecommendation(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const pending = pendingReviewRecommendation;
    if (!pending || !progressReady || form.querySelector('[type=submit]').disabled) return;
    const selectedRetention = form.querySelector('input[name="recommended-retention"]:checked');
    const change = pending.change.chooseRetention ? { retention: Number(selectedRetention.value) } : pending.change;
    form.querySelector('[type=submit]').disabled = true;
    try {
        await updateMissionState((state, document) =>
            reviewSettingsPatch(state, document.cardStats || {}, change, pending.date));
        reviewRecommendationDialog.close();
        showAppNotice('복습 설정을 저장했어요.');
    } catch (error) {
        form.querySelector('[role=alert]').textContent = error.message || '저장하지 못했어요. 다시 시도해 주세요.';
    } finally {
        form.querySelector('[type=submit]').disabled = false;
    }
}

function openReviewSettings() {
    const { limit, retention } = getReviewSettings(missionState.reviewSettings);
    document.querySelector(`input[name="review-retention"][value="${retention}"]`).checked = true;
    document.getElementById('review-settings-error').textContent = '';
    renderReviewIntervalExamples();
    document.getElementById('review-settings-dialog').showModal();
    document.querySelector(`input[name="review-limit"][value="${closestReviewLimit(limit)}"]`).checked = true;
}

async function saveReviewSettings(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const limit = reviewLimitValue();
    const retention = selectedReviewRetention();
    const button = form.querySelector('[type=submit]');
    const error = document.getElementById('review-settings-error');
    button.disabled = true;
    error.textContent = '';
    try {
        const mission = displayedHomeMission();
        const date = mission && !mission.makeup ? mission.date : kstDay();
        await updateMissionState((state, data) => reviewSettingsPatch(state, data.cardStats || {}, { limit, retention }, date));
        document.getElementById('review-settings-dialog').close();
    } catch (cause) {
        error.textContent = cause.message;
    } finally {
        button.disabled = false;
    }
}

function chooseReviewKeys(cards, memory, date, ratings = {}, limit = DEFAULT_REVIEW_SETTINGS.limit) {
    const due = [], fresh = [];
    for (const key of cards.keys()) {
        const dueAt = memory[key]?.due;
        if (!Number.isFinite(dueAt)) fresh.push(key);
        else if (kstDay(dueAt) <= date) due.push(key);
    }
    due.sort((a, b) => memory[a].due - memory[b].due);
    const candidates = [...due, ...fresh];
    const picked = new Set();
    if (candidates.length > limit) {
        const quotas = Object.entries(REVIEW_STATUS_WEIGHTS).map(([rating, weight]) => {
            const exact = limit * weight;
            return { rating, count: Math.floor(exact), remainder: exact % 1 };
        });
        quotas.sort((a, b) => b.remainder - a.remainder);
        const unassigned = limit - quotas.reduce((total, quota) => total + quota.count, 0);
        for (let index = 0; index < unassigned; index++) quotas[index].count++;
        for (const { rating, count } of quotas) {
            candidates.filter(key => ratings[key] === rating).slice(0, count).forEach(key => picked.add(key));
        }
    }
    for (const key of candidates) {
        if (picked.size >= limit) break;
        picked.add(key);
    }
    const oldestDeferred = due.find(key => !picked.has(key));
    const oldestDeferredDays = oldestDeferred
        ? Math.max(0, (utcDay(date) - utcDay(kstDay(memory[oldestDeferred].due))) / DAY_MS) : null;
    return { keys: [...picked], candidateCount: candidates.length, deferredCount: candidates.length - picked.size, oldestDeferredDays };
}

function seedRecordingMemory(state, date, ratings, time, savedRetention) {
    if (!window.StackUpFsrs || !Number.isFinite(time)) return {};
    const retention = (savedRetention || getReviewSettings(state.reviewSettings).retention) / 100;
    const reviewedAt = time >= missionDeadline(date) ? time : Math.min(time, missionDeadline(date) - MISSION_GRACE_MS - 1);
    return Object.fromEntries(Object.entries(ratings).flatMap(([key, status]) =>
        state.memory?.[key] || !Object.hasOwn(RATINGS, status)
            ? []
            : [[key, StackUpFsrs.rate(null, status, reviewedAt, retention)]]));
}

function reviewMemoryForDate(state, date) {
    const memory = { ...state.memory };
    for (const [key, practice] of Object.entries(state.practiceReviews || {})) {
        if (practice && practice.effectiveDay <= date &&
            practice.memory.last_review >= (memory[key]?.last_review ?? -Infinity)) {
            memory[key] = practice.memory;
        }
    }
    return memory;
}

function reviewRatingsForDate(state, ratings, date) {
    const eligible = { ...ratings };
    for (const [key, practice] of Object.entries(state.practiceReviews || {})) {
        if (practice && practice.effectiveDay > date) eligible[key] = practice.priorStatus;
    }
    return eligible;
}

function promotePracticeReviews(state) {
    // Keep yesterday's list consistent until its Korean-time grace period ends.
    const date = kstDay(simulatedNow() - MISSION_GRACE_MS);
    const finished = Object.entries(state.practiceReviews || {}).filter(([, entry]) => entry && entry.effectiveDay <= date);
    if (!finished.length) return null;
    const memory = reviewMemoryForDate(state, date);
    return {
        memory: Object.fromEntries(finished.map(([key]) => [key, memory[key]])),
        practiceReviews: Object.fromEntries(finished.map(([key]) => [key, null]))
    };
}

function scheduledReviewInputs(date, cards, state) {
    const memory = reviewMemoryForDate(state, date);
    const waitingForRating = new Set();
    for (const mission of SCHEDULE.values()) {
        if (mission.date >= date) break;
        if (publishedRound && date >= publishedRound.start && mission.date < publishedRound.start) continue;
        const day = state.days?.[mission.date];
        const ratings = day?.recordingRatings || {};
        if (!day?.recordedAt || !Object.keys(ratings).length ||
            Date.parse(day.recordedAt) <= Date.parse(state.recordingRatingsResetAt || "")) continue;
        const sourceCards = mission.lessons.flatMap(l => makeChapterCards(l.chapter, [l.part]));
        for (const card of sourceCards) {
            const key = cardKey(card);
            if (!cards.has(key)) continue;
            if (Object.hasOwn(RATINGS, ratings[key])) waitingForRating.delete(key);
            else if (!memory[key]) waitingForRating.add(key);
        }
        const relevant = Object.fromEntries(Object.entries(ratings).filter(([key]) => cards.has(key)));
        Object.assign(memory, seedRecordingMemory({ ...state, memory }, mission.date, relevant, Date.parse(day.recordedAt), day.recordingRetention));
    }
    return { memory, cards: new Map([...cards].filter(([key]) => !waitingForRating.has(key))) };
}

function cumulativeReviewPlan(date, sourceCards, state = missionState, ratings = cardStats, makeup = false) {
    const { memory, cards } = scheduledReviewInputs(date, sourceCards, state);
    const existing = state.days?.[date]?.review;
    const settings = existing?.keys
        ? getReviewSettings(existing.settings, true)
        : getReviewSettings(state.reviewSettings);
    const savedKeys = existing?.keys || [];
    const available = savedKeys.filter(key => (makeup ? sourceCards : cards).has(key) && (
        makeup ||
        existing?.completedAt && savedKeys.length || existing?.done?.[key] ||
        !Number.isFinite(memory[key]?.due) || kstDay(memory[key].due) <= date
    ));
    const missing = available.length !== savedKeys.length;
    const emptyFirstReview = date === FIRST_REVIEW_MISSION && cards.size > 0 && available.length === 0;
    // A removed bookmark must not add new work to an already certified day.
    if(existing?.completedAt&&!emptyFirstReview&&missing){
        return {existing,settings,available,refresh:false,keys:available,candidateCount:available.length};
    }
    const refresh = emptyFirstReview || (existing?.completedAt ? missing : !existing?.keys || missing || existing.candidateCount > cards.size);
    if (!refresh && Number.isInteger(existing?.candidateCount)) {
        return {
            existing, settings, available, refresh, keys: available,
            candidateCount: Math.max(available.length, Math.min(makeup ? sourceCards.size : cards.size, existing.candidateCount))
        };
    }
    const selected = new Set(available);
    const remaining = new Map([...cards].filter(([key]) => !selected.has(key)));
    const reviewDate = makeup ? kstDay() : date;
    const extra = chooseReviewKeys(remaining, memory, reviewDate, reviewRatingsForDate(state, ratings, reviewDate),
        refresh ? Math.max(0, settings.limit - available.length) : 0);
    const candidateCount = available.length + extra.candidateCount;
    return { existing, settings, available, extra, refresh, candidateCount, keys: [...available, ...extra.keys] };
}

function canRunReview(date, makeup, optional, now = simulatedNow()) {
    if (optional) return date === kstDay(now) && optionalReviewDay(date);
    if (!beginnerCourse) return canRunMission(date, makeup, now);
    if (date < StackUpBeginnerCourses.firstDay || isMissionRestDay(date)) return false;
    return makeup ? now >= missionDeadline(date) && StackUpBeginnerCourses.missionKeys(date).length > 0
        : date === kstDay(now) || date === beginnerGraceDate(now);
}

async function startDailyReview(mission, button) {
    if (button.disabled) return;
    if (!Object.keys(studyCatalog).length) {
        alert('학습 데이터를 불러오지 못했어요. data.js를 확인해 주세요.');
        return;
    }
    button.disabled = true;
    const cards = priorCards(mission.date);
    try {
        if (!window.StackUpFsrs) throw new Error('복습 계산 파일을 불러오지 못했어요.');
        const state = await updateMissionState((previous, document) => {
            if (!canRunReview(mission.date, mission.makeup, mission.optional)) throw new Error('이 날짜의 복습을 다시 열어 주세요.');
            const { existing, settings, available, extra, refresh, candidateCount } =
                cumulativeReviewPlan(mission.date, cards, previous, document.cardStats || {}, mission.makeup);
            const staleFirstReview = mission.date === FIRST_REVIEW_MISSION && !available.length && extra?.keys.length;
            if (existing?.completedAt && !staleFirstReview) return null;
            const done = existing?.done || {};
            if (!refresh && existing?.settings && existing.randomOrder && available.some(key => !done[key])) return null;
            const review = { keys: available, randomOrder: true, settings };
            if (staleFirstReview) review.completedAt = null;
            if (refresh) {
                review.keys = [...available, ...shuffleJubPuzzle(extra.keys)];
                review.candidateCount = candidateCount;
                review.deferredCount = extra.deferredCount;
                review.oldestDeferredDays = extra.oldestDeferredDays;
            } else if (!existing?.randomOrder) {
                review.keys = shuffleJubPuzzle(available);
            }
            if ((!mission.optional || review.keys.length) && review.keys.every(key => done[key])) {
                review.completedAt = new Date(simulatedNow()).toISOString();
            }
            return { stackUpHome: { days: { [mission.date]: { review } } } };
        });
        const { existing: review, keys: available } = cumulativeReviewPlan(mission.date, cards, state, cardStats, mission.makeup);
        if (!available.length) {
            showMissionResult(mission.makeup ? '이 날짜에 복습할 카드가 없어요.' : '오늘 복습할 카드가 없어요.');
            return;
        }
        switchMainMode('quiz');
        document.body.classList.add('mission-quiz');
        quizMemoMode = false;
        dailyReview = { date: mission.date, makeup: mission.makeup, optional: mission.optional, ratings: {},
            ...(review.completedAt ? { practiceOnly: true, done: {} } : {}) };
        quizPool = available.map(key => cards.get(key));
        currentQuizIndex = review.completedAt ? 0 : available.findIndex(key => !review.done?.[key]);
        isRandomQuiz = false;
        quizSetupArea.style.display = 'none';
        quizPlayArea.style.display = 'block';
        renderQuizCard();
    } catch (error) {
        alert(error.message);
    } finally {
        button.disabled = false;
    }
}

function partRoundKey(card) {
    return card.wk + '_' + card.type;
}

function fullPartKeys(card) {
    return TRACKER_PARTS.some(([part]) => part === card.type)
        ? new Set(makeChapterCards(card.wk, [card.type]).map(cardKey))
        : new Set();
}

function nextPartRound(state, part) {
    return (state.rounds?.[part] ?? Number(!state.roundsReset && legacyRounds.has(part))) + 1;
}

function beginnerCompletionFields(state, chapter, part, assigned) {
    const now = simulatedNow();
    const date = kstDay(now);
    const fields = {};
    if (!state.beginnerDates?.[assigned]?.[chapter]) {
        fields.beginnerDates = {[assigned]: {[chapter]: new Date(now).toISOString()}};
    }
    const learned = makeChapterCards(chapter, [part]).map(cardKey)
        .filter(key => !state.beginnerLearned?.[key]);
    if (learned.length) fields.beginnerLearned = Object.fromEntries(learned.map(key => [key, date]));
    return fields;
}

async function recordCompletedQuizRounds(cards, completed, origin) {
    const parts = new Map(cards.map(card => [partRoundKey(card), card]));
    const finishedParts = [...parts].flatMap(([part, card]) => {
        const full = fullPartKeys(card);
        return full.size && [...full].every(key => completed.has(part + '_' + key)) ? [part] : [];
    });
    if (!finishedParts.length) return false;

    await updateMissionState(state => {
        const home = {rounds: Object.fromEntries(finishedParts.map(part => [part, nextPartRound(state, part)]))};
        if (beginnerCourse && origin?.mission && finishedParts.includes(origin.chapter + '_mystory')) {
            if (state.beginnerDates?.[origin.mission.date]?.[origin.chapter]) return null;
            Object.assign(home, beginnerCompletionFields(state, origin.chapter, 'mystory', origin.mission.date));
        }
        return {stackUpHome: home};
    });
    return true;
}

async function scoreDailyReview(session, card, status, now = simulatedNow()) {
    const key = cardKey(card);
    if (session.practiceOnly) {
        session.done[key] = true;
        session.ratings[key] = status;
        return;
    }
    await updateMissionState(previous => {
        if (!canRunReview(session.date, session.makeup, session.optional, now)) {
            throw new Error('이 날짜의 복습을 다시 열어 주세요.');
        }
        const review = beginnerCourse ? scopedBeginnerReview(session.date,previous)
            : missionReviewRecord(previous, session.date);
        if (!review || !review.keys.includes(key)) throw Error('복습 목록이 바뀌었어요. 다시 열어 주세요.');
        // Keep only one day's correction inputs. Recompute from the pre-rating state.
        const bases = (previous.reviewEditBases || []).filter(b => b.day === kstDay(now));
        if (review.done?.[key]) {
            const base = bases.find(b => b.key === key && b.date === session.date);
            const saved = previous.memory?.[key];
            if (!base || saved?.last_review !== base.time || previous.practiceReviews?.[key]?.memory?.last_review >= base.time ||
                (session.ratings[key] && session.ratings[key] !== review.ratings?.[key])) {
                throw new Error('기록이 변경됐어요. 복습을 다시 열어 주세요.');
            }
            const correction = {ratings:{[key]:status}};
            const memory = StackUpFsrs.rate(base.before, status, base.time, base.retention);
            return {cardStats:{[key]:status}, stackUpHome:{memory:{[key]:memory},
                ...(beginnerCourse ? {beginnerReviewPlans:{[session.date]:correction}} :
                    {days:{[session.date]:{review:correction}}})}};
        }
        if (review.completedAt) throw Error('완료된 복습이에요. 다시 열어 주세요.');
        const memorized = reviewMemoryForDate(previous, kstDay(now))[key] ||
            scheduledReviewInputs(session.date, new Map([[key, card]]), previous).memory[key];
        // The test clock can be moved back after a later review has already been saved.
        // Record completion for this date without feeding a negative interval to FSRS.
        const hasLaterReview = memorized?.last_review > now || previous.practiceReviews?.[key]?.memory.last_review > now;
        const reviewPatch = { done: { [key]: true }, ratings: { [key]: status }, studyActivityDays:{[key]:missionStudyActivityDay(session.date, now)} };
        const homePatch = beginnerCourse
            ? { beginnerReviewPlans: { [session.date]: reviewPatch } }
            : { days: { [session.date]: { review: reviewPatch } } };
        if (!hasLaterReview) {
            const memory = StackUpFsrs.rate(memorized, status, now, getReviewSettings(review.settings, true).retention / 100);
            homePatch.reviewEditBases = [...bases.filter(b => b.key !== key), {
                key, date:session.date, day:kstDay(now), time:now, before:memorized || null,
                retention:getReviewSettings(review.settings, true).retention / 100
            }];
            homePatch.memory = { [key]: memory };
            if (previous.practiceReviews?.[key]?.memory.last_review <= now) homePatch.practiceReviews = { [key]: null };
        }
        const part = partRoundKey(card);
        const full = fullPartKeys(card);
        if (!beginnerCourse && !session.optional && full.size && !review.roundsCredited?.[part] &&
            [...full].every(item => item === key || review.done?.[item])) {
            reviewPatch.roundsCredited = { [part]: true };
            homePatch.rounds = { [part]: nextPartRound(previous, part) };
        }
        const previouslyReviewedToday = other => {
            if (!beginnerCourse) return false;
            const stamp = previous.practiceReviews?.[other]?.memory?.last_review ?? previous.memory?.[other]?.last_review;
            return Number.isFinite(stamp) && kstDay(stamp) === session.date;
        };
        const unreviewedMakeup = beginnerCourse && session.makeup
            ? new Set(beginnerReviewQueue(session.date, previous, true).pending.map(cardKey)) : null;
        if (review.keys.every(other => other === key || review.done?.[other] ||
            previouslyReviewedToday(other) || (unreviewedMakeup && !unreviewedMakeup.has(other)))) {
            reviewPatch.completedAt = new Date(now).toISOString();
        }
        return {
            ...(!hasLaterReview && { cardStats: { [key]: status } }),
            stackUpHome: homePatch
        };
    }, {refreshHome: false});
    if (dailyReview !== session) return;
    session.ratings[key] = missionReviewRecord(missionState, session.date)?.ratings?.[key] || status;

}

function jubReviewPlan(date) {
    const chapters = [...new Set(savedJubs.map(jub => jub.ch))];
    const cards = new Map(makeJubCards(chapters)
        .filter(card => card.jubReviewDay && card.jubReviewDay <= date)
        .map(card => [cardKey(card), card]));
    const settings = getReviewSettings(missionState.reviewSettings);
    const effectiveMemory = reviewMemoryForDate(missionState, date);
    const effectiveRatings = reviewRatingsForDate(missionState, cardStats, date);
    const memory = {};
    const ratings = {};
    const pending = new Map(cards);
    for (const [key, card] of cards) {
        const evaluationKey = cardEvaluationKey(card);
        memory[key] = effectiveMemory[evaluationKey];
        ratings[key] = effectiveRatings[evaluationKey];
        if (Number.isFinite(memory[key]?.last_review) && kstDay(memory[key].last_review) === date) pending.delete(key);
    }
    const remaining = Math.max(0, settings.limit - (cards.size - pending.size));
    const selected = chooseReviewKeys(pending, memory, date, ratings, remaining);
    const practiceCount = selected.keys.length ? 0 : Math.min(cards.size, settings.limit);
    return { cards, settings, selected, practiceCount };
}

async function startJubDailyReview(date, button) {
    if (button.disabled || !progressReady || !canStartJubSubMission(date)) return;
    if (!window.StackUpFsrs) { showAppNotice('복습 계산 파일을 불러오지 못했어요.'); return; }
    const { cards, settings, selected, practiceCount } = jubReviewPlan(date);
    if (!cards.size) { showAppNotice('복습할 줍줍 문장이 없어요.'); return; }
    const practiceOnly = practiceCount > 0;
    const keys = practiceOnly ? shuffleJubPuzzle([...cards.keys()]).slice(0, practiceCount) : selected.keys;

    switchMainMode('quiz');
    document.body.classList.add('mission-quiz');
    quizMemoMode = false;
    dailyReview = { date, kind: 'jubReview', settings, done: {}, ratings: {}, practiceOnly };
    quizPool = shuffleJubPuzzle(keys).map(key => cards.get(key));
    currentQuizIndex = 0;
    isRandomQuiz = false;
    quizSetupArea.style.display = 'none';
    quizPlayArea.style.display = 'block';
    renderQuizCard();
}

async function scoreJubDailyReview(session, card, status) {
    const key = cardKey(card);
    const evaluationKey = cardEvaluationKey(card);
    const now = simulatedNow();
    const editing = session.done[key];
    session.editBases ||= new Map();
    let snapshot;
    if (!session.practiceOnly) await updateMissionState(previous => {
        snapshot = null;
        const base = session.editBases.get(key);
        const memorized = base ? base.before : reviewMemoryForDate(previous, session.date)[evaluationKey];
        const practice = previous.practiceReviews?.[evaluationKey];
        if (base && (previous.memory?.[evaluationKey]?.last_review !== base.time || practice?.memory?.last_review >= base.time))
            throw new Error('더 최근의 평가가 있어요.');
        if (practice?.memory.last_review > now ||
            (Number.isFinite(memorized?.last_review) && kstDay(memorized.last_review) >= session.date)) return null;
        snapshot = base || {before:memorized,time:now};
        const memory = StackUpFsrs.rate(memorized, status, snapshot.time, session.settings.retention / 100);
        return {
            ...(evaluationKey !== key && { cardStats: { [evaluationKey]: status } }),
            stackUpHome: {
                memory: { [evaluationKey]: memory },
                ...(practice && { practiceReviews: { [evaluationKey]: null } })
            }
        };
    });
    if (dailyReview !== session) return;
    if (snapshot) session.editBases.set(key,snapshot);
    session.done[key] = true;
    session.ratings[key] = status;
    if (editing) { renderQuizCard(); return; }
    const next = quizPool.findIndex(item => !session.done[cardKey(item)]);
    currentQuizIndex = next < 0 ? quizPool.length - 1 : next;
    stopAll();
    renderQuizCard();
}

function closeDailyReview() {
    const session = dailyReview;
    if (session?.pendingRatings?.size) {
        Promise.all([...session.pendingRatings.values()].map(item=>item.finished)).then(results=>{
            if(dailyReview===session&&results.every(Boolean))closeDailyReview();
        });
        return;
    }
    if (document.getElementById('status-choice-grp')?.dataset.saving || dailyReview?.finishing) return;
    if (dailyReview?.kind === 'jubReview' && quizPool.length && quizPool.every(card => dailyReview.done[cardKey(card)])) {
        void completeJubReview();
    } else {
        showEntryScreen();
    }
}

async function completeJubReview() {
    const session = dailyReview;
    if (session?.kind !== 'jubReview' || session.finishing || !quizPool.length ||
        quizPool.some(card => !session.done[cardKey(card)])) return;
    session.finishing = true;
    const uid = currentUserUid;
    try {
        if (!await claimJubSubMissionDay(uid, session.date)) {
            if (uid === currentUserUid && dailyReview === session) showAppNotice('사용할 수 있는 서브미션 참여권이 없어요.');
            session.finishing = false;
            return;
        }
        if (uid !== currentUserUid || dailyReview !== session) return;
        stopAll();
        showAppNotice('줍줍 복습을 완료했어요.', { square: true });
        setTimeout(() => {
            if (uid === currentUserUid && dailyReview === session) showEntryScreen();
        }, 2000);
    } catch {
        if (uid === currentUserUid && dailyReview === session) showAppNotice('완료를 저장하지 못했어요. 다시 눌러 주세요.');
        session.finishing = false;
    }
}

setInterval(() => {
    if (expireMissionRecordings()) {
        if (progressReady && entryScreen.style.display === 'flex') renderStackUpHome();
    }
    if (!progressReady || entryScreen.style.display !== 'flex') return;
    const previous = beginnerCourse ? null : previousGraceMission();
    const graceDay = beginnerCourse ? beginnerGraceDate() : (previous?.date || '');
    if (beginnerCourse && missionDayDialog.open && !graceDay) missionDayDialog.close('today');
    if (graceDay && !document.querySelector('dialog[open]')) {
        offerPreviousMission(kstDay(), previous || {date: graceDay});
    }
    if ((!beginnerCourse && renderedHomeDate !== (displayedHomeMission()?.date || kstDay())) || renderedCalendarDay !== kstDay() ||
        displayedMissionGraceDay !== graceDay) {
        calendarMonth = '';
        renderStackUpHome();
    } else if (missionCalendar.open &&
        calendarDeadlineDate !== kstDay(simulatedNow() - MISSION_GRACE_MS)) {
        renderMissionCalendar();
    }
}, 1000);


const stackTime = document.getElementById('stack-time');
const stackDate = document.getElementById('stack-date');
const stackClockFormat = new Intl.DateTimeFormat('ko-KR', {
    timeZone: 'Asia/Seoul', month: '2-digit', day: '2-digit', weekday: 'short',
    hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23'
});

function updateStackClock() {
    const now = new Date(simulatedNow());
    const parts = Object.fromEntries(stackClockFormat.formatToParts(now).map(({ type, value }) => [type, value]));
    stackTime.dateTime = now.toISOString();
    stackDate.textContent = `${parts.month}.${parts.day} (${parts.weekday})`;
    stackTime.textContent = `${parts.hour}:${parts.minute}:${parts.second}`;
}

updateStackClock();
setInterval(updateStackClock, 1000);
document.addEventListener('visibilitychange', () => {
    if (!document.hidden) updateStackClock();
});

const testMenu = document.querySelector('.test-menu');
document.addEventListener('click', event => {
    if (testMenu.open && !testMenu.contains(event.target)) testMenu.open = false;
});
testMenu.addEventListener('keydown', event => {
    if (event.key === 'Escape' && testMenu.open) {
        testMenu.open = false;
        testMenu.querySelector('summary').focus();
        event.stopPropagation();
    }
});

;
/* member-admin.js */
let adminAllowed = false;
let adminLoading = false;
let memberPrefetch;
const adminCardTotals = new WeakMap();
function prepareMemberList() {
    if (!adminAllowed || !currentUserUid || adminLoading || memberPrefetch || adminDialog.open) return;
    const uid = currentUserUid;
    const request = db.collection('studyUsers').get({source:'server'});
    memberPrefetch = {uid, request, at:Date.now()};
    request.catch(() => { if (memberPrefetch?.request === request) memberPrefetch = null; });
}
let members = [];
let adminServerMembers = [];
let adminMemberStatuses = new Map();
let adminMemberAccessRunning = false;
const selectedAdminMembers = new Set();
let adminResetRunning = false;
let adminResetTargets = [];

const adminDialog = document.getElementById('member-admin');
const memberList = document.getElementById('admin-members');
const adminMessage = document.getElementById('admin-message');
const credentialBox = document.getElementById('admin-credential');
const credentialInput = document.getElementById('admin-temporary-password');

async function checkAdminAccess(uid) {
    hideMemberAdmin();
    const user = auth.currentUser;
    if (user?.uid !== uid || (user.email || '').split('@')[0].toLowerCase() !== 'raina') return;
    const crown = document.getElementById('member-admin-button');
    try {
        await db.collection('studyUsers').limit(1).get({ source: 'server' });
        if (uid !== currentUserUid) return;
        adminAllowed = true;
        crown.hidden = false;
        document.getElementById('admin-open-test').hidden = requestedTestMode;
        return true;
    } catch {
        if (uid !== currentUserUid) return;
        crown.title = 'Firebase의 관리자 UID와 Firestore 규칙을 확인해 주세요.';
        crown.hidden = false;
    }
}

function hideMemberAdmin() {
    adminAllowed = false;
    memberPrefetch = null;
    document.getElementById('admin-open-test').hidden = true;
    const crown = document.getElementById('member-admin-button');
    crown.hidden = true;
    crown.removeAttribute('title');
    if (adminDialog.open) adminDialog.close();
    if (adminResetDialog.open) adminResetDialog.close();
    members = [];
    adminServerMembers = [];
    adminMemberStatuses.clear();
    adminResetTargets = [];
    selectedAdminMembers.clear();
    memberList.replaceChildren();
    clearAdminCredential();
}

function clearAdminCredential() {
    credentialInput.value = '';
    credentialBox.hidden = true;
}

let publishedRound = null;
let roundDraft = null;
let stopScheduleWatch;
let roundSaveBusy = false;
const roundRef = () => db.collection('stackUpSchedules').doc('round3');
function thirdRoundDays(config) {
    if (!config || !/^2027-\d\d-\d\d$/.test(config.start) || config.start <= currentRound.at(-1).date ||
        isMissionRestDay(config.start) || !Number.isInteger(config.daily) || config.daily < 1 || config.daily > 5) return [];
    const days = planMissionRound(config.start, config.daily);
    return days.length && days.at(-1).date <= '2027-12-31' ? days : [];
}
function installThirdRound(config) {
    if (beginnerCourse) return;
    for (const date of SCHEDULE.keys()) if (date > currentRound.at(-1).date) SCHEDULE.delete(date);
    const days = thirdRoundDays(config);
    publishedRound = days.length ? config : null;
    for (const day of days) {
        if (day.lessons.length > 1) day.label = day.lessons.map(l => l.chapter + '-' + l.label).join('+');
        SCHEDULE.set(day.date, day);
    }
}
function watchSchedule(uid, profile) {
    stopScheduleWatch?.();
    roundDraft = null;
    installThirdRound(null);
    if (testMode) {
        try { roundDraft = JSON.parse(localStorage.getItem(testStorageKey('missionPlan')) || 'null'); } catch {}
        installThirdRound(roundDraft);
        return;
    }
    roundDraft = profile.missionPlanDraft;
    stopScheduleWatch = roundRef().onSnapshot(snapshot => {
        if (uid !== currentUserUid || testMode || snapshot.metadata.hasPendingWrites) return;
        installThirdRound(snapshot.data());
        if (progressReady && entryScreen.style.display === 'flex') renderStackUpHome();
        if (adminDialog.open) showPublishedRound();
    }, () => {
        if (uid === currentUserUid && adminDialog.open) showPublishedRound();
    });
}
function showPublishedRound() {
    document.getElementById('round-live').textContent = publishedRound
        ? (testMode ? '테스트 일정' : '회원 적용 일정') + ' · ' + publishedRound.start + '부터 하루 ' + publishedRound.daily + '강'
        : '현재 불러온 3기 일정이 없어요.';
}
function setupRoundForm() {
    const panel = document.getElementById('round-settings');
    panel.hidden = beginnerCourse;
    if (beginnerCourse) return;
    const config = roundDraft || publishedRound;
    const date = document.getElementById('round-start');
    date.value = config?.start || '';
    document.getElementById('round-daily').value = config?.daily || 1;
    document.getElementById('round-apply').textContent = testMode ? '테스트 적용' : '3기 일정 예약';
    document.getElementById('round-save').hidden = testMode;
    showPublishedRound();
    previewRound();
}
function previewRound() {
    const start = document.getElementById('round-start').value;
    const daily = Number(document.getElementById('round-daily').value);
    const days = thirdRoundDays({start,daily});
    const locked = !testMode && publishedRound && publishedRound.start <= kstDay();
    const invalid = !days.length || locked || (!testMode && start <= kstDay());
    document.getElementById('round-info').textContent = locked ? '이미 시작한 3기 일정은 변경할 수 없어요.'
        : !start ? '시작일을 선택하면 종료일을 계산해요.'
        : invalid ? '2기 종료 후 미래 평일을 선택해 주세요. 공휴일은 제외하며 2027년 안에 끝나는 일정만 지원해요.'
        : start + ' ~ ' + days.at(-1).date + ' · 총 ' + days.length + '일 · 60강';
    document.getElementById('round-status').textContent = '';
    for (const id of ['round-save','round-apply']) document.getElementById(id).disabled = Boolean(invalid || roundSaveBusy);
    return invalid ? null : {start,daily};
}
async function saveRound(publish) {
    if (beginnerCourse || !adminAllowed || !adminDialog.open || roundSaveBusy) return;
    const config = previewRound();
    const uid = currentUserUid;
    if (!config || !uid || uid !== auth.currentUser?.uid) return;
    if (publish && !testMode && !confirm('전체 회원에게 ' + config.start + '부터 하루 ' + config.daily + '강씩 3기 미션을 배정할까요? 2기 기록은 유지됩니다.')) return;
    roundSaveBusy = true;
    previewRound();
    let message;
    try {
        if (testMode) {
            localStorage.setItem(testStorageKey('missionPlan'),JSON.stringify(config));
            installThirdRound(config);
            roundDraft = config;
            renderStackUpHome();
            message = '이 브라우저의 테스트 모드에만 적용했어요.';
        } else if (!publish) {
            await userDocument(uid).set({missionPlanDraft:config},{merge:true});
            if (currentUserUid === uid) roundDraft = config;
            message = '관리자 계정에 임시 저장했어요. 회원 일정은 바뀌지 않아요.';
        } else {
            await db.runTransaction(async tx => {
                const ref = roundRef();
                const previous = (await tx.get(ref)).data();
                if (uid !== currentUserUid || !adminAllowed || (previous && previous.start <= kstDay()) || config.start <= kstDay()) throw Error('locked');
                tx.set(ref,config);
                tx.set(userDocument(uid),{missionPlanDraft:config},{merge:true});
            });
            if (uid === currentUserUid) {
                roundDraft = config;
                installThirdRound(config);
                renderStackUpHome();
            }
            message = '3기 일정을 예약했어요.';
        }
    } catch (error) {
        message = error.message === 'locked' ? '이미 시작한 일정은 변경할 수 없어요.' :
            '저장하지 못했어요. 연결 상태와 Firestore 쓰기 권한을 확인하세요.';
    } finally {
        roundSaveBusy = false;
        if (uid === currentUserUid && adminDialog.open) {
            showPublishedRound();
            previewRound();
            document.getElementById('round-status').textContent = message;
        }
    }
}

function openMemberAdmin() {
    if (adminDialog.open) return;
    if (!adminAllowed) {
        showAppNotice('Firebase의 관리자 UID와 Firestore 규칙을 확인해 주세요.');
        return;
    }
    document.getElementById('admin-test-note').hidden = !testMode;
    setupRoundForm();
    adminDialog.showModal();
    window.StackUpBeginner?.loadAdminAccess();
    if (!members.length) memberList.replaceChildren(element('p','admin-list-extra','회원 목록을 불러오는 중이에요…'));
    else renderAdminMembers();
    void loadAdminMembers(true);
}

async function loadAdminMembers(usePrefetch = false) {
    if (!adminAllowed || adminLoading || adminMemberAccessRunning) return;
    adminLoading = true;
    const uid = currentUserUid;
    try {
        const ready = memberPrefetch;
        memberPrefetch = null;
        const result = await (usePrefetch && ready?.uid === uid && Date.now()-ready.at < 15000
            ? ready.request : db.collection('studyUsers').get({ source: 'server' }));
        if (uid !== currentUserUid || !adminAllowed) return;
        adminServerMembers = result.docs.map(doc => {
            const data = doc.data();
            return {id:doc.id,data:()=>data};
        });
        adminMemberStatuses.clear();
        refreshAdminMemberList();
        if (testMode || !memberPasswordResetUrl()) return;
        const ids = result.docs.map(doc => doc.id)
            .filter(id => id !== uid && /^[A-Za-z0-9_-]{1,128}$/.test(id));
        const nextStatuses = new Map();
        for (let offset = 0; offset < ids.length; offset += 100) {
            if (uid !== currentUserUid || !adminAllowed || testMode || !adminDialog.open) return;
            const {members: statuses} = await callMemberWorker('/members/status', {uids: ids.slice(offset, offset + 100)});
            for (const [id, status] of Object.entries(statuses)) nextStatuses.set(id, status.disabled);
        }
        if (uid === currentUserUid && adminAllowed && !testMode && adminDialog.open) {
            adminMemberStatuses = nextStatuses;
            renderAdminMembers();
        }
    } catch (error) {
        if (uid === currentUserUid && adminDialog.open) {
            adminMessage.textContent = '회원 정보나 로그인 상태를 확인하지 못했어요. 회원 목록을 새로고침해 주세요.';
        }
    } finally {
        adminLoading = false;
        if (uid === currentUserUid && !members.length) memberList.replaceChildren(element('p','','표시할 회원이 없어요.'));
    }
}

function readAdminTestMembers() {
    return JSON.parse(localStorage.getItem(testStorageKey('admin-members')) || '{}');
}

function saveAdminTestMembers(data) {
    localStorage.setItem(testStorageKey('admin-members'), JSON.stringify(data));
}

function refreshAdminMemberList() {
    if (testMode) {
        const records = new Map(adminServerMembers.map(doc => {
            const { userId, email, lastLoginAt } = doc.data();
            return [doc.id, { userId, email, lastLoginAt }];
        }));
        for (const [uid, data] of Object.entries(readAdminTestMembers())) {
            if (data === null) records.delete(uid);
            else records.set(uid, data);
        }
        records.set(currentUserUid, { ...records.get(currentUserUid), ...readTestProgress() });
        members = [...records].map(([id, data]) => ({ id, data: () => data }));
    } else {
        members = [...adminServerMembers];
    }
    members.sort((a, b) => Number(b.id === currentUserUid) - Number(a.id === currentUserUid) ||
        (a.data().userId || a.data().email || '').localeCompare(b.data().userId || b.data().email || '', 'ko'));
    for (const uid of selectedAdminMembers) if (!members.some(member => member.id === uid)) selectedAdminMembers.delete(uid);
    renderAdminMembers();
}

function renderAdminMembers() {
    const search = document.getElementById('admin-filter').value.trim().toLowerCase();
    const now = simulatedNow();
    if (!adminCardTotals.has(studyCatalog)) adminCardTotals.set(studyCatalog,
        new Set(Object.keys(studyCatalog).flatMap(chapter => makeChapterCards(chapter).map(cardKey))).size);
    const totalCards = adminCardTotals.get(studyCatalog);
    const lastLoginFormat = new Intl.DateTimeFormat('ko-KR', {
        timeZone: 'Asia/Seoul', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
    });
    memberList.replaceChildren();
    for (const document of members) {
        const data = document.data();
        const name = document.id === currentUserUid ? 'Raina (관리자)' : data.userId || data.email || '이름 미등록 회원';
        if (!(name + ' ' + (data.email || '') + ' ' + document.id).toLowerCase().includes(search)) continue;
        const days = data.stackUpHome?.days || {};
        const ratings = Object.values(data.cardStats || {}).filter(rating => ['술술', '버벅', '막힘'].includes(rating)).length;
        const saved = Array.isArray(data.jubs) ? data.jubs : [];
        const { penalties, completed, totalMissions, jubs, variants, memos } =
            learningRecordSummary({ days }, saved, {}, now);
        const review = days[kstDay(now)]?.review;
        const row = element('article', 'admin-member');
        const detail = element('div', 'admin-member-detail');
        const metrics = element('div', 'admin-member-metrics');
        const percent = (done, total) => total ? Math.min(100, Math.round(done / total * 100)) : 0;
        const rewards = data.jubRewards || {};
        metrics.append(element('span', 'admin-penalties', `⚠️ 패널티 ${penalties}회`),
            element('span', 'admin-learning', `📚 학습률 ${ratings}/${totalCards}장 (${percent(ratings, totalCards)}%)`),
            element('span', 'admin-missions', `🎯 미션 완료 ${completed}/${totalMissions}일 (${percent(completed, totalMissions)}%)`),
            element('span', '', `줍줍 완료 ${completedJubDays(rewards)}일`),
            element('span', 'admin-grapes', `누적 🍇 ${totalJubBunches(rewards)}송이`),
            element('span', '', `🧺 줍줍 ${jubs}장`), element('span', '', `✏️ 변형문장 ${variants}장`), element('span', '', `🐳 뉘앙스 ${whaleNotes(data.stackUpDeepDive||{}).length}개`));
        const memberName = element('strong', '', name);
        const memberLabel = element('label', 'admin-member-name');
        const checkbox = element('input');
        checkbox.type = 'checkbox';
        checkbox.checked = selectedAdminMembers.has(document.id);
        checkbox.value = document.id;
        checkbox.dataset.memberReset = '';
        checkbox.addEventListener('change', () => {
            if (checkbox.checked) selectedAdminMembers.add(document.id);
            else selectedAdminMembers.delete(document.id);
            syncAdminResetSelection();
        });
        memberLabel.append(checkbox);
        const icon = element('span', 'admin-member-icon', '●');
        icon.setAttribute('aria-hidden', 'true');
        memberLabel.append(icon, memberName);
        const lastLogin = Date.parse(data.lastLoginAt);
        const loginTime = Number.isFinite(lastLogin) ? lastLoginFormat.format(lastLogin) + ' KST' : '기록 없음';
        const identity = element('div', 'admin-member-identity');
        identity.append(element('span', 'admin-last-login', `최근 로그인: ${loginTime}`));
        detail.append(identity, metrics);
        const actions = element('div', 'admin-member-actions');
        window.StackUpBeginner?.addAdminAccessButton(actions, document.id, name);
        actions.append(missionButton('초기화', 'study-action admin-reset-member',
            () => openAdminReset('member', document.id)));
        if (document.id !== currentUserUid && (testMode || memberPasswordResetUrl())) {
            const disabled = testMode ? data.loginDisabled === true : adminMemberStatuses.get(document.id);
            const status = element('span', 'admin-member-access-status',
                disabled === undefined ? '로그인 상태 미확인' : disabled ? '사용 중지됨' : '사용 중');
            status.classList.toggle('suspended', disabled === true);
            identity.append(status);
            const action = missionButton(disabled ? '다시 활성화' : '사용 중지',
                'study-action admin-member-access',
                event => updateAdminMemberAccess(document.id, name, !disabled, event.currentTarget));
            action.id = 'admin-access-' + document.id;
            action.disabled = disabled === undefined || adminMemberAccessRunning;
            actions.append(action);
        }
        const head = element('div','member-heading');
        head.append(memberLabel,actions);
        row.append(head,detail);
        if (Array.isArray(review?.keys)) {
            const done = review.keys.filter(key => review.done?.[key]).length;
            detail.append(element('p', '', `오늘 누적복습 ${done}/${review.keys.length}장`));
        }
        memberList.append(row);
    }
    if (!memberList.childElementCount) memberList.append(element('p', '', adminLoading && !members.length ? '회원 목록을 불러오는 중이에요…' : '표시할 회원이 없어요.'));
    syncAdminResetSelection();
}

let adminPasswordResetRunning = false;
function memberPasswordResetUrl() {
    const configured = document.querySelector('meta[name="stackup-password-reset-url"]')?.content.trim();
    if (!configured) return null;
    try {
        const url = new URL(configured);
        return url.protocol === 'https:' && url.hostname.endsWith('.workers.dev') &&
            !url.username && !url.password && !url.port && !url.search && !url.hash &&
            url.pathname === '/reset' ? url.href : null;
    } catch {
        return null;
    }
}

async function callMemberWorker(route, body) {
    const endpoint = memberPasswordResetUrl();
    const operator = auth.currentUser;
    if (!endpoint || !adminAllowed || testMode || !adminDialog.open || operator?.uid !== currentUserUid) {
        throw new Error('Worker unavailable');
    }
    const token = await operator.getIdToken();
    if (operator.uid !== currentUserUid || !adminAllowed || testMode || !adminDialog.open) {
        throw new Error('Admin session changed');
    }
    const response = await fetch(new URL(route, endpoint), {
        method: 'POST',
        credentials: 'omit',
        headers: {'Authorization': 'Bearer ' + token, 'Content-Type': 'application/json'},
        body: JSON.stringify(body)
    });
    const data = await response.json();
    if (!response.ok) {
        const error = new Error('Worker request failed');
        error.code = data.code;
        throw error;
    }
    return data;
}

async function resetAdminMemberPassword(uid, name, button) {
    if (!adminAllowed || testMode || !adminDialog.open || !uid || uid === currentUserUid ||
        adminPasswordResetRunning || adminMemberAccessRunning || adminResetRunning ||
        !adminResetDialog.open || button.hidden || button.disabled || !memberPasswordResetUrl()) return;
    if (!confirm(name + ' 회원의 비밀번호를 초기화하고 새 임시 비밀번호를 발급할까요?')) return;

    adminResetDialog.close();

    const admin = currentUserUid;
    const close = document.getElementById('admin-close');
    const stillOpen = () => admin === currentUserUid && adminAllowed && adminDialog.open && !testMode;
    adminPasswordResetRunning = true;
    button.disabled = true;
    close.disabled = true;
    clearAdminCredential();
    adminMessage.textContent = '임시 비밀번호를 발급하는 중이에요.';
    try {
        const data = await callMemberWorker('/reset', {uid});
        if (!stillOpen()) return;
        if (typeof data?.temporaryPassword !== 'string' || !data.temporaryPassword) throw new Error('Missing password');
        credentialInput.value = data.temporaryPassword;
        credentialBox.hidden = false;
        adminMessage.textContent = data.profilePending
            ? name + ' 회원의 임시 비밀번호를 발급했어요. 다음 로그인에서 비밀번호 변경 화면이 뜨는지 확인해 주세요.'
            : name + ' 회원에게 아래 임시 비밀번호를 개인 메시지로 전달해 주세요.';
        credentialBox.scrollIntoView({block: 'nearest'});
        credentialInput.focus({preventScroll: true});
        credentialInput.select();
    } catch (error) {
        if (!stillOpen()) return;
        const messages = {
            'permission-denied': '관리자 권한을 확인할 수 없어요. 관리자 계정과 서버 설정을 확인해 주세요.',
            'unauthenticated': '관리자 계정으로 다시 로그인해 주세요.',
            'aborted': '이미 초기화 중이에요. 잠시 뒤 확인해 주세요.',
            'not-found': '회원 계정 또는 비밀번호 초기화 기능을 찾을 수 없어요. 배포 상태를 확인해 주세요.',
            'failed-precondition': '회원의 로그인 상태를 확인해 주세요.',
            'uncertain': '초기화 결과를 확인하지 못했어요. 2분 뒤 다시 초기화한 뒤 새로 발급된 비밀번호를 전달해 주세요.',
            'unavailable': '초기화 서버에 연결하지 못했어요. 잠시 후 다시 시도해 주세요.'
        };
        adminMessage.textContent = messages[error.code] || '비밀번호 초기화를 확인할 수 없어요. 잠시 뒤 다시 시도해 주세요.';
    } finally {
        adminPasswordResetRunning = false;
        button.disabled = false;
        close.disabled = false;
    }
}

async function updateAdminMemberAccess(uid, name, disabled, button) {
    if (!adminAllowed || !adminDialog.open || !uid || uid === currentUserUid ||
        adminMemberAccessRunning || adminLoading || adminPasswordResetRunning || button.disabled) return;
    const action = disabled ? '사용 중지' : '다시 활성화';
    if (!confirm(`${name} 회원의 로그인을 ${action}할까요? 학습 기록은 보관돼요.`)) return;
    if (testMode) {
        const member = members.find(candidate => candidate.id === uid);
        if (!member) return;
        saveAdminTestMembers({ ...readAdminTestMembers(), [uid]: { ...member.data(), loginDisabled: disabled } });
        refreshAdminMemberList();
        adminMessage.textContent = `테스트 목록에서 ${name} 회원을 ${action}했어요.`;
        document.getElementById('admin-access-' + uid)?.focus({preventScroll: true});
        return;
    }
    const admin = currentUserUid;
    const close = document.getElementById('admin-close');
    const stillOpen = () => admin === currentUserUid && adminAllowed && adminDialog.open && !testMode;
    adminMemberAccessRunning = true;
    close.disabled = true;
    renderAdminMembers();
    adminMessage.textContent = '회원 로그인 상태를 변경하는 중이에요.';
    let reload = false;
    try {
        const result = await callMemberWorker('/members/access', {uid, disabled});
        if (result.disabled !== disabled) throw new Error('Access status unavailable');
        if (!stillOpen()) return;
        adminMemberStatuses.set(uid, disabled);
        adminMessage.textContent = `${name} 회원을 ${action}했어요.`;
    } catch {
        if (!stillOpen()) return;
        adminMemberStatuses.delete(uid);
        adminMessage.textContent = '변경 결과를 확인하지 못했어요. 회원의 로그인 상태를 다시 확인할게요.';
        reload = true;
    } finally {
        adminMemberAccessRunning = false;
        close.disabled = false;
        if (stillOpen()) {
            renderAdminMembers();
            if (reload) void loadAdminMembers();
            else document.getElementById('admin-access-' + uid)?.focus({preventScroll: true});
        }
    }
}

const adminResetDialog = document.getElementById('admin-reset-dialog');

function syncAdminResetSelection() {
    const count = selectedAdminMembers.size;
    document.getElementById('admin-reset-count').textContent = `${count}명 선택`;
    document.getElementById('admin-reset-open').disabled = !count || adminResetRunning;
}

function toggleVisibleAdminMembers() {
    const controls = [...memberList.querySelectorAll('[data-member-reset]')];
    const select = controls.some(control => !control.checked);
    for (const control of controls) {
        control.checked = select;
        if (select) selectedAdminMembers.add(control.value);
        else selectedAdminMembers.delete(control.value);
    }
    syncAdminResetSelection();
}

async function openAdminReset(scope = 'selected', memberId = '') {
    if (!adminAllowed || adminResetRunning || adminPasswordResetRunning ||
        adminMemberAccessRunning || adminResetDialog.open) return;
    let targets = scope === 'member' ? [memberId] : [...selectedAdminMembers];
    if (scope === 'all' && testMode) {
        targets = members.map(member => member.id);
    } else if (scope === 'all') {
        const uid = currentUserUid;
        const button = document.getElementById('admin-reset-all');
        if (button.disabled) return;
        button.disabled = true;
        try {
            const snapshot = await db.collection('studyUsers').get({ source: 'server' });
            if (uid !== currentUserUid || !adminAllowed || testMode || !adminDialog.open || adminResetDialog.open) return;
            targets = snapshot.docs.map(doc => doc.id);
        } catch {
            adminMessage.textContent = '전체 회원을 불러오지 못했어요. 다시 시도해 주세요.';
            return;
        } finally {
            button.disabled = false;
        }
    }
    if (!targets.length) return;
    adminResetTargets = targets;
    const passwordButton = document.getElementById('admin-reset-password');
    const member = scope !== 'all' && targets.length === 1 && targets[0] !== currentUserUid
        ? members.find(candidate => candidate.id === targets[0]) : null;
    passwordButton.hidden = !member || testMode || !memberPasswordResetUrl() ||
        adminMemberStatuses.get(member.id) === true;
    passwordButton.onclick = passwordButton.hidden ? null : () => {
        const data = member.data();
        void resetAdminMemberPassword(member.id, data.userId || data.email || '선택한', passwordButton);
    };
    const options = progressResetDialog.querySelector('.reset-options').cloneNode(true);
    for (const choice of options.querySelectorAll('input')) choice.checked = false;
    document.getElementById('admin-reset-options').replaceChildren(options);
    document.getElementById('admin-reset-title').textContent = scope === 'all'
        ? `⚠️ 전체 회원 데이터 초기화 (${targets.length}명)` : `선택한 회원 ${targets.length}명 초기화`;
    adminResetDialog.querySelector('[role=alert]').textContent = '';
    adminResetDialog.showModal();
}

adminResetDialog.addEventListener('cancel', event => {
    if (adminResetRunning) event.preventDefault();
});

async function resetSelectedAdminMembers(event) {
    event.preventDefault();
    if (!adminAllowed || adminResetRunning) return;
    const form = event.currentTarget;
    const targets = [...adminResetTargets];
    const selected = [...form.querySelectorAll('input:checked')];
    const options = new Set(selected.map(input => input.name));
    const message = form.querySelector('[role=alert]');
    if (!targets.length || !options.size) {
        message.textContent = '회원과 초기화 항목을 하나 이상 선택해 주세요.';
        return;
    }
    const names = selected.map(input => input.closest('label').querySelector('strong').textContent);
    if (!confirm(`${testMode ? '테스트 기록 ' : ''}${targets.length}명의 ${names.join(', ')} 기록을 초기화할까요? 이 작업은 되돌릴 수 없어요.`)) return;
    const uid = currentUserUid;
    const failed = [];
    let updated = 0;
    adminResetRunning = true;
    setSettingsFormBusy(form, true);
    try {
        for (const target of targets) {
            if (uid !== currentUserUid || !adminAllowed) return;
            try {
                if (testMode) {
                    if (target === uid) {
                        const next = progressAfterReset(readTestProgress(), options);
                        localStorage.setItem(testStorageKey('progress'), JSON.stringify(next));
                    } else {
                        const data = members.find(member => member.id === target)?.data();
                        if (!data) throw new Error('테스트 회원 기록을 찾지 못했어요.');
                        saveAdminTestMembers({ ...readAdminTestMembers(), [target]: progressAfterReset(data, options) });
                    }
                } else {
                    const ref = db.collection('studyUsers').doc(target);
                    await db.runTransaction(async transaction => {
                        const data = (await transaction.get(ref)).data();
                        if (!data) throw new Error('회원 기록을 찾지 못했어요.');
                        transaction.set(ref, progressAfterReset(data, options));
                    });
                }
                if (uid !== currentUserUid || !adminAllowed) return;
                selectedAdminMembers.delete(target);
                updated++;
            } catch { failed.push(target); }
        }
        if (uid !== currentUserUid || !adminAllowed) return;
        if ((testMode || !beginnerCourse) && targets.includes(uid) && !failed.includes(uid)) {
            await fetchUserProgressFromFirestore();
        }
        if (testMode) refreshAdminMemberList();
        else await loadAdminMembers();
        if (failed.length) {
            adminResetTargets = failed;
            message.textContent = `${updated}명 완료 · ${failed.length}명 미처리. 다시 실행하면 미처리 회원만 처리해요.`;
        } else {
            adminResetDialog.close();
            adminMessage.textContent = `${updated}명의 선택한 항목을 초기화했어요.`;
        }
    } finally {
        adminResetRunning = false;
        setSettingsFormBusy(form, false);
        syncAdminResetSelection();
    }
}

document.getElementById('admin-create').addEventListener('submit', async event => {
    event.preventDefault();
    if (!adminAllowed) return;
    const form = event.currentTarget;
    const button = form.querySelector('button');
    if (button.disabled) return;
    const id = document.getElementById('admin-new-id').value.trim();
    if (!id) return;
    const email = convertIdToEmail(id);
    if (testMode) {
        if (members.some(member => member.data().email?.toLowerCase() === email.toLowerCase())) {
            adminMessage.textContent = '같은 이메일의 테스트 회원이 이미 있어요.';
            return;
        }
        saveAdminTestMembers({ ...readAdminTestMembers(), [`test-${crypto.randomUUID()}`]: { userId: id, email } });
        refreshAdminMemberList();
        form.reset();
        adminMessage.textContent = '이 브라우저에 테스트 회원을 추가했어요.';
        return;
    }
    const password = '123456';
    const uid = currentUserUid;
    let secondaryApp;
    let createdUser;
    button.disabled = true;
    clearAdminCredential();
    adminMessage.textContent = '계정을 만드는 중이에요.';
    try {
        await db.collection('studyUsers').limit(1).get({ source: 'server' });
        if (uid !== currentUserUid || !adminAllowed) return;
        secondaryApp = firebase.initializeApp(firebase.app().options, 'stackup-member-creation');
        const secondaryAuth = secondaryApp.auth();
        await secondaryAuth.setPersistence(firebase.auth.Auth.Persistence.NONE);
        ({ user: createdUser } = await secondaryAuth.createUserWithEmailAndPassword(email, password));
        await db.collection('studyUsers').doc(createdUser.uid).set({ userId: id, email, passwordChanged: false }, { merge: true });
        if (uid === currentUserUid && adminDialog.open) form.reset();
    } catch (error) {
        if (createdUser && error.code === 'permission-denied') {
            try {
                await createdUser.delete();
                createdUser = null;
            } catch { /* Show the created account credentials for recovery. */ }
        }
        if (uid === currentUserUid && adminDialog.open) adminMessage.textContent = createdUser
            ? '계정은 만들었지만 학습 기록을 등록하지 못했어요. Firebase 콘솔에서 계정을 확인해 주세요.'
            : error.message;
        if (!createdUser) return;
    } finally {
        if (secondaryApp) await secondaryApp.delete().catch(() => {});
        button.disabled = false;
    }
    if (uid !== currentUserUid || !adminDialog.open) return;
    if (adminMessage.textContent === '계정을 만드는 중이에요.') adminMessage.textContent = email + ' 계정을 만들었어요.';
    credentialInput.value = password;
    credentialBox.hidden = false;
    credentialInput.select();
    await loadAdminMembers();
});

document.getElementById('admin-filter').addEventListener('input', renderAdminMembers);
adminDialog.addEventListener('cancel', event => {
    if (adminPasswordResetRunning || adminMemberAccessRunning) event.preventDefault();
});
adminDialog.addEventListener('close', () => {
    clearAdminCredential();
    adminMessage.textContent = '';
});

;
/* jub-collection.js */
const jubCollection = document.getElementById('jub-collection');
const jubPuzzleDialog = document.getElementById('jub-puzzle-dialog');
const grapesPerHarvest = 5;
const bunchesPerHarvest = 2;
const grapesPerBoard = 10;
const jubQuizPositions = [3, 6, 9];
const jubPuzzleSize = 10;
const jubHarvestInvite = document.getElementById('jub-harvest-invite');
let jubHarvestInvitePending = false;
let selectedJubChapter = '01';
const additionsPerGrape = 3;
let jubRewards = {};
let jubHarvestPending = false;
let jubRewardDisplayDay;
let jubPuzzle;

/* jub-deep-dive.js — separate optional study data, shared grape wallet */
const DEEP_GRAPES_PER_SET = 1;
const DEEP_LIMIT = 30;
const DEEP_RETENTION = .90;
let deepDiveState = {};
let deepEditor = null;
let deepBusy = false;
let deepMode = 'both';
let deepRevealed = false;
const deepDialog = document.getElementById('deep-dive-dialog');
const deepBody = document.getElementById('deep-dive-body');
const deepTitle = document.getElementById('deep-dive-title');
const deepStatus = document.getElementById('deep-dive-status');
function deepSets(state = deepDiveState) {
    return Object.values(state.sets || {}).filter(s => s && !s.deleted && Array.isArray(s.cards));
}
function deepCards(state = deepDiveState) {
    return deepSets(state).filter(s => s.completedAt).flatMap(s => s.cards.map(c => ({...c, setId:s.id, setName:s.title})));
}
function subCards(state=deepDiveState,jubs=savedJubs,home=missionState){
    const cards=deepCards(state);
    for(const item of jubs){
        if(!item?.eng?.trim()||!item.kor?.trim()||!item.ch)continue;
        const date=Date.parse(item.createdAt);
        const day=item.jubReviewDay||(Number.isFinite(date)?kstDay(date):null);
        const key=cardKey(makeJubCard(item)),id='saved_'+key;
        const saved=state.jubHistory?.[id];
        const memory=saved?(saved.final===item.eng&&saved.intent===item.kor?saved.memory:null):home.memory?.[key];
        cards.push({id,kind:'jub',final:item.eng,intent:item.kor,ipa:item.ipa||'',memory:memory||null,
            readyDay:day?isoDay(utcDay(day)+DAY_MS):'1970-01-01'});
    }
    return cards;
}
function deepDue(state = deepDiveState, date = kstDay(), jubs=savedJubs,home=missionState) {
    const due=subCards(state,jubs,home).filter(c=>c.readyDay<=date&&
        (!c.memory||kstDay(c.memory.due)<=date)&&(!c.memory?.last_review||kstDay(c.memory.last_review)<date))
        .sort((a,b)=>(a.memory?.due??utcDay(a.readyDay))-(b.memory?.due??utcDay(b.readyDay)));
    const saved=due.filter(c=>c.kind==='jub'),written=due.filter(c=>c.kind!=='jub');
    const mixed=[];
    for(let i=0;i<Math.max(saved.length,written.length);i++){
        if(written[i])mixed.push(written[i]);
        if(saved[i])mixed.push(saved[i]);
    }
    return mixed;
}
function deepTodayCount(state = deepDiveState, date = kstDay()) {
    return Math.min(3, (state.studyDays?.[date] || []).length);
}
function deepDayPlan(state = deepDiveState, date = kstDay()) {
    return state.reviewDays?.[date] || null;
}
function deepPending(plan, state = deepDiveState) {
    const map = new Map(subCards(state).map(c => [c.id,c]));
    return (plan?.keys || []).filter(id => !plan.done?.[id] && map.has(id)).map(id => map.get(id));
}
function deepCatalog() {
    const entries=getExpressionSearchCatalog().map(entry=>whaleSource(entry.card));
    for(const j of savedJubs.filter(j=>j?.eng&&j.ch))entries.push(whaleSource(makeJubCard(j)));
    return entries.filter(e=>e.english?.trim());
}
// Use the target sentence, never a learner's typo, set ID or card position.
function deepSentenceKey(text){
    return String(text||'').normalize('NFKC').toLowerCase().replace(/[‘’]/g,"'")
        .replace(/[.,!?…“”"]/g,'').replace(/\s+/g,' ').trim();
}
function deepActivity(data,day,keys){
    const home=data.stackUpHome||{};
    return studyActivityPatch(home,day,'deepDive',keys);
}
function applyDeepActivity(day,home){
    const keys=home?.studyActivity?.[day]?.byMode?.deepDive;
    if(!keys?.length)return;
    // Other cards may have finished saving while this request was in flight.
    missionState=mergeMissionMaps(missionState,studyActivityPatch(missionState,day,'deepDive',keys));
}
async function trackDeepGrade(cards){
    const uid=currentUserUid,day=kstDay();
    const keys=[...new Set(cards.map(c=>deepSentenceKey(c.final)).filter(Boolean))];
    if(!uid||!keys.length)return;
    const recorded=new Set(missionState.studyActivity?.[day]?.byMode?.deepDive||[]);
    if(keys.every(key=>recorded.has(key)))return;
    try{
        const home=await transactProgress(uid,data=>{
            const patch=deepActivity(data,day,keys);
            return {patch:{stackUpHome:patch},value:patch};
        });
        if(currentUserUid!==uid)return;
        applyDeepActivity(day,home);
        renderDailyStudyChart(kstDay());
    }catch(error){
        if(currentUserUid===uid)showAppNotice('작문은 채점했지만 학습량을 반영하지 못했어요. 네트워크를 확인하고 다시 채점해 주세요.');
    }
}
function deepId() {
    return 'd'+Date.now().toString(36)+'_'+Math.random().toString(36).slice(2,11);
}
function deepClone(value) { return JSON.parse(JSON.stringify(value)); }
function refreshDeepMission(button=document.getElementById('home-deep-review')){
    if(!button||beginnerCourse)return;
    const plan=progressReady&&deepDayPlan();
    const left=!progressReady?0:plan?deepPending(plan).length:Math.min(DEEP_LIMIT,deepDue().length);
    const bunches=currentJubBunches(jubRewards);
    button.disabled=!left||(!plan&&bunches<1);
    button.querySelector('.home-mission-detail').textContent=progressReady?
        '현재 '+bunches+'송이 · '+(plan?'남은 ':'복습 대상 ')+left+'장':'불러오는 중…';
    button.querySelector('.home-mission-state').textContent=!progressReady?'…':plan?
        (left?'이어하기 ›':'완료'):!left?'대기':'🍇 1송이';
    button.title=left&&!plan&&bunches<1?'포도 1송이가 필요해요.':'';
}
let deepFilter='';
function deepCategories(state=deepDiveState){
    const items=Object.entries(state.categories||{}).filter(([,c])=>c?.name&&!c.deleted)
        .sort((a,b)=>a[1].createdAt-b[1].createdAt);
    // Virtual until edited. Reuse a personal category with the same name.
    if(!state.categories?.thoughts&&!items.some(([,c])=>c.name.replace(/\s/g,'')==='생각말하기'))
        items.unshift(['thoughts',{name:'생각 말하기',createdAt:0}]);
    return items;
}
function matchesDeepCategory(s){
    if(!deepFilter)return true;
    if(deepFilter==='__none')return !s.categoryId||!deepCategories().some(([key])=>key===s.categoryId);
    return s.categoryId===deepFilter;
}
function deepCategorySelect(id){
    const select=element('select','dd-category');
    select.setAttribute('aria-label','카테고리');
    for(const [key,c] of [['',{name:'미분류'}],...deepCategories()]){
        const opt=element('option','',c.name);opt.value=key;select.append(opt);
    }
    select.value=id||'';
    return select;
}
async function deepCategoryWrite(build,after){
    const uid=currentUserUid;
    if(!uid||!progressReady||deepBusy)return;
    deepBusy=true;
    try{
        const state=await transactProgress(uid,data=>{
            const current=data.stackUpDeepDive||{},delta=build(current);
            return {patch:{stackUpDeepDive:delta},value:mergeMissionMaps(current,delta)};
        });
        if(uid!==currentUserUid)return;
        deepDiveState=state;after();deepRenderHome();
    }finally{deepBusy=false;}
}
function deepCategoryDialog(id,fromManager=false){
    const current=deepCategories().find(([key])=>key===id)?.[1];
    const field=deepInput('카테고리 이름',current?.name,()=>{},false,'예) 생각말하기');
    const input=field.querySelector('input');input.maxLength=32;
    const error=element('small','deep-receipt');error.setAttribute('role','alert');
    const key=id||deepId();
    async function commit(remove){
        const name=input.value.trim();
        if(remove&&!confirm('카테고리를 삭제할까요? 학습은 미분류로 남아요.'))return;
        try{
            await deepCategoryWrite(state=>{
                const old=deepCategories(state).find(([k])=>k===key)?.[1];
                if(id&&(!old||old.deleted))throw Error('이미 삭제된 카테고리예요.');
                if(remove)return deepRemoveCategory(state,key);
                if(!name||['전체','미분류','＋','+'].includes(name))throw Error('다른 이름을 입력해 주세요.');
                if(deepCategories(state).some(([k,c])=>k!==key&&c.name.toLowerCase()===name.toLowerCase()))throw Error('이미 있는 이름이에요.');
                return {categories:{[key]:{name,createdAt:old?.createdAt??simulatedNow()}}};
            },()=>{popup.close();if(fromManager)deepManageCategories();});
        }catch(e){error.textContent=e.message||'저장하지 못했어요.';}
    }
    const buttons=element('div','deep-actions');
    if(id)buttons.append(missionButton('삭제','deep-button',()=>commit(true)));
    buttons.append(missionButton(id?'이름 변경':'추가','deep-button deep-primary',()=>commit(false)));
    const popup=deepPopup(id?'카테고리 관리':'카테고리 추가하기',field,error,buttons);
    input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();commit(false);}});
    input.focus();
}
function deepCategoryBar(){
    const bar=document.getElementById('dd-categories'),items=deepCategories();
    if(deepFilter!=='__none'&&!items.some(([id])=>id===deepFilter))deepFilter='';
    bar.replaceChildren();
    for(const [id,c] of [['',{name:'전체'}],...items,['__none',{name:'미분류'}]]){
        const tab=missionButton(c.name,'dd-tab',()=>{deepFilter=id;deepRenderHome();});
        tab.setAttribute('aria-pressed',String(deepFilter===id));
        const sep=element('span','dd-sep','|');sep.setAttribute('aria-hidden','true');
        bar.append(tab,sep);
    }
    const plus=deepIcon('＋','카테고리 추가하기',()=>deepCategoryDialog());
    const manage=deepIcon('⚙️','카테고리 관리',deepManageCategories);
    plus.disabled=manage.disabled=!progressReady;
    bar.append(plus,manage);
}
function deepManageCategories(){
    const error=element('small','deep-receipt');
    error.setAttribute('role','alert');
    const rows=deepCategories().map(([id,c])=>{
        const row=element('div','dd-manage-row');
        const edit=jubIconButton('수정',()=>{popup.close();deepCategoryDialog(id,true);});
        const remove=jubIconButton('삭제',async()=>{
            if(deepBusy||!confirm('“'+c.name+'” 카테고리를 삭제할까요? 학습은 미분류에 남아요.'))return;
            try{
                await deepCategoryWrite(state=>{
                    const live=deepCategories(state).find(([k])=>k===id)?.[1];
                    if(live?.name!==c.name)throw Error('카테고리가 변경됐어요. 다시 열어 주세요.');
                    return deepRemoveCategory(state,id);
                },()=>{if(popup.open&&row.isConnected){popup.close();deepManageCategories();}});
            }catch(e){error.textContent=e.message||'삭제하지 못했어요.';}
        });
        edit.setAttribute('aria-label',c.name+' 수정');remove.setAttribute('aria-label',c.name+' 삭제');
        row.append(element('span','',c.name),edit,remove);return row;
    });
    const add=missionButton('＋','deep-button dd-manage-add',()=>{popup.close();deepCategoryDialog(undefined,true);});
    add.title='카테고리 추가하기';add.setAttribute('aria-label',add.title);
    const popup=deepPopup('카테고리 관리',error,...rows,add);
}
function deepRemoveCategory(state,id){
    const sets={};
    for(const s of deepSets(state))if(s.categoryId===id)sets[s.id]={categoryId:null};
    return {categories:{[id]:{deleted:true}},...(Object.keys(sets).length?{sets}:{})};
}
function deepEdited(set,draft){
    if(!Array.isArray(draft?.cards))return false;
    const fields=['id','key','english','nuance','situation','intent','draft','final','retry','retryChecked','sourceRetry','sourceChecked'];
    const content=s=>JSON.stringify([s.title,s.note||"",s.cards.map(c=>fields.map(k=>c[k]||''))]);
    return content(set)!==content(draft);
}
function deepWriting(set){
    return !set.completedAt || (Array.isArray(set.cards) && deepEdited(set,set.editDraft));
}
function deepListOrder(a,b){
    return Number(deepWriting(b))-Number(deepWriting(a))||(b.updatedAt||0)-(a.updatedAt||0);
}
function deepTitleParts(set){
    if(set.titleKo||set.titleEn)return [set.titleKo||'',set.titleEn||''];
    const old=(set.title||'').trim();
    const split=old.match(/^(.+?)\s*\/\s*(.+)$/);
    if(split&&/[가-힣]/.test(split[1])&&/[A-Za-z]/.test(split[2]))return [split[1].trim(),split[2].trim()];
    return /[가-힣]/.test(old)?[old,'']:['',old];
}
function deepRounds(set){
    return deepTalkRounds(set)+(set?.completedAt&&Number.isSafeInteger(set.writingRounds)?Math.max(0,set.writingRounds):0);
}
function deepTalkRounds(set){
    if(!set?.completedAt)return 0;
    if(Number.isSafeInteger(set.talkRounds))return Math.max(0,set.talkRounds);
    return Number.isSafeInteger(set.rounds)?Math.max(0,set.rounds-1):0;
}
function deepRenderHome() {
    refreshDeepMission();
    refreshWhales();
    const host = document.getElementById('deep-dive-home');
    if (!host) return;
    host.hidden = collectionView!=='deep';
    document.getElementById('deep-dive-create').disabled = !progressReady;
    const list=document.getElementById('deep-dive-list');
    deepCategoryBar();
    const sets=deepSets().filter(s=>matchesDeepCategory(s)).sort(deepListOrder);
    for(const key of talkSelection)if(!sets.some(s=>s.id===key&&talkReady(s)))talkSelection.delete(key);
    list.replaceChildren(...sets.map(talkTile));
    syncTalkChoice();
}
const talkSelection=new Set();
const talkLabels=['술술','버벅','막힘'];
const talkDialog=document.getElementById('dd-talk');
let talkSession=null;
function talkReady(set){
    return !!(set?.completedAt&&!set.deleted&&set.cards?.length&&set.cards.every(c=>c.final?.trim()&&c.intent?.trim()));
}
function talkCounts(set){
    const counts=talkLabels.map(label=>set.cards.filter(c=>c.talkRating===label).length);
    return [...counts,set.cards.length-counts.reduce((a,b)=>a+b,0)];
}
function visibleTalkSets(){
    return deepSets().filter(s=>(matchesDeepCategory(s))&&talkReady(s));
}
function toggleAllDeep(){
    if(!progressReady)return;
    const visible=visibleTalkSets(),clear=visible.every(s=>talkSelection.has(s.id));
    talkSelection.clear();
    if(!clear)for(const s of visible)talkSelection.add(s.id);
    deepRenderHome();
}
function syncTalkChoice(){
    const all=document.getElementById('dd-select-all');
    if(all){
        const eligible=visibleTalkSets();
        all.disabled=!progressReady||!eligible.length;
        const selected=eligible.length>0&&eligible.every(s=>talkSelection.has(s.id));
        all.textContent=selected?'전체 해제':'전체 선택';
        all.setAttribute('aria-pressed',String(selected));
    }
    const b=document.getElementById('dd-fire');
    b.disabled=!progressReady||!talkSelection.size;
    const pdf=document.getElementById('dd-pdf');
    if(pdf){pdf.disabled=b.disabled;pdf.title=talkSelection.size?'선택한 학습 PDF 저장':'완료한 학습을 먼저 선택해 주세요.';}
    b.title=talkSelection.size?'선택한 '+talkSelection.size+'개 툭탁 연습':'연습할 학습을 선택해 주세요.';
    b.setAttribute('aria-label',b.title);
}
function talkTile(s){
    const row=element('article','deep-set');
    const body=element('label','dd-pick');
    const ready=talkReady(s);
    const check=element('input','');check.type='checkbox';check.disabled=!ready;check.checked=ready&&talkSelection.has(s.id);
    const writing=deepWriting(s);
    const title=s.editDraft?.title||s.title||s.editDraft?.cards?.[0]?.english||s.cards[0]?.english||'새 학습';
    check.setAttribute('aria-label',title+' 툭탁 선택');
    check.onchange=()=>{
        if(check.checked)talkSelection.add(s.id);else talkSelection.delete(s.id);
        row.dataset.selected=String(check.checked);syncTalkChoice();
    };
    row.dataset.selected=String(check.checked);
    const date=writing?s.updatedAt:(s.completedAt||s.updatedAt);
    const meta=element('span','dd-set-meta');
    const when=element('small','',date?String(kstDay(date)).replaceAll('-','.'):'');
    when.title=writing?'최근 저장일':'첫 완료일';
    meta.append(when,check);
    if(writing){
        row.dataset.writing='true';
        const resume=missionButton('','dd-draft-link',()=>deepOpenEditor(s.id));
        resume.title='작성 중 · 이어하기';
        resume.setAttribute('aria-label',title+' 작성 이어하기');
        resume.append(element('span','tracker-writing-active','📝'));
        row.append(resume);
    }
    const n=deepRounds(s);
    const stamp=element('span','tracker-stamp',String(n));
    stamp.setAttribute('aria-label','작문·툭탁 누적 '+n+'회독');
    const counts=element('span','tracker-scores');
    talkCounts(s).forEach((value,i)=>{
        if(i)counts.append(element('span','tracker-divider',' / '));
        const score=element('span','tracker-score',String(value));
        score.dataset.rating=talkLabels[i]||'unrated';score.title=talkLabels[i]||'미평가';
        score.setAttribute('aria-label',score.title+' '+value+'문장');counts.append(score);
    });
    body.append(meta,stamp,element('strong','',title),element('span','dd-total',ready?s.cards.length+'문장':s.completedAt?'첨삭 문장 확인 필요':'작성 중'),counts);
    const actions=element('div','deep-actions');
    if(ready)actions.append(missionButton('작문 연습','deep-button dd-practice',()=>deepPractice(s.id)));
    actions.append(missionButton(writing?'이어하기':'수정','deep-button',()=>deepOpenEditor(s.id)),
        missionButton('삭제','deep-button',()=>deepDelete(s.id)));
    row.append(body);
    if(deepCategories().length){
        const select=deepCategorySelect(s.categoryId);
        select.setAttribute('aria-label',title+' 카테고리');
        select.onchange=async()=>{
            const id=select.value;
            if(deepBusy){select.value=s.categoryId||'';return;}
            select.disabled=true;
            try{
                await deepCategoryWrite(state=>{
                    if(!state.sets?.[s.id]||state.sets[s.id].deleted)throw Error('학습을 찾을 수 없어요.');
                    if(id&&!deepCategories(state).some(([k])=>k===id))throw Error('카테고리를 찾을 수 없어요.');
                    return {sets:{[s.id]:{categoryId:id||null}}};
                },()=>{});
            }catch(e){select.value=s.categoryId||'';alert(e.message||'분류를 저장하지 못했어요.');}
            finally{select.disabled=false;}
        };
        row.append(select);
    }
    row.append(actions);return row;
}
function releaseTalkAudio(){
    const audio=talkSession?.audio;
    if(!audio)return;
    talkSession.playId++;
    audio.onplay=audio.onpause=audio.onended=audio.onerror=null;
    audio.pause();
    loadCardRecording(audio,null);
}
function closeTalk(){
    talkDialog.onkeydown=null;
    if(!talkSession)return;
    releaseTalkAudio();
    for(const url of talkSession.clips.values())releaseQuizRecordingSource(url);
    talkSession.clips.clear();
    const capture=talkSession.capture;
    talkSession=null;
    if(capture&&activeCapture===capture)stopRecording();
    if(progressReady){deepRenderHome();renderDailyStudyChart(kstDay());}
}
function startTalk(){
    if(!currentUserUid||!progressReady||deepBusy||activeCapture||talkSession)return;
    const sets=deepSets().filter(s=>talkSelection.has(s.id)&&talkReady(s)).sort((a,b)=>(b.updatedAt||0)-(a.updatedAt||0));
    if(!sets.length)return;
    const queue=sets.flatMap(s=>s.cards.map((c,i)=>({s,c,i})));
    talkSession={uid:currentUserUid,id:deepId(),queue,index:0,busy:false,ratings:new Map(),clips:new Map(),speed:1,playId:0,audio:element('audio','')};
    talkSession.audio.preload='auto';
    renderTalk();talkDialog.showModal();
}
function talkPatch(data,item,sessionId,label){
    const {s,c,i}=item,state=data.stackUpDeepDive||{},live=state.sets?.[s.id];
    if(!talkReady(live)||live.cards.length!==s.cards.length||live.cards.some((v,k)=>{
        const before=s.cards[k];return v.id!==before.id||v.final!==before.final||v.situation!==before.situation||v.intent!==before.intent;
    }))throw Error('학습 내용이 변경됐어요. 목록을 새로고침해 주세요.');
    if(!talkLabels.includes(label)||live.cards[i]?.id!==c.id)throw Error('평가할 문장을 확인해 주세요.');

    if(live.lastTalk===sessionId)return {value:state};
    if(deepTalkRounds(live)!==deepTalkRounds(s))throw Error('다른 곳에서 회독을 완료했어요. 새로고침해 주세요.');
    const cards=live.cards.map((v,k)=>k===i?{...v,talkRating:label,talkSession:sessionId}:v);
    const change={cards};
    const complete=cards.every(v=>v.talkSession===sessionId);
    if(!complete&&talkSession?.id===sessionId&&talkSession.queue.every((x,k)=>
        x.s.id!==s.id||x===item||talkSession.ratings.has(k)))
        throw Error('다른 곳에서 평가가 바뀌었어요. 이 세트를 다시 시작해 주세요.');
    if(complete){
        change.talkRounds=deepTalkRounds(live)+1;change.lastTalk=sessionId;
    }
    const delta={sets:{[s.id]:change}};
    return {patch:{stackUpDeepDive:delta},value:mergeMissionMaps(state,delta)};
}
function renderTalk(){
    const t=talkSession,item=t.queue[t.index];
    talkDialog.onkeydown=null;
    const exit=missionButton('×','quiz-close',()=>talkDialog.close());
    exit.setAttribute('aria-label','툭탁 닫기');
    const shell=element('div','quiz-container stack-quiz-card');
    const top=element('div','quiz-card-meta-row');
    const counter=element('div','quiz-card-counter-group');
    counter.append(element('div','quiz-type-badge','🐳 Deep Dive'),element('div','quiz-pagination-counter',Math.min(t.index+1,t.queue.length)+' / '+t.queue.length));
    top.append(counter,exit);shell.append(top);
    talkDialog.replaceChildren(shell);talkDialog.scrollTop=0;
    if(!item){
        const count=new Set(t.queue.map(x=>x.s.id)).size;
        talkDialog.append(element('strong','dd-finished',count+'개 학습 · '+t.queue.length+'문장 완료'),
            element('p','','완료한 학습마다 회독을 1회씩 더했어요.'),missionButton('닫기','deep-button deep-primary',()=>talkDialog.close()));
        return;
    }
    const {s,c}=item,index=t.index;
    counter.children[0].textContent='🐳 '+(s.title||'Deep Dive');
    const tools=element('div','quiz-card-meta-row quiz-tools-row');
    const badge=element('div','quiz-status-badge',t.ratings.get(index)||c.talkRating||'미평가');
    badge.dataset.status=badge.textContent;
    tools.append(badge);
    const card=element('div','quiz-split-card');
    const ko=element('div','quiz-card-top-korean-zone'),prompt=element('div','quiz-prompt');
    prompt.append(element('small','dd-position',c.situation||''),element('div','quiz-card-copy dd-intent',c.intent));
    ko.append(prompt);
    const en=element('div','quiz-card-bottom-english-zone');
    const answer=element('div','dd-final-answer quiz-card-copy',c.final);
    const guide=missionButton('💡 터치해서 영어 정답 확인','dd-tap',()=>{});
    const nav=element('div','quiz-in-card-nav');
    const prev=missionButton('◀','quiz-nav-arrow',e=>{e?.stopPropagation();move(index-1);});
    const next=missionButton('▶','quiz-nav-arrow',e=>{
        e?.stopPropagation();
        const dest=index+1<t.queue.length?index+1:t.queue.findIndex((_,i)=>!t.ratings.has(i));
        if(dest===index){show(true);message.textContent='성취도를 선택하면 회독이 완료돼요.';return;}
        move(dest<0?t.queue.length:dest);
    });
    prev.setAttribute('aria-label','이전 카드');next.setAttribute('aria-label','다음 카드');
    nav.append(prev,next);en.append(answer,guide,nav);card.append(ko,en);
    shell.append(tools,card);
    const footer=element('div','quiz-footer stack-quiz-card');
    const controls=element('div','quiz-audio-action-row');
    const audio=t.audio;t.capture=null;
    const message=element('small','dd-msg','');
    message.setAttribute('role','status');
    function move(dest){
        if(t.busy||activeCapture||talkSession!==t||dest<0||dest>t.queue.length)return;
        releaseTalkAudio();t.index=dest;t.sync=null;renderTalk();
    }
    const current=()=>talkSession===t&&t.index===index&&talkDialog.open;
    function attach(url){
        audio.defaultPlaybackRate=t.speed;
        loadCardRecording(audio,url);
        audio.playbackRate=t.speed;
    }
    if(t.clips.has(index))attach(t.clips.get(index));
    const mic=missionButton('🎤 녹음 시작','quiz-bar-action-btn',()=>{
        if(t.capture&&activeCapture===t.capture){stopRecording();return;}
        if(activeCapture||t.busy)return;
        t.playId++;
        audio.pause();
        beginCapture({regularQuiz:true,accept:(blob,dataUrl)=>{
            if(!current())return;
            const previous=t.clips.get(index);
            const url=dataUrl||URL.createObjectURL(blob);
            t.clips.set(index,url);
            attach(url);
            releaseQuizRecordingSource(previous);
            message.textContent='녹음한 목소리를 들어보세요.';t.sync();
        }});
        t.capture=activeCapture;t.sync();
    });
    const play=missionButton('내 녹음 듣기','quiz-bar-action-btn',async()=>{
        if(!current()||activeCapture||t.busy||!t.clips.has(index))return;
        const request=++t.playId;
        if(!audio.paused){audio.pause();return;}
        stopAll();
        message.textContent='';
        try{
            // play() resumes a pause and automatically restarts an ended clip.
            await playCardRecording(audio,t.speed);
        }catch(error){
            if(current()&&request===t.playId&&error.name!=='AbortError')
                message.textContent='녹음을 재생하지 못했어요. 다시 시도해 주세요.';
        }
        if(current()&&request===t.playId)t.sync();
    });
    const speed=element('div','quiz-speed-panel'),line=element('div','speed-controls-row'),group=element('div','btn-grp');
    const rates=[0.3,0.5,0.7,1];
    const speeds=rates.map(v=>missionButton('x'+v.toFixed(1),'btn',()=>{t.speed=v;audio.defaultPlaybackRate=v;audio.playbackRate=v;t.sync();}));
    group.append(...speeds);line.append(element('span','quiz-speed-label','오디오 배속'),group);speed.append(line);
    const status=element('div','quiz-status-panel'),grades=element('div','status-choice-grp');
    const buttons=talkLabels.map((label,i)=>missionButton(label,'status-badge-btn '+['tg','bb','bg'][i],async()=>{
        if(t.busy||activeCapture||talkSession!==t||t.index!==index||t.uid!==currentUserUid||t.ratings.has(index))return;
        t.busy=true;t.sync();audio.pause();message.textContent='저장 중…';
        const open=t.queue.findIndex((_,k)=>k>index&&!t.ratings.has(k));
        const dest=open>=0?open:t.queue.findIndex((_,k)=>k!==index&&!t.ratings.has(k));
        const reveal=!answer.hidden;
        if(dest>=0){releaseTalkAudio();t.index=dest;t.sync=null;renderTalk();}
        try{
            const day=kstDay(),key=deepSentenceKey(c.final);
            const {state,home}=await transactProgress(t.uid,data=>{
                const result=talkPatch(data,item,t.id,label);
                const home=result.patch&&key?deepActivity(data,day,[key]):null;
                if(home)result.patch.stackUpHome=home;
                return {...result,value:{state:result.value,home}};
            });
            if(currentUserUid!==t.uid)return;
            applyDeepActivity(day,home);
            if(talkSession!==t){renderDailyStudyChart(kstDay());return;}
            deepDiveState=state;t.ratings.set(index,label);t.busy=false;
            if(dest>=0)t.sync();
            else move(t.queue.length);
        }catch(e){
            if(talkSession!==t)return;
            t.busy=false;
            if(dest>=0){
                move(index);
                if(reveal)t.show(true);
            }
            t.message.textContent=e.message||'저장하지 못했어요. 다시 평가해 주세요.';
            t.sync?.();
        }
    }));
    grades.append(...buttons);
    function show(open){
        card.dataset.step=open?'english':'korean';
        answer.hidden=!open;guide.hidden=open;
        card.setAttribute('aria-expanded',String(open));
    }
    t.message=message;t.show=show;show(t.ratings.has(index));
    guide.onclick=e=>{e?.stopPropagation();show(true);};
    card.onclick=()=>show(answer.hidden);
    talkDialog.onkeydown=e=>{
        if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
        const button=e.key==='ArrowLeft'?prev:e.key==='ArrowRight'?next:null;
        if(button&&!button.disabled){e.preventDefault();button.click();}
    };
    card.tabIndex=0;
    card.onkeydown=e=>{if(e.target===card&&['Enter',' '].includes(e.key)){e.preventDefault();show(answer.hidden);}};
    t.sync=()=>{
        const capturing=activeCapture&&activeCapture===t.capture;
        if(t.busy)message.textContent='저장 중…';
        else if(message.textContent==='저장 중…')message.textContent='';
        const locked=t.busy||!!activeCapture;
        mic.disabled=t.busy||!!activeCapture?.stopping;
        mic.textContent=capturing?(activeCapture.started?'⏹️ 녹음 중지':'마이크 준비 중…'):t.clips.has(index)?'🎤 재녹음':'🎤 녹음 시작';
        play.disabled=locked||!t.clips.has(index);
        play.textContent=audio.paused?'내 녹음 듣기':'⏸ 일시정지';
        exit.disabled=t.busy;prev.disabled=locked||!index;next.disabled=locked;
        mic.className='quiz-bar-action-btn'+(capturing?' recording-active':'');
        speeds.forEach((b,k)=>{
            b.className=t.speed===rates[k]?'btn active':'btn';
            b.setAttribute('aria-pressed',String(t.speed===rates[k]));
        });
        buttons.forEach((b,k)=>{
            b.disabled=locked||t.ratings.has(index);
            b.setAttribute('aria-pressed',String(t.ratings.get(index)===talkLabels[k]));
        });
    };
    audio.onplay=audio.onpause=audio.onended=t.sync;
    audio.onerror=()=>{
        if(current()&&audio.error&&t.clips.has(index)){
            message.textContent='녹음을 불러오지 못했어요. 다시 시도해 주세요.';
            t.sync();
        }
    };
    controls.append(play,mic,audio);status.append(element('h4','','🎯 성취도 체크'),grades);
    footer.append(speed,controls,status,message);talkDialog.append(footer);t.sync();
}
talkDialog.addEventListener('cancel',e=>{if(talkSession?.busy)e.preventDefault();});
talkDialog.addEventListener('close',closeTalk);
document.getElementById('dd-fire').onclick=startTalk;
let collectionView='jub';
function selectCollectionView(view){
    collectionView=view;
    document.getElementById('collection-switch').hidden=false;
    for(const key of ['jub','deep'])document.getElementById('collection-'+key).setAttribute('aria-pressed',String(collectionView===key));
    document.getElementById('collection-saved').hidden=collectionView!=='jub';
    deepRenderHome();
}
function deepSources(s){
    return s.cards.filter((c,i)=>s.cards.findIndex(x=>(x.sourceId||x.id)===(c.sourceId||c.id))===i);
}
function deepGroup(s,c){
    return s.cards.filter(x=>(x.sourceId||x.id)===(c.sourceId||c.id));
}
function deepNewCard(c){
    return {...c,id:deepId(),nuance:'',situation:'',intent:'',draft:'',final:''};
}
const deepStages=['표현 검색','뉘앙스 파악','나의 상황 / 전달 의도 작성','작문해보기','다시 작문해보기'];
function deepStep(set) {
    if (!set) return 1;
    if (set.flow===5) return Math.max(1,Math.min(5,set.step||1));
    return set.completedAt ? 5 : ([1,1,3,4][set.step]||1);
}
function whaleText(value){
    return String(value||'').normalize('NFKC').replace(/[‘’]/g,"'").replace(/\s+/g,' ').trim().toLowerCase().replace(/[.]$/,'');
}
function whaleSource(card){
    const jub=card.type==='jubjub';
    const lines=card.data.dialogue||[];
    const english=lines.map(row=>row.eng).filter(Boolean).join(' ')||sentenceText(card.data);
    const korean=lines.map(row=>row.kor).filter(Boolean).join(' ')||card.data.trans||'';
    return {key:jub?'jub:'+card.idx:'source:'+card.wk+':'+card.type+':'+card.idx,
        english,korean,chapter:card.wk||'',
        area:jub?'줍줍':(card.typeBadge||PART_LABELS[card.type]||'Stack Up')};
}
function whaleIndex(state=deepDiveState){
    if(whaleIndex.state===state)return whaleIndex.map;
    const map=new Map();
    for(const set of deepSets(state).sort((a,b)=>(b.updatedAt||0)-(a.updatedAt||0))){
        const view=set.editDraft?.cards?set.editDraft:set;
        for(const source of deepSources(view)){
            const text=whaleText(source.english);
            if(!text)continue;
            const link={setId:set.id,sourceId:source.id,key:source.key,title:view.title||set.title||source.english,
                nuance:source.nuance?.trim()||'',source};
            if(!map.has(text))map.set(text,[]);
            map.get(text).push(link);
        }
    }
    whaleIndex.state=state;whaleIndex.map=map;return map;
}
function whaleNotes(state=deepDiveState){
    return [...whaleIndex(state).values()].map(group=>group.find(link=>link.nuance)).filter(Boolean);
}
function whaleLinks(source){
    const links=whaleIndex().get(whaleText(source.english))||[];
    const noted=links.filter(link=>link.nuance);
    return (noted.length?noted:links.slice()).sort((a,b)=>Number(b.key===source.key)-Number(a.key===source.key));
}
function whaleMemo(card){
    return whaleLinks(whaleSource(card))[0]?.nuance||'';
}
function whaleLabel(link){
    return link?.nuance?'Deep Dive · '+link.title+' · 최종 문장 보기':link?'Deep Dive 뉘앙스 작성하기':'Deep Dive 시작하기';
}
function whaleMarkup(source,cls,attrs){
    const link=whaleLinks(source)[0],label=escapeCardText(whaleLabel(link)).replaceAll('"','&quot;');
    return '<button type="button" class="'+cls+' whale-link" data-noted="'+Boolean(link?.nuance)+'" '+attrs+
        ' aria-haspopup="dialog" title="'+label+'" aria-label="'+label+'">🐳</button>';
}
function refreshWhales(){
    for(const button of document.querySelectorAll('.whale-link')){
        let source=button.whaleSource;
        if(button.id==='quiz-memo-edit'){
            const card=quizPool[currentQuizIndex];
            if(!card)continue;
            source=whaleSource(card);
            const prompt=document.querySelector('#quiz-card-element .quiz-prompt');
            if(prompt&&quizMemoMode)prompt.innerHTML=quizPromptMarkup(card,whaleMemo(card));
        }else if(button.dataset.studyMemoIndex!==undefined){
            source=studyWhaleSource(button);
        }
        if(!source)continue;
        const link=whaleLinks(source)[0];
        button.dataset.noted=String(!!link?.nuance);
        button.title=whaleLabel(link);button.setAttribute('aria-label',button.title);
    }
}
function studyWhaleSource(button){
    const {whaleChapter:wk,whaleType:type,studyMemoIndex:idx}=button.dataset;
    const data=partItems(wk,type)[Number(idx)];
    return data&&whaleSource({wk,type,idx,data});
}
function openWhale(source){
    if(!source||!progressReady||deepBusy||activeCapture||deepDialog.open)return;
    const auto=isAutoQuizMode;
    if(auto)endAutoQuiz();
    stopAll();
    if(auto)renderQuizCard();
    const links=whaleLinks(source);
    if(links[0]?.nuance){
        for(const link of whaleIndex().get(whaleText(source.english))||[])if(!link.nuance)links.push(link);
    }
    if(!links.length)return deepOpenEditor(null,{source});
    const launch=link=>deepOpenEditor(link.setId,null,link);
    if(links.length===1&&!links[0].nuance)return launch(links[0]);
    const groups=new Map();
    for(const link of links)if(!groups.has(link.setId))groups.set(link.setId,link);
    const blocks=[];
    for(const link of groups.values()){
        const set=deepDiveState.sets[link.setId];
        const block=element('section','dd-whale-set');
        const date=set.createdAt||set.completedAt||set.updatedAt;
        const label=set.createdAt?'생성일':set.completedAt?'첫 완료일':'최근 저장일';
        block.append(element('strong','',set.title||link.title),
            element('small','',date?label+' · '+String(kstDay(date)).replaceAll('-','.'):'날짜 미기록'));
        const list=element('ol','');
        const finals=set.cards.map(c=>c.final?.trim()).filter(Boolean);
        for(const line of finals)list.append(element('li','',line));
        block.append(finals.length?list:element('p','','아직 저장된 최종 문장이 없어요.'));
        const add=missionButton(link.nuance?'＋ 작문 추가':'뉘앙스 작성하기','deep-button',()=>{popup.close();launch(link);});
        add.setAttribute('aria-label',link.title+' '+add.textContent);
        block.append(add);blocks.push(block);
    }
    const popup=deepPopup('🐳 연결된 Deep Dive',...blocks);
}
function whaleEntries(){
    const catalog=[...getExpressionSearchCatalog(),...savedJubs.filter(j=>j.eng).map(j=>expressionSearchEntry(makeJubCard(j),'줍줍'))];
    const exact=new Map(),byText=new Map();
    for(const entry of catalog){
        const src=whaleSource(entry.card);
        exact.set(src.key,entry);
        if(!byText.has(whaleText(src.english)))byText.set(whaleText(src.english),entry);
    }
    return whaleNotes().map(({source,nuance})=>{
        const text=whaleText(source.english),match=exact.get(source.key);
        const entry=whaleText(match?.english)===text?match:byText.get(text);
        return {...(entry||{card:null,area:'Deep Dive',english:source.english,korean:source.korean||'',
            englishSearch:normalizeExpressionSearch(source.english),koreanSearch:normalizeExpressionSearch(source.korean)}),memo:nuance};
    });
}
// Practice stores only the round credit. Keep the original answers, draft, rewards and talk ratings.
function practiceRoundPatch(data,s,sessionId){
    const state=data.stackUpDeepDive||{},live=state.sets?.[s.id];
    if(!talkReady(live)||live.cards.length!==s.cards.length||live.cards.some((c,i)=>
        ['id','english','korean','nuance','situation','intent','final','sourceId'].some(k=>c[k]!==s.cards[i][k])))
        throw Error('학습 내용이 변경됐어요. 다시 열어 주세요.');
    if(live.lastWritingRound===sessionId)return {value:state};
    const current=live.writingRounds||0;
    if(current!==(s.writingRounds||0))throw Error('다른 기기에서 작문 회독이 변경됐어요. 다시 열어 주세요.');
    const delta={sets:{[s.id]:{writingRounds:current+1,lastWritingRound:sessionId}}};
    return {patch:{stackUpDeepDive:delta},value:mergeMissionMaps(state,delta)};
}
async function finishDeepPractice(s,sessionId){
    if(deepBusy||s!==deepEditor||!currentUserUid||!deepDialog.open)return;
    const uid=currentUserUid;
    deepBusy=true;deepSetBusy(true);deepStatus.textContent='회독 저장 중…';
    try{
        const state=await transactProgress(uid,data=>practiceRoundPatch(data,s,sessionId));
        if(uid!==currentUserUid||s!==deepEditor)return;
        deepDiveState=state;
        deepDialog.close();
        showAppNotice('작문 연습 완료 · 1회독 추가');
    }catch(e){
        if(uid===currentUserUid&&s===deepEditor)deepStatus.textContent=e.message||'저장하지 못했어요. 완료를 다시 눌러 주세요.';
    }finally{deepBusy=false;deepSetBusy(false);}
}
// Use the saved Step 2 hint only. Keep the published set unchanged for grading and credit.
function deepPracticeHint(set,source){
    const draft=set.editDraft;
    if(!Array.isArray(draft?.cards))return source.nuance||'';
    const match=deepSources(draft).find(c=>
        whaleText(c.english)===whaleText(source.english)&&
        ((c.sourceId||c.id)===(source.sourceId||source.id)||(source.key&&c.key===source.key)));
    return match?.nuance?.trim()||source.nuance||'';
}
function deepPractice(id){
    const saved=deepDiveState.sets?.[id];
    if(!progressReady||deepBusy||deepDialog.open||!talkReady(saved))return;
    const s=deepClone(saved);
    deepEditor=s;
    s.step=5;
    deepTitle.textContent='🐳 Deep Dive';
    deepToolbar(5);
    const tools=document.getElementById('dd-tools');
    tools.replaceChildren();tools.hidden=true;
    const heading=element('div','dd-step');
    heading.append(element('span','dd-badge','Step 5'),element('h3','',deepStages[4]));
    document.getElementById('dd-top').replaceChildren(heading);
    const originals=deepOriginalQuestions(s,true);
    const custom=s.cards.map((c,i)=>({...c,number:i+1}));
    const sessionId=deepId();
    deepRetryForm([...originals,...custom],()=>finishDeepPractice(s,sessionId));
    deepDialog.showModal();
}

function deepOpenEditor(id,seed,link) {
    if (!deepDialog || !progressReady || deepBusy) return;
    const saved=id && deepDiveState.sets?.[id];
    deepEditor = saved ? deepClone(saved) : {id:deepId(), title:'',cards:[], step:1, completedAt:null,createdAt:simulatedNow(),categoryId:deepFilter==='__none'?null:deepFilter||null};
    const draft=deepEdited(deepEditor,deepEditor.editDraft)?deepEditor.editDraft:null;
    delete deepEditor.editDraft;
    if(draft) Object.assign(deepEditor,draft);
    // Former versions padded Step 3 with empty copies. Keep every source and any started exercise.
    deepEditor.cards=deepEditor.cards.filter(c=>!c.sourceId||deepHasScene(c)||!deepEditor.cards.some(x=>x.id===c.sourceId));

    if(!saved&&seed)deepEditor.cards.push(deepNewCard(seed.source||{key:'jub:'+seed.id,english:seed.eng,korean:seed.kor||'',chapter:seed.ch||'',area:'줍줍'}));
    if(!deepEditor.completedAt && deepEditor.title===deepEditor.cards.map(c=>c.english).join(' / ').slice(0,160)) deepEditor.title='';
    deepEditor.step=deepEditor.completedAt&&!draft?1:deepStep(deepEditor);
    if(link)deepEditor.step=link.nuance?3:2;
    const missing=deepMissing(deepEditor,deepEditor.step-1);
    if(missing)deepEditor.step=missing.step;
    deepEditor.passed??=Array.from({length:deepEditor.completedAt?5:deepEditor.step-1},(_,i)=>i+1);
    deepEditor.flow=5;
    deepStatus.textContent='';
    deepRenderEditor();
    if (!deepDialog.open) deepDialog.showModal();
    if(missing){
        deepCheck(missing.step);
    }else if(link){
        const index=deepSources(deepEditor).findIndex(c=>c.id===link.sourceId);
        const target=link.nuance?deepBody.querySelectorAll('.dd-summary')[index]:deepBody.children[index];
        if(target){
            target.classList.add('dd-linked');
            target.scrollIntoView({block:'start'});
            deepStatus.textContent='🐳 '+link.title;
        }
    }
}
function deepInput(label, value, change, multi=true, placeholder='') {
    const wrap=element('label','deep-field');
    const input=element(multi?'textarea':'input','');
    if(multi) input.rows=2; else input.type='text';
    input.value=value||''; input.placeholder=placeholder; input.maxLength=multi?3000:160;
    input.addEventListener('input',()=>change(input.value));
    wrap.append(element('span','',label),input);
    return wrap;
}
function deepPrompt(kind) {
    const compare=kind==='compare';
    const cards=compare?deepSources(deepEditor):deepEditor.cards;
    const instructions=compare?[
        '아래 세 부분을 미국 영어 학습 노트 형식으로 작성해 줘. 핵심 표현 설명과 [표현 노트]는 학습자에게 직접 설명하듯 짧고 부드러운 해요체로 써 줘. 같은 뜻을 반복하거나 문맥에 없는 감정을 덧붙이지 마.',
        cards.length===1
            ? '먼저 “핵심 표현과 뉘앙스”에서 이 예문의 중심 표현을 한 줄로 제시해 줘. 예문별 특징에는 입력한 예문만 사용해 줘. 비슷한 표현은 아래 비교 항목에서 따로 소개해 줘.'
            : '먼저 “핵심 표현과 뉘앙스”에서 '+cards.length+'개 예문이 공유하는 표현이나 문장 틀을 한 줄로 제시해 줘. 달라지는 부분은 ~로 표시하고, 공통점이 약하면 억지로 묶지 마.',
        '이 첫 부분에서만 핵심 표현을 굵게 한 줄로 쓰고, 아래 소제목을 각각 굵게 표시해 줘. 소제목 바로 아래에 쉬운 한국어로 짧은 1~2문장을 쓰고 항목 사이에는 빈 줄을 넣어 줘. 긴 문단, 표, 같은 뜻의 반복은 피해 줘.',
        '**한눈에 보는 뜻** — 한국어로 자연스럽게 옮기면 어떤 뜻인지.',
        '**말하는 사람의 마음** — 어떤 의도로 말하고 듣는 사람에게는 어떻게 들릴 수 있는지.',
        '**이럴 때 써요** — 일상에서 이 말이 자연스럽게 나오는 장면 하나를 구체적으로.',
        '**비슷한 표현과의 차이** — 같은 상황에서 쓸 수 있는 다른 영어 표현 하나를 골라 영어로 직접 적어 줘. 첫 문장은 그 비교 표현으로 시작하고, 그 표현을 고르면 어떤 의도나 느낌이 더 두드러지는지 설명해 줘. 필요하면 둘째 문장에서 학습 표현과 대조해 줘. 의미가 겹치면 억지로 차이를 만들지 마.',
        '**기억할 점** — 이 말만으로는 단정할 수 없는 부분이나 흔한 오해 한 가지. 문맥에 따라 달라지면 분명히 밝혀 줘.',
        '“예문별 특징”은 입력 순서대로 번호와 영어 원문을 적고, 그 아래에 그 말을 하는 구체적인 상황과 의도를 한국어 한 문장으로 적어 줘. 끝은 “~할 때 하는 말”로 맺어 줘. 예를 들면 “오늘 저녁에 초밥이 당긴다는 마음을 가볍게 표현할 때 하는 말”처럼 써 줘. 이 예시는 형식만 참고하고 실제 예문에 맞춰 써 줘.',
        '뉘앙스는 영어를 스스로 떠올리기 위한 단서야. 영어 원문은 위 제목에만 쓰고, 뉘앙스 설명에는 예문의 영어 단어, 구절, 알파벳, 영어 발음을 한글로 옮긴 힌트, 문법 용어를 넣지 마. 한국어 해석을 그대로 되풀이하지 말고, 문맥에 없는 감정이나 배경도 단정하지 마.',
        '마지막에 [Deep Dive 복사용] 제목을 쓰고 “예문별 특징”의 한국어 설명만 번호 순서대로 그대로 복사해 줘. 축약하거나 바꿔 쓰지 마. 각 번호는 1줄로 쓰고 모두 “~할 때 하는 말”로 끝나는지, 영어가 섞이지 않았는지 확인해 줘. 이 규칙은 [표현 노트]에는 적용하지 마.'
    ]:[
        '문장마다 먼저 나의 상황과 전달 의도가 서로 맞는지, 그 장면에서 학습 표현을 쓰면 의도한 뉘앙스와 말투가 자연스럽게 전달되는지 확인해 줘. 참고 예문과 상황이 달라도 자연스러우면 인정해 줘.',
        '상황이 모호하거나 표현과 어울리지 않으면 그 이유와 이 표현이 어울리는 대안 상황을 한국어로 한 가지 짧게 알려 줘. 원래 의도에 더 맞는 영어 표현이 있으면 추천해 줘. 내 상황이나 의도를 임의로 바꾸지 마.',
        '이어서 각 작문의 문법과 미국식 회화의 자연스러움을 점검하고 잘한 점과 필요한 수정 이유를 한국어로 간단히 알려 줘. 학습 표현이 어울리지 않으면 억지로 넣지 마.',
        '끝에 [Deep Dive 복사용] 제목을 쓰고, 내 의도를 유지한 최종 영어 문장만 한 줄씩 적어 줘. 이미 자연스러우면 원문 그대로 포함해 줘. 번역이나 수정 기호는 넣지 마.'
    ];
    const format=compare
        ? [
            '복사용 부분은 하나의 일반 텍스트 코드 블록에 넣어 줘. 처음 '+cards.length+'줄은 1. 부터 번호를 붙인 예문별 뉘앙스만 써 줘. 이 번호 줄에는 영어를 쓰지 마. [표현 노트]에서는 영어 비교 표현을 꼭 포함해 줘.',
            '다음 줄에 [표현 노트]를 단독으로 쓰고, 한눈에 보는 뜻, 이럴 때 써요, 비슷한 표현과의 차이, 기억할 점 순서로 네 소제목을 그대로 써 줘. 각 소제목 아래에는 핵심을 짧고 자연스러운 해요체로 적어 줘. 예를 들어 “그때 먹고 싶은 음식을 말할 때 써요.”처럼 끝내 줘. [표현 노트]에서는 ‘~함’, ‘한정’처럼 끊지 마. 차이를 설명할 때만 두 문장까지 허용해. ‘자연스럽게’, ‘살짝’, ‘느낌을 더해요’ 같은 불필요한 수식은 빼 줘. 번호와 강조 기호는 생략해 줘.',
            '뜻과 상황에는 화자의 마음을 담아 줘. 글자 수에 맞추려고 핵심 정보를 생략하지 말고, 표현 노트 안에서 같은 설명을 반복하지 마.',
            '“비슷한 표현과의 차이”에는 본문에서 소개한 다른 영어 표현을 맨 앞에 그대로 적고, 그 표현이 특히 강조하는 의미나 쓰임을 한국어로 이어 써 줘. 학습 표현 자체의 뜻은 반복하지 마. 길이를 줄이려고 비교 표현을 빼거나 한국어로만 바꾸지 마.',
            '출력 전에 복사용 블록의 비교 항목에 본문과 동일한 영어 비교 표현이 있는지 확인하고 빠졌으면 보완해 줘. 블록 뒤에 추가 설명은 생략해 줘.'
        ].join('\n')
        : '복사용 부분은 하나의 일반 텍스트 코드 블록 안에 입력 순서대로 1번부터 번호와 마침표를 붙여 정확히 '+cards.length+'줄만 넣어 줘. 제목은 블록 밖에 두고 그 뒤에 설명을 덧붙이지 마.';
    return [...instructions,format,
        '',...cards.map((c,i)=>(i+1)+'. '+(compare?c.english:'참고 예문 · '+c.english+'\n상황 · '+(c.situation||'')+'\n의도 · '+(c.intent||'')+'\n나의 작문 · '+(c.draft||'')))].join('\n');
}
function deepAnalysis(text){
    const blocks=[...text.matchAll(/\x60{3}[^\n]*\n([\s\S]*?)\x60{3}/g)];
    const body=blocks.at(-1)?.[1]??text.split(/Deep Dive 복사용[^\n]*\n/i).at(-1);
    const parts=body.split(/^[ \t]*\[표현\s*노트\][ \t]*\r?$/m);
    return {lines:parts[0],note:parts.slice(1).join('\n').trim()};
}
function deepLines(text,count) {
    const blocks=[...text.matchAll(/\x60{3}[^\n]*\n([\s\S]*?)\x60{3}/g)];
    const content=blocks.length?blocks.at(-1)[1]:text.split(/Deep Dive 복사용[^\n]*\n/i).at(-1);
    const lines=content.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
    if(lines.length!==count)return null;
    const parts=lines.map(x=>x.match(/^(?:\*\*)?(\d+)[.)、]\s*(?:\*\*)?\s*(.*)$/));
    const numbered=parts.some(Boolean);
    if(numbered&&parts.some((m,i)=>Number(m?.[1])!==i+1))return null;
    const values=numbered?parts.map(m=>m[2].trim()):lines;
    return values.every(x=>x&&x.length<=3000)?values:null;
}
function deepIcon(symbol,label,action){
    const b=missionButton(symbol,'dd-icon',action);
    b.title=label;b.setAttribute('aria-label',label);return b;
}
function deepPopup(title,...nodes){
    const popup=document.getElementById('deep-assist');
    const head=element('div','dd-row');
    const name=element('h3','',title);name.id='dd-name';
    head.append(name,deepIcon('×','닫기',()=>popup.close()));
    popup.dataset.view=nodes[0]?.className==='deep-search'?'search':'other';
    popup.replaceChildren(head,...nodes);
    popup.showModal();popup.scrollTop=0;
    return popup;
}
function deepFinish(){
    const s=deepEditor;
    if(s.step!==5)return;
    if(!deepCheck(5))return;
    const [ko,en]=deepTitleParts(s);
    const korean=deepInput('한글 해석',ko,()=>{},false,'작성예시  ~라고 생각했어');
    const english=deepInput('영어 표현',en,()=>{},false,'작성예시  I thought ~');
    const first=korean.querySelector('input'),second=english.querySelector('input');
    first.enterKeyHint='next';second.enterKeyHint='done';
    const preview=element('div','dd-title-preview');
    const error=element('small','deep-receipt');
    error.setAttribute('role','alert');
    const sync=()=>{
        preview.textContent=[first.value.trim(),second.value.trim()].filter(Boolean).join(' / ');
        preview.hidden=!preview.textContent;
        error.textContent='';
    };
    for(const field of [first,second])field.addEventListener('input',sync);
    sync();
    const save=missionButton('저장하고 완료하기','deep-button deep-primary',()=>{
        const titleKo=first.value.trim(),titleEn=second.value.trim();
        if(!titleKo||!titleEn){
            error.textContent=!titleKo?'한글 해석을 입력해 주세요.':'영어 표현을 입력해 주세요.';
            (!titleKo?first:second).focus();return;
        }
        if(category)s.categoryId=category.value||null;
        s.titleKo=titleKo;s.titleEn=titleEn;s.title=titleKo+' / '+titleEn;
        popup.close();return deepSave(true);
    });
    first.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();second.focus();}});
    second.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();save.click();}});
    const category=deepCategories().length?deepCategorySelect(s.categoryId):null;
    const popup=deepPopup('🐳 공부한 표현',korean,english,preview,...(category?[category]:[]),error,save);
    first.focus();
}
function deepBulk(s,key,fields,noteField){
    if(key==='final'&&s.cards.some(c=>!c.draft?.trim())){
        const first=s.cards.findIndex(c=>!c.draft?.trim());
        deepPopup('AI 첨삭',element('p','',(first+1)+'번 작문을 먼저 작성해 주세요.'));
        return;
    }
    const prompt=element('textarea','deep-copy-box');
    prompt.value=deepPrompt(key==='final'?'writing':'compare');prompt.readOnly=true;prompt.rows=7;
    prompt.setAttribute('aria-label','AI 프롬프트');
    const header=element('div','dd-row');
    header.append(element('strong','','프롬프트'),deepIcon('⧉','프롬프트 복사',async()=>{
        try{await navigator.clipboard.writeText(prompt.value);receipt.textContent='프롬프트를 복사했어요.';}
        catch{prompt.focus();prompt.select();receipt.textContent='선택된 내용을 직접 복사해 주세요.';}
    }));
    const links=element('div','dd-services');
    for(const [label,icon,url] of [['ChatGPT','◎','https://chatgpt.com/'],['Gemini','✦','https://gemini.google.com/app'],['Claude','✳','https://claude.ai/new']]){
        const a=element('a','deep-button');a.href=url;a.target='_blank';a.rel='noopener noreferrer';
        a.append(element('b','',icon),element('span','',label));a.title=label+' 새 창에서 열기';links.append(a);
    }
    const writing=key==='final';
    const targets=writing?s.cards:deepSources(s);
    const count=targets.length;
    const bulk=deepInput(writing?'첨삭 문장 붙여넣기 · '+count+'줄':'뉘앙스와 표현 노트 붙여넣기','',()=>{},true,
        'AI 답변의 [Deep Dive 복사용] 부분만 붙여 넣으세요.');
    const box=bulk.querySelector('textarea');
    if(writing&&targets.some(c=>c.final)){
        box.value=targets.map((c,i)=>(i+1)+'. '+(c.final||'').replace(/\s+/g,' ')).join('\n');
        box.addEventListener('focus',()=>box.select(),{once:true});
    }
    box.rows=Math.min(7,count+1);
    box.maxLength=3200*count+10000;
    const receipt=element('small','deep-receipt');
    receipt.setAttribute('role','status');
    let applied='';
    function apply(force=false){
        if(!box.value.trim()||(!force&&box.value===applied))return true;
        const parsed=writing?{lines:box.value}:deepAnalysis(box.value);
        const values=deepLines(parsed.lines,count);
        if(parsed.note?.length>10000){receipt.textContent='표현 노트를 10,000자 이내로 줄여 주세요.';return false;}
        if(!values){
            receipt.textContent='복사용 문장을 순서대로 '+count+'줄 붙여 넣어 주세요.';
            box.focus();return false;
        }
        values.forEach((v,i)=>{
            if(writing){
                const c=targets[i];
                if(c.final!==v)c.retryChecked=false;
                c.final=v;
                fields[i]();
            }else{
                fields[i].querySelector('textarea').value=v;
                deepGroup(s,targets[i]).forEach(c=>c.nuance=v);
            }
        });
        if(parsed.note){s.note=parsed.note;noteField.value=s.note;noteField.showNote?.();}
        applied=box.value;
        deepStatus.textContent='';
        receipt.textContent=writing?'최종 문장 '+count+'개에 반영했어요. 처음 쓴 작문은 그대로예요.':'뉘앙스 '+count+'개'+(parsed.note?'와 표현 노트':'')+'를 반영했어요.';
        return true;
    }
    box.addEventListener('input',e=>{
        receipt.textContent='';
        if(!box.value.trim())applied='';
        if(e.inputType==='insertFromPaste')apply();
    });
    box.addEventListener('paste',()=>setTimeout(()=>{
        if(popup.open&&box.isConnected&&box.value.trim()&&applied!==box.value)apply();
    },0));
    const done=missionButton('답변 반영하고 닫기','deep-button deep-primary',()=>{
        if(!box.value.trim()){receipt.textContent='먼저 답변을 붙여 넣어 주세요.';box.focus();return;}
        if(apply()) {popup.close();return deepSave(false,s.step);}
    });
    const popup=deepPopup(writing?'AI 첨삭 · 작문':'AI 분석 · 뉘앙스',links,bulk,receipt,header,prompt,done);
}
function deepToolbar(step){
    const bar=document.getElementById('dd-tools');
    bar.hidden=!step;
    deepDialog.dataset.mode=step?'editor':'review';
    document.getElementById('dd-top').replaceChildren();
    document.getElementById('dd-action').replaceChildren();
    if(!step)return;
    bar.replaceChildren(deepIcon('💾','임시 저장',()=>deepSave(false,step)));
}
function deepSearch(s){
    const search=element('input','deep-search');search.autofocus=true;
    search.type='search';search.placeholder='한글 또는 영어로 검색';
    search.setAttribute('aria-label','표현 검색');
    const results=element('div','deep-results');
    results.setAttribute('aria-label','표현 검색 결과');
    const catalog=deepCatalog(), selected=new Set(s.cards.map(c=>normalizeExpressionSearch(c.english)));
    const popup=deepPopup('표현 검색 🔍',search,results);
    const title=popup.querySelector('h3');
    const done=missionButton('선택 완료','deep-button deep-primary',()=>popup.close());
    popup.children[0].append(done);
    function paint(){
        const n=deepSources(s).length;
        title.textContent='표현 검색 · '+n+'문장 선택';
        const q=normalizeExpressionSearch(search.value);
        const found=catalog.filter(c=>!selected.has(normalizeExpressionSearch(c.english))&&
            (!q||normalizeExpressionSearch(c.english+' '+c.korean+' '+c.area).includes(q)));
        let cursor=0;
        results.replaceChildren();results.scrollTop=0;
        if(!found.length)results.append(element('p','','검색 결과가 없어요.'));
        function more(){
            const page=found.slice(cursor,cursor+50);cursor+=page.length;
            for(const c of page){
                const pick=missionButton('','deep-result',()=>{
                    if(selected.has(normalizeExpressionSearch(c.english)))return;
                    // Refresh only the shared analysis. Keep all surviving exercises and IDs.
                    for(const card of s.cards)card.nuance='';
                    s.cards.push(deepNewCard(c));
                    s.note='';
                    s.passed=[1];
                    deepStatus.textContent='';
                    selected.add(normalizeExpressionSearch(c.english));
                    deepRenderEditor();paint();
                    search.focus({preventScroll:true});search.select?.();
                });
                pick.append(element('strong','',c.english),element('span','',c.korean),element('small','',c.area+' · CH '+c.chapter));
                results.append(pick);
            }
            if(cursor<found.length){
                const button=missionButton('더 보기','deep-button',()=>{button.remove();more();});
                results.append(button);
            }
        }
        more();
    }
    search.oninput=paint;paint();search.focus({preventScroll:true});
}
function deepExample(c,i){
    const panel=element('section','deep-card dd-example-card');
    panel.append(element('strong','',(i+1)+'. '+c.english));
    if(c.korean)panel.append(element('small','',c.korean));
    return panel;
}
function deepFeedback(text,final,showHints=true){
    const r=compareStudyWritingAnswer(text,final);
    const box=element('div','dd-feedback');
    box.setAttribute('role','status');
    if(!r.filled){box.append(element('small','','영어 문장을 입력해 주세요.'));return box;}
    if(!r.edits.length){
        box.append(element('strong','deep-final',text));
        if(text.trim()!==final.trim())box.append(element('small','','첨삭 문장 · '+final));
    }else{
        const line=element('div','deep-markup');
        let pos=0;
        for(const part of r.corrections){
            line.append(element('span','',text.slice(pos,part.start)));
            const change=element('span','deep-change');
            if(part.end>part.start)change.append(element('del','',text.slice(part.start,part.end)));
            if(part.target)change.append(element('ins','',part.target));
            line.append(change);
            pos=part.end;
        }
        line.append(element('span','',text.slice(pos)));
        box.append(line);
        const hint=showHints&&(studyWritingTenseHint(text,final)||studyWritingWordHint(r.changes));
        if(hint)box.append(element('small','',hint));
    }
    for(const note of r.notes)box.append(element('small','',note.replace('원문에는','첨삭 문장에는')));
    if(r.spellings.length)box.append(element('small','','이름 표기 · '+r.spellings.join(', ')));
    return box;
}
// A source has one answer even when several exercises share it. Practice is disposable.
function deepOriginalQuestions(s,practice=false){
    return deepSources(s).filter(c=>c.english?.trim()).map((c,i)=>{
        const item={original:true,number:i+1,situation:practice?deepPracticeHint(s,c):c.nuance,
            intent:c.korean||'해석 미등록',final:c.english};
        if(practice)return item;
        return Object.defineProperties(item,{
            retry:{get:()=>c.sourceRetry||'',set:v=>{c.sourceRetry=v;}},
            retryChecked:{get:()=>!!c.sourceChecked,set:v=>{c.sourceChecked=v;}}
        });
    });
}
function deepRetryForm(cards,onFinish=null){
    const practice=!!onFinish;
    const footer=document.getElementById('dd-action');
    function render(graded){
        deepBody.replaceChildren();
        deepStatus.textContent='';
        cards.forEach((c,i)=>{
            if(graded)c.retryChecked=true;
            deepExercise(c,i,true,[],practice,()=>{
                cards.forEach(q=>q.retryChecked=false);
                render(false);
                deepBody.querySelectorAll('textarea')[i]?.focus();
            },graded);
        });
        deepBody.scrollTop=0;
        if(graded){
            const again=missionButton('⟳ 재도전','deep-button deep-primary',()=>{
                cards.forEach(c=>{c.retry='';c.retryChecked=false;});
                render(false);
            });
            footer.replaceChildren(again,missionButton('완료','deep-button dd-next',onFinish||deepFinish));
        }else{
            footer.replaceChildren(missionButton('채점하기','deep-button dd-next',()=>{
                const i=cards.findIndex(c=>!studyWritingTokens(c.retry||'').length);
                if(i>=0){
                    const c=cards[i];
                    deepStatus.textContent=(c.original?'기본 예문 ':'작문 ')+(c.number||i+1)+'번을 작성해 주세요.';
                    deepBody.querySelectorAll('textarea')[i]?.focus();return;
                }
                render(true);
                return trackDeepGrade(cards);
            }));
        }
    }
    if(practice)cards.forEach(c=>{c.retry='';c.retryChecked=false;});
    render(!practice&&cards.every(c=>c.retryChecked&&studyWritingTokens(c.retry||'').length));
}
function deepExercise(c,i,retry,fields,practice=false,reopen=null,graded=true){
    const card=element('section','deep-card dd-exercise dd-compact');
    const title=(c.original?'기본 예문 ':'작문 ')+(c.number||i+1);
    const problem=element('div','dd-problem');
    if(c.situation?.trim())problem.append(element('span','dd-compact-hint',c.situation));
    const line=element('div','dd-compact-line');
    line.append(element('strong','',c.intent));
    if(!c.original&&c.english)line.append(deepIcon('💡','원래 예문 보기',()=>deepPopup('원래 예문',element('strong','dd-example',c.english))));
    problem.append(line);
    const area=element('div','dd-answer');
    const key=retry?'retry':'draft';
    function paint(){
        const checked=retry?c.retryChecked:c.final;
        if(checked&&c[key]?.trim()&&c.final&&graded){
            area.replaceChildren(deepFeedback(c[key],c.final,retry));
            if(!practice)area.append(missionButton('수정하기','dd-edit',reopen||(()=>edit(true))));
        }else edit(false);
    }
    function edit(focus){
        const field=deepInput('',c[key],v=>{
            if(c[key]!==v){
                c.retryChecked=false;
                if(!retry)c.final='';
            }
            c[key]=v;
        },true,'영어로 작성해 주세요.');
        const input=field.querySelector('textarea');
        input.setAttribute('aria-label',title+(retry?' 다시 쓰기':' 영어 작문'));
        field.replaceChildren(input);
        area.replaceChildren(field);
        if(focus)input.focus();
    }
    fields.push(paint);paint();
    card.append(element('strong','dd-ribbon',title),problem,area);
    deepBody.append(card);
}
function deepMissing(s,through){
    const sources=deepSources(s);
    if(through<1)return null;
    if(!sources.length||sources.some(c=>!c.english?.trim())||
        new Set(sources.map(c=>normalizeExpressionSearch(c.english))).size!==sources.length)
        return {step:1,message:'Step 1에서 서로 다른 예문을 한 문장 이상 선택해 주세요.'};
    if(through>=2){
        const i=sources.findIndex(c=>!c.nuance?.trim());
        if(i>=0)return {step:2,index:i,message:'Step 2의 '+(i+1)+'번 예문에 뉘앙스를 입력해 주세요.'};
    }
    if(through>=3){
        const i=s.cards.findIndex(c=>!c.situation?.trim()||!c.intent?.trim());
        if(i>=0){
            const intent=!!s.cards[i].situation?.trim();
            return {step:3,index:2*i+Number(intent),message:'Step 3의 '+(i+1)+'번 작문에 '+(intent?'전달하고 싶은 말을':'나의 상황을')+' 입력해 주세요.'};
        }
    }
    if(through>=4){
        const i=s.cards.findIndex(c=>!c.draft?.trim()||!c.final?.trim());
        if(i>=0)return {step:4,message:'Step 4의 '+(i+1)+'번 '+(s.cards[i].draft?.trim()?'작문에 AI 첨삭 결과를 반영해 주세요.':'작문을 작성해 주세요.')};
    }
    if(through>=5){
        const j=sources.findIndex(c=>c.sourceChecked!==true||!studyWritingTokens(c.sourceRetry||'').length);
        if(j>=0)return {step:5,index:j,message:'기본 예문 '+(j+1)+'번을 다시 쓰고 채점해 주세요.'};
        const i=s.cards.findIndex(c=>c.retryChecked!==true||!studyWritingTokens(c.retry||'').length);
        if(i>=0)return {step:5,index:sources.length+i,message:'작문 '+(i+1)+'번을 다시 쓰고 채점해 주세요.'};
    }
    return null;
}
function deepDone(step,s){return !deepMissing(s,step);}
function deepCheck(through){
    const missing=deepMissing(deepEditor,through);
    if(!missing)return true;
    deepStatus.textContent=missing.message;
    if(missing.step===deepEditor.step&&missing.index!==undefined)
        deepBody.querySelectorAll('textarea')[missing.index]?.focus();
    return false;
}
function deepNoteParts(value){
    const labels=['한눈에 보는 뜻','말하는 사람의 마음','이럴 때 써요','비슷한 표현과의 차이','비슷한 표현','기억할 점'];
    const entries=[];
    for(const raw of (value||'').split(/\r?\n/)){
        const clean=raw.replace(/\*\*/g,'').trim();
        if(!clean)continue;
        const plain=clean.replace(/^(?:[-•#]+|\d+[.)]|💡|💬|🔍|📌)\s*/u,'');
        const label=labels.find(k=>plain.startsWith(k)&&(!plain[k.length]||/[\s:：—–-]/.test(plain[k.length])));
        if(label)entries.push({label,body:plain.slice(label.length).replace(/^[\s:：—–-]+/,'')});
        else if(entries.length)entries.at(-1).body+='\n'+clean;
        else entries.push({body:clean});
    }
    return entries;
}
function deepNoteView(value){
    const view=element('div','dd-note-view');
    for(const {label,body} of deepNoteParts(value)){
        const section=element('div','dd-note-part');
        if(label)section.append(element('strong','',label));
        if(body.trim())section.append(element('div','',body.trim()));
        view.append(section);
    }
    return view;
}
function deepReference(c){
    return {sourceId:c.sourceId||c.id,key:c.key||'',area:c.area||'',chapter:c.chapter||'',english:c.english,korean:c.korean||'',nuance:c.nuance||''};
}
function deepHasScene(c){
    return !!(c.situation||c.intent||c.draft||c.final||c.retry);
}
function deepScenes(s,sources){
    if(s.note?.trim()){
        const note=element('details','dd-note');
        note.append(element('summary','','📑 표현노트'),deepNoteView(s.note));
        deepBody.append(note);
    }
    // Keep every extra exercise next to the source it was created from.
    s.cards=sources.flatMap(source=>deepGroup(s,source));
    sources.forEach((source,n)=>{
        const box=element('section','deep-card dd-example-card dd-summary');
        const entry=element('section','');
        entry.append(element('strong','',(n+1)+'. '+source.nuance),element('span','',source.english));
        if(source.korean)entry.append(element('small','',source.korean));
        box.append(entry);
        deepBody.append(box);
        const group=deepGroup(s,source);
        for(const c of group){
            const index=s.cards.indexOf(c);
            const panel=element('section','deep-card dd-scene');
            const header=element('div','dd-row');
            header.append(element('strong','','작문 '+(index+1)));
            if(group.length>1)header.append(missionButton('삭제','dd-edit',()=>{
                if(deepHasScene(c)&&!confirm('이 상황과 작문을 삭제할까요?'))return;
                s.cards.splice(index,1);
                if(c===source){
                    const next=group[1];
                    if(c.sourceRetry!==undefined)next.sourceRetry=c.sourceRetry;
                    if(c.sourceChecked!==undefined)next.sourceChecked=c.sourceChecked;
                    delete next.sourceId;
                    for(const rest of group.slice(2))rest.sourceId=next.id;
                }
                deepRenderEditor();
            }));
            const update=(key,v)=>{
                if(v!==c[key]){c.final='';c.retryChecked=false;}
                c[key]=v;
            };
            panel.append(header,deepInput('나의 상황',c.situation,v=>update('situation',v),true,'구체적인 상황을 떠올려 보세요.'),
                deepInput('내가 전달하고 싶은 말',c.intent,v=>update('intent',v),true,'상대에게 어떤 의미를 전달할까요?'));
            deepBody.append(panel);
        }
        const add=missionButton('＋ 작문 추가','deep-button dd-add',()=>{
            const ref=deepReference(source);
            const index=s.cards.indexOf(group.at(-1))+1;
            s.cards.splice(index,0,{...deepNewCard(ref),nuance:ref.nuance});
            deepRenderEditor();
            deepBody.querySelectorAll('textarea')[index*2]?.focus();
        });
        add.setAttribute('aria-label',(n+1)+'번 예문에 작문 추가');
        deepBody.append(add);
    });
}

function deepRenderEditor() {
    const s=deepEditor; if(!s) return;
    const step=s.step||1;
    deepTitle.textContent='🐳 Deep Dive';deepToolbar(step);
    deepDialog.scrollTop=0;deepBody.scrollTop=0;
    const track=element('div','deep-steps');
    track.setAttribute('role','group');
    track.setAttribute('aria-label','Deep Dive 단계 이동');
    deepStages.forEach((label,i)=>{
        const bar=missionButton('',deepDone(i+1,s)?'filled':'',()=>deepGo(i+1));
        bar.title=(i+1)+'. '+label;
        bar.setAttribute('aria-label',bar.title);
        if(i+1===step)bar.setAttribute('aria-current','step');
        track.append(bar);
    });
    const heading=element('div','dd-step');
    heading.append(element('span','dd-badge','Step '+step),element('h3','',deepStages[step-1]));
    document.getElementById('dd-top').replaceChildren(track,heading);
    deepBody.replaceChildren();
    const sources=deepSources(s);
    if(step===1){
        const search=missionButton('표현 검색 🔍','deep-button deep-primary',()=>deepSearch(s));
        heading.append(search);
        deepBody.append(element('small','dd-count',sources.length+'문장 선택'));
        sources.forEach((c,i)=>{
            const panel=deepExample(c,i);
            panel.append(deepIcon('×',(i+1)+'번 표현 삭제',()=>{
                const group=deepGroup(s,c);
                s.cards=s.cards.filter(x=>!group.includes(x));
                s.passed=[1,2,3,4,5].filter(n=>deepDone(n,s));
                deepStatus.textContent='';
                deepRenderEditor();
            }));
            deepBody.append(panel);
        });
    }else if(step===2){
        const fields=sources.map((c,i)=>{
            const panel=deepExample(c,i);
            const field=deepInput('뉘앙스',c.nuance,v=>deepGroup(s,c).forEach(x=>x.nuance=v),true,'한 줄 메모');
            panel.append(field);deepBody.append(panel);return field;
        });
        const note=element('section','dd-note');
        const bar=element('div','dd-row');
        const input=deepInput('📑 표현노트',s.note,v=>s.note=v,true,'공통 표현의 의미와 활용 방법을 정리해 보세요.');
        const field=input.querySelector('textarea');field.rows=7;field.maxLength=10000;
        field.setAttribute('aria-label','표현노트');
        const view=element('div','');
        const toggle=missionButton('수정','dd-edit',()=>{display(!input.hidden);if(!input.hidden)field.focus();});
        function display(preview){
            const read=preview&&!!field.value.trim();
            input.hidden=read;view.hidden=!read;
            toggle.textContent=read?'수정':'미리보기';
            if(read)view.replaceChildren(deepNoteView(field.value));
        }
        field.showNote=()=>display(true);
        input.replaceChildren(field);
        bar.append(element('strong','','📑 표현노트'),toggle);
        note.append(bar,view,input);display(true);
        deepBody.append(note);
        heading.append(missionButton('AI 분석','deep-button deep-primary',()=>deepBulk(s,'nuance',fields,field)));
    }else if(step===3){
        deepScenes(s,sources);
    }else if(step===4){
        const fields=[];
        s.cards.forEach((c,i)=>deepExercise(c,i,false,fields));
        heading.append(missionButton('AI 첨삭','deep-button deep-primary',()=>deepBulk(s,'final',fields)));
    }else{
        deepRetryForm([...deepOriginalQuestions(s),...s.cards]);
        return;
    }
    document.getElementById('dd-action').replaceChildren(missionButton('다음','deep-button dd-next',()=>deepGo(step+1)));
}
function deepGo(target){
    if(deepBusy||!deepEditor||target===deepEditor.step)return;
    return deepSave(false,target);
}
// Compare the learner's own draft with the revision, never the source expression.
function deepRevision(draft,final,compact=false){
    const before=(draft||'').trim(),after=(final||'').trim();
    const clean=element('strong','deep-final',after||before||'작문 전');
    const normalize=t=>t.replace(/[‘’]/g,"'").replace(/\s+/g,' ');
    if(!before||!after||normalize(before)===normalize(after))return clean;
    const tokens=t=>Array.from(t.matchAll(/[\p{L}\p{M}\p{N}]+(?:['’‘][\p{L}\p{M}\p{N}]+)*|[^\s]/gu));
    const a=tokens(before),b=tokens(after);
    const width=b.length+1, common=new Uint16Array((a.length+1)*width);
    const x=a.map(t=>normalize(t[0])),y=b.map(t=>normalize(t[0]));
    for(let i=a.length-1;i>=0;i--)for(let j=b.length-1;j>=0;j--){
        const k=i*width+j;
        common[k]=x[i]===y[j]?1+common[k+width+1]:Math.max(common[k+width],common[k+1]);
    }
    const line=element('div','deep-markup');
    const piece=(text,list,start,end)=>text.slice(list[start].index,list[end-1].index+list[end-1][0].length);
    let i=0,j=0,offset=0;
    while(i<a.length||j<b.length){
        if(i<a.length&&j<b.length&&x[i]===y[j]){
            if(b[j].index>offset)line.append(element('span','',after.slice(offset,b[j].index)));
            line.append(element('span','',b[j][0]));
            offset=b[j].index+b[j][0].length;i++;j++;continue;
        }
        const left=i,right=j;
        while((i<a.length||j<b.length)&&x[i]!==y[j]){
            if(j===b.length || (i<a.length&&common[(i+1)*width+j]>=common[i*width+j+1]))i++;
            else j++;
        }
        const group=element('span','deep-change');
        if(i>left)group.append(element('del','',piece(before,a,left,i)));
        if(j>right){
            line.append(element('span','',after.slice(offset,b[right].index)));
            group.append(element('ins','',piece(after,b,right,j)));
            offset=b[j-1].index+b[j-1][0].length;
        }else if(left>0&&/\s/u.test(before[a[left].index-1]))line.append(element('span','',' '));
        line.append(group);
    }
    if(compact)return line;
    const box=element('div','deep-revision');
    box.append(element('small','','첨삭 전후'),line,element('small','','최종 문장'),clean);
    return box;
}
function deepContext(label, value, accent=false, example='') {
    const r=element('div','deep-context'+(accent?' deep-intent':''));
    const caption=element('small','dd-row',label);
    if(example)caption.append(deepIcon('💡','원래 예문 보기',()=>deepPopup('원래 예문',element('strong','dd-example',example))));
    r.append(caption,element('strong','',value));return r;
}
const deepWrites=new WeakMap();
async function deepSave(complete, advance=false) {
    if(deepBusy||!deepEditor||!currentUserUid) return;
    if(advance>deepEditor.step&&!deepCheck(advance-1))return;
    if(complete&&(deepEditor.step!==5||!deepCheck(5)||!deepEditor.titleKo?.trim()||!deepEditor.titleEn?.trim()))return;
    const uid=currentUserUid, input=deepClone(deepEditor), now=simulatedNow(), day=kstDay(now);
    if(!complete&&(!advance||advance<3)){
        while(input.cards.at(-1)?.sourceId&&!deepHasScene(input.cards.at(-1)))input.cards.pop();
    }
    input.passed=[1,2,3,4,5].filter(n=>deepDone(n,input));
    if(advance) input.step=advance;
    const editor=deepEditor,prior=deepWrites.get(editor);
    deepStatus.textContent='저장 중…';
    if(advance){
        editor.step=input.step;editor.passed=input.passed;
        if(advance<3)editor.cards=deepClone(input.cards);
        deepRenderEditor();
    }else{deepBusy=true;deepSetBusy(true);}
    const save=()=>{
        if(uid!==currentUserUid||editor!==deepEditor)throw Error('학습 화면이 바뀌었어요.');
        return transactProgress(uid,data=>{
            const state=data.stackUpDeepDive||{}, old=state.sets?.[input.id], rewards=data.jubRewards||{};
            if(old?.deleted) throw Error('삭제된 학습이에요.');
            if(old?.completedAt&&!input.completedAt) throw Error('이미 완료한 학습이에요. 다시 열어 주세요.');
            if(input.completedAt&&(!old?.completedAt||deepRounds(old)!==deepRounds(input)))throw Error('학습 기록이 변경됐어요. 목록을 새로고침해 주세요.');
            if(old?.completedAt&&!complete){
                const editDraft={flow:5,note:input.note||"",passed:input.passed,step:input.step,cards:input.cards,title:input.title,titleKo:input.titleKo||'',titleEn:input.titleEn||''};
                const changed=deepEdited(old,editDraft);
                if(!changed&&!old.editDraft)return {value:{state,rewards}};
                const delta={sets:{[input.id]:changed?{editDraft,updatedAt:now}:{editDraft:null}}};
                return {patch:{stackUpDeepDive:delta},value:{state:mergeMissionMaps(state,delta),rewards}};
            }
            const next={...input,title:input.title.trim(),updatedAt:now,completedAt:old?.completedAt||null};
            if(next.categoryId&&!deepCategories(state).some(([id])=>id===next.categoryId))next.categoryId=null;
            let statePatch={sets:{[input.id]:next}}, rewardPatch=null, earned=false;
            if(complete){
                next.talkRounds=deepTalkRounds(old);
                next.lastTalk=old?.lastTalk||null;
                next.step=5;next.editDraft=null;next.completedAt=old?.completedAt||now;
                next.cards=input.cards.map(c=>{
                    const prev=old?.cards.find(x=>x.id===c.id);
                    const final=c.final.trim();
                    const same=prev?.situation===c.situation&&prev?.intent===c.intent&&prev?.final===final;
                    return {...c,final,talkRating:same?(prev?.talkRating||null):null,talkSession:same?(prev?.talkSession||null):null,readyDay:same&&prev?.readyDay?prev.readyDay:isoDay(utcDay(day)+DAY_MS),
                        memory:same?(prev?.memory||null):null, rating:same?(prev?.rating||null):null};
                });
                if(!old?.completedAt) {
                    const collected=state.studyDays?.[day]||[];
                    const keys=[...new Set([...collected,...next.cards.map(c=>normalizeExpressionSearch(c.final))])].slice(0,3);
                    statePatch.studyDays={[day]:keys};
                    // The transaction's completedAt guard credits each new set only once.
                    rewardPatch={deepGrapes:{[day]:(rewards.deepGrapes?.[day]||0)+DEEP_GRAPES_PER_SET}};
                    earned=true;
                }
            }
            const patch={stackUpDeepDive:statePatch,...(rewardPatch?{jubRewards:rewardPatch}:{})};
            return {patch,value:{state:mergeMissionMaps(state,statePatch),rewards:rewardPatch?mergeMissionMaps(rewards,rewardPatch):rewards,earned}};
        });
    };
    // Each write holds the entire draft. A later save can recover after an earlier failure.
    const write=Promise.resolve(prior).then(save,save);
    deepWrites.set(editor,write);
    try{
        const result=await write;
        if(uid!==currentUserUid||editor!==deepEditor)return;
        flagJubHarvestInvite(jubRewards,result.rewards);jubRewards=result.rewards;deepDiveState=result.state;
        if(advance){
            if(deepWrites.get(editor)===write&&deepStatus.textContent==='저장 중…')deepStatus.textContent='임시 저장했어요.';
            return;
        }
        deepDialog.close();renderJubRewards();renderStackUpHome();
        showAppNotice(complete?(result.earned?'Deep Dive 완료! 포도알 '+DEEP_GRAPES_PER_SET+'개를 받았어요.':'수정한 내용을 저장했어요.'):'임시 저장했어요.');
    }catch(e){
        if(editor===deepEditor&&deepWrites.get(editor)===write){
            deepStatus.textContent='저장 실패 · '+(e.message||'다시 시도해 주세요.');
            showAppNotice('저장하지 못했어요. 입력 내용은 화면에 남아 있어요. 💾를 눌러 다시 저장해 주세요.');
        }
    }finally{
        if(deepWrites.get(editor)===write)deepWrites.delete(editor);
        if(!advance){deepBusy=false;deepSetBusy(false);}
    }
}
function deepSetBusy(on) {
    for(const b of deepDialog.querySelectorAll('button,input,textarea')){
        if(on&&!b.disabled){b.disabled=true;b.dataset.deepLock='1';}
        else if(!on&&b.dataset.deepLock){b.disabled=false;delete b.dataset.deepLock;}
    }
}
async function deepDelete(id) {
    if(deepBusy||!confirm('이 Deep Dive 학습과 복습 카드를 삭제할까요?'))return;
    const uid=currentUserUid;if(!uid)return;
    try{
        const result=await transactProgress(uid,data=>{
            const state=data.stackUpDeepDive||{}, patch={sets:{[id]:{deleted:true}}};
            return {patch:{stackUpDeepDive:patch},value:mergeMissionMaps(state,patch)};
        });
        if(uid===currentUserUid){deepDiveState=result;deepRenderHome();}
    }catch{showAppNotice('삭제하지 못했어요.');}
}
async function deepStartReview() {
    if(!deepDialog||deepBusy||!progressReady||beginnerCourse||!currentUserUid)return;
    const uid=currentUserUid,date=kstDay();
    if(!deepDayPlan()&&!confirm('포도 1송이로 오늘의 줍줍 · Deep Dive 통합 복습을 시작할까요? 이어하기에는 추가 소진되지 않아요.'))return;
    deepBusy=true;
    try{
        const result=await transactProgress(uid,data=>{
            const state=data.stackUpDeepDive||{},rewards=data.jubRewards||{},existing=deepDayPlan(state,date);
            if(existing)return {value:{state,rewards}};
            const due=deepDue(state,date,data.jubs||[],data.stackUpHome||{}).slice(0,DEEP_LIMIT);
            if(!due.length)throw Error('복습 대상 카드가 없어요.');
            if(currentJubBunches(rewards)<1)throw Error('포도 1송이가 필요해요.');
            const sp={reviewDays:{[date]:{keys:shuffleJubPuzzle(due.map(c=>c.id)),done:{},startedAt:simulatedNow()}}};
            const rp={deepDiveUsedDays:{[date]:true}};
            return {patch:{stackUpDeepDive:sp,jubRewards:rp},value:{state:mergeMissionMaps(state,sp),rewards:mergeMissionMaps(rewards,rp)}};
        });
        if(uid!==currentUserUid)return;
        deepDiveState=result.state;jubRewards=result.rewards;deepEditor=null;deepMode='both';deepRevealed=false;
        deepStatus.textContent='';deepRenderReview();deepRenderHome();renderJubRewards();renderStackUpHome();
        if(!deepDialog.open)deepDialog.showModal();
    }catch(e){showAppNotice(e.message||'복습을 시작하지 못했어요.');}
    finally{deepBusy=false;}
}
function deepRenderReview(plan=deepDayPlan(),pending=deepPending(plan)){
    const card=pending[0];
    deepToolbar(0);deepTitle.textContent='줍줍 · Deep Dive 복습';
    deepBody.replaceChildren();deepDialog.scrollTop=0;deepBody.scrollTop=0;
    if(!card){
        deepBody.append(element('p','','오늘 복습을 완료했어요.'),missionButton('닫기','deep-button deep-primary',()=>deepDialog.close()));return;
    }
    const jub=card.kind==='jub';
    deepBody.append(element('strong','deep-progress',(jub?'🧺 줍줍':'🐳 Deep Dive')+' · '+(plan.keys.length-pending.length+1)+'/'+plan.keys.length));
    const feedback=element('div','deep-feedback');
    const ratings=element('div','deep-ratings');
    const message=element('small','','평가를 선택하면 다음 카드로 넘어가요.');
    const grade=()=>{
        ratings.replaceChildren();
        for(const [label,cls] of [['술술','good'],['버벅','hard'],['막힘','again']])
            ratings.append(missionButton(label,'deep-button '+cls,()=>deepRate(card,label)));
        feedback.append(message,ratings);
    };
    if(jub){
        deepBody.append(deepContext('영어로 말해 보세요',card.intent,true));
        deepBody.append(missionButton('문장 확인','deep-button deep-primary',()=>{
            feedback.replaceChildren(element('strong','deep-final',card.final));
            if(card.ipa)feedback.append(element('small','',card.ipa));
            grade();
        }),feedback);
        return;
    }
    const modes=element('div','deep-modes');
    const intent=deepContext('내가 전달하고 싶은 말',card.intent,true);
    function setMode(mode){
        deepMode=mode;intent.hidden=mode==='context';
        for(const b of modes.children){
            b.setAttribute('aria-pressed',String(b.dataset.mode===mode));
            b.className='deep-button'+(b.dataset.mode===mode?' deep-active':'');
        }
    }
    for(const [key,label] of [['both','상황 + 의도'],['context','상황만']]){
        const b=missionButton(label,'deep-button',()=>setMode(key));b.dataset.mode=key;modes.append(b);
    }
    setMode(deepMode);
    const hint=element('p','deep-hint',card.english);hint.hidden=true;
    let answer='';
    const field=deepInput('나의 작문','',v=>{answer=v;feedback.replaceChildren();},true,'상황을 떠올리며 영어로 작성해 보세요.');
    function reveal(){
        const text=answer.trim();
        if(!text){feedback.replaceChildren(element('small','','먼저 작문하거나 정답 보기를 눌러 주세요.'));field.querySelector('textarea').focus();return;}
        else{
            const same=normalizeExpressionSearch(text)===normalizeExpressionSearch(card.final);
            feedback.replaceChildren(element('strong','',same?'저장한 문장과 일치해요.':'저장한 문장과 비교해 보세요.'),deepRevision(text,card.final));
        }
        grade();
        feedback.scrollIntoView({block:'nearest'});
    }
    const actions=element('div','deep-actions');
    actions.append(missionButton('문장 확인','deep-button deep-primary',reveal),
        missionButton('정답 보기','deep-button',()=>{feedback.replaceChildren(deepContext('최종 문장',card.final));grade();}));
    deepBody.append(modes,deepContext('나의 상황',card.situation),intent,
        missionButton('💡 핵심 표현','deep-button',()=>hint.hidden=!hint.hidden),hint,field,actions,feedback);
}
async function deepRate(card, rating){
    if(deepBusy||!currentUserUid||!window.StackUpFsrs)return;
    const date=kstDay(),uid=currentUserUid,now=simulatedNow();
    const plan=deepDayPlan(),items=deepPending(plan);
    if(items[0]?.id!==card.id)return;
    const preview=items.length>1,previous=Array.from(deepBody.children);
    deepBusy=true;
    if(preview)deepRenderReview(plan,items.slice(1));
    deepStatus.textContent='저장 중…';deepSetBusy(true);
    try{
        const result=await transactProgress(uid,data=>{
            const state=data.stackUpDeepDive||{},plan=deepDayPlan(state,date);
            if(!plan?.keys.includes(card.id)||plan.done?.[card.id])return {value:state};
            if(card.kind==='jub'){
                const latest=subCards(state,data.jubs||[],data.stackUpHome||{}).find(c=>c.id===card.id);
                if(!latest||latest.final!==card.final||latest.intent!==card.intent)throw Error('줍줍 문장이 바뀌었어요. 복습을 다시 열어 주세요.');
                const memory=StackUpFsrs.rate(latest.memory||null,rating,now,DEEP_RETENTION);
                const patch={jubHistory:{[card.id]:{memory,rating,final:card.final,intent:card.intent}},
                    reviewDays:{[date]:{done:{[card.id]:rating}}}};
                return {patch:{stackUpDeepDive:patch},value:mergeMissionMaps(state,patch)};
            }
            const set=state.sets?.[card.setId],latest=set?.cards.find(c=>c.id===card.id);
            if(!latest||set.deleted||latest.final!==card.final||latest.situation!==card.situation||latest.intent!==card.intent)throw Error('카드가 변경되었어요. 복습을 다시 열어 주세요.');
            const memory=StackUpFsrs.rate(latest.memory||null,rating,now,DEEP_RETENTION);
            const cards=set.cards.map(c=>c.id===card.id?{...c,memory,rating}:c);
            const patch={sets:{[set.id]:{cards}},reviewDays:{[date]:{done:{[card.id]:rating}}}};
            return {patch:{stackUpDeepDive:patch},value:mergeMissionMaps(state,patch)};
        });
        if(uid!==currentUserUid)return;
        deepDiveState=result;deepRevealed=false;deepStatus.textContent='';
        const live=deepDayPlan(),next=deepPending(live);
        if(!preview||next[0]?.id!==items[1]?.id||next[0]?.final!==items[1]?.final||next.length!==items.length-1)
            deepRenderReview(live,next);
    }catch(e){
        if(uid!==currentUserUid)return;
        if(preview)deepBody.replaceChildren(...previous);
        deepStatus.textContent=e.message||'평가를 저장하지 못했어요.';
    }
    finally{deepBusy=false;deepSetBusy(false);}
}
function deepCanClose(){
    if(deepBusy||deepWrites.has(deepEditor)){
        deepStatus.textContent='저장 중…';return false;
    }
    // Closing a completed set on Step 2 should not discard manual edits.
    if(deepEditor?.step===2&&deepEditor.completedAt&&progressReady&&currentUserUid){
        const set=deepDiveState.sets?.[deepEditor.id];
        const prior=Array.isArray(set?.editDraft?.cards)?set.editDraft:set;
        if(prior&&((deepEditor.note||'')!==(prior.note||'')||deepSources(deepEditor).some(c=>
            (c.nuance||'')!==(prior.cards.find(x=>x.id===c.id)?.nuance||'')))){
            if(deepStatus.textContent?.startsWith('저장 실패')&&confirm('저장하지 않은 변경 내용을 버리고 닫을까요?'))return true;
            void deepSave(false);
            return false;
        }
    }
    return true;
}
deepDialog?.addEventListener('cancel',e=>{if(!deepCanClose())e.preventDefault();});
deepDialog?.addEventListener('close',()=>{if(deepDialog.open)return;document.getElementById('deep-assist')?.close();if(progressReady)deepRenderHome();deepEditor=null;deepRevealed=false;deepStatus.textContent='';});
if(deepDialog) document.getElementById('deep-dive-close').onclick=()=>{if(deepCanClose())deepDialog.close();};

function applyJubAddition(progress, day, english) {
    const collected = progress.days?.[day] || [];
    const sentence = english.normalize('NFKC').toLowerCase()
        .replace(/[’‘]/g, "'").replace(/[^\p{L}\p{N}'\s]/gu, '').replace(/\s+/g, ' ').trim();
    if (!sentence || collected.length >= additionsPerGrape) return progress;
    // A fingerprint lets the daily counter detect re-additions without storing a second copy of the sentence.
    let hash = 0xcbf29ce484222325n;
    for (const character of sentence) {
        hash = BigInt.asUintN(64, (hash ^ BigInt(character.codePointAt(0))) * 0x100000001b3n);
    }
    const key = hash.toString(16);
    if (collected.includes(key)) return progress;
    return { ...progress, days: { ...progress.days, [day]: [...collected, key] } };
}

function grapesOnDay(progress,date){
    const deep=progress.deepGrapes?.[date];
    return Number((progress.days?.[date]?.length||0)>=additionsPerGrape)+(Number.isSafeInteger(deep)&&deep>0?deep:0);
}
function earnedJubGrapes(progress) {
    return completedJubDays(progress)+Object.values(progress.deepGrapes||{}).reduce((sum,n)=>sum+(Number.isSafeInteger(n)&&n>0?n:0),0);
}
function completedJubDays(progress) {
    return Object.values(progress.days || {}).filter(day => day.length === additionsPerGrape).length;
}

function availableJubGrapes(progress) {
    return Math.max(0, earnedJubGrapes(progress) - spentJubGrapes(progress));
}

function jubGrapeBoardStart(progress) {
    return Math.floor(spentJubGrapes(progress) / grapesPerBoard) * grapesPerBoard;
}

function jubQuizForSlot(progress, position) {
    const reward = jubGrapeBoardStart(progress) + position;
    if (progress.completedQuizSlots?.[reward]) return null;
    return { reward, ready: earnedJubGrapes(progress) >= reward };
}

function totalJubBunches(progress) {
    // The base credit is one bunch per harvest, including harvests from previous versions.
    return (progress.harvests || 0) + (progress.bonusBunches || 0);
}

function currentJubBunches(progress) {
    const used = Object.keys(progress.subMissionDays || {}).length + Object.keys(progress.deepDiveUsedDays || {}).length;
    return Math.max(0, totalJubBunches(progress) - used);
}

function canStartJubSubMission(date) {
    return Boolean(jubRewards.subMissionDays?.[date]) || currentJubBunches(jubRewards) > 0;
}

async function claimJubSubMissionDay(uid, date) {
    const result = await transactProgress(uid, data => {
        const progress = data.jubRewards || {};
        if (progress.subMissionDays?.[date]) return { value: { progress, allowed: true } };
        if (currentJubBunches(progress) <= 0) return { value: { progress, allowed: false } };
        const patch = { subMissionDays: { [date]: true } };
        return {
            patch: { jubRewards: patch },
            value: { progress: mergeMissionMaps(progress, patch), allowed: true }
        };
    });
    if (uid !== currentUserUid) return false;
    jubRewards = result.progress;
    return result.allowed;
}

function spentJubGrapes(progress) {
    // Earliest harvest records did not store how many grapes were used (ten per harvest).
    return progress.spentGrapes ?? (progress.harvests || 0) * 10;
}

function flagJubHarvestInvite(before, after) {
    if (availableJubGrapes(before) < grapesPerHarvest && availableJubGrapes(after) >= grapesPerHarvest) {
        jubHarvestInvitePending = true;
    }
}

function offerJubHarvestInvite() {
    if (!jubHarvestInvitePending || jubHarvestInvite.open || document.querySelector('dialog[open]') ||
        availableJubGrapes(jubRewards) < grapesPerHarvest) return;
    jubHarvestInvitePending = false;
    if (currentAppMode === 'jub') return;
    jubHarvestInvite.returnValue = '';
    jubHarvestInvite.showModal();
}

jubHarvestInvite.addEventListener('close', () => {
    if (jubHarvestInvite.returnValue === 'yes') {
        switchMainMode('jub');
        document.querySelector('.jub-harvest-marker:not(:disabled)')?.focus();
    }
});

function jubPuzzleCandidates(jubs) {
    const eligible = jub => jub.kor && jub.eng && new Set(jub.eng.trim().split(/\s+/).map(jubPuzzleWord)).size > 1;
    const originals=jubs.filter(eligible);
    if(beginnerCourse)return originals;
    const seen=new Set(originals.map(jub=>normalizeExpressionSearch(jub.eng)));
    const deep=deepCards().map(c=>({id:c.id,ch:c.chapter,eng:c.final,kor:c.intent})).filter(jub=>{
        if(!eligible(jub))return false;
        const key=normalizeExpressionSearch(jub.eng);
        if(seen.has(key))return false;
        seen.add(key);return true;
    });
    return [...originals,...deep];
}

function renderJubRewards() {
    if (jubCollection.hidden) return;
    jubRewardDisplayDay = kstDay();
    const today = jubRewards.days?.[jubRewardDisplayDay]?.length || 0;
    const available = availableJubGrapes(jubRewards);
    const spent = spentJubGrapes(jubRewards);
    const boardStart = jubGrapeBoardStart(jubRewards);
    const nextHarvest = nextJubHarvestMilestone(jubRewards);
    const slots = document.getElementById('jub-grape-slots');
    const hasPuzzleCards = jubPuzzleCandidates(savedJubs).length > 0;
    slots.replaceChildren(...Array.from({ length: grapesPerBoard }, (_, index) => {
        const position = index + 1;
        const harvested = boardStart + position <= spent;
        const filled = boardStart + position <= spent + available;
        const slot = element('li', filled ? 'filled' : '');
        const quiz = jubQuizPositions.includes(position) ? jubQuizForSlot(jubRewards, position) : null;
        if (quiz) {
            const marker = missionButton('Q', 'jub-quiz-marker', () => startJubPuzzle(position));
            marker.setAttribute('aria-label', `${position}번째 포도알 문장 배열 퀴즈`);
            marker.disabled = !quiz.ready || !progressReady || !hasPuzzleCards;
            marker.title = !quiz.ready ? `${position}번째 포도알을 모으면 열려요.`
                : !hasPuzzleCards ? '퀴즈를 열려면 줍줍 문장을 담아 주세요.' : '';
            marker.classList.toggle('quiz-waiting', !quiz.ready);
            slot.classList.toggle('quiz-ready', !marker.disabled);
            slot.append(marker);
        } else if (position % grapesPerHarvest === 0 && !harvested) {
            const milestone = boardStart + position;
            const ready = milestone === nextHarvest && available >= grapesPerHarvest;
            const marker = missionButton('', 'jub-harvest-marker', event =>
                harvestJubGrapes(milestone, event.detail === 0));
            const icon = element('span', 'jub-harvest-icon', '🍇');
            icon.setAttribute('aria-hidden', 'true');
            marker.append(icon);
            marker.disabled = !progressReady || jubHarvestPending || milestone !== nextHarvest || !ready;
            marker.classList.toggle('harvest-ready', !marker.disabled);
            slot.classList.toggle('harvest-ready', !marker.disabled);
            marker.setAttribute('aria-label', `${position}번째 포도알 · 포도 ${bunchesPerHarvest}송이 수확`);
            if (marker.disabled) marker.title = '포도알 5개가 모이면 수확할 수 있어요.';
            slot.append(marker);
        } else {
            slot.setAttribute('aria-label', harvested && position % grapesPerHarvest === 0 ? '수확 완료' : filled ? '모은 포도알' : '빈칸');
        }
        return slot;
    }));
    document.getElementById('jub-grape-status').textContent =
        `오늘 줍줍 ${today}/${additionsPerGrape} 문장 · 총 수확 ${totalJubBunches(jubRewards)}송이 · 현재 ${currentJubBunches(jubRewards)}송이`;
}

function cardsInJubChapter() {
    return savedJubs.filter(jub => jub.ch === selectedJubChapter).reverse().sort((a, b) =>
        (Date.parse(b.createdAt) || 0) - (Date.parse(a.createdAt) || 0));
}

function renderJubCollection() {
    if (jubCollection.hidden) return;
    renderJubRewards();
    selectCollectionView(collectionView);
    const chapters = [...new Set([
        ...Array.from({ length: 12 }, (_, index) => String(index + 1).padStart(2, '0')),
        ...savedJubs.map(jub => jub.ch).filter(Boolean)
    ])].sort();
    const tabs = document.getElementById('jub-chapter-buttons');
    const focusedChapter = tabs.contains(document.activeElement) ? document.activeElement.dataset.chapter : null;
    tabs.replaceChildren(...chapters.map(chapter => {
        const selected = chapter === selectedJubChapter;
        const count = savedJubs.filter(jub => jub.ch === chapter).length;
        const button = missionButton('', 'chapter-chk-btn' + (selected ? ' active' : ''), () => {
            selectedJubChapter = chapter;
            renderJubCollection();
        });
        button.dataset.chapter = chapter;
        button.setAttribute('aria-pressed', selected);
        button.append(element('strong', '', 'Ch ' + chapter), element('span', '', count + '문장'));
        return button;
    }));
    if (focusedChapter) [...tabs.children].find(button => button.dataset.chapter === focusedChapter)?.focus({ preventScroll: true });

    const cards = cardsInJubChapter();
    document.getElementById('jub-collection-count').textContent = `챕터 ${selectedJubChapter} · ${cards.length}문장`;
    document.getElementById('jub-pdf-button').disabled = !progressReady;
    document.getElementById('jub-chapter-study').disabled = !cards.some(card => card.eng && card.kor);
    const list = document.getElementById('jub-collection-list');
    if (!cards.length) {
        list.replaceChildren(element('p', 'mission-empty', progressReady ? '이 챕터에 담아둔 문장이 없어요.' : '줍줍 문장을 불러오는 중이에요.'));
        return;
    }
    list.replaceChildren(...cards.map(card => jubSentenceBlock(card)));
}

function jubCollectionMemo(card) {
    return whaleMemo(makeJubCard(card));
}

function jubSentenceBlock(card) {
    const row = element('article', 'jub-collection-chapter');
    const text = element('div', 'jub-collection-text');
    text.append(element('strong', '', card.eng), element('p', '', card.kor));
    if (card.ipa) text.append(element('p', 'jub-collection-ipa', card.ipa));
    const edit = jubIconButton('수정', () => openJubDraft(collectionJubDraft(card, edit), card));
    const remove = jubIconButton('삭제', () => {
        if (remove.disabled) return;
        deleteJubEntry(card, { ...collectionJubDraft(card, remove), collectionAction: true });
    });
    const actions = element('div', 'jub-collection-actions');
    actions.append(edit, remove);
    const tools = element('div', 'jub-collection-tools');
    const icons=element('div','jub-info-icons');
    const source=whaleSource(makeJubCard(card)),link=whaleLinks(source)[0];
    const button=deepIcon('🐳',whaleLabel(link),()=>openWhale(source));
    button.whaleSource=source;button.classList.add('whale-link');
    button.dataset.noted=String(!!link?.nuance);icons.append(button);
    tools.append(icons, actions);
    row.append(text,tools);
    return row;
}

function startJubChapterQuiz() {
    if (!cardsInJubChapter().some(card => card.eng && card.kor)) return;
    const origin = { view: 'jub', scrollTop: document.getElementById('main-scroll-area').scrollTop };
    switchMainMode('quiz');
    quizOrigin = origin;
    startQuizPool(null, { chapters: [selectedJubChapter], types: ['jubjub'], includeStudied: true });
}

function printJubCollection() {
    if (!progressReady) return;
    const chapter = selectedJubChapter;
    const cards = cardsInJubChapter().map(card => ({
        ...card, memo: jubCollectionMemo(card), source: card.section || PART_LABELS[card.baseType] || 'MS'
    }));
    openSentencePrintDocument(cards, `Stack Up - 줍줍 · 챕터 ${chapter} · ${cards.length}문장`);
}

const sentencePrintPreview = document.getElementById('sentence-print-preview');
const sentencePrintScroll = document.getElementById('sentence-print-scroll');
const sentencePrintStatus = document.getElementById('sentence-print-status');
const sentencePrintStart = document.getElementById('sentence-print-start');
const sentencePdfSaveDialog = document.getElementById('sentence-pdf-save');
const sentencePdfSaveStatus = document.getElementById('sentence-pdf-save-status');
const sentencePdfShare = document.getElementById('sentence-pdf-share');
let sentencePdfSession;

function deepPrint(){
    const sets=deepSets().filter(s=>talkSelection.has(s.id)&&talkReady(s)).sort(deepListOrder);
    if(!sets.length)return;
    const items=sets.map(s=>({...s,category:deepDiveState.categories?.[s.categoryId]?.name||''}));
    return openSentencePrintDocument([], 'StackUp_Deep_Dive_'+kstDay(),items);
}
// Draw selectable text and vector rules using the same embedded Korean font as 줍줍.
async function deepWorkbook(sets,signal,pdf){
    const L=44,R=551,B=786;
    const purple='#58328a',ink='#20202d',gray='#565966';
    let y=0,heading='',finished=0;
    function text(line,x,top,size=11,bold=false,color=ink){
        if(!line)return;
        pdf.setFontSize(size).setTextColor(color);
        pdf.setDrawColor(color).setLineWidth(size*.026);
        pdf.text(String(line),x,top+size*.88,{renderingMode:bold?'fillThenStroke':'fill'});
    }
    function fill(color,x,top,width,height){
        pdf.setFillColor(color).rect(x,top,width,height,'F');
    }
    function wrap(value,size,bold=false,width=R-L){
        pdf.setFontSize(size);
        const out=[];
        for(const p of String(value||'').trim().split(/\r?\n/)){
            let line='';
            for(const token of p.trim().split(/\s+/)){
                const next=line?line+' '+token:token;
                if(pdf.getTextWidth(next)<=width){line=next;continue;}
                if(line)out.push(line);
                line='';
                for(const ch of token){
                    if(pdf.getTextWidth(line+ch)>width){out.push(line);line='';}
                    line+=ch;
                }
            }
            out.push(line);
        }
        return out;
    }
    function rule(top,x=L){fill('#c8c9d2',x,top,R-x,.6);}
    function finish(){
        if(!y)return;
        rule(801);text('STACK UP     /     DEEP DIVE',L,810,8,true,gray);
        text(String(++finished).padStart(2,'0'),R-14,810,9,true,purple);
    }
    async function start(label=heading){
        finish();heading=label;
        if(finished){
            await new Promise(resolve=>setTimeout(resolve,0));
            pdf.addPage();
        }
        if(signal.aborted)throw new Error('closed');
        text(label,L,34,10,true,purple);y=58;
    }
    const sections=['01   작문 연습','02   커스텀 문장'];
    const number=n=>String(n).padStart(2,'0');
    function right(line,x,top,size){
        pdf.setFontSize(size);
        text(line,x-pdf.getTextWidth(line),top,size,false,gray);
    }
    // Parse labels only at line starts. Handwritten notes and older five-part notes still print.
    function noteRows(s){
        const rows=[];
        for(const line of wrap(s.title,18,true,R-L-32))rows.push({line,title:true,h:28});
        const entries=deepNoteParts(s.note);
        if(entries.length)rows.push({divider:true,h:11});
        for(const {label,body} of entries){
            if(label)rows.push({line:label,bold:true,h:16});
            if(body.trim())for(const line of wrap(body,10.5,false,R-L-32))rows.push({line,h:16});
            rows.at(-1).h+=6;
        }
        return rows;
    }
    async function noteBox(s){
        const rows=noteRows(s);
        let index=0;
        while(index<rows.length){
            const top=y-1;
            let end=index,h=48;
            while(end<rows.length&&top+h+rows[end].h<=B)h+=rows[end++].h;
            if(end<rows.length){
                while(end>index&&(rows[end-1].bold||rows[end-1].divider))h-=rows[--end].h;
            }
            pdf.setFillColor('#f3f4f6').roundedRect(L,top,R-L,h,9,9,'F');
            // Vector bookmark tabs keep the note icon independent of emoji fonts.
            fill('#b3c6d9',L+15,top+13,13,16);
            fill('#ffffff',L+16,top+14,11,14);
            ['#ee8382','#e6b13b','#55bbad'].forEach((color,i)=>{
                fill(color,L+25,top+15+i*4,5,2.6);
                fill('#b3c6d9',L+17.5,top+16+i*4,6,.7);
            });
            text(index?'표현노트 (계속)':'표현노트',L+37,top+13,13,true);
            y=top+39;
            for(;index<end;index++){
                const r=rows[index];
                if(r.divider){fill('#dcdee5',L+16,y,R-L-32,.65);}
                else text(r.line,L+16,y,r.title?18:r.bold?11:10.5,!!(r.title||r.bold),r.title?purple:r.bold?ink:gray);
                y+=r.h;
            }
            y=top+h+22;
            if(index<rows.length)await start();
        }
    }
    const work=sets.map(s=>({s,groups:[deepSources(s),s.cards]}));
    let total=0;
    for(const [n,item] of work.entries()){
        const {s,groups}=item;
        await start('DEEP DIVE     /     '+number(n+1));
        item.page=finished+1;
        const date=s.createdAt||s.completedAt;
        const meta=[date?String(kstDay(date)).replaceAll('-','.'):'',s.category].filter(Boolean).join('    ·    ');
        const metaLines=meta?wrap(meta,10,false,345):[];
        metaLines.forEach((line,i)=>right(line,R,34+i*14,10));
        y+=14*Math.max(0,metaLines.length-1);
        await noteBox(s);
        const groupsMeasured=groups.map((cards,k)=>cards.map(c=>{
            const hints=wrap(k?c.situation:c.nuance,10.5,false,R-L-27);
            const prompts=wrap(k?c.intent:c.korean,12,true,R-L-27);
            return {hints,prompts,height:(hints.length+prompts.length)*16+36};
        }));
        const questions=groupsMeasured.flat();
        total+=questions.length;
        const full=questions.reduce((sum,q)=>sum+q.height,68);
        // Tighten whitespace before allowing a longer worksheet to flow across pages.
        const trim=Math.min(10,Math.max(0,Math.ceil((y+full-B)/questions.length)));
        for(const [k,qs] of groupsMeasured.entries()){
            const sectionHeight=qs.reduce((sum,q)=>sum+q.height-trim,27);
            if(sectionHeight<=B-58&&y+sectionHeight>B)await start();
            for(const [i,q] of qs.entries()){
                if(y+q.height-trim+(i?0:27)>B&&y>58)await start();
                if(!i||y===58){text(sections[k]+(i?' (계속)':''),L,y,14,true,purple);y+=27;}
                text(number(i+1),L,y,10,true,purple);
                for(const line of q.hints){if(y+16>B)await start();text(line,L+27,y,10.5,false,gray);y+=16;}
                for(const [j,line] of q.prompts.entries()){
                    if(y+16+(j===q.prompts.length-1?21:0)>B)await start();
                    text(line,L+27,y,12,true);y+=16;
                }
                rule(y+21,L+27);y+=36-trim;
            }
            y+=14;
        }
        item.last=finished+1;
    }
    // Pack whole sets top to bottom, then left to right. Only split oversized sets.
    const width=235,top=120,capacity=B-top;
    let col=1,x=0,cursor=B;
    async function nextColumn(){
        col=1-col;
        if(!col){
            await start('DEEP DIVE     /     ANSWER KEY');
            text('정답 확인',L,58,21,true,purple);
            right(sets.length+'개 표현    ·    '+total+'문장',R,64,10);
            rule(98);
        }else{
            fill('#e3dfeb',297,118,.6,646);
        }
        x=col?316:L;cursor=top;
    }
    for(const [n,{s,groups,page,last}] of work.entries()){
        const title=wrap(s.title,13,true,width);
        const ref='p. '+number(page)+(last!==page?'–'+number(last):'');
        const headerHeight=36+20*title.length;
        const answers=groups.map((cards,k)=>cards.map(c=>wrap(k?c.final:c.english,11,false,width-21)));
        const size=answers.reduce((h,group)=>h+37+group.reduce((a,lines)=>a+16*lines.length+9,0),headerHeight);
        if(cursor+size>B||cursor+headerHeight+39>B||(col===0&&cursor>top&&n===work.length-1))await nextColumn();
        else if(cursor>top){fill('#d9d4e3',x,cursor-25,width,.6);}
        function header(continued){
            text('DEEP DIVE   '+number(n+1)+(continued?'   (계속)':''),x,cursor,9,true,purple);
            right(ref,x+width,cursor,9);
            cursor+=20;
            for(const line of title){text(line,x,cursor,13,true);cursor+=20;}
            cursor+=16;
        }
        header(false);
        for(const [k,group] of answers.entries()){
            let label=true;
            for(const [i,lines] of group.entries()){
                const height=lines.length*16+9;
                if(cursor+Math.min(height,capacity-headerHeight-23)+(label?23:0)>B){
                    await nextColumn();header(true);label=true;
                }
                if(label){text(sections[k],x,cursor,10.5,true,purple);cursor+=23;label=false;}
                text(number(i+1),x,cursor+1,9,true,gray);
                for(const line of lines){
                    if(cursor+16>B){
                        await nextColumn();header(true);
                        text(sections[k]+'   ·   '+number(i+1)+' (계속)',x,cursor,10.5,true,purple);cursor+=23;
                    }
                    text(line,x+20,cursor,11,false,ink);cursor+=16;
                }
                cursor+=9;
            }
            cursor+=14;
        }
        cursor+=53;
    }
    finish();
    return pdf.output('blob');
}
async function openSentencePrintDocument(cards, title, workbook=null) {
    if (sentencePrintPreview.open) return;
    sentencePdfSession?.controller.abort();
    const session = { focus: document.activeElement, controller: new AbortController() };
    sentencePdfSession = session;
    const { signal } = session.controller;
    sentencePrintStart.disabled = true;
    sentencePrintScroll.replaceChildren();
    sentencePrintStatus.textContent = 'A4 PDF를 만드는 중이에요…';
    sentencePrintPreview.showModal();
    sentencePrintScroll.scrollTop = 0;

    if (location.protocol === 'file:') {
        sentencePrintStatus.textContent = 'PDF 미리보기와 저장은 Stack Up 웹 주소에서 이용할 수 있어요.';
        return;
    }

    try {
        const { createSentencePdf, renderSentencePdf, createStackUpPdf } = await import('./pdf-assets/sentence-pdf.mjs?v=dd-text-13');
        if (signal.aborted) return;
        const blob = workbook
            ? await deepWorkbook(workbook,signal,await createStackUpPdf(title,'pt'))
            : await createSentencePdf(cards, title);
        if (signal.aborted) return;
        const name = title.replace(/[<>:"/\\|?*\x00-\x1F]+/g, '-').slice(0, 110).trim() + '.pdf';
        session.file = new File([blob], name, { type: 'application/pdf' });
        sentencePrintStart.disabled = false;
        const count = await renderSentencePdf(session.file, sentencePrintScroll, signal, () => {
            sentencePrintStatus.textContent = '일부 페이지를 표시하지 못했어요. PDF 파일은 저장할 수 있어요.';
        });
        if (!signal.aborted) sentencePrintStatus.textContent = `A4 · ${count}쪽`;
    } catch (error) {
        if (signal.aborted) return;
        console.error('PDF 미리보기 오류:', error);
        sentencePrintStatus.textContent = session.file
            ? '미리보기를 표시하지 못했어요. PDF 파일은 저장할 수 있어요.'
            : 'PDF를 만들지 못했어요. 미리보기를 닫고 다시 열어 주세요.';
    }
}

sentencePrintStart.addEventListener('click', () => {
    const file = sentencePdfSession?.file;
    if (!file || sentencePdfSaveDialog.open) return;
    const canShare = Boolean(navigator.share && navigator.canShare?.({ files: [file] }));
    document.getElementById('sentence-pdf-name').textContent = file.name;
    sentencePdfShare.hidden = !canShare;
    sentencePdfSaveStatus.textContent = canShare
        ? '공유 메뉴를 열고 ‘파일에 저장’을 선택하면 폴더를 고를 수 있어요.'
        : '다운로드를 누른 뒤 브라우저의 다운로드 목록에서 확인할 수 있어요.';
    sentencePdfSaveDialog.showModal();
});

sentencePdfShare.addEventListener('click', async () => {
    const file = sentencePdfSession?.file;
    if (!file) return;
    try {
        await navigator.share({ files: [file] });
    } catch (error) {
        if (error.name !== 'AbortError' && sentencePdfSaveDialog.open && sentencePdfSession?.file === file) {
            sentencePdfSaveStatus.textContent = '공유 메뉴를 열지 못했어요. 다운로드를 눌러 저장해 주세요.';
        }
    }
});

document.getElementById('sentence-pdf-download').addEventListener('click', () => {
    const file = sentencePdfSession?.file;
    if (!file) return;
    downloadMissionFile({ file });
    sentencePdfSaveStatus.textContent = '다운로드를 요청했어요. 브라우저의 다운로드 목록에서 확인해 주세요.';
});

sentencePrintPreview.addEventListener('close', () => {
    if (sentencePrintPreview.open) return;
    if (sentencePdfSaveDialog.open) sentencePdfSaveDialog.close();
    const session = sentencePdfSession;
    sentencePdfSession = undefined;
    session?.controller.abort();
    sentencePrintScroll.replaceChildren();
    session?.focus?.focus({ preventScroll: true });
});

function nextJubHarvestMilestone(progress) {
    return (Math.floor(spentJubGrapes(progress) / grapesPerHarvest) + 1) * grapesPerHarvest;
}

async function harvestJubGrapes(milestone, restoreFocus) {
    if (jubHarvestPending || !progressReady || !currentUserUid) return;
    jubHarvestPending = true;
    renderJubRewards();
    const uid = currentUserUid;
    try {
        const result = await transactProgress(uid, data => {
            const progress = data.jubRewards || {};
            const available = availableJubGrapes(progress);
            if (milestone !== nextJubHarvestMilestone(progress) || available < grapesPerHarvest) {
                return { patch: null, value: { progress, harvested: false } };
            }
            const credit = {
                harvests: (progress.harvests || 0) + 1,
                bonusBunches: (progress.bonusBunches || 0) + bunchesPerHarvest - 1,
                spentGrapes: spentJubGrapes(progress) + grapesPerHarvest
            };
            return { patch: { jubRewards: credit }, value: { progress: { ...progress, ...credit }, harvested: true } };
        });
        if (uid !== currentUserUid) return;
        jubRewards = result.progress;
        if (result.harvested) {
            renderStackUpHome();
            showAppNotice(`포도 ${bunchesPerHarvest}송이를 수확했어요! 🍇 줍줍 · Deep Dive 통합 복습에 사용할 수 있어요.`);
        }
    } catch {
        showAppNotice('포도를 수확하지 못했어요. 다시 시도해 주세요.');
    } finally {
        jubHarvestPending = false;
        renderJubRewards();
        if(!jubCollection.hidden)deepRenderHome();
        if (restoreFocus && uid === currentUserUid && !jubCollection.hidden) {
            const marker = jubCollection.querySelector('.jub-harvest-marker:not(:disabled)');
            (marker || document.getElementById('jub-grape-slots')).focus({ preventScroll: true });
        }
    }
}

function jubPuzzleWord(word) {
    return word.toLowerCase().replace(/[’‘]/g, "'").replace(/[^\p{L}\p{N}']/gu, '');
}

function shuffleJubPuzzle(items) {
    const copy = [...items];
    for (let index = copy.length - 1; index > 0; index--) {
        const swap = Math.floor(Math.random() * (index + 1));
        [copy[index], copy[swap]] = [copy[swap], copy[index]];
    }
    return copy;
}

function roundJubPuzzleCards(cards, round) {
    // The same round can be revisited. Give each round its own stable sample
    // from the current collection, even if chapters are shown in another order.
    function score(card) {
        let hash = 2166136261;
        for (const char of `${round}:${card.ch}:${card.id ?? card.eng}`) {
            hash = Math.imul(hash ^ char.codePointAt(0), 16777619);
        }
        hash ^= hash >>> 16;
        hash = Math.imul(hash, 0x85ebca6b);
        return (hash ^ hash >>> 13) >>> 0;
    }
    return cards.map(card => ({ card, score: score(card) }))
        .sort((a, b) => a.score - b.score).slice(0, jubPuzzleSize).map(entry => entry.card);
}

function startJubPuzzle(position) {
    if (!jubQuizPositions.includes(position)) return;
    const eligible = jubPuzzleCandidates(savedJubs);
    const quiz = jubQuizForSlot(jubRewards, position);
    if (!quiz?.ready || !eligible.length || jubPuzzleDialog.open) return;
    const { reward } = quiz;
    jubPuzzle = { cards: roundJubPuzzleCards(eligible, reward), index: 0, reward };
    loadJubPuzzleQuestion();
    jubPuzzleDialog.showModal();
}

function loadJubPuzzleQuestion() {
    const card = jubPuzzle.cards[jubPuzzle.index];
    jubPuzzle.words = card.eng.trim().split(/\s+/);
    jubPuzzle.order = shuffleJubPuzzle(jubPuzzle.words.map((_, index) => index));
    if (jubPuzzle.order.every((value, index) => jubPuzzleWord(jubPuzzle.words[value]) === jubPuzzleWord(jubPuzzle.words[index]))) {
        const different = jubPuzzle.order.findIndex(value => jubPuzzleWord(jubPuzzle.words[value]) !== jubPuzzleWord(jubPuzzle.words[0]));
        [jubPuzzle.order[0], jubPuzzle.order[different]] = [jubPuzzle.order[different], jubPuzzle.order[0]];
    }
    jubPuzzle.selected = [];
    jubPuzzle.solved = false;
    document.getElementById('jub-puzzle-progress').textContent = `${jubPuzzle.index + 1} / ${jubPuzzle.cards.length}`;
    document.getElementById('jub-puzzle-prompt').textContent = card.kor;
    document.getElementById('jub-puzzle-feedback').textContent = '';
    document.getElementById('jub-puzzle-next').hidden = true;
    document.getElementById('jub-puzzle-check').hidden = false;
    renderJubPuzzleChoices();
}

function renderJubPuzzleChoices() {
    const { words, order, selected, solved } = jubPuzzle;
    const answer = document.getElementById('jub-puzzle-answer');
    const choices = document.getElementById('jub-puzzle-words');
    function wordButton(index, chosen) {
        const button = missionButton(words[index], 'study-action', () => {
            if (chosen) selected.splice(selected.indexOf(index), 1);
            else selected.push(index);
            document.getElementById('jub-puzzle-feedback').textContent = '';
            renderJubPuzzleChoices();
            (chosen ? choices : answer).querySelector(`[data-word-index="${index}"]`)?.focus();
        });
        button.dataset.wordIndex = index;
        button.classList.add('jub-word-tile');
        button.disabled = solved;
        return button;
    }
    answer.replaceChildren(...selected.map(index => wordButton(index, true)));
    choices.replaceChildren(...order.filter(index => !selected.includes(index)).map(index => wordButton(index, false)));
    document.getElementById('jub-puzzle-check').disabled = selected.length !== words.length;
}

let puzzleDrag = null;
let suppressPuzzleClick = false;

jubPuzzleDialog.addEventListener('pointerdown', event => {
    suppressPuzzleClick = false;
    const tile = event.target.closest('.jub-word-tile');
    if (!tile || !event.isPrimary || event.button !== 0 || jubPuzzle?.solved) return;
    puzzleDrag = { tile, id: event.pointerId, x: event.clientX, y: event.clientY };
});

jubPuzzleDialog.addEventListener('pointermove', event => {
    const drag = puzzleDrag;
    if (!drag || drag.id !== event.pointerId) return;
    if (!drag.active) {
        if (Math.hypot(event.clientX - drag.x, event.clientY - drag.y) < 7) return;
        drag.active = true;
        suppressPuzzleClick = true;
        jubPuzzleDialog.setPointerCapture(event.pointerId);
        drag.tile.classList.add('is-dragging');
    }
    const target = puzzleDropTarget(event);
    jubPuzzleDialog.querySelector('.jub-drop-target')?.classList.remove('jub-drop-target');
    (target?.anchor || target?.zone)?.classList.add('jub-drop-target');
});

function puzzleDropTarget(event) {
    const element = document.elementFromPoint(event.clientX, event.clientY);
    const zone = element?.closest('#jub-puzzle-answer, #jub-puzzle-words');
    if (!zone) return null;
    return { zone, anchor: element.closest('.jub-word-tile') };
}

function finishPuzzleDrag(event, drop) {
    const drag = puzzleDrag;
    if (!drag || drag.id !== event.pointerId) return;
    puzzleDrag = null;
    if (!drag.active) return;
    drag.tile.classList.remove('is-dragging');
    jubPuzzleDialog.querySelector('.jub-drop-target')?.classList.remove('jub-drop-target');
    if (!drop || !jubPuzzle || jubPuzzle.solved) return;
    const target = puzzleDropTarget(event);
    if (!target || target.anchor === drag.tile) return;
    const moved = Number(drag.tile.dataset.wordIndex);
    const selected = jubPuzzle.selected.filter(index => index !== moved);
    if (target.zone.id === 'jub-puzzle-answer') {
        const anchor = target.anchor && Number(target.anchor.dataset.wordIndex);
        const index = selected.indexOf(anchor);
        const box = target.anchor?.getBoundingClientRect();
        const after = box && event.clientX >= box.left + box.width / 2;
        selected.splice(index < 0 ? selected.length : index + Number(after), 0, moved);
    }
    jubPuzzle.selected = selected;
    document.getElementById('jub-puzzle-feedback').textContent = '';
    renderJubPuzzleChoices();
}

jubPuzzleDialog.addEventListener('pointerup', event => finishPuzzleDrag(event, true));
jubPuzzleDialog.addEventListener('pointercancel', event => finishPuzzleDrag(event, false));
jubPuzzleDialog.addEventListener('lostpointercapture', event => {
    if (event.target === jubPuzzleDialog) finishPuzzleDrag(event, false);
});
jubPuzzleDialog.addEventListener('click', event => {
    if (!suppressPuzzleClick || event.detail === 0) return;
    suppressPuzzleClick = false;
    event.preventDefault();
    event.stopPropagation();
}, true);

function checkJubPuzzle() {
    if (!jubPuzzle || jubPuzzle.selected.length !== jubPuzzle.words.length) return;
    const { words, selected } = jubPuzzle;
    const correct = selected.every((wordIndex, index) => jubPuzzleWord(words[wordIndex]) === jubPuzzleWord(words[index]));
    document.getElementById('jub-puzzle-feedback').textContent = correct ? '정답이에요!' : '단어 순서를 다시 살펴보세요.';
    if (!correct) return;
    jubPuzzle.solved = true;
    renderJubPuzzleChoices();
    document.getElementById('jub-puzzle-check').hidden = true;
    const next = document.getElementById('jub-puzzle-next');
    next.textContent = jubPuzzle.index + 1 === jubPuzzle.cards.length ? '완료' : '다음 문장';
    next.hidden = false;
    next.focus();
}

async function nextJubPuzzle() {
    if (!jubPuzzle?.solved || jubPuzzle.saving) return;
    if (jubPuzzle.index + 1 < jubPuzzle.cards.length) {
        jubPuzzle.index++;
        loadJubPuzzleQuestion();
        document.querySelector('#jub-puzzle-words button')?.focus();
        return;
    }
    const puzzle = jubPuzzle;
    const button = document.getElementById('jub-puzzle-next');
    const uid = currentUserUid;
    puzzle.saving = true;
    button.disabled = true;
    try {
        const progress = await transactProgress(uid, data => {
            const rewards = data.jubRewards || {};
            if (rewards.completedQuizSlots?.[puzzle.reward] || earnedJubGrapes(rewards) < puzzle.reward) {
                return { value: rewards };
            }
            const patch = { completedQuizSlots: { [puzzle.reward]: true } };
            return { patch: { jubRewards: patch }, value: mergeMissionMaps(rewards, patch) };
        });
        if (uid !== currentUserUid) return;
        jubRewards = progress;
        if (jubPuzzle === puzzle) jubPuzzleDialog.close();
        renderJubRewards();
        showAppNotice('문장 배열 퀴즈를 완료했어요.');
    } catch {
        document.getElementById('jub-puzzle-feedback').textContent = '완료 기록을 저장하지 못했어요. 다시 눌러 주세요.';
    } finally {
        puzzle.saving = false;
        button.disabled = false;
    }
}

setInterval(() => {
    if (!jubCollection.hidden && jubRewardDisplayDay !== kstDay()) renderJubRewards();
}, 1000);

;
/* jub-editor.js */
const jubEditorDialog = document.getElementById('jub-edit-dialog');
const jubSaveChoice = document.getElementById('jub-save-choice');
const jubEditorForm = jubEditorDialog.querySelector('form');
const jubEnglish = jubEditorForm.elements.english;
const jubKorean = jubEditorForm.elements.korean;
const jubIpa = jubEditorForm.elements.ipa;
const jubIpaPreview = document.getElementById('jub-ipa-preview');
const jubGeneratedFields = document.getElementById('jub-generated-fields');
const jubStatus = document.getElementById('jub-edit-status');
const jubGenerate = document.getElementById('jub-generate');
const jubDictionaryDialog = document.getElementById('jub-dictionary-dialog');
const jubDictionaryQuery = document.getElementById('jub-dictionary-query');
const jubDictionaryStatus = document.getElementById('jub-dictionary-status');
const jubDictionaryResults = document.getElementById('jub-dictionary-results');
let jubDraft;
let jubDictionaryRequest;
let jubLookupRequest;

function normalizeDay60Jub(entry) {
    if (entry?.ch !== 'g60') return entry;
    const english = entry.eng?.replace('pet* your dog?', 'pet your dog?');
    const original = entry.originalEng?.replace('pet* your dog?', 'pet your dog?');
    return english === entry.eng && original === entry.originalEng ? entry :
        {...entry, ...(english && {eng: english}), ...(original && {originalEng: original})};
}

function jubsForOriginal(chapter, english) {
    return savedJubs.filter(jub => jub.ch === chapter && (jub.originalEng || jub.eng) === english);
}

function hasJubFromOriginal(chapter, english) {
    return jubsForOriginal(chapter, english).length > 0;
}

function openJubEditor(chapter, part, index, sourceButton) {
    const item = partItems(chapter, part)[index];
    if (!item || !progressReady || !currentUserUid || !sourceButton || sourceButton.disabled || jubSaveChoice.open) return;
    const original = sentenceText(item);
    if (!original) return;
    const uid = currentUserUid;
    const draft = { chapter, part, item, original, sourceButton };
    jubSaveChoice.returnValue = '';
    jubSaveChoice.addEventListener('close', async () => {
        if (uid !== currentUserUid || !progressReady) return;
        if (jubSaveChoice.returnValue === 'edit') {
            openJubDraft(draft);
        } else if (jubSaveChoice.returnValue === 'save') {
            const result = await saveJubEntry({ ...draft, quickAdd: true }, original, item.trans || '', item.ipa || '');
            if (result && uid === currentUserUid) {
                showAppNotice(result.earnedGrape ? '문장을 담았어요. 포도알 1개를 받았어요! 🍇' : '문장 그대로 줍줍했어요.');
            }
        }
    }, { once: true });
    jubSaveChoice.showModal();
}

function openQuizJubEditor(sourceButton) {
    const card = quizPool[currentQuizIndex];
    if (!card || card.foreign || activeCapture) return;
    if (isAutoQuizMode) {
        endAutoQuiz();
        stopAll();
        renderQuizCard();
        toggleQuizCardFields();
        sourceButton = document.querySelector('.quiz-basket');
    }
    if (card.type !== 'jubjub') {
        openJubEditor(card.wk, card.type, card.idx, sourceButton);
        return;
    }
    const existing = savedJubs.find(jub => jub.ch === card.wk && String(jub.id) === String(card.idx));
    const source = partItems(card.wk, card.sourcePart).find(item => sentenceText(item) === card.sourceOriginal);
    openJubDraft({
        chapter: card.wk, part: card.sourcePart, item: source,
        original: card.sourceOriginal, sourceButton, quizCard: card
    }, existing);
}

function collectionJubDraft(entry, sourceButton) {
    const chapter = entry.ch;
    const part = entry.baseType;
    const original = entry.originalEng || entry.eng;
    const item = partItems(chapter, part).find(card => sentenceText(card) === original);
    return { chapter, part, original, item, sourceButton };
}

function openJubDraft(draft, existing) {
    if (!progressReady || !currentUserUid || !draft.original) return;
    jubDraft = draft;
    jubEditorDialog.querySelector('details').open = false;
    fillJubDraft(draft, existing);
    renderJubHistory(draft);
    jubEditorDialog.showModal();
}

function fillJubDraft(draft, existing) {
    draft.generation?.abort();
    draft.generation = null;
    draft.editing = existing || null;
    jubEnglish.value = existing?.eng || draft.original;
    resetJubGeneratedFields(draft);
    jubStatus.textContent = '';
    jubGenerate.disabled = false;
    document.getElementById('jub-edit-title').textContent = existing ? '🧺 줍줍 문장 수정' : '문장 변형하기';
    jubEditorForm.querySelector('[type="submit"]').textContent = existing ? '수정 완료' : '추가';
}

function resetJubGeneratedFields(draft) {
    draft.generatedEnglish = null;
    jubGeneratedFields.hidden = true;
    jubIpaPreview.hidden = true;
    for (const field of [jubKorean, jubIpa]) {
        field.value = '';
        field.disabled = true;
    }
}

function openJubDictionary() {
    jubLookupRequest?.abort();
    jubDictionaryQuery.value = jubEnglish.value.slice(jubEnglish.selectionStart, jubEnglish.selectionEnd).trim().slice(0, 80);
    jubDictionaryStatus.textContent = '';
    jubDictionaryResults.hidden = true;
    jubDictionaryDialog.showModal();
    jubDictionaryQuery.select();
}

jubDictionaryDialog.addEventListener('close', () => {
    if (!jubDictionaryDialog.open) jubLookupRequest?.abort();
});

const jubDictionaryParts = new Map([
    ['자', '자동사', 'vi.', 'Intransitive verb', 'intransitive'],
    ['타', '타동사', 'vt.', 'Transitive verb', 'transitive'],
    ['동', '동사', 'v.', 'Verb', 'verb'],
    ['명', '명사', 'n.', 'Noun', '고유명사', '고유_명사', '의존명사', '의존_명사', 'noun', 'proper_noun'],
    ['형', '형용사', 'adj.', 'Adjective', 'adjective'],
    ['부', '부사', 'adv.', 'Adverb', 'adverb'],
    ['대', '대명사', 'pron.', 'Pronoun', 'pronoun'],
    ['한', '한정사', 'det.', 'Determiner', '관형사', 'determiner'],
    ['감', '감탄사', 'interj.', 'Interjection', 'interjection'],
    ['전', '전치사', 'prep.', 'Preposition', 'preposition'],
    ['후', '후치사', 'postp.', 'Postposition', 'postposition'],
    ['접', '접속사', 'conj.', 'Conjunction', 'conjunction'],
    ['조', '조사', 'part.', 'Particle', 'particle'],
    ['수', '수사', 'num.', 'Numeral', 'numeral', 'classifier', 'counter'],
    ['약', '약어', 'abbr.', 'Abbreviation', 'abbreviation'],
    ['표현', '표현', 'phr.', 'Phrase', '합성어', '관용구', '숙어', '속담', 'phrase', 'proverb', 'idiom'],
    ['접사', '접사', 'aff.', 'Affix', '접두사', '접미사', 'prefix', 'suffix', 'affix']
].flatMap(([short, label, englishShort, englishLabel, ...aliases]) => {
    const part = { short, label, englishShort, englishLabel };
    return [label, ...aliases].map(alias => [alias, part]);
}));

function jubDictionaryDefinitions(html, language, edition) {
    const template = document.createElement('template');
    template.innerHTML = html;
    const languageMarker = template.content.getElementById(language);
    const heading = languageMarker?.closest('h2');
    if (!heading) return [];

    const definitions = new Map();
    let partOfSpeech;
    let definitionHeadingLevel = 0;
    for (let block = (heading.closest('.mw-heading') || heading).nextElementSibling; block; block = block.nextElementSibling) {
        const title = block.matches('h2,h3,h4,h5,h6') ? block
            : block.matches('.mw-heading') ? block.querySelector('h2,h3,h4,h5,h6') : null;
        if (title?.tagName === 'H2') break;
        if (title) {
            const level = Number(title.tagName[1]);
            const id = title.id || title.querySelector('.mw-headline')?.id || '';
            const part = jubDictionaryParts.get(id.replace(/_\d+$/, '').toLowerCase());
            if (part) {
                definitionHeadingLevel = level;
                partOfSpeech = part;
            } else if (edition !== 'ko' || level <= definitionHeadingLevel) {
                definitionHeadingLevel = 0;
                partOfSpeech = undefined;
            }
        }
        if (!partOfSpeech || !block.matches('ol')) continue;
        for (const item of block.children) {
            if (!item.matches('li')) continue;
            const definition = item.cloneNode(true);
            definition.querySelectorAll('dl, ul, ol, style, script, sup.reference').forEach(child => child.remove());
            const senseParts = new Set();
            let text = definition.textContent.replace(/\s+/g, ' ').trim().replace(/^\(([^)]+)\)\s*/, (prefix, labels) => {
                const remaining = labels.split(/[,·]/).map(label => label.trim()).filter(label => {
                    const part = jubDictionaryParts.get(label.toLowerCase());
                    if (part?.short !== '자' && part?.short !== '타') return true;
                    senseParts.add(part);
                    return false;
                });
                if (!senseParts.size) return prefix;
                return remaining.length ? '(' + remaining.join(', ') + ') ' : '';
            });
            const parts = senseParts.size ? [...senseParts] : [partOfSpeech];
            if (edition === 'en' && language === 'Korean') {
                // Korean headwords use short English equivalents in the popup.
                if (parts.some(part => ['동', '자', '타'].includes(part.short))) {
                    text = text.replace(/^((?:\([^()]+\)\s+)*)to\s+(?=[a-z])/i, '$1');
                } else if (partOfSpeech.short === '형') {
                    text = text.replace(/^\(to be\)\s+/i, '');
                }
            }
            const key = parts.map(part => part.short).join(',') + ':' + text;
            if (text) definitions.set(key, { text, parts });
            if (definitions.size === 8) return [...definitions.values()];
        }
    }
    return [...definitions.values()];
}

async function fetchJubDictionary(term, language, edition, signal) {
    const params = new URLSearchParams({
        action: 'parse', prop: 'text', format: 'json', formatversion: '2',
        origin: '*', redirects: '1', disableeditsection: '1', page: term
    });
    const response = await fetch(`https://${edition}.wiktionary.org/w/api.php?` + params, {
        signal, credentials: 'omit', referrerPolicy: 'no-referrer'
    });
    if (!response.ok) throw new Error('Dictionary request failed');
    const data = await response.json();
    if (data.error?.code === 'missingtitle' || data.error?.code === 'invalidtitle') return null;
    if (!data.parse?.text) throw new Error('Dictionary entry unavailable');
    const definitions = jubDictionaryDefinitions(data.parse.text, language, edition);
    return definitions.length ? {
        url: `https://${edition}.wiktionary.org/wiki/` + encodeURIComponent(data.parse.title || term),
        definitions
    } : null;
}

async function searchJubDictionary(event) {
    event.preventDefault();
    jubLookupRequest?.abort();
    jubLookupRequest = null;
    jubDictionaryResults.hidden = true;
    const term = jubDictionaryQuery.value.trim().normalize('NFC');
    if (!term) {
        jubDictionaryStatus.textContent = '검색할 단어를 입력해 주세요.';
        jubDictionaryQuery.focus();
        return;
    }
    const request = new AbortController();
    jubLookupRequest = request;
    jubDictionaryStatus.textContent = '검색 중…';
    const timeout = setTimeout(() => request.abort(), 10000);

    const koreanTerm = /\p{Script=Hangul}/u.test(term);
    const koreanStem = /^([가-힣]+?)(?:한|하는|합니다|해요|해서|했다|했어요|했던)$/.exec(term)?.[1];
    const fallback = koreanStem && koreanStem + '하다';
    const editions = [
        { code: 'ko', language: koreanTerm ? '한국어' : '영어' },
        { code: 'en', language: koreanTerm ? 'Korean' : 'English' }
    ];
    const lookUp = word => Promise.allSettled(editions.map(async ({ code, language }) => {
        const entry = await fetchJubDictionary(word, language, code, request.signal);
        if (entry || koreanTerm || word.toLowerCase() === word) return entry;
        return fetchJubDictionary(word.toLowerCase(), language, code, request.signal);
    }));
    let results = await lookUp(term);
    let matchedTerm = term;
    if (!request.signal.aborted && fallback && fallback !== term &&
        !results.some(result => result.status === 'fulfilled' && result.value)) {
        const fallbackResults = await lookUp(fallback);
        if (fallbackResults.some(result => result.status === 'fulfilled' && result.value)) {
            results = fallbackResults;
            matchedTerm = fallback;
        }
    }
    clearTimeout(timeout);
    if (request !== jubLookupRequest || !jubDictionaryDialog.open) return;
    jubLookupRequest = null;
    document.getElementById('jub-dictionary-result-title').textContent = term + '의 검색결과';
    results.forEach((result, index) => {
        const { code } = editions[index];
        const section = document.getElementById('jub-dictionary-' + code);
        const entry = result.status === 'fulfilled' ? result.value : null;
        section.querySelector('ol').replaceChildren(
            ...(entry?.definitions || []).map(({ text, parts }) => {
                const row = element('li');
                for (const part of parts) {
                    const short = code === 'en' ? part.englishShort : part.short;
                    const label = code === 'en' ? part.englishLabel : part.label;
                    const badge = element('span', 'jub-dictionary-badge', short);
                    badge.lang = code;
                    badge.title = label;
                    badge.setAttribute('role', 'img');
                    badge.setAttribute('aria-label', label);
                    row.append(badge);
                }
                row.append(document.createTextNode(text));
                return row;
            })
        );
        section.querySelector('.jub-dictionary-entry-status').textContent = entry ? ''
            : result.status === 'rejected' ? '사전 결과를 불러오지 못했어요.' : '이 사전에 등록된 뜻을 찾지 못했어요.';
        const link = section.querySelector('.jub-dictionary-source-link');
        link.hidden = !entry;
        if (entry) link.href = entry.url;
    });
    jubDictionaryStatus.textContent = matchedTerm !== term ? '사전 기본형 ‘' + matchedTerm + '’의 뜻이에요.' : '';
    jubDictionaryResults.hidden = false;
}

function jubIconButton(label, action) {
    const deleting = label === '삭제';
    const button = missionButton('', 'jub-icon-action' + (deleting ? ' delete' : ''), action);
    button.title = label;
    button.setAttribute('aria-label', label);
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', deleting
        ? 'M9 3h6l1 2h4v2H4V5h4l1-2ZM6 9h12v10a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V9Zm3 2v7h2v-7H9Zm4 0v7h2v-7h-2Z'
        : 'M14 5l5 5L9 20l-6 1 1-6L14 5Zm1.4-1.4 1.4-1.4a2 2 0 0 1 2.8 0l2.2 2.2a2 2 0 0 1 0 2.8l-1.4 1.4-5-5Z');
    svg.append(path);
    button.append(svg);
    return button;
}

function renderJubHistory(draft) {
    const history = document.getElementById('jub-edit-existing');
    const list = history.querySelector('ul');
    const scrollTop = list.scrollTop;
    // Entries without a saved date keep their reverse insertion order.
    const rows = jubsForOriginal(draft.chapter, draft.original).reverse().sort((a, b) =>
        (Date.parse(b.createdAt) || 0) - (Date.parse(a.createdAt) || 0));
    list.replaceChildren(...rows.map(jub => {
        const row = element('li');
        const actions = element('div', 'jub-history-actions');
        actions.append(
            jubIconButton('수정', () => {
                if (draft.mutating) return;
                fillJubDraft(draft, jub);
                jubEnglish.focus();
            }),
            jubIconButton('삭제', () => deleteJubEntry(jub))
        );
        row.append(element('strong', '', jub.eng), element('span', '', jub.kor), actions);
        return row;
    }));
    history.hidden = rows.length === 0;
    list.scrollTop = scrollTop;
}

jubEnglish.addEventListener('input', () => {
    if (!jubDraft) return;
    jubDraft.generation?.abort();
    jubDraft.generation = null;
    jubGenerate.disabled = false;
    resetJubGeneratedFields(jubDraft);
    jubStatus.textContent = '';
});

jubIpa.addEventListener('input', () => { jubIpaPreview.hidden = true; });

jubEditorDialog.addEventListener('close', () => {
    if (jubEditorDialog.open) return;
    const draft = jubDraft;
    draft?.generation?.abort();
    jubDraft = null;
    if (draft?.refreshQuizCard && quizPool[currentQuizIndex] === draft.quizCard &&
        quizPlayArea.style.display === 'block') {
        const revealed = document.getElementById('quiz-card-element')?.dataset.step === 'english';
        renderQuizCard();
        if (revealed) toggleQuizCardFields();
        document.querySelector('.quiz-basket')?.focus();
    }
});

async function translateJubEnglish(english, signal) {
    if (new TextEncoder().encode(english).length > 500) throw new Error('영어 문장이 너무 길어요.');
    const query = new URLSearchParams({ q: english, langpair: 'en|ko' });
    const response = await fetch('https://api.mymemory.translated.net/get?' + query, { signal });
    if (!response.ok) throw new Error('해석을 가져오지 못했어요.');
    const data = await response.json();
    const translated = data.responseData?.translatedText?.trim();
    if (Number(data.responseStatus) >= 400 || !translated || /MYMEMORY WARNING/i.test(translated)) {
        throw new Error('해석을 가져오지 못했어요.');
    }
    return translated;
}

function loadJubDictionary() {
    if (!jubDictionaryRequest) {
        jubDictionaryRequest = new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = 'ipa-dictionary.js';
            script.onload = () => typeof STACKUP_CMU_DICTIONARY !== 'undefined'
                ? resolve(STACKUP_CMU_DICTIONARY) : reject(new Error('발음 사전을 열지 못했어요.'));
            script.onerror = () => {
                script.remove();
                reject(new Error('발음 사전을 열지 못했어요.'));
            };
            document.head.append(script);
        }).catch(error => {
            jubDictionaryRequest = null;
            throw error;
        });
    }
    return jubDictionaryRequest;
}

const jubIpaSounds = {
    AA: 'ɑ:', AE: 'æ', AH: 'ʌ', AO: 'ɑ:', AW: 'aʊ', AY: 'aɪ', EH: 'e',
    EY: 'eɪ', IH: 'ɪ', IY: 'i:', OW: 'oʊ', OY: 'ɔɪ', UH: 'ʊ', UW: 'u:',
    B: 'b', CH: 'tʃ', D: 'd', DH: 'ð', F: 'f', G: 'ɡ', HH: 'h', JH: 'dʒ',
    K: 'k', L: 'l', M: 'm', N: 'n', NG: 'ŋ', P: 'p', R: 'r', S: 's',
    SH: 'ʃ', T: 't', TH: 'θ', V: 'v', W: 'w', Y: 'j', Z: 'z', ZH: 'ʒ'
};
// Keep the project's agreed stress for words with a different CMUdict entry.
const jubPronunciationOverrides = new Map([['underpaid', 'AH2 N D ER0 P EY1 D']]);
const jubRColored = { AA: 'ɑ:r', AO: 'ɔ:r', EH: 'er', IH: 'ɪr' };

// CMUdict supplies vowel stress, but no syllable boundaries. Use English onset
// clusters to place each mark at the start of its syllable.
const jubOnsetClusters = new Set([
    'P L', 'P R', 'B L', 'B R', 'T R', 'D R', 'K L', 'K R', 'G L', 'G R',
    'F L', 'F R', 'TH R', 'SH R', 'S P', 'S T', 'S K', 'S L', 'S M', 'S N',
    'S W', 'T W', 'D W', 'K W', 'G W', 'S P L', 'S P R', 'S T R', 'S K R', 'S K W'
]);

function renderJubWordIpa(pronunciation) {
    const sounds = pronunciation.split(' ');
    const nuclei = sounds.flatMap((sound, index) => /[012]$/.test(sound) ? [index] : []);
    const marks = new Map();
    if (nuclei.length > 1) nuclei.forEach((nucleus, index) => {
        const strength = sounds[nucleus].at(-1);
        if (strength === '0') return;
        let onset = 0;
        if (index) {
            const previousNucleus = nuclei[index - 1];
            const previousBase = sounds[previousNucleus].slice(0, -1);
            const first = previousNucleus + (sounds[previousNucleus + 1] === 'R' && jubRColored[previousBase] ? 2 : 1);
            onset = nucleus;
            for (let start = first; start < nucleus; start++) {
                const cluster = sounds.slice(start, nucleus);
                const singleOnset = cluster.length === 1 && cluster[0] !== 'NG';
                const yOnset = cluster.length === 2 && cluster[1] === 'Y' && cluster[0] !== 'NG';
                if (singleOnset || yOnset || jubOnsetClusters.has(cluster.join(' '))) {
                    onset = start;
                    break;
                }
            }
        }
        marks.set(onset, strength === '1' ? 'ˈ' : 'ˌ');
    });

    let result = '';
    for (let index = 0; index < sounds.length; index++) {
        const sound = sounds[index];
        const base = sound.replace(/[012]$/, '');
        result += marks.get(index) || '';
        if (sounds[index + 1] === 'R' && jubRColored[base]) {
            result += jubRColored[base];
            index++;
        } else if (base === 'ER') {
            result += sound === 'ER0' ? 'ər' : 'ɜ:r';
        } else {
            result += sound === 'AH0' ? 'ə' : jubIpaSounds[base];
        }
    }
    return result;
}

const jubWeakModals = { can: 'kən', could: 'kəd', should: 'ʃəd', would: 'wəd' };
const jubInvertedSubjects = new Set(['i', 'you', 'he', 'she', 'it', 'we', 'they', 'there']);
const jubQuestionWords = new Set(['what', 'where', 'when', 'why', 'how', 'who', 'which']);
const jubPreVerbAdverbs = new Set(['also', 'always', 'ever', 'even', 'just', 'never', 'only', 'really', 'still', 'too', 'usually']);
const jubObjectIntroducers = new Set(['a', 'an', 'the', 'this', 'that', 'these', 'those', 'my', 'your', 'his', 'her', 'our', 'their']);

function jubWeakAuxiliary(english, tokens, words, index) {
    const word = words[index];
    if (word !== 'do' && !Object.hasOwn(jubWeakModals, word)) return '';

    const token = tokens[index][0];
    if (/[a-z]/.test(english) && token === token.toUpperCase()) return '';

    function follows(previous) {
        const next = tokens[previous + 1];
        if (!next) return false;
        const gap = english.slice(tokens[previous].index + tokens[previous][0].length, next.index);
        return /^\s+$/.test(gap);
    }

    if (!follows(index)) return '';
    let complement = index + 1;
    if (word === 'do') {
        const questionStart = index === 0 || !follows(index - 1) || jubQuestionWords.has(words[index - 1]);
        if (!questionStart || !jubInvertedSubjects.has(words[complement]) || !follows(complement)) return '';
        complement++;
    } else if (jubInvertedSubjects.has(words[complement])) {
        if (!follows(complement)) return '';
        complement++;
    }
    while (jubPreVerbAdverbs.has(words[complement]) && follows(complement)) complement++;

    const mainVerb = words[complement];
    if (!mainVerb || mainVerb === 'not' || jubPreVerbAdverbs.has(mainVerb) || jubObjectIntroducers.has(mainVerb)) return '';
    return word === 'do' ? 'də' : jubWeakModals[word];
}

async function makeJubIpa(english) {
    const tokens = [...english.matchAll(/[\p{L}\p{M}\p{N}]+(?:['’][\p{L}\p{M}\p{N}]+)*|[\p{S}\u200d\ufe0f]+/gu)];
    const words = tokens.map(token => token[0].toLowerCase().replaceAll('’', "'"));
    const dictionary = words.some(word => /[a-z]/.test(word)) ? await loadJubDictionary() : {};
    const parts = tokens.map(([text], index) => {
        const word = words[index];
        const pronunciation = jubPronunciationOverrides.get(word) ||
            (Object.hasOwn(dictionary, word) ? dictionary[word] : '');
        return pronunciation
            ? { text: jubWeakAuxiliary(english, tokens, words, index) || renderJubWordIpa(pronunciation), unresolved: false }
            : { text, unresolved: true };
    });
    if (!parts.length && english.trim()) parts.push({ text: english.trim(), unresolved: true });
    return parts;
}

async function generateJubEditorDetails() {
    const draft = jubDraft;
    const english = jubEnglish.value.trim();
    if (!draft || draft.mutating || !english || jubGenerate.disabled) {
        if (!english) jubEnglish.reportValidity();
        return;
    }

    const generation = new AbortController();
    draft.generation = generation;
    jubGenerate.disabled = true;
    jubStatus.textContent = '생성 중…';
    const timer = setTimeout(() => generation.abort(), 10000);
    const [translation, pronunciation] = await Promise.allSettled([
        translateJubEnglish(english, generation.signal), makeJubIpa(english)
    ]);
    clearTimeout(timer);
    if (!jubEditorDialog.open || jubDraft !== draft || draft.generation !== generation) return;

    const translated = translation.status === 'fulfilled' ? translation.value : '';
    const parts = pronunciation.status === 'fulfilled' ? pronunciation.value : [];
    const ipa = parts.length ? '/' + parts.map(part => part.text).join(' ') + '/' : '';
    const hasUnresolved = parts.some(part => part.unresolved);
    const saved = draft.editing?.eng.trim() === english ? draft.editing : null;
    jubKorean.value = translated || jubKorean.value || saved?.kor || '';
    jubIpa.value = ipa || jubIpa.value || saved?.ipa || '';
    jubIpaPreview.hidden = !hasUnresolved;
    jubIpaPreview.replaceChildren();
    if (hasUnresolved) {
        jubIpaPreview.append('/');
        parts.forEach(({ text, unresolved }, index) => {
            if (index) jubIpaPreview.append(' ');
            jubIpaPreview.append(unresolved ? element('span', 'jub-ipa-unresolved', text) : text);
        });
        jubIpaPreview.append('/');
    }
    draft.generatedEnglish = english;
    jubGeneratedFields.hidden = false;
    jubKorean.disabled = false;
    jubIpa.disabled = false;
    jubStatus.textContent = [
        jubKorean.value ? '' : '해석을 가져오지 못했어요. 직접 입력해 주세요.',
        hasUnresolved ? '색으로 표시된 단어는 사전에서 찾지 못해 입력한 그대로 남겼어요.'
            : jubIpa.value ? '' : '사전에서 확인하지 못한 발음기호는 직접 입력할 수 있어요.'
    ].filter(Boolean).join(' ');
    jubGenerate.disabled = false;
}

async function mutateJubHistory(draft, transform) {
    const uid = currentUserUid;
    if (!draft || !progressReady || !uid || draft.mutating) return null;
    const usesEditor = !draft.collectionAction && !draft.quickAdd;
    if (usesEditor && jubGenerate.disabled) return null;
    draft.mutating = true;
    const submit = usesEditor ? jubEditorForm.querySelector('[type="submit"]') : draft.sourceButton;
    submit.disabled = true;
    try {
        const addedDay = kstDay();
        const result = await transactProgress(uid, data => {
            const jubs = Array.isArray(data.jubs) ? data.jubs : [];
            const updated = transform(jubs.map(normalizeDay60Jub));
            if (updated.error) return { patch: null, value: updated };
            const previous = data.jubRewards || {};
            const rewards = updated.added ? applyJubAddition(previous, addedDay, updated.added.eng) : previous;
            return {
                patch: rewards === previous ? { jubs: updated.jubs } : { jubs: updated.jubs, jubRewards: rewards },
                value: { ...updated, previousRewards: previous, rewards, earnedGrape: (previous.days?.[addedDay]?.length || 0) < 3 && rewards.days?.[addedDay]?.length === 3 }
            };
        });
        if (uid !== currentUserUid) return null;
        if (result.error) {
            if (!usesEditor) showAppNotice(result.error);
            else if (jubDraft === draft) jubStatus.textContent = result.error;
            return null;
        }
        savedJubs = result.jubs;
        jubRewards = result.rewards;
        flagJubHarvestInvite(result.previousRewards, result.rewards);
        renderJubCollection();
        const count = jubsForOriginal(draft.chapter, draft.original).length;
        draft.sourceButton.classList.toggle('active', Boolean(count));
        if (draft.sourceButton.matches('.quiz-basket')) draft.sourceButton.querySelector('span').textContent = count;
        if (draft.quizCard) {
            const refreshed = makeJubCards([draft.chapter]).find(card => String(card.idx) === String(draft.quizCard.idx));
            if (refreshed) {
                Object.assign(draft.quizCard, refreshed);
                draft.refreshQuizCard = true;
            }
        }
        updateMyPageStatisticsUI();
        if (jubDraft === draft && jubEditorDialog.open) renderJubHistory(draft);
        return result;
    } catch {
        if (draft.collectionAction) showAppNotice('삭제하지 못했어요. 다시 시도해 주세요.');
        else if (draft.quickAdd) showAppNotice('저장하지 못했어요. 다시 시도해 주세요.');
        else if (jubDraft === draft) jubStatus.textContent = '저장하지 못했어요. 다시 시도해 주세요.';
        return null;
    } finally {
        draft.mutating = false;
        submit.disabled = false;
    }
}

async function saveJubEditor(event) {
    event.preventDefault();
    const draft = jubDraft;
    if (!draft || draft.mutating || jubGenerate.disabled) return;

    const english = jubEnglish.value.trim();
    if ((!draft.editing || isVariantJub(draft.editing)) &&
        !isVariantJub({ originalEng: draft.original, eng: english })) {
        jubStatus.textContent = '원문과 다르게 영어 문장을 바꿔 주세요.';
        jubEnglish.focus();
        return;
    }
    if (draft.generatedEnglish !== english) {
        jubStatus.textContent = '해석/발음기호 자동 생성 버튼을 먼저 눌러 주세요.';
        jubGenerate.focus();
        return;
    }
    const korean = jubKorean.value.trim();
    if (!english || !korean) {
        jubStatus.textContent = '영어 문장과 한글 뜻을 입력해 주세요.';
        return;
    }
    const result = await saveJubEntry(draft, english, korean, jubIpa.value.trim());
    if (!result || jubDraft !== draft || !jubEditorDialog.open) return;
    if (draft.editing) {
        fillJubDraft(draft, result.entry);
        jubStatus.textContent = '수정했어요.';
    } else {
        fillJubDraft(draft);
        const list = document.querySelector('#jub-edit-existing ul');
        list.scrollTop = 0;
        list.firstElementChild?.scrollIntoView({ block: 'nearest' });
        jubStatus.textContent = result.earnedGrape ? '추가했어요. 포도알 1개를 받았어요! 🍇' : '추가했어요.';
    }
}

async function saveJubEntry(draft, english, korean, ipa) {
    const { chapter, part, item, original, editing } = draft;
    const originalAudio = english === original && item ? studyCatalog[chapter]?.[part]?.audio : '';
    const keepAudio = Boolean(editing && english === editing.eng && editing.audio);
    const entry = {
        id: editing?.id ?? (crypto.randomUUID?.() || Date.now() + '-' + Math.random().toString(36).slice(2)),
        ch: chapter, baseType: part || '', section: PART_LABELS[part] || editing?.section || '',
        eng: english, kor: korean, ipa, originalEng: original,
        audio: keepAudio ? editing.audio : originalAudio || '',
        ...(!editing ? { createdAt: new Date().toISOString(), jubReviewDay: kstDay() } : {}),
        start: (keepAudio ? editing.start : originalAudio ? item.start : 0) || 0,
        end: (keepAudio ? editing.end : originalAudio ? item.end : 0) || 0
    };

    const result = await mutateJubHistory(draft, jubs => {
        const index = editing ? jubs.findIndex(jub => jub.ch === chapter && String(jub.id) === String(editing.id)) : -1;
        if (editing && index === -1) return { error: '이미 삭제된 문장이에요.' };
        const duplicate = jubs.some((jub, i) => i !== index && jub.ch === chapter &&
            (jub.originalEng || jub.eng) === original && jub.eng === english);
        if (duplicate) return { error: '이미 장바구니에 담아둔 문장이에요.' };
        const next = [...jubs];
        if (editing) next[index] = { ...jubs[index], ...entry };
        else next.push(entry);
        return { jubs: next, added: editing ? null : entry };
    });
    return result ? { ...result, entry } : null;
}

async function deleteJubEntry(entry, draft = jubDraft) {
    if (!draft || draft.mutating || (!draft.collectionAction && jubGenerate.disabled) ||
        !confirm('이 줍줍 문장을 삭제할까요?')) return;
    const result = await mutateJubHistory(draft, jubs => ({
        jubs: jubs.filter(jub => jub.ch !== entry.ch || String(jub.id) !== String(entry.id))
    }));
    if (!result) return;
    if (draft.collectionAction) { showAppNotice('삭제했어요.'); return; }
    if (jubDraft !== draft || !jubEditorDialog.open) return;
    if (draft.editing && String(draft.editing.id) === String(entry.id)) fillJubDraft(draft);
    jubStatus.textContent = '삭제했어요.';
}

;
/* mypage-settings.js */
const myPageSettingsDialog = document.getElementById('mypage-settings');
const progressResetDialog = document.getElementById('progress-reset-dialog');
const passwordDialog = document.getElementById('password-dialog');
let firstPasswordChange = false;

function setFirstPasswordChange(required) {
    firstPasswordChange = required;
    document.getElementById('password-title').textContent = required ? '첫 로그인 · 임시 비밀번호 변경' : '비밀번호 변경';
    document.getElementById('first-password-note').hidden = !required;
    document.getElementById('password-back').hidden = required;
    if (required && !passwordDialog.open) passwordDialog.showModal();
}

const reviewSettingsDialog = document.getElementById('review-settings-dialog');

function backToMyPageSettings(dialog) {
    const busy = dialog.querySelector('[type=submit]').disabled;
    if (busy) return;
    dialog.close();
    myPageSettingsDialog.showModal();
}

function openMyPageSetting(setting) {
    myPageSettingsDialog.close();
    if (setting === 'review') {
        openReviewSettings();
        return;
    }
    const dialog = setting === 'reset' ? progressResetDialog : passwordDialog;
    dialog.showModal();
}

for (const dialog of [progressResetDialog, passwordDialog]) {
    dialog.addEventListener('close', () => {
        dialog.querySelector('form').reset();
        dialog.querySelector('[role=alert]').textContent = '';
    });
}
for (const dialog of [reviewSettingsDialog, progressResetDialog, passwordDialog]) {
    dialog.addEventListener('cancel', event => {
        event.preventDefault();
        if (dialog !== passwordDialog || !firstPasswordChange) backToMyPageSettings(dialog);
    });
}

function setSettingsFormBusy(form, busy) {
    for (const control of form.elements) control.disabled = busy;
}

function isVariantJub(entry) {
    return Boolean(entry?.originalEng && entry.eng &&
        normalizeExpressionSearch(entry.originalEng) !== normalizeExpressionSearch(entry.eng));
}

function beginnerJubChapter(entry) {
    if (!beginnerCourse || !/^\d{2}$/.test(entry.ch || '')) return entry.ch;
    const text = (entry.originalEng || entry.eng || '').trim();
    const prefix = 'e' + entry.ch + '-';
    const matches = Object.keys(studyCatalog).filter(key => key.startsWith(prefix) &&
        partItems(key, 'mystory').some(card => card.courseId === entry.id || sentenceText(card).trim() === text));
    return matches.length === 1 ? matches[0] : entry.ch;
}

function originalJubEvaluationKey(entry) {
    entry = normalizeDay60Jub(entry);
    const english = entry.eng?.trim();
    if (!english || !entry.ch) return null;
    const source = entry.originalEng;
    if (source && !beginnerCourse) return source.trim() === english ? entry.ch + '_' + source : null;
    if (source && source.trim() !== english) return null;
    const match = makeChapterCards(beginnerJubChapter(entry)).find(card => sentenceText(card.data).trim() === english);
    return match ? cardKey(match) : null;
}

function withSharedJubProgress(data) {
    const state = data.stackUpHome || {};
    const cardStats = { ...data.cardStats };
    const memory = { ...state.memory };
    const saved = Array.isArray(data.jubs) ? data.jubs : [];
    for (const entry of saved) {
        if (!entry?.ch || !entry.eng) continue;
        const legacyKey = cardKey({ wk: entry.ch, type: 'jubjub', idx: entry.id, data: { text: entry.eng } });
        const oldStatus = cardStats[legacyKey];
        const oldMemory = memory[legacyKey];
        if (!oldStatus && !oldMemory) continue;
        const key = originalJubEvaluationKey(entry);
        if (!key) continue;
        if (!cardStats[key] && oldStatus) cardStats[key] = oldStatus;
        if (!memory[key] && oldMemory) memory[key] = oldMemory;
    }
    return { ...data, cardStats, stackUpHome: { ...state, memory } };
}

function progressAfterReset(data, options) {
    const next = { ...data };
    const home = { ...data.stackUpHome };
    if (options.has('rounds')) {
        home.rounds = {};
        home.roundsReset = true;
        delete home.beginnerDates;
        delete home.beginnerRecordingProgress;
        delete home.weekendProgress;
    }
    if (options.has('achievement')) {
        next.cardStats = {};
        delete home.ratingHistory;
        delete home.ratingHistoryStart;
        delete home.reviewEditBases;
        delete home.memory;
        delete home.practiceReviews;
        delete home.beginnerLearned;
        delete home.beginnerReviewPlans;
        delete home.beginnerRecordingProgress;
        home.recordingRatingsResetAt = new Date(simulatedNow()).toISOString();
    }
    if (options.has('jubs') || options.has('variants')) {
        next.jubs = (Array.isArray(data.jubs) ? data.jubs : [])
            .filter(entry => !options.has(isVariantJub(entry) ? 'variants' : 'jubs'));
    }
    if (options.has('rounds') || options.has('achievement')) next.stackUpHome = home;
    return next;
}

async function resetMyProgress(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const error = form.querySelector('[role=alert]');
    error.textContent = '';
    if (!progressReady || !currentUserUid || activeCapture) {
        error.textContent = '회원 기록을 불러오고 녹음을 마친 뒤 다시 시도해 주세요.';
        return;
    }
    const options = new Set(new FormData(form).keys());
    if (!options.size) {
        error.textContent = '초기화할 항목을 하나 이상 선택해 주세요.';
        return;
    }
    const names = Array.from(form.querySelectorAll('input:checked'), input => input.labels[0].querySelector('strong').textContent);
    if (!confirm(`${names.join(', ')}을(를) 초기화할까요? 이 작업은 되돌릴 수 없어요.`)) return;

    const uid = currentUserUid;
    setSettingsFormBusy(form, true);
    try {
        if (testMode) {
            const next = progressAfterReset(readTestProgress(), options);
            localStorage.setItem(testStorageKey('progress'), JSON.stringify(next));
        } else {
            const ref = userDocument(uid);
            await db.runTransaction(async transaction => {
                const data = (await transaction.get(ref)).data();
                if (data) transaction.set(ref, progressAfterReset(data, options));
            });
        }
        progressResetDialog.close();
        if (uid !== currentUserUid) return;
        await fetchUserProgressFromFirestore();
        if (uid === currentUserUid && progressReady) showAppNotice('선택한 학습 기록을 초기화했어요');
    } catch {
        error.textContent = '학습 기록을 초기화하지 못했어요. 다시 시도해 주세요.';
    } finally {
        setSettingsFormBusy(form, false);
    }
}

async function changeMyPassword(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const error = form.querySelector('[role=alert]');
    const { currentPassword, newPassword, repeatPassword } = Object.fromEntries(new FormData(form));
    const user = auth.currentUser;
    error.textContent = '';
    if (testMode && !firstPasswordChange) {
        error.textContent = '운영 모드에서 비밀번호를 변경할 수 있어요.';
        return;
    }
    if (!user?.email || user.uid !== currentUserUid) {
        error.textContent = '다시 로그인한 뒤 비밀번호를 변경해 주세요.';
        return;
    }
    if (newPassword !== repeatPassword) {
        error.textContent = '새 비밀번호와 확인 비밀번호를 같게 입력해 주세요.';
        return;
    }

    if (firstPasswordChange && newPassword === currentPassword) {
        error.textContent = '임시 비밀번호와 다른 비밀번호를 입력해 주세요.';
        return;
    }
    setSettingsFormBusy(form, true);
    try {
        const credential = firebase.auth.EmailAuthProvider.credential(user.email, currentPassword);
        await user.reauthenticateWithCredential(credential);
        await user.updatePassword(newPassword);
        if (firstPasswordChange) {
            await db.collection('studyUsers').doc(user.uid).set({ passwordChanged: true }, { merge: true });
            if (user.uid !== currentUserUid) return;
            setFirstPasswordChange(false);
        }
        passwordDialog.close();
        showAppNotice('비밀번호를 변경했어요');
    } catch (failure) {
        const messages = {
            'auth/wrong-password': '현재 비밀번호를 확인해 주세요.',
            'auth/invalid-credential': '현재 비밀번호를 확인해 주세요.',
            'auth/invalid-login-credentials': '현재 비밀번호를 확인해 주세요.',
            'auth/weak-password': '비밀번호는 6자 이상으로 입력해 주세요.',
            'auth/too-many-requests': '잠시 뒤에 다시 시도해 주세요.'
        };
        error.textContent = messages[failure.code] || '비밀번호를 변경하지 못했어요. 다시 시도해 주세요.';
    } finally {
        setSettingsFormBusy(form, false);
    }
}

;
/* expression-search.js */
const stackUpPredicatePattern = (() => {
const bareEndings = /(?:고(?:는|도|서|있(?:어(?:요)?|는|었다|었어(?:요)?|다))?|거나|든지|지만|지(?:만|는|도|요)?|네요|네|는(?:지|데|군요|다고|대요|다며|답니다|게|건|걸|거(?:야|예요)?|(?:시간|날)(?:에|이|도|은|을|이야)?)?|자(?:고|는)?|자마자|게|기에|기로|기(?:가|는|도|를|만)?|다가|도록|잖아(?:요)?|더라(?:고(?:요)?|도)?|더니|던|던데|니(?:까)?|냐(?:고)?|니라|으?면(?:서|서도)?|으?니(?:까)?|으?려고(?:요)?|으?려면|으?며|으?세요|으?시(?:고|면|니까|죠|나요|더라)?|습니다|습니까|으?십시오)/u.source;
const connectedEndings = /(?:요|서(?:는|도)?|도|야(?:지|죠|만|요)?|라(?:고|도)?|서야|주(?:다|고|는|면|세요|요)|보(?:다|고|는|면|세요|자|니))?/u.source;
const pastEndings = /(?:다(?:가|고|면|는|며|니까|는지)?|어(?:요|서(?:는|도)?|도|야(?:지|죠|만)?)?|고(?:는|도)?|지만|지(?:요|만|도)?|죠|네(?:요)?|나(?:요)?|는데|으?니(?:까)?|으?면(?:서)?|을(?:까(?:요)?|지|걸|텐데|지라도)?|던(?:데|가)?|습니다|습니까|겠(?:다|어(?:요)?|네(?:요)?)|더라(?:고(?:요)?|도)?)/u.source;
const nounEndings = /(?:은|는|이|가|을|를|도|만|까지|부터)?/u.source;
const futureEndings = /(?:까(?:요)?|래(?:요)?|게(?:요)?|지|수|걸(?:요)?|텐데|뿐|거(?:야|예요|고|라서))?/u.source;
const likelyNominals = new Set(['가나다', '바다', '마다', '사이다', '소다', '캐나다', '우간다', '판다', '파파야다']);
const irregularStem = new Map([
    ['듣','들'], ['걷','걸'], ['묻','물'], ['싣','실'], ['깨닫','깨달'],
    ['짓','지'], ['낫','나'], ['붓','부'], ['잇','이'],
    ['돕','도우'], ['곱','고우'], ['덥','더우'], ['춥','추우'], ['어렵','어려우'],
    ['쉽','쉬우'], ['아름답','아름다우'], ['귀엽','귀여우'], ['고맙','고마우'],
    ['무섭','무서우'], ['눕','누우'], ['줍','주우'], ['가깝','가까우'], ['즐겁','즐거우']
]);
const specialConnections = new Map([
    ['돕',['도와']], ['곱',['고와']], ['짓',['지어']], ['낫',['나아']], ['붓',['부어']], ['잇',['이어']],
    ['그렇',['그래']], ['이렇',['이래']], ['저렇',['저래']], ['어떻',['어때']], ['빨갛',['빨개']],
    ['푸르',['푸르러']], ['이르',['이르러','일러']], ['모르',['몰라']], ['부르',['불러']],
    ['다르',['달라']], ['고르',['골라']], ['빠르',['빨라']], ['오르',['올라']], ['흐르',['흘러']]
]);

function lastSyllable(word) {
    const code = word.charCodeAt(word.length - 1) - 0xac00;
    return {head: word.slice(0, -1), onset: Math.floor(code / 588), vowel: Math.floor(code / 28) % 21, coda: code % 28};
}
function syllable({head, onset, vowel, coda}) {
    return head + String.fromCharCode(0xac00 + onset * 588 + vowel * 28 + coda);
}
function withCoda(word, coda) {
    const last = lastSyllable(word);
    return syllable({...last, coda});
}

function connectedForms(stem) {
    const {head, onset, vowel, coda} = lastSyllable(stem);
    if (specialConnections.has(stem)) return specialConnections.get(stem);
    if (stem.endsWith('하')) return [head + '해', head + '하여'];
    const vowelEnding = vowel === 0 || vowel === 8 ? '아' : '어';
    if (coda) return [stem + vowelEnding];
    if ([0, 1, 4, 5, 6].includes(vowel)) return [stem];
    if (vowel === 18) {
        const previous = head && lastSyllable(head).vowel;
        return [syllable({head, onset, vowel: previous === 0 || previous === 8 ? 0 : 4, coda: 0})];
    }
    const contracted = {8: 9, 11: 10, 13: 14, 20: 6}[vowel];
    return contracted === undefined ? [stem + vowelEnding] :
        [syllable({head, onset, vowel: contracted, coda: 0}), stem + vowelEnding];
}

function predicatePattern(term) {
    const match = /^(?:(.*\S)\s+)?([가-힣]+)다$/u.exec(term);
    if (!match || likelyNominals.has(match[2] + '다')) return null;
    const [, prefix, stem] = match;
    const changedStem = irregularStem.get(stem) || stem;
    const last = lastSyllable(changedStem);
    const honorific = last.coda === 8 && changedStem === stem ? withCoda(changedStem, 0) + '시'
        : changedStem + (last.coda ? '으시' : '시');
    const stems = [...new Set([stem, changedStem, honorific])];
    const connected = [...new Set(stems.flatMap(connectedForms))];
    const patterns = [
        ...stems.flatMap(form => {
            const coda = lastSyllable(form).coda;
            const open = coda === 8 ? withCoda(form, 0) : form;
            const nForm = coda && coda !== 8 ? form + '은' : withCoda(form, 4);
            const lForm = coda === 8 ? form : coda ? form + '을' : withCoda(form, 8);
            const mForm = coda ? form + '음' : withCoda(form, 16);
            return [
                form + bareEndings, form + '겠' + pastEndings,
                nForm + '(?:다|데|지|다고|다며|답니다|줄)?',
                lForm + futureEndings, mForm + nounEndings,
                ...(coda === 0 || coda === 8 ? [withCoda(open, 17) + '(?:니다|니까)', open + '는(?:데|지)?'] : [])
            ];
        }),
        ...connected.flatMap(form => [form + connectedEndings, withCoda(form, 20) + pastEndings])
    ];
    const escapedPrefix = prefix?.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
    return new RegExp('(?<![가-힣])' + (escapedPrefix ? escapedPrefix + '\\s+' : '')
        + '(?:' + patterns.map(pattern => '(?:' + pattern + ')').join('|') + ')(?![가-힣])', 'u');
}


return predicatePattern;
})();

const expressionSearchDialog = document.getElementById('expression-search-dialog');
const expressionSearchInput = document.getElementById('expression-search-input');
const expressionSearchStatus = document.getElementById('expression-search-status');
const expressionSearchResults = document.getElementById('expression-search-results');
const expressionSearchMore = document.getElementById('expression-search-more');
const expressionSearchActions = document.getElementById('expression-search-actions');
const expressionSearchStudy = document.getElementById('expression-search-study');
const expressionSearchPageSize = 40;
let expressionSearchCatalog;
let expressionSearchMatches = [];
let learningListKind = '';
function registerTextareaResizers(root) {
    for (const field of root.querySelectorAll('textarea[id]')) {
        const handle = document.createElement('button');
        handle.type = 'button';
        handle.className = 'text-area-resize';
        handle.setAttribute('aria-controls', field.id);
        const label = [...(field.labels || [])].map(label => label.textContent.trim()).join(' ')
            || root.getElementById(field.getAttribute('aria-labelledby'))?.textContent.trim();
        handle.setAttribute('aria-label', (label || '텍스트 입력칸') + ' 높이 조절');
        handle.title = '위아래로 끌어 높이 조절';
        const frame = document.createElement('div');
        frame.className = 'text-area-frame';
        field.before(frame);
        frame.append(field, handle);
        enableTextResize(field, handle);
    }
}

function enableTextResize(field, handle) {
    let drag;
    function resize(height) {
        const maximum = Math.max(180, Math.round(window.innerHeight * .75));
        field.style.height = Math.min(maximum, Math.max(60, height)) + 'px';
    }
    const key = 'stackup-height-' + field.id;
    try {
        const saved = Number(localStorage.getItem(key));
        if (saved > 0 && Number.isFinite(saved)) resize(saved);
    } catch {}
    function saveHeight() {
        if (key && field.style.height) {
            try { localStorage.setItem(key, String(parseFloat(field.style.height))); } catch {}
        }
    }
    // Native desktop resize handles update the inline height directly.
    if (typeof MutationObserver === 'function') {
        let lastHeight = field.style.height;
        new MutationObserver(() => {
            if (field.style.height === lastHeight) return;
            lastHeight = field.style.height;
            if (!drag && /^\d+(?:\.\d+)?px$/.test(lastHeight)) saveHeight();
        }).observe(field, {attributes:true, attributeFilter:['style']});
    }
    handle.addEventListener('pointerdown', event => {
        if (event.button !== 0 || drag) return;
        drag = {pointer:event.pointerId, y:event.clientY, height:field.getBoundingClientRect().height};
        handle.setPointerCapture(event.pointerId);
        event.preventDefault();
    });
    handle.addEventListener('pointermove', event => {
        if (drag?.pointer === event.pointerId) resize(drag.height + event.clientY - drag.y);
    });
    for (const eventName of ['pointerup', 'pointercancel', 'lostpointercapture']) {
        handle.addEventListener(eventName, event => {
            if (drag?.pointer === event.pointerId) { drag = undefined; saveHeight(); }
        });
    }
    handle.addEventListener('keydown', event => {
        if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
        event.preventDefault();
        resize(field.getBoundingClientRect().height + (event.key === 'ArrowDown' ? 28 : -28));
        saveHeight();
    });
}


registerTextareaResizers(document);

function writingHasAnswer(text) {
    return typeof text === 'string' &&
        text.split('\n').some(line => /[A-Za-z]+\s+[A-Za-z]/.test(line) && !line.includes('___'));
}

function readWritingCache(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch { return fallback; }
}

function latestWritingField(a, b) {
    if (!a) return b;
    if (!b) return a;
    return b.time > a.time || b.time === a.time && b.token > a.token ? b : a;
}

// Keep each editable field separate so a later edit wins without replacing unrelated drafts.
function createWritingCloud(uid, chapters) {
    const ref = userDocument(uid);
    const journalKey = 'stackup.writing.pending.v1:' + uid;
    const migrationKey = 'stackup.writing.imported.v1:' + uid;
    const listeners = new Set();
    let remote = {};
    let ready = false;
    let failed = false;
    let closed = false;
    let busy = false;
    let timer;
    let sequence = 0;
    let lastEditTime = 0;
    let pending = readWritingCache(journalKey, {});
    let imported = readWritingCache(migrationKey, false);
    const legacy = imported ? {} : legacyDrafts();

    function writeLocal(key, value) {
        try { localStorage.setItem(key, JSON.stringify(value)); }
        catch { /* Cloud sync can still proceed without a local journal. */ }
    }
    function legacyDrafts() {
        const result = {};
        for (const chapter of Object.keys(chapters)) {
            const data = readWritingCache('stackup.writing.v1:' + uid + ':' + chapter, null);
            if (!data) continue;
            const fields = {};
            const drafts = {english: data.monologue, ...data.monologueAnswers, ...data.answers};
            for (const [id, draft] of Object.entries(drafts)) {
                if (!draft) continue;
                const input = Array.isArray(draft.sentences)
                    ? [...draft.sentences, draft.input].filter(Boolean).join('\n') : draft.input;
                const templates = draft.templates || (draft.refs?.length ? [draft.refs.filter(ref => typeof ref.english === 'string')] : []);
                for (const [name, value] of Object.entries({input, memo: draft.memo, templates})) {
                    if (value?.length) fields[id + ':' + name] = {value: JSON.stringify(value), time: 0, token: 'legacy'};
                }
            }
            if (data.personalHints?.length) fields.hints = {value: JSON.stringify(data.personalHints), time: 0, token: 'legacy'};
            if (Object.keys(fields).length) result[chapter] = fields;
        }
        return result;
    }
    function notify() {
        for (const {chapter, receive} of listeners) {
            const cached = remote[chapter] || {};
            const queue = pending[chapter] || {};
            const view = {};
            for (const key of new Set([...Object.keys(cached), ...Object.keys(queue)])) {
                const item = latestWritingField(cached[key], queue[key]);
                try { view[key] = JSON.parse(item.value); } catch { /* Skip unreadable values. */ }
            }
            receive(view, failed ? '동기화하지 못했어요. 연결되면 다시 시도해요.' : '');
        }
    }

    function schedule(delay = 450) {
        clearTimeout(timer);
        if (!closed && !busy && (Object.keys(pending).length || !imported)) timer = setTimeout(flush, delay);
    }

    async function flush() {
        if (busy || closed || auth.currentUser?.uid !== uid) return;
        busy = true;
        const queue = pending;
        const importing = !imported;
        const importFields = importing ? legacy : {};
        try {
            const accepted = await db.runTransaction(async tx => {
                const stored = (await tx.get(ref)).data()?.stackUpWriting || {};
                const patch = {};
                for (const chapter of new Set([...Object.keys(importFields), ...Object.keys(queue)])) {
                    const updates = {};
                    const server = stored[chapter] || {};
                    for (const [key, item] of Object.entries(importFields[chapter] || {})) {
                        if (!Object.hasOwn(server, key)) updates[key] = item;
                    }
                    for (const [key, item] of Object.entries(queue[chapter] || {})) {
                        const previous = updates[key] || server[key];
                        if (latestWritingField(previous, item) === item) updates[key] = item;
                    }
                    if (Object.keys(updates).length) patch[chapter] = updates;
                }
                if (Object.keys(patch).length) tx.set(ref, {stackUpWriting: patch}, {merge: true});
                return {stored, patch};
            });
            for (const [chapter, fields] of Object.entries({...accepted.stored, ...accepted.patch})) {
                const current = {...accepted.stored[chapter], ...accepted.patch[chapter]};
                remote[chapter] ||= {};
                for (const [key, item] of Object.entries(current)) {
                    remote[chapter][key] = latestWritingField(remote[chapter][key], item);
                }
            }
            const remaining = {};
            for (const [chapter, fields] of Object.entries(pending)) {
                const unacknowledged = Object.fromEntries(Object.entries(fields).filter(([key, item]) => queue[chapter]?.[key] !== item));
                if (Object.keys(unacknowledged).length) remaining[chapter] = unacknowledged;
            }
            pending = remaining;
            writeLocal(journalKey, pending);
            if (importing) {
                imported = true;
                writeLocal(migrationKey, true);
            }
            failed = false;
            ready = true;
        } catch {
            failed = true;
        } finally {
            busy = false;
            notify();
            schedule(failed ? 8000 : 0);
        }
    }

    const stop = ref.onSnapshot(snapshot => {
        if (closed || snapshot.metadata.hasPendingWrites) return;
        const next = snapshot.data()?.stackUpWriting || {};
        for (const [chapter, fields] of Object.entries(next)) {
            const current = remote[chapter] ||= {};
            for (const [key, item] of Object.entries(fields)) current[key] = latestWritingField(current[key], item);
        }
        ready ||= !snapshot.metadata.fromCache;
        if (ready) schedule(0);
        notify();
    }, () => { failed = true; notify(); schedule(8000); });
    const online = () => schedule(0);
    window.addEventListener('online', online);
    schedule();

    return {
        watch(chapter, receive) {
            const listener = {chapter, receive};
            listeners.add(listener);
            notify();
            return () => listeners.delete(listener);
        },
        edit(chapter, changes) {
            lastEditTime = Math.max(Date.now(), lastEditTime + 1);
            const token = crypto.randomUUID?.() || String(++sequence) + Math.random();
            const items = Object.fromEntries(Object.entries(changes).map(([key, value]) =>
                [key, {value: JSON.stringify(value), time: lastEditTime, token}]));
            pending = {...pending, [chapter]: {...pending[chapter], ...items}};
            writeLocal(journalKey, pending);
            schedule();
        },
        close() {
            closed = true;
            stop();
            clearTimeout(timer);
            window.removeEventListener('online', online);
            listeners.clear();
        }
    };
}

// LHT writing workspace
const initStackUpWriting = (() => {
    'use strict';
    return function initStackUpWriting({host, accountId, catalog, workbook, markup, registerTextareaResizers}) {
        const root = host.attachShadow({mode:'open'});
        let account = '';
        let chapter = '01';
        let cloud, stopWatching;
        const unsaved = new Map();
        let audioKey='', clip=null, objectURL='', generation=0, playTicket=0;
        const player=new Audio();
        player.preload='auto';
        player.onplaying=player.onpause=syncAudio;
        player.onended=()=>{ if(player.ended) pauseAnswer(); };
        const elAudio=id=>root.getElementById(id);
        function syncAudio(){
            const main=elAudio('answer-audio'), retry=elAudio('answer-redo');
            if (!main || !retry) return;
            const recording=!!activeCapture?.answer;
            const playing=!!player && !player.paused;
            const listen=!!clip && !recording;
            const label=recording ? (activeCapture.stopping?'녹음 저장 중':'녹음 정지')
                : playing?'재생 정지':listen?'내 녹음 듣기':'내 답변 녹음하기';
            main.firstElementChild.textContent=listen?'🎧':'🎙️';
            main.setAttribute('aria-label',label);
            main.nextElementSibling.textContent=label;
            main.disabled=!!activeCapture && (!recording || activeCapture.stopping);
            main.setAttribute('aria-pressed',String(playing || (recording && activeCapture.started && !activeCapture.stopping)));
            retry.parentElement.hidden=!listen;
            retry.disabled=!!activeCapture;
            const download=elAudio('answer-download');
            download.disabled=recording||!clip?.size;
            download.title=recording?'녹음을 마친 후 저장할 수 있어요.':
                clip?.size?'현재 답변의 녹음 파일 다운로드':'이 기기에서 답변을 먼저 녹음해 주세요.';
        }
        function pauseAnswer(){
            playTicket++;
            player.pause();
            if(player.currentTime>0) player.currentTime=0;
            syncAudio();
        }
        // Keep the source loaded across play, stop and replay, just like the quiz player.
        function setAnswerSource(blob,dataUrl){
            pauseAnswer();
            const old=objectURL;
            clip=blob;
            objectURL=blob && !dataUrl ? URL.createObjectURL(blob) : '';
            if(blob) player.src=dataUrl || objectURL;
            else player.removeAttribute('src');
            player.load();
            if(old) releaseQuizRecordingSource(old);
            syncAudio();
        }
        function leaveAnswer(){
            pauseAnswer();
            if(activeCapture?.answer) stopRecording();
        }
        function loadAnswerAudio(stage,stageName){
            const key=JSON.stringify([account,chapter,stage]);
            audioKey=key;
            const n=++generation;
            if(clip) setAnswerSource(null);
            else syncAudio();
            answerAudioStore(key).then(async blob=>{
                if(n!==generation || !blob) return;
                const url=blob.size<=8*1024*1024 ? await readQuizRecordingDataUrl(blob) : null;
                if(n===generation) setAnswerSource(blob,url);
            }).catch(()=>{});
            const main=elAudio('answer-audio');
            function recordAnswer(){
                main.focus({preventScroll:true});
                if(activeCapture) return;
                pauseAnswer();
                beginCapture({answer:true,accept(blob,dataUrl){
                    if(audioKey===key){generation++;setAnswerSource(blob,dataUrl);}
                    answerAudioStore(key,blob).catch(()=>{
                        if(audioKey===key) elAudio('save-status').textContent='녹음은 현재 화면에서만 들을 수 있어요.';
                    });
                }});
            };
            elAudio('answer-download').onclick=()=>{
                if(audioKey!==key||accountId()!==account||activeCapture?.answer||!clip?.size)return;
                const type=clip.type.split(';')[0].trim().toLowerCase();
                const ext=({'audio/mp4':'m4a','video/mp4':'m4a','audio/x-m4a':'m4a',
                    'audio/webm':'webm','video/webm':'webm','audio/ogg':'ogg','audio/wav':'wav',
                    'audio/x-wav':'wav','audio/aac':'aac','audio/mpeg':'mp3','audio/mp3':'mp3'})[type]||'bin';
                const name='CH'+chapter+'_'+stageName+'_MyAnswer.'+ext;
                try{
                    downloadMissionFile({file:new File([clip],name,{type:type||'application/octet-stream'})});
                }catch{
                    elAudio('save-status').textContent='음성 파일을 저장하지 못했어요. 다시 시도해 주세요.';
                }
            };
            elAudio('answer-redo').onclick=recordAnswer;
            main.onclick=()=>{
                if(activeCapture?.answer) {stopRecording();return;}
                if(activeCapture) return;
                if(!clip) {recordAnswer();return;}
                if(!player.paused) {pauseAnswer();return;}
                const ticket=++playTicket;
                if(player.currentTime>0) player.currentTime=0;
                player.play().then(syncAudio).catch(()=>{
                    if(playTicket!==ticket)return;
                    pauseAnswer();alert('녹음을 재생할 수 없어요.');
                });
            };
        }
        window.addEventListener('pagehide',leaveAnswer);
        function visit(next) {
            leaveAnswer();
            stopWatching?.();
            chapter = next;
            root.innerHTML = markup;
            if (!unsaved.has(chapter)) unsaved.set(chapter, new Map());
            stopWatching = renderChapter(root, account, chapter, catalog, workbook, visit, cloud, unsaved.get(chapter));
        }
        function hide() {
            leaveAnswer();
            root.querySelectorAll('dialog[open]').forEach(dialog => dialog.close());
            host.hidden = true;
        }
        return {
            syncAudio,
            show(requestedChapter) {
                const nextAccount = accountId();
                if (!nextAccount) return;
                const target = Object.hasOwn(workbook, requestedChapter) ? requestedChapter : null;
                host.hidden = false;
                try {
                    if (nextAccount === account) {
                        if (target && target !== chapter) visit(target);
                        return;
                    }
                    cloud?.close();
                    unsaved.clear();
                    account = nextAccount;
                    cloud = account.startsWith('test:') ? null : createWritingCloud(account, workbook);
                    visit(target || '01');
                } catch (error) {
                    stopWatching?.();
                    cloud?.close();
                    cloud = null;
                    account = '';
                    throw error;
                }
            },
            hide,
            reset() {
                hide();
                setAnswerSource(null);audioKey='';generation++;
                account = '';
                stopWatching?.();
                cloud?.close();
                cloud = null;
                unsaved.clear();
                root.replaceChildren();
            }
        };

        function renderChapter(root, account, chapter, catalog, workbook, visit, cloud, unsaved) {
            const el = id => root.getElementById(id);
            const storageKey = 'stackup.writing.v1:' + account + ':' + chapter;
            const blank = () => ({ memo: '', input: '', templates: [] });
            const {monologueQuestions, questions, workbookReferences} = workbook[chapter];
            el('chapter-caption').replaceChildren(document.createTextNode('CHAPTER ' + chapter + ' '), element('span', workbook[chapter].title));
            const stages = [
                ...monologueQuestions.map((question, index) => ({ ...question, step: 1, name: 'Q' + (index + 1) })),
                ...questions.map((question, index) => ({ ...question, step: 2, name: 'LHT' + (index + 1) }))
            ];
            const defaults = {
                step: 1, monologueQuestion: 'english',
                monologue: blank(), monologueAnswers: {}, question: questions[0].id,
                answers: {}, personalHints: []
            };
            let state = defaults;
            try {
                const saved = JSON.parse(localStorage.getItem(storageKey));
                if (saved) {
                    state = { ...defaults, ...saved };
                    delete state.completed;
                    delete state.finished;
                    delete state.unlocked;
                    for (const item of [state.monologue, ...Object.values(state.monologueAnswers), ...Object.values(state.answers)]) {
                        if (Array.isArray(item.sentences)) item.input = [...item.sentences, item.input].filter(Boolean).join('\n');
                        if (!Array.isArray(item.templates)) {
                            const refs = (item.refs || []).filter(ref => typeof ref.english === 'string' && /[.!?…]/.test(ref.english));
                            item.templates = refs.length ? [refs] : [];
                        }
                        delete item.sentences;
                        delete item.refs;
                    }
                }
            } catch {}
            if (!questions.some(question => question.id === state.question)) state.question = questions[0].id;

            const composer = el('english');
            const templateDialog = el('template-dialog');
            const searchDialog = el('search-dialog');
            const searchQuery = el('query');
            const confirmation = el('confirm-dialog');
            let selectedTemplate = -1;
            let visibleResults = 16;
            let deleteIndex = -1;

            function cacheDrafts() {
                try {
                    localStorage.setItem(storageKey, JSON.stringify(state));
                } catch { /* Account synchronization handles storage errors separately. */ }
            }

            function save(name) {
                cacheDrafts();
                if (name === 'hints') cloud?.edit(chapter, {hints: state.personalHints});
                else cloud?.edit(chapter, {[activeStage().id + ':' + name]: draft()[name]});
            }

            function draftFor(id) {
                if (id === 'english') return state.monologue;
                return monologueQuestions.some(question => question.id === id) ? state.monologueAnswers[id] : state.answers[id];
            }

            function draft() {
                if (state.step === 2) return state.answers[state.question] ||= blank();
                return state.monologueQuestion === 'english' ? state.monologue : (state.monologueAnswers[state.monologueQuestion] ||= blank());
            }

            function element(tag, value) {
                const output = document.createElement(tag);
                if (value != null) output.textContent = value;
                return output;
            }

            function button(label, callback, accessibleName) {
                const output = element('button', label);
                output.type = 'button';
                if (accessibleName) output.setAttribute('aria-label', accessibleName);
                if (callback) output.addEventListener('click', callback);
                return output;
            }

            function confirmChange(message, label, callback, returnFocus) {
                el('confirm-message').textContent = message;
                el('confirm-action').textContent = label;
                confirmation.returnValue = '';
                confirmation.addEventListener('close', () => {
                    if (confirmation.returnValue === 'confirm') callback();
                    else returnFocus?.focus();
                }, { once: true });
                confirmation.showModal();
            }

            function answerVisible(visible) {
                composer.hidden = !visible;
                const toggle = el('answer-toggle');
                const label = visible ? '가리고 말해보기' : '답변 다시 보기';
                toggle.setAttribute('aria-expanded', String(visible));
                toggle.setAttribute('aria-label', label);
                el('answer-toggle-tip').textContent = label;
            }

            registerTextareaResizers(root);

            const stopButtons = stages.map(stage => {
                const stop = button(stage.name, () => goTo(stage));
                el('progress-stops').append(stop);
                return stop;
            });

            function activeStage() {
                const id = state.step === 2 ? state.question : state.monologueQuestion;
                return stages.find(stage => stage.id === id) || stages[0];
            }

            function renderStageButtons() {
                const current = activeStage();
                for (const [index, stage] of stages.entries()) {
                    const stop = stopButtons[index];
                    const complete = writingHasAnswer(draftFor(stage.id)?.input);
                    stop.classList.toggle('is-complete', complete);
                    if (stage === current) stop.setAttribute('aria-current', 'step');
                    else stop.removeAttribute('aria-current');
                    stop.setAttribute('aria-label', stage.name + (complete ? ' 완료' : ''));
                }
            }

            function render() {
                const current = activeStage();
                renderStageButtons();
                el('question-number').textContent = current.name;
                el('question-text').textContent = current.text;
                refreshDraftInputs();
                answerVisible(true);
                loadAnswerAudio(current.id,current.name);
            }

            function goTo(stage) {
                leaveAnswer();
                state.step = stage.step;
                if (stage.step === 1) state.monologueQuestion = stage.id;
                else state.question = stage.id;
                cacheDrafts();
                render();
            }

            const saveAnswer = el('writing-save');
            function refreshDraftInputs() {
                const buffered = unsaved.get(activeStage().id) || {};
                const record = draft();
                const memo = buffered.memo ?? record.memo;
                const input = buffered.input ?? record.input;
                if (el('memo').value !== memo) el('memo').value = memo;
                if (composer.value !== input) composer.value = input;
                saveAnswer.disabled = !Object.keys(buffered).length;
            }

            function bufferEdit(name, value) {
                const id = activeStage().id;
                const buffered = unsaved.get(id) || {};
                if (draft()[name] === value) delete buffered[name];
                else buffered[name] = value;
                if (Object.keys(buffered).length) unsaved.set(id, buffered);
                else unsaved.delete(id);
                saveAnswer.disabled = !unsaved.has(id);
            }

            saveAnswer.onclick = () => {
                const id = activeStage().id;
                const buffered = unsaved.get(id);
                if (!buffered) return;
                Object.assign(draft(), buffered);
                unsaved.delete(id);
                cacheDrafts();
                cloud?.edit(chapter, Object.fromEntries(Object.entries(buffered).map(([key, value]) => [id + ':' + key, value])));
                saveAnswer.disabled = true;
                renderStageButtons();
            };

            el('answer-toggle').onclick = () => answerVisible(composer.hidden);
            el('memo').oninput = () => bufferEdit('memo', el('memo').value);
            composer.oninput = () => bufferEdit('input', composer.value);

            function workbookLines() {
                return (monologueQuestions.find(question => question.id === state.monologueQuestion) || monologueQuestions[0]).templates;
            }

            function workbookTemplateLine(stem) {
                const line = stem.includes('___') ? stem.trim() : stem.trim() + ' ___';
                return /[.!?]$/.test(line) ? line : line + '.';
            }

            function activeTemplate() {
                return draft().templates[selectedTemplate];
            }

            // Both hold interactions use the pointer so a finger drag and a mouse drag behave the same.
            function onHold(target, callbacks) {
                let pointer = null, start, timer, held = false, suppress = false;
                target.addEventListener('pointerdown', event => {
                    if (event.button !== 0 || pointer !== null) return;
                    suppress = false;
                    pointer = event.pointerId;
                    start = { x: event.clientX, y: event.clientY };
                    target.setPointerCapture(pointer);
                    timer = setTimeout(() => {
                        held = suppress = true;
                        callbacks.start();
                    }, 380);
                });
                target.addEventListener('pointermove', event => {
                    if (event.pointerId !== pointer) return;
                    if (held) callbacks.move?.(event);
                    else if (Math.hypot(event.clientX - start.x, event.clientY - start.y) > 10) clearTimeout(timer);
                });
                const stop = event => {
                    if (event.pointerId !== pointer) return;
                    clearTimeout(timer);
                    pointer = null;
                    if (held) callbacks.end?.(event.type === 'pointerup');
                    held = false;
                };
                for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) target.addEventListener(type, stop);
                target.addEventListener('contextmenu', event => event.preventDefault());
                target.addEventListener('click', event => {
                    if (suppress && event.detail) {
                        event.preventDefault();
                        event.stopImmediatePropagation();
                        suppress = false;
                    }
                }, true);
            }

            function renderTemplates() {
                const tabs = el('template-tabs');
                tabs.replaceChildren();
                const base = button('기본 템플릿', () => selectTemplate(-1, true));
                base.setAttribute('aria-pressed', String(selectedTemplate === -1));
                tabs.append(base);
                draft().templates.forEach((_, index) => {
                    const wrapper = element('div');
                    wrapper.className = 'template-tab';
                    const tab = button('템플릿 ' + (index + 1), () => selectTemplate(index, true));
                    tab.setAttribute('aria-pressed', String(selectedTemplate === index));
                    const remove = button('×', () => confirmChange('이 템플릿을 정말 삭제할까요?', '삭제', () => {
                        const templates = draft().templates;
                        templates.splice(index, 1);
                        if (selectedTemplate === index) selectedTemplate = -1;
                        else if (selectedTemplate > index) selectedTemplate -= 1;
                        deleteIndex = -1;
                        save('templates');
                        selectTemplate(selectedTemplate, true);
                    }, remove), '템플릿 ' + (index + 1) + ' 삭제');
                    remove.className = 'remove-template';
                    remove.hidden = deleteIndex !== index;
                    const reveal = () => {
                        deleteIndex = index;
                        tabs.querySelectorAll('.remove-template').forEach(other => { other.hidden = other !== remove; });
                    };
                    onHold(tab, {start: reveal});
                    tab.addEventListener('keydown', event => {
                        if (event.key !== 'Delete') return;
                        event.preventDefault();
                        reveal();
                        remove.focus();
                    });
                    wrapper.append(tab, remove);
                    tabs.append(wrapper);
                });
                const list = el('template-list');
                list.hidden = selectedTemplate !== -1;
                list.replaceChildren(...workbookLines().map(([stem, hint]) => {
                    const line = element('li', workbookTemplateLine(stem));
                    line.append(element('small', hint));
                    return line;
                }));
                el('personal-template').hidden = selectedTemplate === -1;
                renderPins();
            }

            function selectTemplate(index, focus = false) {
                selectedTemplate = index;
                deleteIndex = -1;
                renderTemplates();
                if (focus) el('template-tabs').querySelector('[aria-pressed="true"]').focus();
            }

            function addTemplate() {
                draft().templates.push([]);
                selectedTemplate = draft().templates.length - 1;
                save('templates');
                renderTemplates();
            }

            function pinButton(eng, active, action) {
                const pin = button('📍', action, (active ? '핀 해제: ' : '핀 고정: ') + eng);
                pin.className = 'pin';
                pin.setAttribute('aria-pressed', String(active));
                return pin;
            }

            function togglePin(ref, focus) {
                const refs = activeTemplate();
                const index = refs?.findIndex(item => item.english === ref.english) ?? -1;
                if (index >= 0) {
                    confirmChange('이 문장의 핀을 해제할까요?', '핀 해제', () => {
                        refs.splice(index, 1);
                        refreshPins(ref);
                    }, focus);
                    return;
                }
                if (!refs) addTemplate();
                activeTemplate().push(ref);
                refreshPins(ref);
            }

            function refreshPins(ref) {
                save('templates');
                renderPins();
                if (searchDialog.open) {
                    renderSearch();
                    const pin = [...el('results').querySelectorAll('.pin')].find(button => button.dataset.english === ref.english);
                    (pin || searchQuery).focus({preventScroll:true});
                } else {
                    (el('saved-refs').querySelector('.pin') || el('search-open')).focus({preventScroll:true});
                }
            }

            function enableDrag(list, handle, row, index, move) {
                let pointer = null;
                let origin, preview, liftOffset, previewLeft;
                let destination = index;

                handle.addEventListener('pointerdown', event => {
                    if (event.button !== 0 || pointer !== null || list.children.length < 2) return;
                    pointer = event.pointerId;
                    origin = {x: event.clientX, y: event.clientY};
                    destination = index;
                    handle.setPointerCapture(pointer);
                });

                function markPosition(y) {
                    const rows = Array.from(list.children);
                    const position = rows.findIndex(item => {
                        const box = item.getBoundingClientRect();
                        return y < box.top + box.height / 2;
                    });
                    const slot = position < 0 ? rows.length : position;
                    destination = slot > index ? slot - 1 : slot;
                    const marker = slot === rows.length ? rows[rows.length - 1] : rows[slot];
                    rows.forEach(item => {
                        item.classList.toggle('drop-before', destination !== index && item === marker && slot !== rows.length);
                        item.classList.toggle('drop-after', destination !== index && item === marker && slot === rows.length);
                    });
                }

                handle.addEventListener('pointermove', event => {
                    if (event.pointerId !== pointer) return;
                    const distance = Math.hypot(event.clientX - origin.x, event.clientY - origin.y);
                    if (!preview) {
                        if (distance < 3) return;
                        const box = row.getBoundingClientRect();
                        liftOffset = origin.y - box.top;
                        previewLeft = box.left;
                        preview = element('div', row.querySelector('strong').textContent);
                        preview.className = 'drag-preview';
                        preview.setAttribute('aria-hidden', 'true');
                        preview.style.width = box.width + 'px';
                        templateDialog.append(preview);
                        row.classList.add('is-dragging');
                    }
                    preview.style.left = previewLeft + 'px';
                    preview.style.top = (event.clientY - liftOffset) + 'px';
                    const bounds = templateDialog.getBoundingClientRect();
                    if (event.clientY > bounds.bottom - 25) templateDialog.scrollTop += 14;
                    if (event.clientY < bounds.top + 25) templateDialog.scrollTop -= 14;
                    markPosition(event.clientY);
                });

                function finish(event) {
                    if (event.pointerId !== pointer) return;
                    pointer = null;
                    if (!preview) return;
                    preview.remove();
                    preview = null;
                    row.classList.remove('is-dragging');
                    list.querySelector('.drop-before,.drop-after')?.classList.remove('drop-before','drop-after');
                    if (event.type === 'pointerup') move(destination);
                }
                for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) handle.addEventListener(type, finish);
                handle.addEventListener('contextmenu', event => event.preventDefault());
            }

            function renderPins() {
                const refs = activeTemplate() || [];
                const list = el('saved-refs');
                el('insert-template').disabled = selectedTemplate !== -1 && !refs.length;
                list.replaceChildren(...refs.map((ref, index) => {
                    const row = element('li');
                    const handle = button('⠿', null, '문장 ' + (index + 1) + ' 이동. 끌거나 위아래 방향키를 사용하세요.');
                    handle.className = 'drag-handle';
                    function move(nextIndex) {
                        if (nextIndex < 0 || nextIndex >= refs.length || nextIndex === index) return;
                        refs.splice(nextIndex, 0, refs.splice(index, 1)[0]);
                        save('templates');
                        renderPins();
                        list.children[nextIndex].querySelector('.drag-handle').focus({preventScroll:true});
                    }
                    handle.addEventListener('keydown', event => {
                        if (!['ArrowUp', 'ArrowDown'].includes(event.key)) return;
                        event.preventDefault();
                        move(index + (event.key === 'ArrowUp' ? -1 : 1));
                    });
                    enableDrag(list, handle, row, index, move);
                    const pin = pinButton(ref.english, true, () => togglePin(ref, pin));
                    row.append(handle, pin, element('strong', ref.english));
                    return row;
                }));
            }

            function normalize(value) {
                return value.trim().normalize('NFKC').toLowerCase();
            }
            // Expand Korean dictionary-form queries with common endings, at word boundaries.
            function findSentences(term) {
                if (!term) return [];
                const pattern = stackUpPredicatePattern(term);
                const exact = [];
                const inflected = [];
                for (const ref of catalog()) {
                    const korean = normalize(ref.korean);
                    if (normalize(ref.english).includes(term) || korean.includes(term)) exact.push(ref);
                    else if (pattern?.test(korean)) inflected.push(ref);
                }
                return [...exact, ...inflected];
            }

            function renderSearch() {
                const term = normalize(searchQuery.value);
                const matches = findSentences(term);
                el('result-status').textContent = !term ? ''
                    : matches.length ? '영어 문장 ' + matches.length + '개' : '일치하는 영어 문장이 없어요.';
                el('more').hidden = matches.length <= visibleResults;
                const refs = activeTemplate() || [];
                el('results').replaceChildren(...matches.slice(0, visibleResults).map(ref => {
                    const row = element('li');
                    const active = refs.some(item => item.english === ref.english);
                    const pin = pinButton(ref.english, active, () => togglePin(ref, pin));
                    pin.dataset.english = ref.english;
                    const copy = element('div');
                    copy.append(element('strong', ref.english), element('p', ref.korean + ' (CH' + ref.chapter + ' ' + ref.part + ')'));
                    row.append(pin, copy);
                    return row;
                }));
            }
            el('search-open').onclick = () => {
                visibleResults = 16;
                searchQuery.value = '';
                renderSearch();
                searchDialog.showModal();
            };
            searchQuery.oninput = () => { visibleResults = 16; renderSearch(); };
            el('more').onclick = () => {
                visibleResults += 16;
                renderSearch();
                el('results').children[visibleResults - 16]?.querySelector('.pin').focus();
            };
            el('template-open').onclick = () => {
                selectTemplate(-1);
                templateDialog.showModal();
            };
            el('add-template').onclick = () => {
                addTemplate();
                el('template-tabs').querySelector('[aria-pressed="true"]').focus();
            };
            el('insert-template').onclick = () => {
                const template = selectedTemplate === -1 ? workbookLines().map(([stem]) => workbookTemplateLine(stem))
                    : activeTemplate().map(ref => ref.english);
                const prior = composer.value.trimEnd();
                const lines = new Set(prior.split('\n').map(line => line.trim()));
                composer.value = [prior, template.filter(line => !lines.has(line)).join('\n')].filter(Boolean).join('\n\n');
                bufferEdit('input', composer.value);
                templateDialog.close();
                answerVisible(true);
                composer.focus();
                const blankAt = composer.value.indexOf('___', prior.length);
                if (blankAt >= 0) composer.setSelectionRange(blankAt, blankAt + 3);
            };
            const hintDialog = el('hint-dialog');
            const hintForm = el('hint-form');
            const hintEnglish = el('hint-english');
            const hintKorean = el('hint-korean');
            const hintList = el('workbook-refs');
            const hintAdd = el('hint-add');
            const hintEntryDialog = el('hint-entry-dialog');

            function hintCard(ref, personal = false) {
                const row = element('li');
                if (personal) row.className = 'personal-hint';
                const term = element('strong', ref.english);
                term.lang = 'en';
                row.append(term);
                if (ref.korean) row.append(element('span', ref.korean));
                return row;
            }

            function renderHintList() {
                hintList.replaceChildren(
                    ...[...state.personalHints].reverse().map(ref => hintCard(ref, true)),
                    ...workbookReferences.map(ref => hintCard(ref))
                );
            }
            renderHintList();

            el('hint-open').onclick = () => hintDialog.showModal();
            hintAdd.onclick = () => {
                hintForm.reset();
                hintEnglish.setCustomValidity('');
                hintEntryDialog.showModal();
            };
            el('hint-cancel').onclick = () => hintEntryDialog.close();
            hintEnglish.oninput = () => hintEnglish.setCustomValidity('');
            hintKorean.oninput = () => hintEnglish.setCustomValidity('');
            hintForm.onsubmit = event => {
                event.preventDefault();
                const ref = {english: hintEnglish.value.trim(), korean: hintKorean.value.trim()};
                if (!ref.english) {
                    hintEnglish.setCustomValidity('영어 단어나 표현을 입력해 주세요.');
                    hintEnglish.reportValidity();
                    return;
                }
                const duplicate = [...workbookReferences, ...state.personalHints].some(item =>
                    normalize(item.english) === normalize(ref.english) && normalize(item.korean) === normalize(ref.korean));
                if (duplicate) {
                    hintEnglish.setCustomValidity('이미 추가된 참고단어예요.');
                    hintEnglish.reportValidity();
                    return;
                }
                state.personalHints.push(ref);
                hintList.prepend(hintCard(ref, true));
                save('hints');
                hintEntryDialog.close();
                hintDialog.scrollTop = 0;
            };

            const colors = ['#c2e5fc','#afc9fb','#798de2','#c7e293','#a4d39f','#b2e4dd'];
            for (const [index, id] of Object.keys(workbook).sort().entries()) {
                const tab = button('', () => visit(id), 'Chapter ' + id);
                tab.append(element('span', 'CH ' + id));
                tab.style.setProperty('--cover', colors[index % colors.length]);
                if (id === chapter) tab.setAttribute('aria-current', 'page');
                el('chapter-index').append(tab);
            }
            render();
            return cloud?.watch(chapter, (fields, error) => {
                const current = activeStage();
                let templatesChanged = false;
                for (const stage of stages) {
                    const group = stage.step === 2 ? state.answers : state.monologueAnswers;
                    for (const name of ['input', 'memo', 'templates']) {
                        const key = stage.id + ':' + name;
                        if (!Object.hasOwn(fields, key)) continue;
                        const record = stage.id === 'english' ? state.monologue : (group[stage.id] ||= blank());
                        if (JSON.stringify(record[name]) === JSON.stringify(fields[key])) continue;
                        record[name] = fields[key];
                        if (stage !== current) continue;
                        if (name === 'templates') templatesChanged = true;
                    }
                }
                if (fields.hints && JSON.stringify(state.personalHints) !== JSON.stringify(fields.hints)) {
                    state.personalHints = fields.hints;
                    renderHintList();
                }
                if (templatesChanged && templateDialog.open) {
                    if (selectedTemplate >= draft().templates.length) selectedTemplate = -1;
                    renderTemplates();
                    if (searchDialog.open) renderSearch();
                }
                el('save-status').textContent = error;
                refreshDraftInputs();
                renderStageButtons();
                cacheDrafts();
            });
        }
    };
})();

let answerAudioDatabase;
async function answerAudioStore(key,blob) {
    answerAudioDatabase ||= new Promise((resolve,reject)=>{
        const open=indexedDB.open('stackup-answer-audio',1);
        open.onupgradeneeded=()=>open.result.createObjectStore('answers');
        open.onsuccess=()=>resolve(open.result);
        open.onerror=()=>reject(open.error);
    });
    const db=await answerAudioDatabase;
    return new Promise((resolve,reject)=>{
        const tx=db.transaction('answers',blob?'readwrite':'readonly');
        const store=tx.objectStore('answers');
        const request=blob?store.put(blob,key):store.get(key);
        tx.oncomplete=()=>resolve(request.result);
        tx.onabort=()=>reject(tx.error);
    });
}

const writingHost = document.getElementById('stackup-writing');
let writingWorkspace;
let writingLoad;

function loadWritingScript(file) {
    return new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = file + '?v=20261207-jub-harvest';
        script.onload = () => {
            if (typeof stackUpWritingWorkbook !== 'undefined') resolve();
            else {
                script.remove();
                reject(new Error(file + ' 교재 데이터를 찾지 못했어요.'));
            }
        };
        script.onerror = () => {
            script.remove();
            reject(new Error(file + ' 로딩 실패'));
        };
        document.head.append(script);
    });
}

async function getWritingWorkbook() {
    if (typeof stackUpWritingWorkbook === 'undefined') {
        writingLoad ??= loadWritingScript('lht-workbook.js').catch(error => {
            writingLoad = null;
            throw error;
        });
        await writingLoad;
    }
    return stackUpWritingWorkbook;
}

function writingCompletionByChapter(workbook, remote, account, localOnly = false) {
    const pending = localOnly ? {} : readWritingCache('stackup.writing.pending.v1:' + account, {});
    const useLocal = localOnly || !readWritingCache('stackup.writing.imported.v1:' + account, false);
    return Object.keys(workbook).sort().map(chapter => {
        const {monologueQuestions, questions} = workbook[chapter];
        const ids = new Set([...monologueQuestions, ...questions].map(question => question.id));
        const cached = useLocal ? readWritingCache('stackup.writing.v1:' + account + ':' + chapter, {}) : {};
        const drafts = {english: cached.monologue, ...cached.monologueAnswers, ...cached.answers};
        let completed = 0;
        for (const id of ids) {
            const key = id + ':input';
            const field = latestWritingField(remote[chapter]?.[key], pending[chapter]?.[key]);
            if (field) {
                try { if (writingHasAnswer(JSON.parse(field.value))) completed++; }
                catch { /* Unreadable cloud entries do not count as completed. */ }
                continue;
            }
            const draft = drafts[id];
            const input = Array.isArray(draft?.sentences)
                ? [...draft.sentences, draft.input].filter(Boolean).join('\n') : draft?.input;
            if (writingHasAnswer(input)) completed++;
        }
        const total = ids.size;
        return {chapter, completed, total, percent: total ? Math.round(completed / total * 100) : 0};
    });
}

// Reuse the existing My Page read. The tracker and My Page also refresh on a
// return from another device/tab, without reading Firestore on every keystroke.
let writingReadSequence=0;
let lastWritingRead=0;
function refreshWritingSummary(uid) {
    lastWritingRead=Date.now();
    const seq=++writingReadSequence;
    const original=missionState;
    const scope=writingAccountScope();
    const dataPromise=userDocument(uid).get({source:'server'}).then(snapshot=>snapshot.data()||{});
    dataPromise.then(data=>{
        if(seq!==writingReadSequence || scope!==writingAccountScope() || uid!==currentUserUid ||
           original!==missionState || !progressReady || testMode || beginnerCourse ||
           studyWritingDialog.open || writingTransfers.size) return;
        const home=entryScreen.style.display==='flex';
        const page=mypageArea.style.display==='block';
        if(!home && !page) return;
        const notice=document.getElementById('writing-refresh-status');
        if(notice)notice.hidden=true;
        const remote=data.stackUpHome||{};
        const fields=['writingIndex','writingPractice','writingWeek','writingLegacyGaps','studyActivity','studyActivityStart','rounds','roundsReset'];
        const updated={...missionState};
        let changed=JSON.stringify(accountWritingDrafts())!==JSON.stringify(data.studyWritingDrafts||{});
        for(const key of fields) {
            if(JSON.stringify(remote[key])!==JSON.stringify(updated[key]))changed=true;
            if(remote[key]===undefined)delete updated[key];
            else updated[key]=remote[key];
        }
        if(!changed)return;
        missionState=updated;
        rememberWritingDrafts(data);
        if(page) {
            renderStudyWritingHistory();
            renderDailyStudyChart(kstDay());
        }
        if(home) {
            renderRoundTracker([...new Set([...SCHEDULE.values()].map(item=>item.chapter))]);
            if(!makeupMissionDate && renderedHomeDate===kstDay())cacheHomePreview(kstDay());
        }
    },()=>{
        if(seq!==writingReadSequence || scope!==writingAccountScope())return;
        const notice=document.getElementById('writing-refresh-status');
        if(notice)notice.hidden=false;
    }).catch(error=>console.warn('작문 현황 표시 오류',error));
    return dataPromise;
}
function refreshVisibleWriting() {
    if(document.hidden || !currentUserUid || !progressReady || testMode || beginnerCourse ||
        studyWritingDialog.open || writingTransfers.size) return;
    if(entryScreen.style.display==='flex' || mypageArea.style.display==='block') {
        refreshWritingSummary(currentUserUid).catch(()=>{});
    }
}
document.addEventListener('visibilitychange',refreshVisibleWriting);
window.addEventListener('pageshow',event=>{if(event.persisted)refreshVisibleWriting()});
window.addEventListener('focus',()=>{if(Date.now()-lastWritingRead>3000)refreshVisibleWriting()});
window.addEventListener('online',refreshVisibleWriting);

let writingProgressRequest = 0;
async function renderMyWritingProgress() {
    const uid = currentUserUid;
    if (!uid) return;
    const localOnly = testMode;
    const account = localOnly ? 'test:' + uid : uid;
    const request = ++writingProgressRequest;
    const list = document.getElementById('writing-progress-list');
    const status = document.getElementById('writing-progress-status');
    const summary = document.getElementById('writing-progress-summary');
    const current = () => request === writingProgressRequest && currentUserUid === uid && localOnly === testMode &&
        mypageArea.style.display === 'block';
    status.textContent = '작문 기록을 불러오는 중이에요.';
    summary.textContent = '';
    list.replaceChildren();
    try {
        const [workbook, data] = await Promise.all([
            getWritingWorkbook(), localOnly ? {} : refreshWritingSummary(uid)
        ]);
        if (!current()) return;
        const rows = writingCompletionByChapter(workbook, data.stackUpWriting || {}, account, localOnly);
        let completedCount = 0;
        let questionCount = 0;
        for (const {chapter, completed, total, percent} of rows) {
            completedCount += completed;
            questionCount += total;
            const row = element('li');
            const button = missionButton('', 'ch-rate-box writing-progress-chapter', () => switchMainMode('lht', false, chapter));
            button.setAttribute('aria-label', `챕터 ${chapter} 작문 연습장 열기, 답변 ${total}개 중 ${completed}개 완료 (${percent}%)`);
            button.append(element('span', 'writing-chapter-label', 'CH ' + chapter),
                element('strong', 'rate-val', percent + '%'),
                element('span', 'rate-count', `${completed}/${total}`));
            row.append(button);
            list.append(row);
        }
        const percent = questionCount ? Math.round(completedCount / questionCount * 100) : 0;
        summary.textContent = `(${percent}%, ${completedCount}/${questionCount})`;
        status.textContent = '';
    } catch {
        if (current()) status.textContent = '작문 기록을 불러오지 못했어요. 마이페이지를 다시 열어 주세요.';
    }
}

async function openWritingWorkspace(chapter) {
    writingHost.hidden = false;
    try {
        if (writingWorkspace) {
            writingWorkspace.show(chapter);
            return;
        }
        writingHost.textContent = '작문 연습장을 준비하고 있어요.';
        const workbook = await getWritingWorkbook();
        if (currentAppMode !== 'lht' || !currentUserUid || writingHost.hidden) return;
        writingHost.textContent = '';
        writingWorkspace ??= initStackUpWriting({
            host: writingHost,
            accountId: () => currentUserUid && (testMode ? 'test:' + currentUserUid : currentUserUid),
            workbook,
            registerTextareaResizers,
            markup: document.getElementById('stackup-writing-view').innerHTML,
            catalog: () => {
                const entries = [...getExpressionSearchCatalog(), ...savedJubs.filter(jub => jub?.ch)
                    .map(jub => expressionSearchEntry(makeJubCard(jub), '줍줍'))];
                const seen = new Set();
                return entries.flatMap(entry => {
                    if (!entry.english || !entry.korean || seen.has(entry.english)) return [];
                    seen.add(entry.english);
                    return [{english: entry.english, korean: entry.korean, chapter: entry.card.wk, part: entry.area}];
                });
            }
        });
        writingWorkspace.show(chapter);
    } catch (error) {
        if (currentAppMode !== 'lht' || writingHost.hidden) return;
        const output = writingHost.shadowRoot || writingHost;
        const message = typeof stackUpWritingWorkbook === 'undefined'
            ? '교재 파일(lht-workbook.js)을 불러오지 못했어요. LHT 탭을 다시 눌러 주세요.'
            : '작문 연습장을 열지 못했어요. LHT 탭을 다시 눌러 주세요.';
        output.replaceChildren(element('p', '', message));
        console.error(error);
    }
}
function hideWritingWorkspace() {
    writingWorkspace?.hide();
    writingHost.hidden = true;
}
let fsrsListCards = [];
const learningListNames = { originals: '줍줍 문장', variants: '변형 문장', memos: '🐳 Deep Dive 뉘앙스' };

function normalizeExpressionSearch(text) {
    return String(text ?? '').normalize('NFKC').toLowerCase()
        .replace(/['’]/gu, '').replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim();
}

function expressionSearchEntry(card, area) {
    const english = sentenceText(card.data);
    const korean = card.data.trans || '';
    return {
        card, area, english, korean,
        englishSearch: normalizeExpressionSearch(english),
        koreanSearch: normalizeExpressionSearch(korean)
    };
}

function openExpressionSearch() {
    if (!currentUserUid || expressionSearchDialog.open) return;
    if (learningListKind) expressionSearchInput.value = '';
    learningListKind = '';
    setExpressionListHeading();
    refreshExpressionSearch();
    expressionSearchDialog.showModal();
}

function openLearningList(kind) {
    if (!currentUserUid || !progressReady || expressionSearchDialog.open || !Object.hasOwn(learningListNames, kind)) return;
    learningListKind = kind;
    expressionSearchInput.value = '';
    setExpressionListHeading();
    refreshExpressionSearch();
    expressionSearchDialog.showModal();
    expressionSearchDialog.querySelector('.jub-editor-close').focus();
    expressionSearchDialog.scrollTop = 0;
}

function setExpressionListHeading() {
    const title = learningListNames[learningListKind];
    document.getElementById('expression-search-title').textContent = title || '단어·표현 검색';
    expressionSearchResults.setAttribute('aria-label', title ? title + ' 목록' : '검색 결과');
    expressionSearchInput.placeholder = learningListKind === 'memos' ? '문장 또는 뉘앙스로 찾기' : '한글 또는 영어로 검색';
    expressionSearchInput.setAttribute('aria-label', expressionSearchInput.placeholder);
    expressionSearchInput.autofocus = !title;
    expressionSearchStudy.textContent = title ? '🔥 툭탁 연습' : '🔥 문장카드 학습';
}

function clearExpressionSearch() {
    if (expressionSearchDialog.open) expressionSearchDialog.close();
    learningListKind = '';
    expressionSearchInput.value = '';
    expressionSearchMatches = [];
    expressionSearchResults.replaceChildren();
}

function refreshExpressionSearch() {
    const query = normalizeExpressionSearch(expressionSearchInput.value);
    expressionSearchResults.replaceChildren();
    expressionSearchMore.hidden = true;
    expressionSearchActions.hidden = true;
    expressionSearchMatches = [];

    if (!query && !learningListKind) {
        expressionSearchStatus.textContent = '예: take a break, 쉬다';
        return;
    }

    const entries = learningListKind ? getLearningListEntries(learningListKind) : [
        ...getExpressionSearchCatalog(beginnerCourse), ...savedJubs.filter(jub => jub?.ch).map(jub =>
            expressionSearchEntry(makeJubCard(jub), '줍줍'))
    ];
    const alternate = typeof stackUpPredicatePattern === 'function' ? stackUpPredicatePattern(query) : null;
    const exact = [];
    const inflected = [];
    for (const entry of entries) {
        const memo = learningListKind === 'memos' ? normalizeExpressionSearch(entry.memo) : '';
        if (!query || entry.englishSearch.includes(query) || entry.koreanSearch.includes(query) || memo.includes(query)) exact.push(entry);
        else if (alternate && (alternate.test(entry.koreanSearch) || alternate.test(memo))) inflected.push(entry);
    }
    expressionSearchMatches = [...exact, ...inflected];
    const count = expressionSearchMatches.length.toLocaleString('ko-KR');
    expressionSearchStatus.textContent = learningListKind
        ? (expressionSearchMatches.length ? `${count}${learningListKind === 'memos' ? '개' : '문장'}`
            : query ? '일치하는 기록이 없어요.' : '아직 저장한 기록이 없어요.')
        : expressionSearchMatches.length ? `검색 결과 ${count}건` : '일치하는 문장이 없어요.';
    expressionSearchActions.hidden = !expressionSearchMatches.length;
    expressionSearchStudy.disabled = !expressionSearchMatches.some(entry => entry.card && entry.english && entry.korean);
    appendExpressionSearchResults();
}

function indexExpressionCatalog(catalog, foreign = false) {
    return Object.keys(catalog).sort().flatMap(chapter =>
        Object.entries(PART_LABELS).flatMap(([type, area]) => {
            const section = catalog[chapter][type];
            const label = foreign && type === 'mystory' ? 'MS' : area;
            return (section?.sentences || section?.chat || []).flatMap((data, idx) =>
                !data || data.type === 'note' ? [] : [expressionSearchEntry({
                    wk: chapter, type, idx, data, typeBadge: label,
                    audio: foreign ? section.audio || '' : playableCourseAudio(section.audio, data),
                    foreign: foreign ? 'Stack Up' : ''
                }, label)]);
        })
    );
}

let stackUpExpressionSearchCatalog;
function getExpressionSearchCatalog(includeStackUp = false) {
    expressionSearchCatalog ??= indexExpressionCatalog(studyCatalog);
    if (!includeStackUp || typeof studyData === 'undefined') return expressionSearchCatalog;
    stackUpExpressionSearchCatalog ??= indexExpressionCatalog(studyData, true);
    return [...expressionSearchCatalog, ...stackUpExpressionSearchCatalog];
}

function getLearningListEntries(kind) {
    if(kind==='memos')return whaleEntries();
    if (kind === 'fsrs') return fsrsListCards.map(card =>
        expressionSearchEntry(card, card.typeBadge || PART_LABELS[card.type] || '복습'));
    const collected = savedJubs.filter(jub => jub?.ch && jub.eng);
    if (kind === 'originals' || kind === 'variants') {
        const isVariant = kind === 'variants';
        return collected.filter(jub => isVariantJub(jub) === isVariant).map(jub => ({
            ...expressionSearchEntry(makeJubCard(jub), isVariant ? '변형' : '줍줍'),
            memo: jubCollectionMemo(jub)
        }));
    }
    return [];
}

function expressionSearchLocation(card, area) {
    if (!card) return area;
    if (card.foreign) return `Stack Up · Chapter ${card.wk} · ${area}`;
    if (beginnerCourse && studyCatalog[card.wk]) return StackUpBeginner.stepLabel(card.wk) + ' · ' + area;
    return `챕터 ${card.wk} · ${area}`;
}

function appendExpressionSearchResults() {
    const start = expressionSearchResults.childElementCount;
    const end = start + expressionSearchPageSize;
    for (const { card, area, english, korean, memo } of expressionSearchMatches.slice(start, end)) {
        const result = element('li', 'jub-collection-chapter expression-search-item');
        const text = element('div', 'jub-collection-text');
        text.append(element('p', 'expression-search-location', expressionSearchLocation(card, area)));
        if (english) {
            const sentence = element('strong', 'expression-search-english', english);
            sentence.lang = 'en';
            text.append(sentence);
        }
        if (korean) text.append(element('p', 'expression-search-korean', korean));
        if (card?.data.ipa) text.append(element('p', 'jub-collection-ipa', card.data.ipa));
        if (memo) text.append(element('p', 'expression-list-memo', memo));
        if (learningListKind && card && english && korean) {
            const rating = cardStatus(card) || '미평가';
            const badge = element('span', 'expression-list-rating', rating);
            badge.dataset.status = rating;
            text.append(badge);
            if (learningListKind === 'fsrs') {
                const one = missionButton('한 문장 연습','study-action fsrs-one',()=>studyExpressionSearch(card));
                text.append(one);
            }
        }
        result.append(text);
        expressionSearchResults.append(result);
    }
    expressionSearchMore.hidden = end >= expressionSearchMatches.length;
}

function studyExpressionSearch(single = null) {
    const cards = single ? [single] : expressionSearchMatches.filter(entry => entry.card && entry.english && entry.korean).map(entry => entry.card);
    if (!cards.length) return;
    if (!progressReady) {
        expressionSearchStatus.textContent = '학습 기록을 불러오는 중이에요.';
        return;
    }
    const previousMode = currentAppMode;
    const wasMyPage = mypageArea.style.display === 'block';
    const scrollArea = document.getElementById('main-scroll-area');
    const scrollTop = scrollArea.scrollTop;
    const searchScroll = expressionSearchDialog.scrollTop;
    const listKind = learningListKind;
    expressionSearchDialog.close();
    switchMainMode('quiz');
    quizOrigin = {
        view: listKind ? 'learning-list' : 'search',
        restore() {
            if (previousMode === 'home') showEntryScreen();
            else switchMainMode(previousMode);
            if (wasMyPage) toggleMyPageView();
            scrollArea.scrollTop = scrollTop;
            document.getElementById(listKind ? 'my-learning-list-' + listKind : 'expression-search-button')?.focus({ preventScroll: true });
            if (listKind) refreshExpressionSearch();
            expressionSearchDialog.showModal();
            expressionSearchStudy.focus({ preventScroll: true });
            expressionSearchDialog.scrollTop = searchScroll;
        }
    };
    showQuizCards(cards);
}

function printExpressionSearch() {
    if (!expressionSearchMatches.length) return;
    const cards = expressionSearchMatches.map(({ card, area, english, korean, memo }) => ({
        eng: english, kor: korean, ipa: card?.data.ipa, memo: memo ?? (card && whaleMemo(card)),
        source: expressionSearchLocation(card, area)
    }));
    const name = learningListNames[learningListKind] || '검색 결과';
    const query = expressionSearchInput.value.trim();
    const title = `Stack Up - ${name}${query ? ' · ' + query : ''} · ${cards.length}${learningListKind === 'memos' ? '개' : '문장'}`;
    void openSentencePrintDocument(cards, title);
}

expressionSearchInput.addEventListener('input', refreshExpressionSearch);
expressionSearchMore.addEventListener('click', () => {
    const start = expressionSearchResults.childElementCount;
    appendExpressionSearchResults();
    const firstNewResult = expressionSearchResults.children[start];
    if (firstNewResult) {
        firstNewResult.tabIndex = -1;
        firstNewResult.focus();
    }
});

;
/* app.js */
// ==========================================
    // 1. FIREBASE 초기화 및 엔진 가동
    // ==========================================
    let studyCatalog = beginnerCourse || typeof studyData === 'undefined' ? {} : studyData;
    let stopBeginnerAccessWatch;
    const firebaseConfig = {
            apiKey: "AIzaSyDa1T4SCiHKrWjE077VE027eJMfSa4LKcQ", authDomain: "study-koboogy.firebaseapp.com",
            projectId: "study-koboogy", storageBucket: "study-koboogy.firebasestorage.app",
            messagingSenderId: "886555559774", appId: "1:886555559774:web:7eec83679a72d9fedd31cf"
        };

    let auth, db;
    try {
        if (!firebase.apps.length) { firebase.initializeApp(firebaseConfig); }
        auth = firebase.auth(); 
        db = firebase.firestore();

        auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL);

        auth.onAuthStateChanged(async (user) => {
            stopScheduleWatch?.();
            stopScheduleWatch = null;
            if (!beginnerCourse) StackUpBeginner.syncHeader(user);
            if (user) {
                if (beginnerCourse) await initializeBeginnerHome(user);
                else await initializeSignedInHome(user);
            } else {
                stopBeginnerAccessWatch?.();
                if (beginnerCourse) {
                    StackUpBeginner.exit();
                    return;
                }
                closeQuizMic();
                testMode = false;
                writingWorkspace?.reset();
                hideWritingWorkspace();
                currentUserUid = null;
                currentMemberId = '';
                missionPromptOwner = '';
                promptedMissionDate = '';
                shownMissionDay = '';
                if (missionDayDialog.open) missionDayDialog.close();
                setFirstPasswordChange(false);
                if (passwordDialog.open) passwordDialog.close();
                headerActions.hidden = true;
                clearExpressionSearch();
                progressReady = false;
                hideMemberAdmin();
                document.getElementById('test-controls').hidden = true;
                clearMissionState();
                sessionRecordCache.forEach(releaseQuizRecordingSource);
                sessionRecordCache.clear();
                pendingQuizRatings.clear();
                loginScreen.style.display = 'flex';
                document.querySelector('.main-content').inert = false;
                document.getElementById('app-startup-error').hidden = true;
                document.body.classList.remove('app-starting');
                clearHomePreview();
                const savedId = localStorage.getItem('stackup_v2_saved_id');
                if (savedId) {
                    document.getElementById('user-id').value = savedId;
                    document.getElementById('remember-id').checked = true;
                }
            }
        });
    } catch (error) {
        showStartupError(error);
    }

    function showStartupError(error) {
        console.error('스택업 시작 오류:', error);
        document.getElementById('app-startup-error').hidden = false;
    }

    async function initializeBeginnerHome(user) {
        const uid = user.uid;
        currentUserUid = uid;
        currentMemberId = '';
        progressReady = false;
        const main = document.querySelector('.main-content');
        main.inert = true;
        stopBeginnerAccessWatch?.();
        try {
            const catalog = await StackUpBeginner.loadCatalog(uid);
            if (uid !== currentUserUid || auth.currentUser?.uid !== uid) return;
            if (!catalog) {
                StackUpBeginner.exit();
                return;
            }
            stopBeginnerAccessWatch = StackUpBeginner.watchAccess(uid, permitted => {
                if (permitted) return;
                progressReady = false;
                currentUserUid = null;
                studyCatalog = {};
                hideMemberAdmin();
                stopAll();
                closeQuizMic();
                main.inert = true;
                document.body.classList.add('app-starting');
                StackUpBeginner.exit();
            });
            const adminAccess = checkAdminAccess(uid);
            const [profile, snapshot, allowed] = await Promise.all([
                db.collection('studyUsers').doc(uid).get({source: 'server'}),
                requestedTestMode ? null : userDocument(uid).get({source: 'server'}),
                adminAccess
            ]);
            if (uid !== currentUserUid || auth.currentUser?.uid !== uid) return;
            if (requestedTestMode && !allowed) {
                switchTestMode(false);
                return;
            }
            testMode = requestedTestMode;
            loadTestDate();
            studyCatalog = catalog;
            const previous = testMode ? readTestProgress() : snapshot.data() || {};
            const patch = testMode ? null : StackUpBeginner.legacyProgressPatch(previous, catalog);
            const data = patch && (previous.rounds || previous.ratings || previous.saved)
                ? await transactProgress(uid, current => {
                    const update = StackUpBeginner.legacyProgressPatch(current, catalog);
                    return {patch: update, value: update ? mergeMissionMaps(current, update) : current};
                }) : previous;
            if (uid !== currentUserUid || auth.currentUser?.uid !== uid) return;
            const account = profile.data() || {};
            currentMemberId = typeof account.userId === 'string' ? account.userId : '';
            expressionSearchCatalog = null;
            applyLoadedProgress(data);
            buildStudyNavigation();
            showEntryScreen();
            headerActions.hidden = false;
            loginScreen.style.display = 'none';
            document.body.classList.remove('app-starting');
            main.inert = false;
            setFirstPasswordChange(account.passwordChanged === false);
            if (StackUpBeginner.openReviewOnLoad) {
                const url = new URL(location.href);
                url.hash = '';
                history.replaceState(history.state, '', url);
                if (account.passwordChanged !== false) startBeginnerReview();
            }
        } catch (error) {
            if (uid !== currentUserUid || auth.currentUser?.uid !== uid) return;
            if (error.code === 'permission-denied') StackUpBeginner.exit();
            else showStartupError(error);
        }
    }

    async function initializeSignedInHome(user) {
        currentUserUid = user.uid;
        currentMemberId = '';
        progressReady = false;
        document.body.classList.add('app-starting');
        const main = document.querySelector('.main-content');
        try {
            const preview = requestedTestMode ? null : readHomePreview(user.uid);
            if (!requestedTestMode) {
                main.inert = true;
                const pending = element('p', 'mission-empty', '학습 기록을 불러오고 있어요.');
                showEntryScreen(preview || [[pending], []]);
                headerActions.hidden = false;
                loginScreen.style.display = 'none';
                document.body.classList.remove('app-starting');
            }
            let recordings = requestedTestMode ? null : restoreMissionRecordings(user.uid);
            const adminAccess = checkAdminAccess(user.uid);
            const profile = await userDocument(user.uid).get({ source: 'server' });
            const allowed = requestedTestMode ? await adminAccess : false;
            if (auth.currentUser?.uid !== user.uid) return;
            if (requestedTestMode && !allowed) {
                switchTestMode(false);
                return;
            }
            testMode = requestedTestMode;
            loadTestDate();
            recordings ||= restoreMissionRecordings(user.uid);
            initialMissionRecordings = recordings;
            const profileData = profile.data() || {};
            currentMemberId = typeof profileData.userId === 'string' ? profileData.userId : '';
            watchSchedule(user.uid,profileData);
            const progress = testMode ? readTestProgress() : profileData;
            applyLoadedProgress(progress);
            if (!requestedTestMode) renderStackUpHome();
            else showEntryScreen();
            main.inert = false;
            headerActions.hidden = false;
            loginScreen.style.display = 'none';
            document.body.classList.remove('app-starting');
            setFirstPasswordChange(profileData.passwordChanged === false);
            void recordings.then(() => {
                if (initialMissionRecordings === recordings) initialMissionRecordings = null;
                if (auth.currentUser?.uid !== user.uid) return;
                syncProgressRecorder();
                if (entryScreen.style.display === 'flex' && missionRecordings.size) {
                    renderHomeMissionRecording();
                }
            });

            if (profile.exists && !testMode) {
                void profile.ref.set({ lastLoginAt: new Date().toISOString() }, { merge: true }).catch(() => {});
            }
        } catch (error) {
            if (auth.currentUser?.uid === user.uid) showStartupError(error);
        }
    }

    let isShadowing = localStorage.getItem(coursePreference('stackup_v2_shadowing')) === 'true', 
        isQuizMode = false,
        currentRepeat = 0, stopTime = 0, isAutoPlaying = false,
        currentUserUid = null, currentMemberId = '', cardStats = {}, savedJubs = [], progressReady = false;

    let studyListeningRange = null;
    let studyPlaybackRows = [];
    let studyPlaybackIndex = -1;
    let studySegment = null;
    let studyAudioFrame = 0;
    let studyRepeatLimit = Number(localStorage.getItem(coursePreference('stackup_v2_repeat'))) || 2;
    const studyPlaybackSpeeds = [0.2, 0.5, 0.7, 1];
    const savedStudyPlaybackSpeed = Number(localStorage.getItem(coursePreference('stackup_v2_study_speed')) || localStorage.getItem(coursePreference('stackup_v2_speed')));
    let studyPlaybackSpeed = studyPlaybackSpeeds.includes(savedStudyPlaybackSpeed)
        ? savedStudyPlaybackSpeed : (savedStudyPlaybackSpeed === 0.3 ? 0.2 : 1);
    let lastStudyChapter = localStorage.getItem(coursePreference('stackup_v2_last_study_ch')) || null;
    let lastStudyType = localStorage.getItem(coursePreference('stackup_v2_last_study_type')) || null;



    let quizRoundCards = new Set();
    const pendingQuizRatings = new Map();
    let savingQuizRound = null;
    let quizOrigin = null;
    let currentAppMode = 'study'; // 학습과 툭탁
    let activeQuizTypes = beginnerCourse ? ['mystory', 'jubjub'] : ['mystory', 'useful_mystory', 'live_mystory', 'grammar', 'realconvo', 'useful_realconvo', 'live_realconvo'];
    let activeQuizChapters = [];
    let quizPool = [];
    let currentQuizIndex = 0;
    
    let shuffledQuizIndices = []; // 섞어둔 카드 순서(재생목록)를 기억할 배열
    let currentRandomStep = 0;    // 현재 재생목록의 몇 번째를 보고 있는지 추적



    let isAutoQuizMode = false;
    let autoStepTimer1, autoStepTimer2, quizAudioEnded;

    let isRandomQuiz = false;

    let recordedAudioUrl = null;
    let sessionRecordCache = new Map();
    let quizMemoMode = false;
    let autoQuizPace = 1.7;
    let autoQuizRepeat = [1, 2, 3].includes(Number(localStorage.getItem(coursePreference('stackup_v3_quiz_repeat'))))
        ? Number(localStorage.getItem(coursePreference('stackup_v3_quiz_repeat'))) : 2;
    // Native media playback remains on one source through listening and response pauses.
    const sequencePlayer = document.getElementById('continuous-audio-player');
    const sequenceRate = 22050;
    let continuousPlayback = null;
    let audioPreparation = null;

    function prepareContinuousAudio(form, sources) {
        audioPreparation?.abort.abort();
        const Decoder = window.OfflineAudioContext || window.webkitOfflineAudioContext;
        const abort = new AbortController();
        const state = {form, abort, buffers: null};
        audioPreparation = state;
        const button = form.querySelector('button[type="submit"]');
        const status = form.querySelector('.continuous-audio-status');
        button.disabled = false;
        status.textContent = '';
        const paths = [...new Set(sources.filter(Boolean))];
        if (!paths.length) return;
        const fallbackMessage = '일반 재생으로 시작할 수 있어요. 화면을 끄면 재생이 멈출 수 있어요.';
        if (!Decoder) {
            status.textContent = fallbackMessage;
            return;
        }
        let decoder;
        try { decoder = new Decoder(1, 1, sequenceRate); }
        catch {
            status.textContent = fallbackMessage;
            return;
        }
        const buffers = new Map();
        let bytes = 0;
        button.disabled = true;
        status.textContent = '음원 준비 중…';
        (async () => {
            for (const path of paths) {
                const response = await fetch(path, {signal:abort.signal});
                if (!response.ok && !abort.signal.aborted && form.closest('dialog')?.id === 'quiz-auto-dialog' && [404,410].includes(response.status)) {
                    unavailableQuizAudio.add(path);
                    status.textContent='없는 음원은 문장 길이에 맞춰 말할 시간을 드려요.';
                    continue;
                }
                if (!response.ok) throw new Error('Audio is unavailable');
                const decoded = await decoder.decodeAudioData(await response.arrayBuffer());
                if (abort.signal.aborted) return;
                bytes += decoded.length * 2;
                if (bytes > 64 * 1024 * 1024) throw new Error('Audio range is too large');
                const pcm = new Int16Array(decoded.length);
                const left = decoded.getChannelData(0);
                const right = decoded.numberOfChannels > 1 ? decoded.getChannelData(1) : left;
                for (let i = 0; i < pcm.length; i++) {
                    pcm[i] = Math.round(Math.min(1, Math.max(-1, (left[i] + right[i]) * 0.5)) * 32767);
                }
                buffers.set(path, pcm);
            }
            state.buffers = buffers;
            status.textContent = '';
        })().catch(() => {
            if (!abort.signal.aborted) status.textContent = fallbackMessage;
        }).finally(() => {
            if (audioPreparation === state && !abort.signal.aborted) button.disabled = false;
        });
    }

    for (const dialogId of ['study-listen-dialog', 'quiz-auto-dialog']) {
        const dialog = document.getElementById(dialogId);
        dialog.addEventListener('close', () => {
            if (!dialog.open && audioPreparation?.form.closest('dialog') === dialog) {
                audioPreparation.abort.abort();
                audioPreparation = null;
            }
        });
    }

    function makeContinuousTrack(buffers) {
        if (!buffers) return null;
        const parts = [];
        const silent = new Map();
        let samples = 0;
        function append(pcm) {
            samples += pcm.length;
            if (samples * 2 > 80 * 1024 * 1024) throw new Error('Playback sequence is too long');
            parts.push(pcm);
        }
        return {
            get position() { return samples / sequenceRate; },
            silence(duration) {
                const length = Math.max(0, Math.round(duration * sequenceRate));
                if (!length) return;
                if (!silent.has(length)) silent.set(length, new Int16Array(length));
                append(silent.get(length));
            },
            audio(path, start, end) {
                const pcm = buffers.get(path);
                const from = Math.max(0, Math.round(start * sequenceRate));
                const to = Math.min(pcm?.length || 0, Math.round(end * sequenceRate));
                if (to <= from) throw new Error('Invalid audio range');
                append(pcm.subarray(from, to));
            },
            blob() {
                const header = new DataView(new ArrayBuffer(44));
                for (const [offset, label] of [[0, 'RIFF'], [8, 'WAVEfmt '], [36, 'data']]) {
                    for (let i = 0; i < label.length; i++) header.setUint8(offset + i, label.charCodeAt(i));
                }
                for (const [offset, value] of [[4, 36 + samples * 2], [16, 16], [24, sequenceRate], [28, sequenceRate * 2], [40, samples * 2]]) {
                    header.setUint32(offset, value, true);
                }
                for (const [offset, value] of [[20, 1], [22, 1], [32, 2], [34, 16]]) header.setUint16(offset, value, true);
                return new Blob([header.buffer, ...parts], {type: 'audio/wav'});
            }
        };
    }

    function startContinuousPlayback(kind, blob, entries, speed, initial = 0) {
        const url = URL.createObjectURL(blob);
        const state = {kind, url, entries, active: initial, speed, pendingPosition: entries[initial].at};
        continuousPlayback = state;
        sequencePlayer.src = url;
        sequencePlayer.playbackRate = speed;
        sequencePlayer.play().catch(() => {
            if (continuousPlayback !== state) return;
            endAutoQuiz();
            stopAll();
            if (kind === 'quiz') renderQuizCard();
            showAppNotice('재생을 시작하지 못했어요. 다시 시도해 주세요.');
        });
    }

    function stopContinuousPlayback() {
        if (!continuousPlayback) return;
        const {url} = continuousPlayback;
        continuousPlayback = null;
        sequencePlayer.pause();
        sequencePlayer.removeAttribute('src');
        sequencePlayer.load();
        URL.revokeObjectURL(url);
    }

    sequencePlayer.addEventListener('loadedmetadata', () => {
        if (!continuousPlayback) return;
        const position = continuousPlayback.pendingPosition;
        sequencePlayer.playbackRate = continuousPlayback.speed;
        continuousPlayback.pendingPosition = null;
        if (position > 0) sequencePlayer.currentTime = position;
    });
    sequencePlayer.addEventListener('timeupdate', syncContinuousPlayback);
    sequencePlayer.addEventListener('seeked', syncContinuousPlayback);
    document.addEventListener('visibilitychange', () => {
        if (!document.hidden) syncContinuousPlayback();
    });
    sequencePlayer.addEventListener('ended', () => {
        if (!sequencePlayer.ended) return;
        const state = continuousPlayback;
        if (state?.kind === 'quiz') {
            for (const entry of state.entries.slice(state.active)) markContinuousQuizCard(entry);
            void finishQuizRound();
        } else if (state?.kind === 'study') stopAll();
    });

    function markContinuousQuizCard(entry) {
        const card = quizPool[entry.index];
        if (card) quizRoundCards.add(partRoundKey(card) + '_' + cardKey(card));
    }

    function syncContinuousPlayback() {
        const state = continuousPlayback;
        if (!state || state.pendingPosition !== null || sequencePlayer.seeking) return;
        const position = sequencePlayer.currentTime;
        const index = Math.max(0, state.entries.findLastIndex(entry => entry.at <= position));
        const entry = state.entries[index];
        if (state.kind === 'study') {
            state.active = index;
            highlightStudySentence(entry.index);
            return;
        }
        if (index !== state.active || currentQuizIndex !== entry.index) {
            if (index > state.active) state.entries.slice(state.active, index).forEach(markContinuousQuizCard);
            state.active = index;
            currentQuizIndex = entry.index;
            if (isRandomQuiz) currentRandomStep = index;
            renderQuizCard();
        }
        const card = document.getElementById('quiz-card-element');
        if (card?.dataset.step === 'korean' && position >= entry.reveal) toggleQuizCardFields();
    }

    const MAX_RECORDING_MS = 5 * 60 * 1000;
    let activeCapture = null;
    let quizMic = null;
    window.addEventListener('pagehide', closeQuizMic);
    let playbackRequest = 0;

    const loginScreen = document.getElementById('login-screen'),
          entryScreen = document.getElementById('entry-screen'),
          headerActions = document.getElementById('header-actions'),
          mypageArea = document.getElementById('mypage-area'),
          mainStudyContainer = document.getElementById('main-study-container'),
          quizSetupArea = document.getElementById('quiz-setup-area'),
          quizPlayArea = document.getElementById('quiz-play-area'),
          quizCardRenderZone = document.getElementById('quiz-card-render-zone'),
          statusIcon = document.getElementById('global-status-icon'),
          studySentenceNav = document.getElementById('study-sentence-nav'),
          previousStudySentence = document.getElementById('study-sentence-previous'),
          nextStudySentence = document.getElementById('study-sentence-next'),
          player = document.getElementById('player'),
          practiceBarSection = document.getElementById('practice-bar-section'),
          sidebar = document.getElementById('sidebar');

    function convertIdToEmail(pureId) { return pureId.includes("@") ? pureId : `${pureId}@study.com`; }

    function handleLoginSubmit() {
        if (!auth) { alert("Firebase 세팅을 확인해 주세요!"); return; }
        const idInput = document.getElementById('user-id').value.trim();
        const pwInput = document.getElementById('user-pw').value;
        const rememberChk = document.getElementById('remember-id').checked;

        if (!idInput || !pwInput) { alert("아이디와 비밀번호를 입력해 주세요!"); return; }

        if (rememberChk) {
            localStorage.setItem('stackup_v2_saved_id', idInput);
        } else {
            localStorage.removeItem('stackup_v2_saved_id');
        }

        auth.signInWithEmailAndPassword(convertIdToEmail(idInput), pwInput)
            .catch((err) => alert("로그인 실패: " + err.message));
    }
    
    document.getElementById('user-pw').addEventListener('keypress', e => { if (e.key === 'Enter') handleLoginSubmit(); });
    async function handleLogout() {
        closeQuizMic();
        endAutoQuiz();
        stopAll();
        if (!auth) return;
        await auth.signOut();
        clearHomePreview();
        location.reload();
    }

    // 💡 첫 진입 화면 제어 (엔트리 화면 모드 탭 완벽 숨김 + 스크롤 최상단 3단 리셋)
    function syncMainModeTabs(mode) {
        for (const tab of ['study', 'quiz', 'jub', 'lht']) {
            const button = document.getElementById('btn-' + tab + '-mode');
            button.classList.toggle('active', mode === tab);
            button.setAttribute('aria-pressed', mode === tab);
        }
    }

    function showEntryScreen(preview = null, trackerReturn = null) {
        if (preview) showWeeklyPreview(currentUserUid, kstDay());
        visitBeginnerPage('home');
        closeQuizMic();
        const entryId = ++homeEntryId;
        setTrackerStudyOrigin(null);
        currentAppMode = 'home';
        isQuizMode = false;
        syncMainModeTabs('home');
        document.getElementById('jub-collection').hidden = true;
        hideWritingWorkspace();
        quizOrigin = null;
        endAutoQuiz();
        dailyReview = null;
        quizRoundCards = new Set();
        restoreStudyDisplayAfterMission();
        document.body.classList.remove('mission-study', 'mission-quiz', 'beginner-progress-mission');
        document.getElementById('home-mission-notice').hidden = true;
        document.body.classList.add('stack-home');
        if (preview) {
            document.getElementById('today-heading').textContent = '🔥 오늘의 미션';
            document.getElementById('mission-back-today').hidden = true;
            renderHomeSharePreview(preview[0]);
            HOME_PREVIEW_SECTIONS.forEach((id, index) => document.getElementById(id).replaceChildren(...preview[index]));
        } else {
            renderStackUpHome();
        }
        // 엔트리 화면 진입 시 상단 모드 탭 보이지 않게 숨기기
        const topLeftModes = document.getElementById('top-left-modes');
        if (topLeftModes) topLeftModes.style.display = 'flex';

        entryScreen.style.display = 'flex'; 
        
        mainStudyContainer.style.display = 'none';
        quizSetupArea.style.display = 'none';
        quizPlayArea.style.display = 'none';
        mypageArea.style.display = 'none';
        practiceBarSection.style.display = 'none';
        closeStudySidebar();
        
        document.body.classList.remove('quiz-mode-active');
        stopAll();

        // 🔝 엔트리 화면 진입 시 탑 버튼 무조건 강제 숨김
        const topBtn = document.getElementById('scrollTopBtn');
        if (topBtn) topBtn.style.display = 'none';

        // 💡 화면 렌더링 딜레이를 완벽히 뚫고 스크롤을 무조건 0으로 끌어올림!
        // 💡 1048번째 줄 에러 완벽 해결 (document.gif(...) 오타 제거)
        const resetScroll = () => {
            if (entryId !== homeEntryId || !document.body.classList.contains('stack-home')) return;
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
            document.body.scrollTop = 0; 
            document.documentElement.scrollTop = 0;
            
            const scrollArea = document.getElementById('main-scroll-area');
            if (scrollArea) {
                scrollArea.scrollTo({ top: 0, left: 0, behavior: 'instant' });
                scrollArea.scrollTop = 0;
            }
        };

        if (trackerReturn) {
            document.getElementById('main-scroll-area').scrollTo({ top: trackerReturn.scrollTop, behavior: 'instant' });
            document.getElementById(trackerReturn.partId)?.focus({ preventScroll: true });
            return;
        }
        resetScroll();
        setTimeout(resetScroll, 50);
        setTimeout(resetScroll, 300);
        setTimeout(resetScroll, 600);
    }


    function userDocument(uid = currentUserUid) {
        return db.collection(beginnerCourse ? 'beginnerProgress' : 'studyUsers').doc(uid);
    }

    function applyLoadedProgress(data) {
        data = withSharedJubProgress(data);
        cardStats = data.cardStats || {};
        savedJubs = Array.isArray(data.jubs) ? data.jubs.map(normalizeDay60Jub).map(jub => {
            const chapter = beginnerJubChapter(jub);
            return chapter === jub.ch ? jub : {...jub, ch: chapter};
        }) : [];
        jubRewards = data.jubRewards || {};
        deepDiveState = data.stackUpDeepDive || {};
        loadMissionState(data);
        rememberWritingDrafts(data);
        progressReady = true;
    }

    async function fetchUserProgressFromFirestore() {
        const uid = currentUserUid;
        progressReady = false;
        cardStats = {};
        savedJubs = [];
        jubRewards = {};
        deepDiveState = {};
        deepFilter='';document.getElementById('deep-assist')?.close();talkSelection.clear();if(talkDialog.open)talkDialog.close();
        if(deepDialog?.open)deepDialog.close();
        try {
            const data = await readProgressDocument(uid);
            if (uid !== currentUserUid) return;
            await restoreMissionRecordings(uid);
            if (uid !== currentUserUid) return;
            applyLoadedProgress(data);
            renderStackUpHome();
            updateMyPageStatisticsUI();
            renderJubCollection();
            if (expressionSearchDialog.open) refreshExpressionSearch();
            if (currentAppMode === 'study' && mainStudyContainer.style.display === 'block' && lastStudyChapter) {
                loadContent(lastStudyChapter, lastStudyType, document.querySelector('.sub-item.active'));
            }
        } catch (error) {
            console.error('회원 기록을 불러오지 못했습니다.', error);
            alert('회원 기록을 불러오지 못했어요. 새로고침해서 다시 연결해 주세요.');
        }
    }

    function setStudyToolbarVisible(visible) {
        practiceBarSection.style.display = 'block';
        practiceBarSection.inert = !visible;
    }

    function toggleMyPageView() {
        if (beginnerCourse && mypageArea.style.display === 'block' && !restoringBeginnerPage) {
            goBackInBeginner();
            return;
        }
        if (mypageArea.style.display !== 'block') visitBeginnerPage('mypage');
        closeQuizMic();
        quizOrigin = null;
        endAutoQuiz();
        dailyReview = null;
        quizRoundCards = new Set();
        restoreStudyDisplayAfterMission();
        setTrackerStudyOrigin(null);
        document.body.classList.remove('stack-home', 'mission-study', 'mission-quiz', 'beginner-progress-mission');
        stopAll();
        entryScreen.style.display = 'none';
        if (mypageArea.style.display === 'block') { 
            mypageArea.style.display = 'none'; 
            if (currentAppMode === 'home') showEntryScreen();
            else switchMainMode(currentAppMode); 
        } else {
            prepareMemberList();
            updateMyPageStatisticsUI();
            document.getElementById('jub-collection').hidden = true;
            hideWritingWorkspace();
            mainStudyContainer.style.display = 'none';
            quizSetupArea.style.display = 'none';
            quizPlayArea.style.display = 'none';
            setStudyToolbarVisible(false);
            closeStudySidebar();
            mypageArea.style.display = 'block';
            renderFsrsDashboard();
            if (!beginnerCourse) void renderMyWritingProgress();
            document.getElementById('main-scroll-area').scrollTop = 0;
            
            document.getElementById('top-left-modes').style.display = 'flex';
            syncMainModeTabs('mypage');
            
            document.body.classList.remove('quiz-mode-active');
        }
    }

    const RATINGS = { '술술': '🔵', '버벅': '🟡', '막힘': '🔴' };

    function cardStatus(card) {
        const value = cardStats[cardEvaluationKey(card)];
        return Object.hasOwn(RATINGS, value) ? value : null;
    }

    function statsFor(cards) {
        const counts = { '술술': 0, '버벅': 0, '막힘': 0 };
        for (const card of new Map(cards.map(card => [cardKey(card), card])).values()) {
            const rating = cardStatus(card);
            if (rating) counts[rating]++;
        }
        return counts;
    }

    async function saveSentenceStatusToCloud(card, status) {
        if (!progressReady || !currentUserUid) throw new Error('회원 기록을 불러오는 중이에요.');
        const key = cardEvaluationKey(card);
        const now = simulatedNow();
        const day = kstDay(now);
        const effectiveDay = isoDay(utcDay(day) + DAY_MS);
        await updateMissionState((state, data) => {
            const stored = state.practiceReviews?.[key];
            const memory = reviewMemoryForDate(state, day)[key] ||
                scheduledReviewInputs(day, new Map([[key, card]]), state).memory[key];
            if ((stored?.memory.last_review ?? -Infinity) > now || (memory?.last_review ?? -Infinity) > now) {
                throw new Error('이 카드에는 더 최근의 평가가 저장되어 있어요.');
            }
            const result = StackUpFsrs.rate(memory, status, now, getReviewSettings(state.reviewSettings).retention / 100);
            const priorStatus = stored?.effectiveDay === effectiveDay ? stored.priorStatus : data.cardStats?.[key] ?? null;
            return {
                cardStats: { [key]: status },
                stackUpHome: {
                    practiceReviews: { [key]: { effectiveDay, priorStatus, memory: result } },
                    ...studyActivityPatch(state, day, 'quiz', [cardKey(card)])
                }
            };
        }, { refreshHome: false });
        if (mypageArea.style.display === 'block') updateMyPageStatisticsUI();
    }

    const STUDY_ACTIVITY_MODES = ['missionRecord', 'missionReview', 'study', 'quiz', 'jub', 'variant', 'writing'];

    function studyActivityPatch(state, date, mode, keys) {
        if (!keys.length) return {};
        const previous = state.studyActivity?.[date]?.byMode?.[mode] || [];
        return {
            studyActivityStart: state.studyActivityStart && state.studyActivityStart < date ? state.studyActivityStart : date,
            studyActivity: {[date]: {byMode: {[mode]: [...new Set([...previous, ...keys])]}}}
        };
    }

    function missionStudyActivityDay(missionDate, completedAt) {
        const previousGraceDay = kstDay(completedAt - MISSION_GRACE_MS);
        return missionDate === previousGraceDay ? missionDate : kstDay(completedAt);
    }

    function completedMissionStudyActivity(state, oldest, latest) {
        const result = new Map();
        function add(date, mode, keys) {
            if (!date || date < oldest || date > latest || !keys.length) return;
            if (!result.has(date)) result.set(date, {missionRecord:[], missionReview:[]});
            result.get(date)[mode].push(...keys);
        }
        for (const [date, entry] of Object.entries(state.days || {})) {
            if (!entry || (!SCHEDULE.has(date) && !optionalReviewDay(date))) continue;
            const recorded = Date.parse(entry.recordedAt);
            if (Number.isFinite(recorded)) {
                add(missionStudyActivityDay(date, recorded), 'missionRecord', Object.keys(entry.recordingRatings || {}));
            }
            const review = entry.review;
            const doneAt = Date.parse(review?.completedAt);
            const completed = Number.isFinite(doneAt) ? missionStudyActivityDay(date, doneAt) : null;
            for (const key of review?.keys || []) {
                if (review.done?.[key]) add(review.studyActivityDays?.[key] || completed || date, 'missionReview', [key]);
            }
        }
        for (const [date, review] of Object.entries(state.beginnerReviewPlans || {})) {
            const doneAt = Date.parse(review?.completedAt);
            for (const key of review?.keys || []) {
                if (review.done?.[key]) add(review.studyActivityDays?.[key] ||
                    (Number.isFinite(doneAt) ? missionStudyActivityDay(date, doneAt) : date), 'missionReview', [key]);
            }
        }
        if (beginnerCourse) {
            for (const [date, chapters] of Object.entries(state.beginnerDates || {})) {
                for (const [chapter, stamp] of Object.entries(chapters || {})) {
                    const recorded = Date.parse(stamp);
                    if (!Number.isFinite(recorded)) continue;
                    const activityDay = missionStudyActivityDay(date, recorded);
                    if (activityDay < oldest || activityDay > latest) continue;
                    add(activityDay, 'missionRecord', makeChapterCards(chapter, ['mystory']).map(cardKey));
                }
            }
        }
        return result;
    }

    function datedJubAdditions(entries, oldest, latest) {
        const days = new Map();
        for (const entry of entries) {
            if (!entry?.ch || !entry.eng || entry.id == null) continue;
            const createdAt = Date.parse(entry.createdAt);
            if (!Number.isFinite(createdAt)) continue;
            const date = testMode && entry.jubReviewDay ? entry.jubReviewDay : kstDay(createdAt);
            if (date < oldest || date > latest) continue;
            if (!days.has(date)) days.set(date, {jub:[], variant:[]});
            const mode = isVariantJub(entry) ? 'variant' : 'jub';
            days.get(date)[mode].push(cardEvaluationKey(makeJubCard(entry)));
        }
        return days;
    }

    function dailyStudiedCards(state, day, jubs = []) {
        const oldest = isoDay(utcDay(day) - 6 * DAY_MS);
        const recovered = completedMissionStudyActivity(state, oldest, day);
        const additions = datedJubAdditions(jubs, oldest, day);
        const firstStudies = new Map();
        for (const [key, date] of Object.entries(state.beginnerLearned || {})) {
            if (date < oldest || date > day) continue;
            if (!firstStudies.has(date)) firstStudies.set(date, []);
            firstStudies.get(date).push(key);
        }
        return Array.from({length:7}, (_, index) => {
            const date = isoDay(utcDay(day) - (6 - index) * DAY_MS);
            const completed = recovered.get(date);
            const added = additions.get(date);
            const record = state.studyActivity?.[date];
            const saved = record?.byMode || {};
            const recoveredStudy = (firstStudies.get(date) || []).filter(key =>
                !completed?.missionRecord.includes(key));
            const knownReviews = new Set([...(completed?.missionReview || []), ...(completed?.missionRecord || [])]);
            // Older versions recorded the evaluation date even when they omitted the daily practice log.
            const recoveredQuiz = (state.ratingHistory?.[date] || []).map(item => item.key)
                .filter(key => key && !knownReviews.has(key));
            const tracked = Boolean(record || completed || added || recoveredStudy.length || recoveredQuiz.length ||
                state.studyActivityStart && date >= state.studyActivityStart);
            // Earlier versions included missions and variants in the broader study/quiz/jub groups.
            const reclassified = {study:'missionRecord', quiz:'missionReview', jub:'variant'};
            const groups = STUDY_ACTIVITY_MODES.map(mode => {
                const newMode = reclassified[mode];
                const oldKeys = new Set([...(completed?.[newMode] || []), ...(added?.[newMode] || [])]
                    .filter(key => !saved[newMode]?.includes(key)));
                return new Set([...(saved[mode] || []).filter(key => !oldKeys.has(key)),
                    ...(completed?.[mode] || []), ...(added?.[mode] || []),
                    ...(mode === 'study' ? recoveredStudy : mode === 'quiz' ? recoveredQuiz : [])]);
            });
            const [missionRecord, missionReview, study, quiz, jub, variant, writing] = groups;
            const mission = new Set([...missionRecord, ...missionReview]);
            const sentences = new Set(groups.flatMap(group => [...group]));
            for (const key of record?.cards || []) {
                if (!sentences.has(key)) study.add(key);
                sentences.add(key);
            }
            const byMode = [mission.size, study.size, quiz.size, jub.size, variant.size, writing.size];
            return {date, tracked, byMode, sentences, count: tracked ? sentences.size : null};
        });
    }

    function ratingsAtDay(state, current, day) {
        if (!state.ratingHistoryStart || day < state.ratingHistoryStart) return null;
        const result = { ...current };
        for (const date of Object.keys(state.ratingHistory || {}).sort().reverse()) {
            if (date <= day) break;
            for (const {key, rating:oldRating} of state.ratingHistory[date] || []) {
                if (oldRating == null) delete result[key];
                else result[key] = oldRating;
            }
        }
        return result;
    }

    function fsrsDashboard(date, state, ratings) {
        const evaluated = { '술술': 0, '버벅': 0, '막힘': 0 };
        const memory = reviewMemoryForDate(state, date);
        const cards = priorCards(isoDay(utcDay(date) + DAY_MS));
        let total = 0, first = 0, repeated = 0, unclassified = 0;
        for (const key of cards.keys()) {
            const rating = ratings[key];
            if (!Object.hasOwn(evaluated, rating)) continue;
            total++;
            evaluated[rating]++;
            const reps = Math.max(memory[key]?.reps || 0, state.practiceReviews?.[key]?.memory?.reps || 0);
            if (reps > 1) repeated++;
            else if (reps === 1) first++;
            else unclassified++;
        }
        return {evaluated, total, first, repeated, unclassified};
    }

    function fsrsReevaluationDue(date, state) {
        if (beginnerCourse) return beginnerReviewCards(date, state)
            .filter(card => Number.isFinite(state.memory?.[cardKey(card)]?.due)).length;
        const {cards, memory} = scheduledReviewInputs(date, priorCards(date), state);
        const done = state.days?.[date]?.review?.done || {};
        return [...cards.keys()].filter(key => !done[key] &&
            Number.isFinite(memory[key]?.due) && kstDay(memory[key].due) <= date).length;
    }

    // Cache aggregate numbers only. Never use the preview to update learning records.
    function showWeeklyPreview(uid, today) {
        const panel = document.getElementById('weekly-study');
        panel.hidden = false;
        panel.setAttribute('aria-busy', 'true');
        panel.classList.add('weekly-loading');
        if (!uid || requestedTestMode || testMode) return;
        try {
            const saved = JSON.parse(localStorage.getItem(WEEKLY_PREVIEW_KEY));
            const valid = n => Number.isSafeInteger(n) && n >= 0;
            if (saved?.uid !== uid || saved.date !== today || !valid(saved.unique) ||
                !Array.isArray(saved.days) || saved.days.length !== 7 ||
                !saved.days.every((d,i) => d.date === isoDay(utcDay(today) - (6-i)*DAY_MS) &&
                    (d.count === null || valid(d.count)) && Array.isArray(d.byMode) &&
                    [6,7].includes(d.byMode.length) && d.byMode.every(valid))) return;
            for(const d of saved.days)if(d.byMode.length===6)d.byMode.push(0);
            drawWeeklyStudy(saved.days, saved.unique);
        } catch { /* Wait for live data when local storage is unavailable. */ }
    }

    function includeDeepActivity(rows,state,jubs){
        const days=rows.map(row=>new Set(state.studyActivity?.[row.date]?.byMode?.deepDive||[]));
        const targets=new Set(days.flatMap(day=>[...day]));
        // Only alias textbook and collected cards matching a Deep Dive target this week.
        const aliases=new Map();
        if(targets.size)for(const j of jubs){
            if(!j?.eng||!j.ch)continue;
            const text=deepSentenceKey(j.eng);
            if(targets.has(text))aliases.set(cardKey(makeJubCard(j)),text);
        }
        rows.forEach((row,i)=>{
            const day=days[i];
            row.byMode[6]=day.size;
            if(!targets.size)return;
            const unique=new Set();
            for(const key of row.sentences){
                const text=aliases.get(key)||deepSentenceKey(String(key).replace(/^[^_]+_/,''));
                unique.add(targets.has(text)?'deep:'+text:key);
            }
            for(const text of day)unique.add('deep:'+text);
            row.sentences=unique;
            if(day.size)row.tracked=true;
            if(row.tracked)row.count=unique.size;
        });
    }

    function renderDailyStudyChart(today, writingProgress) {
        if (!progressReady) return;
        const data = dailyStudiedCards(missionState, today, savedJubs);
        for(const [date,answers] of (writingProgress || unfinishedWriting(missionState)).daily) for(const {id} of answers.values()){
            const row=data.find(d=>d.date===date);
            if(!row||!id||missionState.studyActivity?.[date]?.byMode?.writing?.includes(id))continue;
            row.byMode[5]++;
            row.sentences.add(id);
            row.tracked=true;
            row.count=row.sentences.size;
        }
        includeDeepActivity(data,missionState,savedJubs);
        const weeklyUnique = new Set(data.filter(d => d.tracked).flatMap(d => [...d.sentences])).size;
        const days = data.map(({date, count, byMode}) => ({date, count, byMode}));
        drawWeeklyStudy(days, weeklyUnique);
        drawWeeklyStudy(days, weeklyUnique, 'my-');
        document.getElementById('weekly-study').setAttribute('aria-busy', 'false');
        if (!beginnerCourse && currentUserUid && !testMode && !requestedTestMode && today === kstDay()) {
            try {
                const value = JSON.stringify({uid:currentUserUid, date:today, days, unique:weeklyUnique});
                if (localStorage.getItem(WEEKLY_PREVIEW_KEY) !== value) localStorage.setItem(WEEKLY_PREVIEW_KEY, value);
            } catch { /* The chart works without a local preview. */ }
        }
    }

    function drawWeeklyStudy(data, weeklyUnique, prefix = '') {
        const field = id => document.getElementById(prefix + id);
        const panel = field('weekly-study');
        panel.hidden = false;
        panel.classList.remove('weekly-loading');
        const totals = data.filter(day => day.count != null);
        const total = totals.reduce((sum, day) => sum + day.count, 0);
        const labels = ['미션', '학습', '툭탁', '줍줍', '변형', '작문', '딥다이브'];
        const modeTotals = labels.map((_, index) => totals.reduce((sum, day) => sum + day.byMode[index], 0));
        field('fsrs-daily-modes').textContent =
            labels.map((label, index) => `${label} ${modeTotals[index]}`).join(' · ');
        const max = Math.max(1, ...totals.map(day => day.count));
        const summary = count => {
            const average = (count / 7).toLocaleString('ko-KR', {minimumFractionDigits:1, maximumFractionDigits:1});
            return `주간 학습 ${count}문장 · 하루 평균 ${average}문장`;
        };
        field('fsrs-daily-average').textContent = summary(total);
        field('fsrs-weekly-unique').textContent = '중복 문장 제외 시 · ' + summary(weeklyUnique);
        field('fsrs-daily-chart').replaceChildren(...data.map(({date, count, byMode}) => {
            const bar = element('li');
            const label = `${Number(date.slice(5, 7))}/${Number(date.slice(8))}`;
            const graph = element('span', 'fsrs-daily-column');
            const fill = element('span', 'fsrs-daily-fill');
            graph.setAttribute('aria-hidden', 'true');
            fill.style.height = `${(count || 0) / max * 100}%`;
            graph.append(fill);
            bar.append(element('strong', '', String(count ?? 0)), graph,
                element('time', '', label));
            bar.querySelector('time').dateTime = date;
            bar.title = count == null ? '집계 시작 전' : labels.map((label, index) => `${label} ${byMode[index]}장`).join(' · ');
            return bar;
        }));
        const points = data.flatMap(({count}, index) =>
            count == null ? [] : [[50 + index * 100, 100 - count / max * 100]]);
        field('fsrs-daily-trend').setAttribute('points', points.length > 1 ? points.join(' ') : '');
        field('fsrs-daily-points').replaceChildren(...points.map(([x, y]) => {
            const point = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse');
            point.setAttribute('cx', x);
            point.setAttribute('cy', y);
            point.setAttribute('rx', 5);
            point.setAttribute('ry', 4);
            return point;
        }));
    }

    const fsrsTransitionTypes = [
        {label:'막힘·버벅 → 술술', from:['막힘', '버벅'], to:'술술'},
        {label:'버벅 → 술술', from:['버벅'], to:'술술'},
        {label:'술술 → 버벅', from:['술술'], to:'버벅'},
        {label:'술술·버벅 → 막힘', from:['술술', '버벅'], to:'막힘'}
    ];

    function fsrsTransitions(cards, previous, current) {
        const result = fsrsTransitionTypes.map(type => ({...type, cards:[], base:0}));
        for (const [key, card] of cards) {
            const before = previous[key], after = current[key];
            if (!Object.hasOwn(RATINGS, before) || !Object.hasOwn(RATINGS, after)) continue;
            for (const transition of result) {
                if (!transition.from.includes(before)) continue;
                transition.base++;
                if (after === transition.to) transition.cards.push(card);
            }
        }
        return result;
    }

    function fsrsTransitionFeedback(comparison) {
        if (!comparison) return '전환율을 표시할 비교 기록이 부족해요.';
        const {label, transitions} = comparison;
        const [improved, , hesitant, blocked] = transitions.map(item => item.cards.length);
        const summary = `${label}보다 술술로 바뀐 카드 ${improved}장, 더 어려워진 카드 ${hesitant + blocked}장이에요.`;
        if (blocked) return `${summary} 막힘으로 바뀐 문장부터 원어민 음성을 한 청크씩 듣고, 가린 뒤 문장 전체를 말해 보세요.`;
        if (hesitant) return `${summary} 버벅으로 바뀐 문장은 답을 가리고 먼저 말해 본 뒤, 멈춘 청크만 다시 연습해 보세요.`;
        if (improved) return `${summary} 술술로 바뀐 문장을 다음 복습 때 답을 가리고 한 번 더 말해 보세요.`;
        return `${label}과 비교해 네 가지 전환에 해당하는 카드가 없어요. 버벅·막힘 목록에서 한 문장을 골라, 청크를 듣고 바로 따라 말해 보세요.`;
    }

    function fsrsTodayChanges(cards, state, ratings, today) {
        if (!state.ratingHistoryStart || state.ratingHistoryStart > today || !state.ratingHistory?.[today]) return null;
        let changed = 0;
        for (const {key, rating} of state.ratingHistory?.[today] || []) {
            const current = ratings[key];
            if (cards.has(key) && Object.hasOwn(RATINGS, rating) &&
                Object.hasOwn(RATINGS, current) && rating !== current) changed++;
        }
        return changed;
    }

    function firstKnownRatings(state, today) {
        const first = Object.create(null);
        for (const day of Object.keys(state.ratingHistory || {}).sort()) {
            if (day > today) break;
            for (const {key,rating,initial} of state.ratingHistory[day] || []) {
                const grade = initial ?? rating;
                if (Object.hasOwn(RATINGS,grade)) first[key] ??= grade;
            }
        }
        return first;
    }

    function renderFsrsDashboard() {
        const today = kstDay();
        const current = displayedHomeMission();
        const date = current && !current.makeup ? current.date : today;

        const stats = fsrsDashboard(date, missionState, cardStats);
        const cards = priorCards(isoDay(utcDay(date) + DAY_MS));
        const list = document.getElementById('fsrs-rating-bar');
        const table = document.getElementById('fsrs-comparison');
        const bars = [], rows = [];
        let feedbackComparison;
        const grades = Object.keys(stats.evaluated);
        function openGrade(label, grade, ratings) {
            const selected = [...cards].filter(([key]) => ratings[key] === grade).map(([, card]) => card);
            if (selected.length) openFsrsCardList(`${label} · ${grade} ${selected.length}장`, selected);
        }
        document.getElementById('fsrs-legend').replaceChildren(...grades.map((grade, index) => {
            const button = missionButton(grade, 'fsrs-regressed-button', () => openGrade('현재', grade, cardStats));
            button.dataset.grade = index;
            button.disabled = !stats.evaluated[grade];
            return button;
        }));
        const reviewed = new Set(completedMissionStudyActivity(missionState, today, today).get(today)?.missionReview || []);
        const beforeToday = Object.fromEntries((missionState.ratingHistory?.[today] || []).map(item => [item.key,item.rating]));
        const earliest = firstKnownRatings(missionState,today);
        addComparison('오늘',beforeToday,cardStats);
        addComparison('현재까지 누적',earliest,cardStats);
        for (const offset of [0, 3, 7]) {
            const label = offset ? `${offset}일 전` : '현재';
            const day = isoDay(utcDay(today) - offset * DAY_MS);
            const ratings = offset ? ratingsAtDay(missionState, cardStats, day) : cardStats;
            const counts = ratings ? fsrsDashboard(date, missionState, ratings) : null;
            const bar = element('li');
            const track = element('span', 'fsrs-bar-track');
            bar.append(element('span', '', label), track);
            if (counts?.total) {
                track.setAttribute('aria-label', grades.map(grade => `${grade} ${counts.evaluated[grade]}장`).join(', '));
                track.setAttribute('role', 'group');
                grades.forEach((grade, index) => {
                    const count = counts.evaluated[grade];
                    if (!count) return;
                    const percent = Math.round(count / counts.total * 100);
                    const fill = missionButton('', 'fsrs-bar-fill', () => openGrade(label, grade, ratings));
                    fill.append(element('span', '', `${percent}%`), element('span', '', `(${count}장)`));
                    fill.dataset.grade = index;
                    fill.style.width = `${count / counts.total * 100}%`;
                    fill.setAttribute('aria-label', `${label} ${grade} ${percent}%, ${count}장 목록 열기`);
                    fill.title = `${grade} ${percent}%(${count}장)`;
                    track.append(fill);
                });
            } else {
                track.append(element('span', 'fsrs-bar-empty', counts ? '평가 없음' : '비교 기록 없음'));
            }
            bars.push(bar);
            if (offset) {
                addComparison(label + ' 누적',earliest,ratings);
                // Recommendations describe recent changes up to today.
                if (ratings && !feedbackComparison) {
                    const transitions = fsrsTransitions(cards,ratings,cardStats);
                    if (transitions.some(t => t.base)) feedbackComparison = {label,transitions};
                }
            }
        }
        function addComparison(label, baseline, endpoint) {
            const row = element('tr');
            const heading = element('th','',label);
            heading.scope = 'row';
            row.append(heading);
            const transitions = fsrsTransitions(cards,baseline,endpoint || {});
            if (!transitions.some(t => t.base)) {
                const cell = element('td','fsrs-review-pending','비교할 기록이 없어요.');
                cell.colSpan = fsrsTransitionTypes.length;
                row.append(cell);
            } else {

                for (const {cards:selected,base,label:direction} of transitions) {
                    const cell = element('td','',base ? '' : '—');
                    if (base) {
                        const title = label + ' · ' + direction + ' ' + selected.length + '장';
                        const target = selected.length ? missionButton('', 'fsrs-regressed-button',
                            () => openFsrsCardList(title,selected)) : cell;
                        target.textContent=selected.length+'장('+Math.round(selected.length/base*100)+'%)';
                        if (target !== cell) {
                            target.setAttribute('aria-label',title+' (대상 '+base+'장) 목록 열기');
                            cell.append(target);
                        }
                    }
                    row.append(cell);
                }
            }
            rows.push(row);
        }
        list.replaceChildren(...bars);
        table.replaceChildren(...rows);
        const feedback = document.getElementById('fsrs-transition-feedback');
        feedback.hidden = false;
        feedback.textContent = feedbackComparison ? fsrsTransitionFeedback(feedbackComparison)
            : '버벅·막힘 목록에서 한 문장을 골라 원어민 음성을 듣고, 답을 가린 채 말해 보세요.';
        const changedToday = fsrsTodayChanges(cards, missionState, cardStats, today);
        const missing = [...reviewed].some(key => !Object.hasOwn(beforeToday,key));
        document.getElementById('fsrs-today-changes').textContent =
            '오늘 FSRS 복습 ' + reviewed.size + '장' +
            (missing ? ' · 이전 평가 기록이 부족해 변경 수를 확인할 수 없어요.' :
            changedToday == null ? '' : ' · 오늘 전체 학습 중 등급 변경 ' + changedToday + '장');
        const due = fsrsReevaluationDue(date, missionState);
        document.getElementById('fsrs-mission-summary').textContent =
            `누적 최초평가 ${stats.total}장 · 재평가 완료 ${stats.repeated}장 · 복습 대기 ${due}장`;
        renderDailyStudyChart(today);
    }

    function openFsrsCardList(title, cards) {
        learningListNames.fsrs = title;
        fsrsListCards = cards;
        openLearningList('fsrs');
    }

    const achievementGrades=['술술','버벅','막힘','미평가'];
    function gradeAmounts({counts,total,reviewed}){
        return [counts['술술'],counts['버벅'],counts['막힘'],total-reviewed];
    }

    function renderChapterBars(rows){
        const chart=document.getElementById('chapter-bars');
        const legend=document.getElementById('chapter-rates');
        const selected=chart.getAttribute('data-selected');
        const buttons=[];
        function select(i){
            const {title,progress}=rows[i];
            chart.setAttribute('data-selected',title);
            buttons.forEach((btn,j)=>btn.setAttribute('aria-pressed',String(i===j)));
            legend.replaceChildren(element('strong','',title),...gradeAmounts(progress).map((n,g)=>{
                const label=element('span','cg-'+(g+1),achievementGrades[g]);
                label.append(element('b','',writingRate(n,progress.total)));
                return label;
            }));
        }
        rows.forEach(({title,progress,short},i)=>{
            const btn=missionButton('','achievement-column',()=>select(i));
            const stack=element('span','achievement-stack');
            const description=[title];
            gradeAmounts(progress).forEach((n,g)=>{
                const percent=writingRate(n,progress.total);
                description.push(achievementGrades[g]+' '+percent);
                if(!n) return;
                const bar=element('span','cg-'+(g+1));
                const height=n/progress.total*100;
                bar.style.height=height+'%';
                if(height>=12) bar.append(element('b','',percent));
                stack.append(bar);
            });
            btn.title=description.join(' · ');
            btn.setAttribute('aria-label',btn.title);
            btn.append(stack,element('span','achievement-x',short||title));
            btn.onmouseenter=()=>select(i);
            btn.onfocus=()=>select(i);
            buttons.push(btn);
        });
        chart.style.gridTemplateColumns='repeat('+Math.max(1,rows.length)+',minmax(0,1fr))';
        chart.replaceChildren(...buttons);
        if(rows.length) select(Math.max(0,rows.findIndex(r=>r.title===selected)));
        else legend.replaceChildren();
    }

    function chapterAchievementTable(rows) {
        const table=element('table','chapter-summary-table');
        table.setAttribute('aria-label','챕터별 평가 완료율과 등급별 문장 수');
        const header=element('thead'), labels=element('tr'), body=element('tbody');
        ['챕터','평가 완료율',...achievementGrades].forEach((name,i)=>{
            const th=element('th',i>1?'cg-'+(i-1):'',name);
            th.setAttribute('scope','col');
            labels.append(th);
        });
        header.append(labels);
        for(const {title,progress,start,filter} of rows){
            const {total,reviewed}=progress;
            const row=element('tr'), name=element('th'), rateCell=element('td');
            name.setAttribute('scope','row');
            const all=missionButton(title,'cg-all',start);
            const rate=missionButton('','cg-rate',start);
            rate.append(element('strong','',writingRate(reviewed,total)),element('small','',reviewed+' / '+total));
            rate.setAttribute('aria-label',title+' 평가 완료 '+reviewed+' / '+total+'장, 전체 연습');
            all.disabled=rate.disabled=!total;
            name.append(all);
            rateCell.append(rate);
            row.append(name,rateCell);
            gradeAmounts(progress).forEach((n,i)=>{
                const grade=achievementGrades[i];
                const cell=element('td','cg-'+(i+1));
                const btn=missionButton(String(n),'cg-grade',()=>filter(i===3?'unrated':grade));
                btn.setAttribute('aria-label',title+' '+grade+' '+n+'장');
                btn.disabled=!n;
                cell.append(btn);
                row.append(cell);
            });
            body.append(row);
        }
        table.append(header,body);
        return table;
    }

    function updateMyPageStatisticsUI() {
        renderStudyWritingHistory();
        const chapters = Object.keys(studyCatalog).sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}));
        function cardProgress(cards) {
            const counts = statsFor(cards);
            const reviewed = Object.values(counts).reduce((sum, count) => sum + count, 0);
            const total = new Set(cards.map(cardKey)).size;
            return { counts, reviewed, total, percent: total ? Math.round(reviewed / total * 100) : 0 };
        }
        const jubs = makeJubCards([...new Set(savedJubs.map(jub => jub.ch))]);
        const cards = [...chapters.flatMap(wk => makeChapterCards(wk)), ...jubs];
        const overall = cardProgress(cards);
        const { penalties, completed, totalMissions, jubs: originals, variants, memos } =
            learningRecordSummary(missionState, savedJubs, {}, simulatedNow());
        const missionPercent = totalMissions ? Math.round(completed / totalMissions * 100) : 0;
        const metrics = [
            ...(beginnerCourse
                ? [['누적 회독', `${Object.values(missionState.rounds || {}).reduce((sum, count) => sum + count, 0)}회`, '']]
                : [['패널티', `${penalties}회`, 'my-learning-penalties'],
                   ['미션 완료', `${completed}/${totalMissions}일 (${missionPercent}%)`, 'my-learning-missions']]),
            ['줍줍 완료', `${completedJubDays(jubRewards)}일`, ''],
            ['누적 🍇', `${totalJubBunches(jubRewards)}송이`, 'my-learning-grapes'],
            ['줍줍', `${originals}문장`, '', 'originals'],
            ['변형', `${variants}문장`, '', 'variants'],
            ['🐳 뉘앙스', `${whaleNotes().length}개`, '', 'memos']
        ];
        document.getElementById('my-learning-summary').replaceChildren(...metrics.map(([label, value, className, kind]) => {
            const metric = element('div', className);
            const count = element('dd');
            if (kind) {
                const button = missionButton(value, 'my-learning-list-button', () => openLearningList(kind));
                button.id = 'my-learning-list-' + kind;
                button.setAttribute('aria-label', `${label} ${value}, 목록 열기`);
                button.setAttribute('aria-haspopup', 'dialog');
                button.setAttribute('aria-controls', 'expression-search-dialog');
                count.append(button);
            } else {
                count.textContent = value;
            }
            metric.append(element('dt', '', label), count);
            return metric;
        }));
        const summaryRows=chapters.map(wk=>({
            title:beginnerCourse ? StackUpBeginner.stepLabel(wk) : 'CH '+wk.padStart(2,'0'),
            short:beginnerCourse ? StackUpBeginner.stepLabel(wk) : wk.padStart(2,'0'),
            progress:cardProgress(makeChapterCards(wk)),
            start:()=>startDirectChapterQuiz(wk),
            filter:status=>startChapterQuizByStatus(wk,status)
        }));
        const plot=beginnerCourse ? summaryRows : Array.from({length:12},(_,i)=>{
            const short=String(i+1).padStart(2,'0');
            return summaryRows.find(row=>row.short===short) || {title:'CH '+short,short,progress:cardProgress([])};
        });
        renderChapterBars(plot);
        summaryRows.push({title:'줍줍',progress:cardProgress(jubs),start:startDirectJubJubQuiz,filter:startJubJubQuizByStatus});
        summaryRows.push({title:'전체',progress:overall,start:()=>startGlobalQuizByStatus(),filter:startGlobalQuizByStatus});
        document.getElementById('chapter-stats-list').replaceChildren(chapterAchievementTable(summaryRows));
    }

    function openQuizFromStats(chapters, types, rating) {
        const origin = { view: 'mypage', previousMode: currentAppMode, scrollTop: document.getElementById('main-scroll-area').scrollTop };
        switchMainMode('quiz');
        quizOrigin = origin;
        startQuizPool(rating, { chapters, types });
    }

    function startDirectChapterQuiz(wk) {
        openQuizFromStats([wk], Object.keys(PART_LABELS));
    }
    function startChapterQuizByStatus(wk, status) {
        openQuizFromStats([wk], Object.keys(PART_LABELS), status);
    }
    function startGlobalQuizByStatus(status) {
        openQuizFromStats([...new Set([...Object.keys(studyCatalog), ...savedJubs.map(jub => jub.ch)])],
            [...Object.keys(PART_LABELS), 'jubjub'], status);
    }
    function startDirectJubJubQuiz() {
        openQuizFromStats([...new Set(savedJubs.map(jub => jub.ch))], ['jubjub']);
    }
    function startJubJubQuizByStatus(status) {
        openQuizFromStats([...new Set(savedJubs.map(jub => jub.ch))], ['jubjub'], status);
    }

    function closeStudySidebar() {
        sidebar.style.display = 'none';
        sidebar.classList.remove('open');
        document.getElementById('study-menu-toggle').setAttribute('aria-expanded', 'false');
    }

    function toggleSidebar() {
        if (document.body.classList.contains('mission-study')) return;
        if (sidebar.classList.contains('open')) {
            closeStudySidebar();
            return;
        }
        updateSidebarTop();
        sidebar.style.display = 'block';
        sidebar.classList.add('open');
        sidebar.scrollTop = 0;
        document.getElementById('study-menu-toggle').setAttribute('aria-expanded', 'true');
        if (beginnerCourse) selectBeginnerStudyCourse(lastBeginnerStudyCourse());
    }

    function updateSidebarTop() {
        const toolbarBottom = practiceBarSection.getBoundingClientRect().bottom;
        const headerBottom = document.querySelector('.sticky-header').getBoundingClientRect().bottom;
        sidebar.style.setProperty('--study-sidebar-top', Math.ceil(Math.max(toolbarBottom, headerBottom)) + 'px');
    }

    function repositionOpenSidebar() {
        if (sidebar.classList.contains('open')) updateSidebarTop();
    }

    window.addEventListener('resize', repositionOpenSidebar);
    if (typeof ResizeObserver === 'function') {
        const studySidebarObserver = new ResizeObserver(repositionOpenSidebar);
        studySidebarObserver.observe(practiceBarSection);
        studySidebarObserver.observe(document.querySelector('.sticky-header'));
    }

    let studyDisplayBeforeMission = null;

    function setStudyDisplay(korean, hideDetails) {
        document.body.classList.toggle('lang-ko', korean);
        document.body.classList.toggle('hide-details', hideDetails);
        document.getElementById('btn-lang-toggle').classList.toggle('active', korean);
        document.getElementById('btn-detail-toggle').classList.toggle('active', !hideDetails);
    }

    function setRecordingMissionDisplay() {
        studyDisplayBeforeMission = {
            korean: document.body.classList.contains('lang-ko'),
            hideDetails: document.body.classList.contains('hide-details')
        };
        setStudyDisplay(true, true);
    }

    function restoreStudyDisplayAfterMission() {
        if (!studyDisplayBeforeMission) return;
        setStudyDisplay(studyDisplayBeforeMission.korean, studyDisplayBeforeMission.hideDetails);
        studyDisplayBeforeMission = null;
    }

    function toggleLangMode() {
        document.body.classList.toggle('lang-ko');
        document.getElementById('btn-lang-toggle').classList.toggle('active');
        if (!studyDisplayBeforeMission) {
            localStorage.setItem(coursePreference('stackup_v2_lang_ko'), document.body.classList.contains('lang-ko'));
        }
    }

    function toggleDetailMode() {
        document.body.classList.toggle('hide-details');
        const hidden = document.body.classList.contains('hide-details');
        document.getElementById('btn-detail-toggle').classList.toggle('active', !hidden);
        mainStudyContainer.querySelectorAll(':is(.card, .beginner-dialogue-row):is(.details-on, .details-off)').forEach(card => {
            card.classList.remove('details-on', 'details-off');
        });
        if (!studyDisplayBeforeMission) localStorage.setItem(coursePreference('stackup_v2_hide_details'), hidden);
    }

    // 💡 메인 모드 스위처 (학습 / 툭탁 연습)
    function switchMainMode(mode, skipRestore = false, writingChapter, beginnerView = mode) {
        if (beginnerCourse && mode === 'lht') mode = 'study';
        visitBeginnerPage(beginnerView);
        closeQuizMic();
        quizOrigin = null;
        endAutoQuiz();
        dailyReview = null;
        quizRoundCards = new Set();
        restoreStudyDisplayAfterMission();
        setTrackerStudyOrigin(null);
        document.body.classList.remove('stack-home', 'mission-study', 'mission-quiz', 'beginner-progress-mission');
        currentAppMode = mode;
        quizMemoMode = false;
        isQuizMode = (mode === 'quiz');
        
        entryScreen.style.display = 'none';
        document.getElementById('top-left-modes').style.display = 'flex'; 
        
        syncMainModeTabs(mode);
        document.getElementById('jub-collection').hidden = mode !== 'jub';
        
        document.body.classList.toggle('quiz-mode-active', isQuizMode);
        
        mypageArea.style.display = 'none';
        setStudyToolbarVisible(mode === 'study');

        stopAll();

        hideWritingWorkspace();
        if (mode === 'lht') {
            closeStudySidebar();
            mainStudyContainer.style.display = 'none';
            quizPlayArea.style.display = 'none';
            quizSetupArea.style.display = 'none';
            document.getElementById('main-scroll-area').scrollTop = 0;
            void openWritingWorkspace(writingChapter);
            return;
        }
        if (mode === 'jub') {
            closeStudySidebar();
            mainStudyContainer.style.display = 'none';
            quizPlayArea.style.display = 'none';
            quizSetupArea.style.display = 'none';
            document.getElementById('main-scroll-area').scrollTop = 0;
            renderJubCollection();
            return;
        }

        document.getElementById('main-scroll-area').scrollTop = 0;
        if (mode === 'quiz') {
            closeStudySidebar();
            mainStudyContainer.style.display = 'none';
            quizPlayArea.style.display = 'none';
            quizSetupArea.style.display = 'block';
            

            // 🔥 [핵심 해결] 상단 탭을 눌러서 세팅 화면으로 들어올 때마다, 
            loadSavedQuizSetup();


        } else {
            syncStudySpeedButtons();
            updateStudyToolbar(null, null, false);
            closeStudySidebar();
            quizSetupArea.style.display = 'none';
            quizPlayArea.style.display = 'none';
            mainStudyContainer.style.display = 'block';
            
                        // 💡 [핵심 추가] 학습 모드로 진입 시 마지막 위치 자동 렌더링
            if (skipRestore) return;
            if (lastStudyChapter && lastStudyType && studyCatalog[lastStudyChapter] && studyCatalog[lastStudyChapter][lastStudyType]) {
                const group = document.getElementById('group-' + lastStudyChapter);
                const selected = group?.querySelector('[data-part="' + lastStudyType + '"]');
                if (selected && !beginnerCourse) toggleAccordion(lastStudyChapter, true);
                loadContent(lastStudyChapter, lastStudyType, selected);
            } else {
                // 기록이 없으면 첫인사 화면 노출
                mainStudyContainer.replaceChildren(element('h2', 'section-title', '학습'),
                    element('p', '', beginnerCourse
                        ? (Object.keys(studyCatalog).length ? '학습 메뉴에서 스텝을 선택해 주세요.' : '등록된 왕초보 자료가 아직 없어요.')
                        : (Object.keys(studyCatalog).length ? '왼쪽 메뉴에서 학습할 챕터를 선택해 주세요.' : '학습 데이터를 불러오지 못했어요. data.js를 확인해 주세요.')));
            }

        }
    }

    // 세팅창에서 [시작하기] 버튼을 누를 때 현재 모드에 따라 분기
    function startSelectedMode() {
        // 💡 [추가] 시작하기 버튼을 누를 때 현재 체크된 값을 영구 저장!
        localStorage.setItem(coursePreference('stackup_v2_saved_types'), JSON.stringify(activeQuizTypes));
        localStorage.setItem(coursePreference('stackup_v2_saved_chapters'), JSON.stringify(activeQuizChapters));

        if (currentAppMode !== 'quiz') return;
        if (beginnerCourse) {
            const cards = selectedBeginnerQuizCards();
            if (!cards.length) return showAppNotice('3번에서 Chapter 또는 Day를 선택해 주세요.');
            visitBeginnerPage('practice');
            quizOrigin = {view: 'beginner-setup', restore: goBackInBeginner};
            quizRoundCards = new Set();
            showQuizCards(cards);
        } else startQuizPool();
    }

    function toggleAccordion(wk, forceOpen = false) {
        const group = document.getElementById(`group-${wk}`);
        if (!group) return;
        if (beginnerCourse) {
            const section = group.closest('details');
            if (section) section.open = true;
            return;
        }
        const expanded = group.classList.contains('expanded');
        document.querySelectorAll('.menu-group').forEach(g => g.classList.remove('expanded'));
        if (forceOpen || !expanded) group.classList.add('expanded');
    }

function toggleAutoQuizMode() {
    if (dailyReview || activeCapture) return;
    if (isAutoQuizMode) {
        endAutoQuiz();
        stopAll();
        renderQuizCard();
        return;
    }
    unavailableQuizAudio.clear();
    const dialog = document.getElementById('quiz-auto-dialog');
    const form = dialog.querySelector('form');
    form.elements['quiz-auto-repeat'].value = String(autoQuizRepeat);
    dialog.showModal();
    prepareContinuousAudio(form, quizPool.map(card => quizAutoHasAudio(card) ? card.audio : ''));
}

const unavailableQuizAudio = new Set();
function quizAutoHasAudio({audio, data}) {
    return Boolean(audio && !unavailableQuizAudio.has(audio) && Number.isFinite(data.start) && Number.isFinite(data.end) && data.end > data.start);
}

// Approximate a normal-speed utterance from the English script, including both speakers.
function quizEstimatedDuration(item) {
    const text = item.dialogue?.length ? item.dialogue.map(row=>row.eng).join(' ') : sentenceText(item);
    const words = (text || '').toLowerCase().match(/[a-z]+(?:['’][a-z]+)*|[0-9]+/g) || [];
    let letters = 0, syllables = 0;
    for (const word of words) {
        letters += word.replace(/[^a-z]/g,'').length;
        const stem = word.replace(/(?:[^aeiouy]e|[bcdfghjklmnpqrsvwxz]ed)$/,'');
        syllables += Math.max(1,(stem.match(/[aeiouy]+/g)||[]).length);
    }
    return 1.3 + letters * 0.035 + syllables * 0.1;
}

function quizAutoTiming(card) {
    const duration = quizAutoHasAudio(card) ? card.data.end - card.data.start : quizEstimatedDuration(card.data);
    const speakPace = {2.2: 2.0, 1.7: 1.6, 1.2: 1.2}[autoQuizPace] ?? 1.6;
    const think = Math.round(duration * autoQuizPace * 1000) / 1000 + 1;
    const speak = Math.round(duration * speakPace * 1000) / 1000;
    return {duration, think, speak};
}

function startQuizAutoStudy(event) {
    event.preventDefault();
    if (dailyReview || activeCapture || !quizPool.length) return;
    const form = event.currentTarget;
    autoQuizPace = Number(form.elements['quiz-auto-pace'].value) || 1.7;
    autoQuizRepeat = Number(form.elements['quiz-auto-repeat'].value) || 2;
    localStorage.setItem(coursePreference('stackup_v3_quiz_repeat'), autoQuizRepeat);
    const buffers = audioPreparation?.form === form ? audioPreparation.buffers : null;
    form.closest('dialog').close();
    stopAll();
    isAutoQuizMode = true;
    if (buffers && startContinuousQuiz(buffers)) {
        renderQuizCard();
        return;
    }
    if (quizAutoHasAudio(quizPool[currentQuizIndex])) {
        const request = ++playbackRequest;
        player.play().then(() => {
            if (request === playbackRequest) player.pause();
        }).catch(() => {});
    }
    renderQuizCard();
}

function startContinuousQuiz(buffers) {
    const speed = Number(localStorage.getItem(coursePreference('stackup_v2_speed'))) || 1;
    const order = isRandomQuiz ? shuffledQuizIndices : quizPool.map((_, index) => index);
    const track = makeContinuousTrack(buffers);
    try {
        const entries = order.map(index => {
            const card = quizPool[index];
            const {think, speak} = quizAutoTiming(card);
            const at = track.position;
            track.silence(think * speed);
            const reveal = track.position;
            if (quizAutoHasAudio(card)) {
                for (let i = 0; i < autoQuizRepeat; i++) {
                    track.audio(card.audio, Math.max(0, card.data.start - 0.15), card.data.end);
                    track.silence(speak * speed);
                }
            } else track.silence(speak * speed);
            return {at, index, reveal};
        });
        startContinuousPlayback('quiz', track.blob(), entries, speed, Math.max(0, order.indexOf(currentQuizIndex)));
        return true;
    } catch {
        showAppNotice('일반 자동모드로 재생해요. 화면을 끄면 멈출 수 있어요.');
        return false;
    }
}

function runAutoQuizSequence() {
    const card = quizPool[currentQuizIndex];
    if (!isAutoQuizMode || !card) return;
    const {think, speak} = quizAutoTiming(card);
    const current = () => isAutoQuizMode && quizPool[currentQuizIndex] === card;
    autoStepTimer1 = setTimeout(() => {
        if (!current()) return;
        const cardEl = document.getElementById('quiz-card-element');
        if (cardEl?.dataset.step === 'korean') toggleQuizCardFields();
        if (!quizAutoHasAudio(card)) {
            autoStepTimer2 = setTimeout(() => {
                if (current()) navigateQuiz(1, true);
            }, speak * 1000);
            return;
        }
        let count = 0;
        const repeat = () => {
            if (!current()) return;
            count++;
            playQuizSentence(card.data.start, card.data.end, 0.15, () => {
                autoStepTimer2 = setTimeout(() => {
                    if (!current()) return;
                    if (count < autoQuizRepeat) repeat();
                    else navigateQuiz(1, true);
                }, speak * 1000);
            });
        };
        repeat();
    }, think * 1000);
}

function quizPromptMarkup(card, memo) {
    const {data: item, wk} = card;
    if(quizMemoMode)return '<div class="trans-text quiz-card-copy whale-note">'+escapeCardText(memo||'아직 뉘앙스가 없어요. 🐳를 눌러 추가해 보세요.')+'</div>';

    if (beginnerCourse && item.dialogue?.length) {
        const koreanOnly = /^g\d+$/.test(wk);
        const rows = courseDialogueRows(item, (line, index) =>
            `<div class="quiz-card-copy">${escapeCardText(koreanOnly || index > 0 ? line.kor : line.eng)}</div>`);
        return `<div class="beginner-dialogue-prompt"><strong>💭 ${escapeCardText(item.dialogueSituation || '실전 대화')}</strong>${rows}</div>`;
    }
    return `<div class="trans-text quiz-card-copy">${escapeCardText(item.trans)}</div>`;
}

function setQuizMemoMode(enabled) {
    if (activeCapture || quizMemoMode === enabled) return;
    quizMemoMode = enabled;
    const toggle = document.querySelector('.quiz-script-switch');
    toggle.classList.toggle('memo-mode', enabled);
    document.getElementById('quiz-mode-script').setAttribute('aria-pressed', !enabled);
    document.getElementById('quiz-mode-memo').setAttribute('aria-pressed', enabled);
    const card = quizPool[currentQuizIndex];
    const memo = enabled && whaleMemo(card);
    document.querySelector('#quiz-card-element .quiz-prompt').innerHTML = quizPromptMarkup(card, memo);
}

function openQuizWhale() {
    const card=quizPool[currentQuizIndex];
    if(card)openWhale(whaleSource(card));
}

function playableCourseAudio(audio, item) {
    if (beginnerCourse && !(Number.isFinite(item.start) && Number.isFinite(item.end) && item.end > item.start)) return '';
    return audio || '';
}

function courseDialogueRows(item, renderLine) {
    return item.dialogue.map((line, index) => {
        const speaker = line.speaker === 'B' ? 'B' : 'A';
        return `<div class="beginner-dialogue-row" data-speaker="${speaker}">
            <span class="badge badge-${speaker}">${speaker}</span>
            ${renderLine(line, index)}
        </div>`;
    }).join('');
}

function studyDialogueMarkup(item, hasAudio) {
    return '<div class="beginner-study-dialogue">' + courseDialogueRows(item, line =>
        `<div class="text-content beginner-dialogue-bubble">
            <div class="sentence-eng">${escapeCardText(line.eng)}</div>
            ${studyIpaMarkup(line, Boolean(playableCourseAudio(hasAudio, line)), true)}
            <div class="trans-text">${escapeCardText(line.kor)}</div>
        </div>`) + '</div>';
}

function quizSentenceMarkup(item, hasAudio) {
    if (!hasAudio || !item.chunks?.length) return escapeCardText(item.eng || sentenceText(item));
    return item.chunks.map(chunk => {
        const start = Number(chunk.s);
        const end = Number(chunk.e);
        const label = escapeCardText(chunk.text);
        if (!Number.isFinite(start) || !Number.isFinite(end) || start < 0 || end <= start) return label;
        return `<span class="quiz-chunk-play" role="button" tabindex="0"
            onclick="event.stopPropagation(); playQuizSentence(${start}, ${end}, 0)"
            onkeydown="if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); this.click(); }">${label}</span>`;
    }).join(' ');
}

function quizIpaMarkup(item, hasAudio) {
    const ipa = courseIpaText(item);
    if (!hasAudio) return ipa ? `<div class="ipa-text beginner-card-ipa">${escapeCardText(ipa)}</div>` : '';
    const start = Number(item.start) || 0;
    const end = Number(item.end) || 0;
    return `<button type="button" class="ipa-text quiz-ipa-play beginner-card-ipa" title="원어민 음성 듣기"
        onclick="event.stopPropagation(); playQuizSentence(${start}, ${end})">${escapeCardText(ipa || '원어민 음성 듣기')}</button>`;
}

function courseTipMarkup(item, chapter) {
    if (!beginnerCourse || !item.tip) return '';
    if (!/^g[0-9]+$/.test(chapter || '')) return '<p class="beginner-card-tip">💡 ' + escapeCardText(item.tip) + '</p>';
    return `<div class="beginner-tip-disclosure">
        <button type="button" aria-label="문장 힌트" aria-expanded="false" onclick="toggleCourseTip(event)">💡</button>
        <span class="beginner-card-tip" hidden>${escapeCardText(item.tip)}</span>
    </div>`;
}

function toggleCourseTip(event) {
    event.stopPropagation();
    const button = event.currentTarget;
    const text = button.nextElementSibling;
    text.hidden = !text.hidden;
    button.setAttribute('aria-expanded', String(!text.hidden));
}

function courseIpaText(item) {
    return item.ipa || (beginnerCourse && item.dialogue?.map(line => line.ipa).filter(Boolean).join('\n')) || '';
}

function studyIpaMarkup(item, playable, perSpeaker = false) {
    const ipa = courseIpaText(item);
    if (!ipa) return '';
    return beginnerCourse && playable
        ? `<button type="button" class="ipa-text study-ipa-play beginner-card-ipa" aria-label="원어민 음성 듣기"
            ${perSpeaker ? `data-speaker-start="${Number(item.start)}" data-speaker-end="${Number(item.end)}"` : ''}>${escapeCardText(ipa)}</button>`
        : '<div class="ipa-text' + (beginnerCourse ? ' beginner-card-ipa' : '') + '">' + escapeCardText(ipa) + '</div>';
}

function studyContextMarkup(wk, type, item, index) {
    const source=whaleSource({wk,type,idx:index,data:item});
    if(!source.english)return '';
    return whaleMarkup(source,'study-context-button',
        'data-study-memo-index="'+index+'" data-whale-chapter="'+wk+'" data-whale-type="'+type+'"');
}

function studyWritingQuestions(items, chapter) {
    return items.flatMap(item => {
        if (item.type === 'note') return [];
        const lines = item.dialogue?.length
            ? item.dialogue.map(line => ({speaker: line.speaker, korean: line.kor, english: line.eng}))
            : [{speaker: item.speaker, korean: item.trans, english: sentenceText(item)}];
        if (!lines.every(line => line.korean?.trim() && line.english?.trim())) return [];
        lines.cardId = cardKey({wk: chapter, data: item});
        return [lines];
    });
}



function writingKey(lines) {
    return lines.map(line => line.english.toLowerCase().replace(/[’‘]/g,"'").replace(/[.,!?…“”"]/g,'').trim().replace(/\s+/g,' ')).join('\n');
}

function writingRate(n,total) {
    return total ? (Math.round(n*1000/total)/10)+'%' : '–';
}

// Keep one stable index per textbook sentence. Daily entries use index * 5 + category.
function writingSnapshot(state) {
    const latest = new Map(), days = new Map();
    const gaps = [...(state.writingLegacyGaps || [])];
    function set(date,key,category) {
        latest.set(key,category);
        if (!days.has(date)) days.set(date,new Map());
        days.get(date).set(key,category);
    }
    if (state.writingIndex) {
        const keys = state.writingIndex.map(entry=>entry.slice(1));
        state.writingIndex.forEach((entry,i)=>latest.set(keys[i],Number(entry[0])));
        for (const {date,values} of state.writingWeek || []) {
            days.set(date,new Map(values.map(v=>[keys[Math.floor(v/5)],v%5])));
        }
    } else {
        // Older saves retained the last full part and its outstanding corrections.
        const studied = new Set();
        for (const date of Object.keys(state.studyActivity || {}).sort()) {
            for (const id of state.studyActivity[date]?.byMode?.writing || []) studied.add(id);
        }
        const prior = [];
        for (const r of Object.values(state.writingPractice || {})) {
            const misses = new Map(r.missed.map(item=>[item.id,item.category]));
            const qs = studyWritingQuestions(partItems(r.chapter,r.part),r.chapter);
            // A cleared legacy retry lost its identity, but the original first-pass count survives.
            const missing = r.total-r.first-misses.size;
            if (missing>0 && qs.length===r.total && new Set(qs.map(writingKey)).size===r.total) {
                gaps.push({chapter:r.chapter,part:r.part,date:kstDay(r.updatedAt),missing,current:true});
            }
            for (const q of qs) {
                if (qs.length!==r.total && !studied.has(q.cardId) && !misses.has(q.cardId)) continue;
                prior.push({date:kstDay(r.updatedAt),key:writingKey(q),
                    category:misses.get(q.cardId)||0, time:r.updatedAt});
            }
        }
        prior.sort((a,b)=>a.date.localeCompare(b.date)||a.time-b.time).forEach(x=>set(x.date,x.key,x.category));
    }
    return {latest,days,set,gaps};
}

function writingSnapshotPatch(state,date,questions,categories,partKey,fullChapter,attempts) {
    const {latest,days,set,gaps} = writingSnapshot(state);
    questions.forEach((q,i)=>set(attempts?.[i]?.gradedDay||date,writingKey(q),categories[i]));
    const indices = new Map([...latest.keys()].map((key,i)=>[key,i]));
    return {
        writingLegacyGaps:gaps.flatMap(gap=>{
            if (gap.chapter!==fullChapter && partRoundKey({wk:gap.chapter,type:gap.part})!==partKey) return [gap];
            return gap.date===date ? [] : [{...gap,current:false}];
        }),
        writingIndex:Array.from(latest,([key,c])=>c+key),
        writingWeek:[...days.keys()].sort().slice(-7).map(day=>({
            date:day, values:Array.from(days.get(day),([key,c])=>indices.get(key)*5+c)
        }))
    };
}

// Store a summary of the last full study round separately from sentence-level results.
function writingBreakdown(questions, categories) {
    const unique=new Map(questions.map((q,i)=>[writingKey(q),categories[i]]));
    const counts=[0,0,0,0];
    for(const category of unique.values()) counts[Math.min(category,3)]++;
    return counts;
}

function writingPracticeGrid(rows,latest) {
    const table=element('table','chapter-summary-table practice-grid');
    table.setAttribute('aria-label','작문 정답률과 시도별 문장 수');
    const head=element('thead'), titles=element('tr'), body=element('tbody');
    const labels=['첫 시도','2차','3차','오답'];
    for (const label of ['챕터','정답률',...labels]) {
        const th=element('th','',label);
        th.setAttribute('scope','col');
        titles.append(th);
    }
    head.append(titles);
    for (const {chapter,part,name,questions} of rows) {
        const groups=labels.map(()=>[]);
        for (const q of questions) {
            const c=latest.get(writingKey(q));
            if(c!=null) groups[Math.min(c,3)].push(q);
        }
        const tr=element('tr'), title=element('th','',name);
        title.setAttribute('scope','row');
        const first=groups[0].length;
        const rate=(100*first/questions.length).toFixed(1)+'%';
        const fresh=questions.filter(q=>!latest.has(writingKey(q)));
        const whole=missionButton('','cg-rate',()=>{
            const onlyNew=fresh.length>0 && fresh.length<questions.length &&
                confirm(`아직 작문 연습을 하지 않은(미학습) 문장이 ${fresh.length}개 있습니다.
미학습 문장만 먼저 집중적으로 학습하시겠습니까?`);
            openStudyWriting(onlyNew?fresh:questions,chapter,part,true,onlyNew?'new':'all');
        });
        whole.append(element('strong','',rate),element('small','',first+' / '+questions.length));
        whole.setAttribute('aria-label',name+' 첫 시도 정답률 '+rate+' · 전체 '+questions.length+'문장 복습');
        const td=element('td');
        td.append(whole);
        tr.append(title,td);
        groups.forEach((group,i)=>{
            const cell=element('td',i===3?'cg-3':i===0?'wr-blue':'');
            const btn=missionButton(String(group.length),'cg-grade',()=>openStudyWriting(group,chapter,part,true,'set'+i));
            btn.disabled=group.length===0;
            btn.setAttribute('aria-label',name+' '+labels[i]+' '+group.length+'문장 복습');
            cell.append(btn);
            tr.append(cell);
        });
        body.append(tr);
    }
    table.append(head,body);
    return table;
}

function writingTable(counts) {
    const table=element('table','wr-table');
    const total=counts.reduce((sum,n)=>sum+n,0);
    const rate=(total?100*counts[0]/total:0).toFixed(1)+'%';
    const labels=['첫 시도','2차','3차','오답'];
    const numbers=[counts[0],counts[1],counts[2],total-counts[0]-counts[1]-counts[2]];
    const caption=element('caption');
    caption.append(element('span','','전체 누적 · '+total+'문장'),element('span','wr-blue','첫 시도 정답률 '+rate));
    table.append(caption);
    labels.push('합계');
    numbers.push(total);
    const head=element('thead'), titles=element('tr'), body=element('tbody'), row=element('tr');
    labels.forEach((label,i)=>{
        const heading=element('th','',label);
        heading.setAttribute('scope','col');
        titles.append(heading);
        row.append(element('td',label==='오답'?'wr-red':i===0?'wr-blue':'',numbers[i]));
    });
    head.append(titles);
    body.append(row);
    table.append(head,body);
    return table;
}

// Draft results are a display overlay. Never commit unfinished rounds to the completed index.
let writingAccountCache;
function writingAccountScope() {
    return JSON.stringify([currentUserUid,beginnerCourse,testMode]);
}
function rememberWritingDrafts(data) {
    writingAccountCache={scope:writingAccountScope(), drafts:{...data.studyWritingDrafts}};
}
function accountWritingDrafts() {
    if(writingAccountCache?.scope!==writingAccountScope()) rememberWritingDrafts({});
    return writingAccountCache.drafts;
}
function writingCategory(a) {
    return a.firstCorrect ? 0 : a.correct ? Math.min(a.errors,3) : 4;
}
function unfinishedWriting(state) {
    const entries=new Map(), groups=[], activeParts=new Map(), daily=new Map();
    const pending={entries,groups,activeParts,daily};
    if(!currentUserUid) return pending;
    const saved=accountWritingDrafts(), candidates=new Map();
    for(const [key,record] of Object.entries(saved)) {
        try {if(record?.body) candidates.set(key,JSON.parse(record.body));} catch {}
    }
    const prefix='stackup:writing:v1:';
    try {
        for(let i=0;i<localStorage.length;i++){
            const name=localStorage.key(i);
            if(!name?.startsWith(prefix+writingAccountScope().slice(0,-1)+',')) continue;
            try {
                const [,,,chapter,part,group]=JSON.parse(name.slice(prefix.length));
                const key=partRoundKey({wk:chapter,type:part})+'_'+group;
                const local=JSON.parse(localStorage.getItem(name));
                const remote=saved[key]?.version;
                if(!remote || local.id===remote || local.parent===remote) candidates.set(key,local);
            } catch {}
        }
    } catch {}
    for(const [key,draft] of candidates) {
        const partKey=key.slice(0,key.lastIndexOf('_'));
        const chapter=partKey.split('_')[0];
        if(!studyCatalog[chapter] || draft?.round!==(state.writingPractice?.[partKey]?.count||0)) continue;
        let signature;
        try {signature=JSON.parse(draft.signature);}catch{continue;}
        if(!Array.isArray(signature)||!Array.isArray(draft.attempts)||signature.length!==draft.attempts.length)continue;
        const part=partKey.slice(chapter.length+1);
        const review=key.slice(partKey.length+1);
        const sourceParts=part==='writingChapter'?Object.keys(PART_LABELS):[part];
        const bySignature=new Map();
        for(const p of sourceParts)for(const q of studyWritingQuestions(partItems(chapter,p),chapter)){
            bySignature.set(JSON.stringify([q.cardId,...q.map(l=>l.english)]),q);
        }
        const questions=signature.map(line=>bySignature.get(JSON.stringify(line)));
        if(questions.some(q=>!q) || (review==='full' && questions.length!==studyWritingQuestions(partItems(chapter,part),chapter).length))continue;
        const counts=[0,0,0,0], seen=new Set();
        draft.attempts.forEach((a,i)=>{
            if(typeof a?.firstCorrect!=='boolean'||!Array.isArray(signature[i]))return;
            const [id,...lines]=signature[i];
            if(!lines.length||!lines.every(x=>typeof x==='string'))return;
            const wordKey=writingKey(lines.map(english=>({english})));
            const category=writingCategory(a);
            if(!seen.has(wordKey))counts[Math.min(3,category)]++;
            seen.add(wordKey);
            const time=Number(draft.id?.split('-')[0])||0;
            const date=a.gradedDay || (time?kstDay(time):kstDay());
            const entry={id,category,time,date};
            if(!entries.has(wordKey)||time>=entries.get(wordKey).time)entries.set(wordKey,entry);
            if(!daily.has(date))daily.set(date,new Map());
            const day=daily.get(date);
            if(!day.has(wordKey)||time>=day.get(wordKey).time)day.set(wordKey,entry);
        });
        // Only a completed first grading (right or wrong) activates the tracker badge.
        if(review==='full' && seen.size > 0){
            activeParts.set(partKey,{questions,done:draft.attempts.filter(a=>typeof a?.firstCorrect==='boolean').length,total:signature.length});
        }
        if(seen.size)groups.push({chapter,part,counts,total:signature.length,n:seen.size,review,questions});
    }
    return pending;
}

function renderStudyWritingHistory() {
    const {latest,days:history,gaps} = writingSnapshot(missionState);
    const pending=unfinishedWriting(missionState);
    for(const [key,{category}] of pending.entries) {
        if(!latest.has(key)) latest.set(key,category);
    }
    for(const [date,answers] of pending.daily) {
        if(!history.has(date))history.set(date,new Map());
        const day=history.get(date);
        for(const key of answers.keys()) if(!day.has(key)) day.set(key,latest.get(key));
    }
    const chart = document.getElementById('writing-week');
    const today = kstDay();
    const days = Array.from({length:7},(_,i)=>{
        const date=isoDay(utcDay(today)-(6-i)*86400000);
        const values=[...(history.get(date)?.values()||[])];
        const first=Math.max(0,values.filter(c=>c===0).length-gaps.filter(g=>g.date===date).reduce((n,g)=>n+g.missing,0));
        return {date,total:values.length,first};
    });

    const todayLabel=document.getElementById('writing-today-count');
    if(todayLabel) todayLabel.textContent='오늘 '+days.at(-1).total+'문장';
    chart.replaceChildren(...days.map(({date,total,first})=>{
        const col=element('div');
        const bar=element('div','writing-bar');
        const yes=writingRate(first,total), no=writingRate(total-first,total);
        if(total) {
            const share=first/total;
            for(const [kind,n,label,mid] of [['first',first,yes,share/2],['wrong',total-first,no,(1+share)/2]]) {
                if(!n) continue;
                const segment=element('span','writing-'+kind);
                segment.style.height=(100*n/total)+'%';
                bar.append(segment);
                const rate=element('b','rate-'+kind,label);
                rate.style.bottom='clamp(10px,'+(100*mid)+'%,calc(100% - 10px))';
                bar.append(rate);
            }
        }
        col.title=date+' · 정답 '+first+' ('+yes+') · 오답 '+(total-first)+' ('+no+')';
        col.setAttribute('aria-label',col.title);
        col.setAttribute('role','img');
        col.append(element('strong','',total),bar,element('span','',date===today?'오늘':date.slice(5).replace('-','/')));
        return col;
    }));
    const counts=[0,0,0,0,0];
    for(const c of latest.values()) counts[c]++;
    const unknown=Math.min(counts[0],gaps.filter(g=>g.current).reduce((n,g)=>n+g.missing,0));
    counts[0]-=unknown;
    counts.push(unknown);
    document.getElementById('writing-totals').replaceChildren(writingTable(counts));
    const progress=document.getElementById('writing-in-progress');
    if(progress){
        progress.hidden=!pending.groups.length;
        progress.replaceChildren(...pending.groups.map(({chapter,part,counts,total,n,review,questions})=>{
            const title=beginnerCourse?StackUpBeginner.stepLabel(chapter):'CH '+chapter.padStart(2,'0');
            const label=PART_LABELS[part] || '복습';
            const isReview=review.startsWith('review');
            const row=missionButton('','wr-pending',()=>openStudyWriting(
                questions,chapter,part,isReview,isReview?review.slice(6):0,true));
            row.title='작문 이어 풀기';
            row.append(element('strong','',title+' · '+label+' · 진행 중 '+n+'/'+total),
                element('span','','첫 시도 '+counts[0]+' · 2차 '+counts[1]+' · 3차 '+counts[2]+' · 오답 '+counts[3]));
            row.setAttribute('aria-label',row.firstChild.textContent+' · 작문 이어 풀기 · '+row.lastChild.textContent);
            return row;
        }));
    }
    const rows=[];
    for(const chapter of Object.keys(studyCatalog).sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}))){
        const unique=new Map();
        for(const part of Object.keys(PART_LABELS)){
            for(const q of studyWritingQuestions(partItems(chapter,part),chapter)){
                const key=writingKey(q);
                if(!unique.has(key)) unique.set(key,q);
            }
        }
        if(!unique.size) continue;
        const name=beginnerCourse?StackUpBeginner.stepLabel(chapter):'CH '+chapter.padStart(2,'0');
        rows.push({chapter,name,part:'writingChapter',questions:[...unique.values()]});
    }
    document.getElementById('study-writing-history').replaceChildren(writingPracticeGrid(rows,latest));
    return {latest,gaps};
}

const studyWritingShortForms = new Map(Object.entries({
    "ain't": ['am not', 'is not', 'are not', 'has not', 'have not'],
    "can't": ['can not', 'cannot'], cannot: ['can not'], "won't": ['will not'], "shan't": ['shall not'],
    "let's": ['let us'], "y'all": ['you all'], "c'mon": ['come on'],
    gonna: ['going to'], wanna: ['want to'], gotta: ['got to'], hafta: ['have to'],
    kinda: ['kind of'], sorta: ['sort of'], outta: ['out of'], gimme: ['give me'], lemme: ['let me']
}));
const studyWritingContractionEndings = {
    m: ['am'], re: ['are'], ve: ['have'], ll: ['will'], s: ['is', 'has'], d: ['would', 'had']
};
const studyWritingNegativeStems = new Set([
    'am', 'are', 'is', 'was', 'were', 'do', 'does', 'did', 'have', 'has', 'had', 'could',
    'should', 'would', 'must', 'might', 'need', 'dare', 'ought'
]);

function studyWritingExpansions(word) {
    const fixed = studyWritingShortForms.get(word);
    if (fixed) return fixed;
    if (word.endsWith("n't")) {
        const stem = word.slice(0, -3);
        return studyWritingNegativeStems.has(stem) ? [stem + ' not'] : [];
    }

    const suffix = word.match(/^(.+)'(m|re|ve|ll|s|d)$/);
    if (!suffix) return [];
    const [, stem, end] = suffix;
    if (end === 've' && stem.endsWith("'d")) {
        const subject = stem.slice(0, -2);
        return [stem + ' have', subject + ' would have', subject + " would've"];
    }
    const stems = [stem, ...studyWritingExpansions(stem)];
    return stems.flatMap(base => studyWritingContractionEndings[end].map(verb => base + ' ' + verb));
}

function studyWritingTokens(text) {
    const tokens = Array.from(text.matchAll(/[\p{L}\p{M}\p{N}]+(?:['‘’＇-][\p{L}\p{M}\p{N}]+)*/gu), match => {
        const word = match[0].normalize('NFKC').toLowerCase().replace(/[‘’]/g, "'");
        const forms = studyWritingExpansions(word).map(form => form.split(' '));
        return {word, forms, start: match.index, end: match.index + match[0].length};
    });
    tokens.forEach((token, index) => {
        if (['gonna', 'wanna'].includes(token.word) &&
            /^(a|an|the|my|your|his|her|its|our|their)$/.test(tokens[index + 1]?.word || '')) {
            // In “going to the store,” to introduces a destination rather than a verb.
            token.forms = [];
        }
    });
    return tokens;
}

function studyWritingMatchAdvance(input, i, book, j, width) {
    const attempt = input[i];
    const original = book[j];
    if (!attempt || !original) return 0;
    if (attempt.word === original.word) return width + 1;
    const fullBook = attempt.forms.find(form => form.every((word, offset) => word === book[j + offset]?.word));
    if (fullBook) return width + fullBook.length;
    const fullInput = original.forms.find(form => form.every((word, offset) => word === input[i + offset]?.word));
    if (fullInput) return fullInput.length * width + 1;
    return 0;
}

const studyWritingNames = new Set((
    'Crystal Mangwon Raina Gabriel Nancy James Eric Frank Mimi Steven Pierre Trump Kerry Ryder Bradford ' +
    'Sarah John Tom Mary Michael Jenny Jessica David Alice Peter Jane Daniel Rachel Monica Alex Emily ' +
    'English Korean Japanese Korea Japan Paris Seoul Jeju Busan Hawaii Chicago Brooklyn London America ' +
    'Samsung YouTube Facebook Englist McLaren Monday Tuesday Wednesday Thursday Friday Saturday Sunday'
).toLowerCase().split(' '));

function markStudyWritingNames(book, english) {
    book.forEach((token, i) => {
        const spelling = english.slice(token.start, token.end);
        const base = token.word.split("'")[0];
        if (!/^[A-Z]/.test(spelling) || base.length < 3) return;
        const sentenceStart = !i || /[.!?]/.test(english.slice(book[i - 1].end, token.start));
        const nameContext = /^(?:likes|loves|prefers|works|lives|speaks|studies|plays|says|wants|needs)$/.test(book[i + 1]?.word);
        if (studyWritingNames.has(base) || /[a-z][A-Z]/.test(spelling) ||
            (!sentenceStart && !/^(?:the|and|but|you|she|they|this|that|what|how|why|when|where|yes|not|are|was|can|have|had|did|let|for|over)$/.test(base)) ||
            (nameContext && !/^(?:she|who|everyone|someone|nobody|everybody|somebody|that|this)$/.test(base))) {
            token.spelling = spelling;
        }
    });
}

// Compare spelling only at aligned proper-noun positions, preserving any possessive or verb ending.
function isStudyWritingNameTypo(typed, original) {
    const [a, suffix] = typed.split("'");
    const [b, expectedSuffix] = original.split("'");
    if (suffix !== expectedSuffix || !/^[a-z-]+$/.test(a) || a.length < 2 ||
        (studyWritingNames.has(a) && a !== b)) return false;
    const limit = b.length >= 6 ? 2 : 1;
    if (Math.abs(a.length - b.length) > limit || b.length > 60) return false;
    const rows = Array.from({length: a.length + 1}, () => new Uint16Array(b.length + 1));
    for (let i = 0; i <= a.length; i++) rows[i][0] = i;
    for (let j = 1; j <= b.length; j++) rows[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
        for (let j = 1; j <= b.length; j++) {
            rows[i][j] = Math.min(rows[i - 1][j] + 1, rows[i][j - 1] + 1,
                rows[i - 1][j - 1] + Number(a[i - 1] !== b[j - 1]));
            if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
                rows[i][j] = Math.min(rows[i][j], rows[i - 2][j - 2] + 1);
            }
        }
    }
    return rows[a.length][b.length] <= limit;
}

const studyWritingTimePhrases = [
    'over time', 'at first', 'the other day', 'in the beginning', 'in the end', 'in the past', 'these days',
    'in the morning', 'in the afternoon', 'in the evening', 'at night', 'on weekends',
    'after work', 'before work', 'after school', 'before school', 'last night', 'this morning',
    'last week', 'next week', 'last year', 'next year', 'every day', 'every morning',
    'every night', 'every weekend', 'yesterday', 'today', 'tomorrow', 'lately', 'recently', 'eventually'
].map(phrase => phrase.split(' '));

// Compare a single shared predicate. This gives feedback only, never a grade.
function writingBeFrames(text) {
    const words = studyWritingTokens(text).flatMap(({word, forms}) => {
        if (/^(i'm|(?:you|we|they)'re|(?:i|you|we|they)'ve|isn't|aren't|wasn't|weren't|haven't|hasn't)$/.test(word)) return forms[0];
        if (/^(he|she|it)'s$/.test(word)) return [word.slice(0,-2), "'s"];
        return [word];
    });
    const subject = /^(i|you|we|they|he|she|it)$/;
    const verb = /^(am|is|are|was|were|have|has|'s)$/;
    const frames = [];
    for (let i=0; i+1<words.length; i++) {
        let [who, aux] = words.slice(i,i+2);
        const inverted = verb.test(who);
        let j=i+2;
        if (inverted) {
            if (aux==='not') { aux=words[j++]; }
            [who,aux]=[aux,who];
        }
        if (!subject.test(who) || !verb.test(aux)) continue;
        const modifiers=[];
        while (/^(not|never|ever|always|just|already|really|recently|still|also)$/.test(words[j])) modifiers.push(words[j++]);
        const perfect = /^(have|has|'s)$/.test(aux) && words[j]==='been';
        if (!perfect && /^(have|has)$/.test(aux)) continue;
        if (perfect) j++;
        const kind = perfect ? 'perfect' : /^(was|were)$/.test(aux) ? 'past' : 'present';
        frames.push({who,kind,head:words[j],next:words[j+1],modifiers,words});
        i=j-1;
    }
    return frames;
}

function studyWritingTenseHint(text, english) {
    const input=writingBeFrames(text), book=writingBeFrames(english);
    const differences=[];
    for (const target of book) {
        if (!target.head || !/^[a-z]/.test(target.head)) continue;
        const matches=input.filter(f => f.who===target.who && f.head===target.head &&
            (!/^(a|an|the|at|in|on|to|so|very)$/.test(f.head) || f.next===target.next));
        if (matches.length===1 && matches[0].kind!==target.kind) differences.push([matches[0],target]);
    }
    if (differences.length!==1) return '';
    const [given,target]=differences[0];
    const context=target.words.join(' ');
    const experience=target.head==='to' || target.modifiers.some(x=>x==='ever'||x==='never');
    const duration=/\b(how long|since|all (day|night|week|morning|my life)|forever|for (?:[a-z0-9]+ ){0,5}(?:seconds?|minutes?|hours?|days?|weeks?|months?|years?|time|while))\b/.test(context);
    const from={
        present:'지금의 상황에 초점을 뒀어요.',
        past:'과거의 한때에 초점을 뒀어요.',
        perfect:'과거와 현재를 연결해서 썼어요.'
    }[given.kind];
    let hint;
    if (target.kind==='perfect') {
        if (experience && !duration) hint='교재는 지금까지의 경험을 묻거나 말해요. 현재완료로 표현해 보세요.';
        else if (duration && /^(working|living|teaching|dating|smoking|studying|waiting|learning|coughing|donating|doing|looking|trying|saying|running|playing|watching|reading|practicing|taking|using)$/.test(target.head))
            hint='교재는 과거부터 지금까지 계속해 온 행동과 그 기간을 강조해요. 현재완료진행형을 떠올려 보세요.';
        else if (duration) hint='교재는 과거부터 지금까지 이어진 기간을 강조해요. 현재완료로 표현해 보세요.';
        else hint='교재는 과거의 일과 지금의 상황을 연결해요. 현재완료를 떠올려 보세요.';
    } else if (target.kind==='past') {
        hint='교재는 과거의 특정 시점을 기준으로 해요. be동사를 과거형으로 바꿔 보세요.';
    } else {
        hint='교재는 현재를 기준으로 해요. be동사의 현재형을 써 보세요.';
    }
    return '💡 시제 힌트 · '+from+' '+hint;
}

const writingWordClues = new Map([
    ['borrow lend', '빌리는 사람과 빌려주는 사람 중 누가 주어인지 확인해 보세요.'],
    ['bring take', '물건을 말하는 쪽으로 가져오는지, 다른 곳으로 가져가는지 떠올려 보세요.'],
    ['come go', '말하는 사람이나 듣는 사람이 있는 쪽으로 오는지, 다른 곳으로 가는지 확인해 보세요.'],
    ['teach learn', '주어가 가르치는 쪽인지 배우는 쪽인지 확인해 보세요.'],
    ['hear listen', '소리가 들리는 상황인지, 귀 기울여 듣는 행동인지 생각해 보세요.'],
    ['say tell', '말한 내용에 초점을 두는지, 누구에게 말했는지를 바로 덧붙이는지 확인해 보세요.'],
    ['look see watch', '시선을 돌리는 행동, 눈에 보이는 것, 한동안 지켜보는 행동 중 어떤 뜻인지 떠올려 보세요.'],
    ['bored boring', '지루함을 느끼는 쪽인지, 지루함을 느끼게 하는 쪽인지 확인해 보세요.'],
    ['interested interesting', '흥미를 느끼는 쪽인지, 흥미를 불러일으키는 쪽인지 확인해 보세요.'],
    ['excited exciting', '설렘을 느끼는 쪽인지, 설렘을 일으키는 쪽인지 생각해 보세요.'],
    ['much many', '뒤에 오는 명사를 하나씩 셀 수 있는지 확인해 보세요.'],
    ['your you\'re', '소유를 나타내는지, 주어와 be동사를 줄여 쓴 것인지 확인해 보세요.'],
    ['its it\'s', '소유를 나타내는지, 주어와 동사를 줄여 쓴 것인지 확인해 보세요.']
]);
function studyWritingWordHint(changes) {
    if (!changes?.length) return '';
    const article = w => ['a','an','the'].includes(w);
    const prep = w => ['in','on','at','to','for','from','with','of','by','about','since','during','until','into','over','through','between','without'].includes(w);
    const hints = new Map();
    for (const {typed:a,target:b} of changes) {
        let label='', clue='';
        if (article(a) || article(b)) {
            label='관사';
            if (article(a) && article(b)) {
                clue=a!=='the' && b!=='the'
                    ? '바로 뒤에 오는 단어를 소리 내 보세요. 첫 글자가 아니라 첫소리가 모음인지 자음인지가 중요해요.'
                    : '여럿 중 하나를 말하는지, 상대도 어느 것인지 알 수 있는 대상을 가리키는지 생각해 보세요.';
            } else if (!a) {
                clue=b==='the' ? '교재에는 이 자리에 관사가 있어요. 상대도 어떤 대상을 말하는지 알 수 있는지 생각해 보세요.'
                    : '관사가 빠졌어요. 하나를 가리키는 표현이라면 뒤에 오는 단어의 첫소리도 확인해 보세요.';
            } else if (!b) clue='교재에서는 이 자리에 관사를 쓰지 않아요. 관사 없이 쓰는 표현인지 확인해 보세요.';
            else clue='교재와 명사 앞의 표현이 달라요. 관사가 필요한 자리인지 확인해 보세요.';
        } else if (a && b && changes.some(x=>x.target===a && x.typed===b)) {
            label='어순'; clue='같은 단어가 다른 자리에 있어요. 빨간 표시가 있는 부분의 순서를 확인해 보세요.';
        } else if (prep(a) && prep(b)) {
            label='전치사';
            clue=[a,b].every(w=>['since','for'].includes(w))
                ? '시작 시점을 말하는지, 얼마나 오래 이어졌는지 말하는지 구분해 보세요.'
                : '교재와 전치사가 달라요. 앞뒤 단어를 한 덩어리로 읽어 보세요.';
        } else if (!a && prep(b)) {
            label='표현'; clue='연한 빨간 자리에 짧은 연결어가 빠졌어요. 앞뒤 단어를 함께 읽어 보세요.';
        } else if (a && b) {
            label='단어';
            for (const [pair, tip] of writingWordClues) {
                const words=pair.split(' ');
                if (words.includes(a) && words.includes(b)) { clue=tip; break; }
            }
            if (!clue && (a+'s'===b || b+'s'===a || a+'es'===b || b+'es'===a))
                clue='단어 끝이 달라요. 명사라면 단수·복수를, 동사라면 주어에 맞는 형태를 확인해 보세요.';
            if (!clue && changes.length===1) clue='밑줄 친 단어가 교재 표현과 달라요. 한국어 문장에서 이 단어가 맡은 뜻을 다시 떠올려 보세요.';
        } else if (changes.length===1) {
            label='단어'; clue=a?'밑줄 친 단어는 교재 문장에 없어요. 이 단어를 빼고 다시 읽어 보세요.':'연한 빨간 자리에 단어가 빠졌어요. 앞뒤를 이어 읽어 보세요.';
        }
        if (clue && !hints.has(label)) hints.set(label,'💡 '+label+' 힌트 · '+clue);
        if (hints.size===2) break;
    }
    return [...hints.values()].join('\n');
}

function compareStudyWritingAnswer(text, english) {
    const input = studyWritingTokens(text);
    const book = studyWritingTokens(english);
    markStudyWritingNames(book, english);
    for(const token of book)token.raw=english.slice(token.start,token.end);
    let best = alignStudyWritingAnswer(text, input, book);
    if (!best.edits.length || /[.!?]\s+\S/.test(english)) return best;
    const startsWith = (tokens, phrase) => phrase.every((word, i) => tokens[i]?.word === word);
    for (const phrase of studyWritingTimePhrases) {
        const n = phrase.length;
        if (book.length < n + 2 || input.length <= n) continue;
        // Keep fixed expressions such as "at first sight" together.
        if (phrase[1] === 'first' && [book,input].some(tokens => startsWith(tokens,phrase) &&
            /^(sight|glance|light|hand|base)$/.test(tokens[n]?.word))) continue;
        let alternative;
        if (startsWith(book, phrase) && startsWith(input.slice(-n), phrase)) {
            alternative = [...book.slice(n), ...book.slice(0, n)];
        } else if (startsWith(book.slice(-n), phrase) && startsWith(input, phrase)) {
            alternative = [...book.slice(-n), ...book.slice(0, -n)];
        } else if (phrase[0] === 'at' && phrase[1] === 'first') {
            // "I at first thought ..." also allows the phrase after a subject pronoun.
            const medial = tokens => /^(i|you|he|she|it|we|they)$/.test(tokens[0]?.word) &&
                startsWith(tokens.slice(1), phrase) && tokens.length > n + 1;
            if (medial(input) && startsWith(book, phrase)) {
                alternative = [book[n], ...book.slice(0,n), ...book.slice(n+1)];
            } else if (medial(input) && startsWith(book.slice(-n), phrase)) {
                alternative = [book[0], ...book.slice(-n), ...book.slice(1,-n)];
            } else if (medial(book) && startsWith(input, phrase)) {
                alternative = [...book.slice(1,n+1), book[0], ...book.slice(n+1)];
            } else if (medial(book) && startsWith(input.slice(-n), phrase)) {
                alternative = [book[0], ...book.slice(n+1), ...book.slice(1,n+1)];
            } else continue;
        } else continue;
        const moved = alignStudyWritingAnswer(text, input, alternative);
        if (moved.edits.length < best.edits.length) best = moved;
    }
    return best;
}

/*
This package was debianized by David Coe <davidc@debian.org>
on Sun, 15 Jun 2003.

SCOWL (Spell Checker Oriented Word Lists) is a collection of 
English word lists maintained by Kevin Atkinson 
<kevina@users.sourceforge.net>

It was downloaded from:
http://prdownloads.sourceforge.net/wordlist/scowl-5.tar.gz

SF project page:
http://wordlist.sourceforge.net/

Copyright: (extracted from the SCOWL README file):

The collective work is Copyright 2000-2011 by Kevin Atkinson as well
as any of the copyrights mentioned below:

  Copyright 2000-2011 by Kevin Atkinson

  Permission to use, copy, modify, distribute and sell these word
  lists, the associated scripts, the output created from the scripts,
  and its documentation for any purpose is hereby granted without fee,
  provided that the above copyright notice appears in all copies and
  that both that copyright notice and this permission notice appear in
  supporting documentation. Kevin Atkinson makes no representations
  about the suitability of this array for any purpose. It is provided
  "as is" without express or implied warranty.

Alan Beale <biljir@pobox.com> also deserves special credit as he has,
in addition to providing the 12Dicts package and being a major
contributor to the ENABLE word list, given me an incredible amount of
feedback and created a number of special lists (those found in the
Supplement) in order to help improve the overall quality of SCOWL.

The 10 level includes the 1000 most common English words (according to
the Moby (TM) Words II [MWords] package), a subset of the 1000 most
common words on the Internet (again, according to Moby Words II), and
frequently class 16 from Brian Kelk's "UK English Wordlist
with Frequency Classification".

The MWords package was explicitly placed in the public domain:

    The Moby lexicon project is complete and has
    been place into the public domain. Use, sell,
    rework, excerpt and use in any way on any platform.

    Placing this material on internal or public servers is
    also encouraged. The compiler is not aware of any
    export restrictions so freely distribute world-wide.

    You can verify the public domain status by contacting

    Grady Ward
    3449 Martha Ct.
    Arcata, CA  95521-4884

    grady@netcom.com
    grady@northcoast.com

The "UK English Wordlist With Frequency Classification" is also in the
Public Domain:

  Date: Sat, 08 Jul 2000 20:27:21 +0100
  From: Brian Kelk <Brian.Kelk@cl.cam.ac.uk>

  > I was wondering what the copyright status of your "UK English
  > Wordlist With Frequency Classification" word list as it seems to
  > be lacking any copyright notice.

  There were many many sources in total, but any text marked
  "copyright" was avoided. Locally-written documentation was one
  source. An earlier version of the list resided in a filespace called
  PUBLIC on the University mainframe, because it was considered public
  domain.

  Date: Tue, 11 Jul 2000 19:31:34 +0100

  > So are you saying your word list is also in the public domain?

  That is the intention.

The 20 level includes frequency classes 7-15 from Brian's word list.

The 35 level includes frequency classes 2-6 and words appearing in at
least 11 of 12 dictionaries as indicated in the 12Dicts package.  All
words from the 12Dicts package have had likely inflections added via
my inflection database.

The 12Dicts package and Supplement is in the Public Domain.

The WordNet database, which was used in the creation of the
Inflections database, is under the following copyright:

  This software and database is being provided to you, the LICENSEE,
  by Princeton University under the following license.  By obtaining,
  using and/or copying this software and database, you agree that you
  have read, understood, and will comply with these terms and
  conditions.:

  Permission to use, copy, modify and distribute this software and
  database and its documentation for any purpose and without fee or
  royalty is hereby granted, provided that you agree to comply with
  the following copyright notice and statements, including the
  disclaimer, and that the same appear on ALL copies of the software,
  database and documentation, including modifications that you make
  for internal use or for distribution.

  WordNet 1.6 Copyright 1997 by Princeton University.  All rights
  reserved.

  THIS SOFTWARE AND DATABASE IS PROVIDED "AS IS" AND PRINCETON
  UNIVERSITY MAKES NO REPRESENTATIONS OR WARRANTIES, EXPRESS OR
  IMPLIED.  BY WAY OF EXAMPLE, BUT NOT LIMITATION, PRINCETON
  UNIVERSITY MAKES NO REPRESENTATIONS OR WARRANTIES OF MERCHANT-
  ABILITY OR FITNESS FOR ANY PARTICULAR PURPOSE OR THAT THE USE OF THE
  LICENSED SOFTWARE, DATABASE OR DOCUMENTATION WILL NOT INFRINGE ANY
  THIRD PARTY PATENTS, COPYRIGHTS, TRADEMARKS OR OTHER RIGHTS.

  The name of Princeton University or Princeton may not be used in
  advertising or publicity pertaining to distribution of the software
  and/or database.  Title to copyright in this software, database and
  any associated documentation shall at all times remain with
  Princeton University and LICENSEE agrees to preserve same.

The 40 level includes words from Alan's 3esl list found in version 4.0
of his 12dicts package.  Like his other stuff the 3esl list is also in the
public domain.

The 50 level includes Brian's frequency class 1, words words appearing
in at least 5 of 12 of the dictionaries as indicated in the 12Dicts
package, and uppercase words in at least 4 of the previous 12
dictionaries.  A decent number of proper names is also included: The
top 1000 male, female, and Last names from the 1990 Census report; a
list of names sent to me by Alan Beale; and a few names that I added
myself.  Finally a small list of abbreviations not commonly found in
other word lists is included.

The name files form the Census report is a government document which I
don't think can be copyrighted.

The file special-jargon.50 uses common.lst and word.lst from the
"Unofficial Jargon File Word Lists" which is derived from "The Jargon
File".  All of which is in the Public Domain.  This file also contain
a few extra UNIX terms which are found in the file "unix-terms" in the
special/ directory.

The 55 level includes words from Alan's 2of4brif list found in version
4.0 of his 12dicts package.  Like his other stuff the 2of4brif is also
in the public domain.

The 60 level includes all words appearing in at least 2 of the 12
dictionaries as indicated by the 12Dicts package.

The 70 level includes Brian's frequency class 0 and the 74,550 common
dictionary words from the MWords package.  The common dictionary words,
like those from the 12Dicts package, have had all likely inflections
added.  The 70 level also included the 5desk list from version 4.0 of
the 12Dics package which is the public domain.

The 80 level includes the ENABLE word list, all the lists in the
ENABLE supplement package (except for ABLE), the "UK Advanced Cryptics
Dictionary" (UKACD), the list of signature words in from YAWL package,
and the 10,196 places list from the MWords package.

The ENABLE package, mainted by M\Cooper <thegrendel@theriver.com>,
is in the Public Domain:

  The ENABLE master word list, WORD.LST, is herewith formally released
  into the Public Domain. Anyone is free to use it or distribute it in
  any manner they see fit. No fee or registration is required for its
  use nor are "contributions" solicited (if you feel you absolutely
  must contribute something for your own peace of mind, the authors of
  the ENABLE list ask that you make a donation on their behalf to your
  favorite charity). This word list is our gift to the Scrabble
  community, as an alternate to "official" word lists. Game designers
  may feel free to incorporate the WORD.LST into their games. Please
  mention the source and credit us as originators of the list. Note
  that if you, as a game designer, use the WORD.LST in your product,
  you may still copyright and protect your product, but you may *not*
  legally copyright or in any way restrict redistribution of the
  WORD.LST portion of your product. This *may* under law restrict your
  rights to restrict your users' rights, but that is only fair.

UKACD, by J Ross Beresford <ross@bryson.demon.co.uk>, is under the
following copyright:

  Copyright (c) J Ross Beresford 1993-1999. All Rights Reserved.

  The following restriction is placed on the use of this publication:
  if The UK Advanced Cryptics Dictionary is used in a software package
  or redistributed in any form, the copyright notice must be
  prominently displayed and the text of this document must be included
  verbatim.

  There are no other restrictions: I would like to see the list
  distributed as widely as possible.

The 95 level includes the 354,984 single words, 256,772 compound
words, 4,946 female names and the 3,897 male names, and 21,986 names
from the MWords package, ABLE.LST from the ENABLE Supplement, and some
additional words found in my part-of-speech database that were not
found anywhere else.

Accent information was taken from UKACD.

My VARCON package was used to create the American, British, and
Canadian word list. 

Since the original word lists used used in the VARCON package came
from the Ispell distribution they are under the Ispell copyright:

  Copyright 1993, Geoff Kuenning, Granada Hills, CA
  All rights reserved.

  Redistribution and use in source and binary forms, with or without
  modification, are permitted provided that the following conditions
  are met:

  1. Redistributions of source code must retain the above copyright
     notice, this list of conditions and the following disclaimer.
  2. Redistributions in binary form must reproduce the above copyright
     notice, this list of conditions and the following disclaimer in the
     documentation and/or other materials provided with the distribution.
  3. All modifications to the source code must be clearly marked as
     such.  Binary redistributions based on modified source code
     must be clearly marked as modified versions in the documentation
     and/or other materials provided with the distribution.
  (clause 4 removed with permission from Geoff Kuenning)
  5. The name of Geoff Kuenning may not be used to endorse or promote
     products derived from this software without specific prior
     written permission.

  THIS SOFTWARE IS PROVIDED BY GEOFF KUENNING AND CONTRIBUTORS ``AS
  IS'' AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT
  LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS
  FOR A PARTICULAR PURPOSE ARE DISCLAIMED.  IN NO EVENT SHALL GEOFF
  KUENNING OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT,
  INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING,
  BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES;
  LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
  CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT
  LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN
  ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE
  POSSIBILITY OF SUCH DAMAGE.

*/
// Protect real English words one edit away from course vocabulary. Generated offline with en_US.
const studyWritingProtectedWords = new Set((`aback abbe abele abject abl able abler ably aboard abort abound abridge abs abuses abut academics accent accents
accept accepts accidents accomplisher accomplishes accounts ace achieve achieved achiever achieves acme acne
acre actin actinon actins action actions actives acts actually acute additive admire admirer admires admissions
admixed adown advanced advancer advances advices advise aero aery affect affects affordably affords afoot afresh
afternoons afters agave age ages agone aground ague ahead ahem ahold aid aide aides aiding aids ail ailing ain
air aired airing airplanes airports airy ait alack alary alate ale alexia alexias alexin alight alights alike
alive alk all allays ally aloe alone along alow alps alt alter alto amain amble ambler amen ament america
american amine among amp amply amps and ane anear anergy anew angary angel anger angers angles animal animas ann
anna annex anode answerer answers ant ante anted anther anting ants any anythings anyways anywheres apart
apartments apeak apes apolitical apologize apologized apologizes aport app appearances appends apple applier
applies apposite appreciate appreciated appreciates apter aptly are area areal areas areca aren arena ares
argent argued arguer argues aria arias arid aright aril arising ark arks arm aroid around arras arrays arrive
arrived arrives art articled articles articular arty ascent ash ashed ashing aside asides ask asker askew asleep
asocial asps ass asses assignment aster astrict ate atmospheres atone atop atria atrip atypical auction auctions
audios audit aught auks avatars ave aver avid avoids avoir await awaited awaiting awake awaken awakes awaking
award awards aware awash aweather awhile awoke awoken awry axes axle ayes baas babel babysat babysits bach back
backed backs bact bade badged badger badges bag bagger bah baht bail bailey bailing bait baited baiting bake
bakes baking bal bald bale balk balked balking balks ball balled ballet balling balls bally balm ban banc band
bands bandy bane bang banger banging bangs bani bank banks bans bant banting baps barbecued barbecues bard bards
bare bared barge baring bark barking barm barmy barn barre barrow barry bars base bases bash bashing basis bask
basked basking basks bass basses bast baste basted bat batch batched batching bate bated bates bath bathe bather
bathrooms baths bating bats batt batter batters battle bawl baying bays beach beaching bead beaded beading beady
beak beaks beam bean beaning beans bear beard bearing bears beast beat beaten beater beating because beck becket
become bedding bee beech beef beefs been beep beeping beeps beer beers beery bees beet beets beeves beginners
beginnings begs behinds being beings belay belays belch belga believe believed believer believes bell bella
belle belled belling bells belly belt ben bename bench bend bended bending bends benny bent bequests berm berry
beset besot best besting bests bet beta beth bets better betters betting bettor beverage beys bhang bialy bibl
bice bicker bidden bidding bide bides biding bids bier biers bight bights bike biked biker bikers bikes biking
bile bilk bilks bill billed bills billy binal bind binder binds bine bines binger bingle biog biol bird birl
birls birrs birthdays bises bister bit bite biter bites bits bitt bitter bittersweets bitting bize black blacken
blacker blackouts blacks blag blags bland blank blanked blanking blast blat blate bldg bleach bleak blear bleep
bleeping blend bless blew blight blights blinding blinds bling blini blink blk bloat bloating blob bloc block
blocked blocks blocky blocs blogs bloke blond bloods bloody bloom bloop blot blow blu blued bluer blues bluet
bluey blur blush blushed blushes boa boar boards boars boart boas boast boaster boat boats bobbies bobby bobs
bock bode boded bodge boding bods body bog boga boggle bogs boil boinking bold bolder bole boll bolls bolo bolt
bonce bond bonds bone boned bones bong bongs boning bonk bonked bonks bonne bonnier bonny boo boob boobed boobs
booby boodle booed booing book booked bookend booking books bookstores boom boomed booms boon boons boor boors
boos boost boot booted booth boots booty boozed bops bor bora border bordered bordering bore borer bores borg
boring borne boron borrows bort bosh bosk bossy bot botch botcher botel both bother bothers bothy bots bott
bottled bottler bottles bough boughs bought bound bounds bounty bourse bouse bouses bout bovid bow bowed bowel
bower bowing bowls bows boxed boxing boyfriends boys brace brach brad brags braid brain brained braining brains
braising brake braking bran brands brandy brant brash brat brave braving braw breach breaching bread breading
breads break breakfasts breaking breakings breaks bream breams breath breathed breather breathes breathings
breaths breathy bred bree breeks breeze brent brew bricky bride bridge bridged bridges bridle brig bright brigs
brill brills brine bring brings brink brinks briny broad brock broken broker brood brook brooked brooks broom
brose broth brothel brothels brother brothers brought brow brush brushed brushes brushy buck bucked bucker
buckets bucks budge budged budges budgets bugger buggers buggy bugs buhl build buildings builds built bul bulb
bulk bulks bulky bull bulla bulls bully bum bumbler bumf bummed bummer bumped bumper bumph bumpkin bumps bumpy
bums bunch bung bunk bunny bunting buoy buoying burgee burger burgers burgess burgher burghers burier burl burn
burned burner burners burns burp burped burrow burry burton bury burying bus busby bused bush bushed bushes
bushiness bushy busies busing busk busks buss busses bust busts busty busying busyness but butter buttery
butting buttons buy buys byes byte cabins cable cabled cabs caching cad cade cadge cadre cads cafe cafes
cafeterias caff caffs cage cages cain caird cake caked cakes caking caky cal calf calk calked calking calks call
calla caller calling calls calm calmed calved calx cam camber came camel cameo camp campo camps campy cams
canceled canceler cancelled cancels cancer candle cane canes canna canny cans canst cant canted cantering
canting cants canty cap cape capering capes capping caps captious car cara carat carbs card carder cardie cards
care cared careen careers carer cares caret carina cark carking carks carl carny carp carper carping carps
carpus carriage carried carrier carries carry cars carse cart carte carter carts carve carver carving casa case
cased cases cash cashing cask casks cast caste caster casts cat catalo catalogs catch catching catchings catchy
cate cater caterings caters cation cations cattery caught caul caus cause cautions cave caved caver caves caving
caws cays cease cede celebrated celebrates cell cella celled cello cells celt cent cental centaury cere
cerebrate ceric cero cess cession cha chad chafe chafes chain chair chairs challenged challenger challenges cham
champ champing chance chanced chancel chances chancing chancre chancy change changed changer changers changes
changing channels chant chanted chanter chanters chanting chap chape chapiter chapiters chappy chapter chapters
char chard chare charge charged charger chargers charges charging charier charlies charmed charmer charnel charr
charred chart charted charter charters chase chasses chaster chat chats chatter chatters chaw cheapen cheapo
cheat cheater check checks checky cheek cheeks cheep cheeper chelating chem chi chic chick chickens chicks chide
chiding childe childhoods chili chill chin china chine chines ching chink chinking chinks chino chins chip chis
chit chock chocks choice choicer choices choicest choir choke chokes choking chon chook choose chooser chooses
choosy chop chopping chords chore chorea chorus chose chosen chough chow chowed chows chrism chub chuck chucks
chunk chunky chunter churchy chute cicely cigarette cinder cine cire cist cit cite cites cither clack clacked
clad clamp clamping clams clan clanged clanging clans claps clash clashes clasp clasps class classed classics
classis classist classrooms classy clastic clauses clave claws clay clays clean cleanings cleanly cleans
cleansing clear clearing clears cleat cleave cleaving cleft clement clew cline clinking cloches clock clocked
clocks clod clog clone cloned clones cloning clos close closed closer closers closes closest closet closets
closing closings clothe clothed cloths clove clover cloves cloyed cloying clubs cluck clue clunks coact coal
coaming coarse coast coasted coasters coasts coat coati coats coax cobber coca cock cocked cocking cocktail coco
cod coda code coded coder codes codex coding cods cody coed coffees coffer coffle cogs cohering coho coil coin
coined coiner coining coke coking col cola cold colds cole coli coll collage collars collects colleges collet
colon colors cols colt colter colts coly com coma comas comb combe combing combo come comer comes comet
comfortably comforts comings comm comma commend comments commons communicated communicates commuter commuters
como comp compare comparer compares compered competed comping complains complaint complected complete completer
completes compo compony comport compute computed computer computers computes conceit concent concept concern
concerto concerts conditions cone cones confect confected confidant confider confuting cong conger
congratulation coning conk conking connects cons consent considers const constr cont contacts contain contend
content contents contest context contexts continua continued continuer continues continuo contract control
controls contusing convect convected conveniences convent conversation conversations convert cony coo cooing
cook cooked cooking cookout cooks cool cooling cools coom coon coop cooping coos coot coots cop copay cope coped
coper coping cops copular copy cord corder cords core cored corer cores coring cork corked corker corking corks
corm corn cornea corned cornel corners cornet cornier corning coroner corrie corse cos coset cosh coss cost
costa coste costly costs cot cote cotes coth cots cotter couch couching cough coughings could couldn coulter
count counted counters counties country countrysides countrywide counts county coup coursed courser courses
court courter courts cousins couth cove coven cover coverall coverings covers covert coves covet coveting covey
covin cowards cower cowering cowing cowl coworker coworkers coxa coxing coy coyer coze cozy crab crack cracker
crake cram cramp cramping crane craning crank crape crapy crash crass cratch crate cratering crating craved
craven craves cravings craw cray craze crazing creak creaking creaks cream creaming creams creamy creating creep
creeps crepey cress crest cresting crew cried criticisms crook crooking crores cross croup crow crowed crowing
crowned crude crump crush crushed crushes crust crustal crusted crying cryings crystals cts cub cube cue cuke
cull culled cully cultured cultures cumber cunning cunt cunts curch curd curds curdy cure curing curious curly
curry curse curt curvy customer customers cut cutch cuter cutey cutie cuties cuts cutting cyma cyme cyst cysts
dabs dace daces dads dafter dagger dags dahs daily dais daisy dak daks dale dales dally dame dames damp damping
dams dance danced dancer dancers dances dander dandle dandy dang danged danger dangers danging dangler dank
danker dare dares darg daring dark darky darn dart darting dash dashes dashing dat data datasets datcha date
dated dater daters dates dateset dating dato daw dawn daws day days daze dazes dazing dded dding dead deader
deadlines deaf deal dealing dealings deals dealt dean deans dear dearest dearly dears dearth deaths debase
debated debater debates decade decal decay decays deceive decently decide decided decider decides decile
decision decisions deck decl decode decoded decoding decrees dedal deduce deed deeded deeding deem deemed deems
deep deeps deer defend defending defends deflected deflection deft degree degression deices deicide deil del
delate delay delays deliver delivers dell dells dene dent dental dentally dented depend depends deport
depressions dept depth derail derails deride derided deriding derision derive deriving derry descriptions desert
deserts deserved deserves desisted dessert desserts destroy detail details detain detains determine determiner
determines device devil devin devises devoices dews dhow dhows diabetics dial dialing dialogues diary dice diced
dicing dick dicker dict dicta did diddle dido die died dies diet diets difficulty digger dight digs dike diked
dikes diking dilates dill dills dilly dime dimes dimple din dine dined diner diners ding dinging dingle dining
dink dinker dinned dinner dinners dint dips dire directer direction dirk dirt dis disable disables disc discard
discoed discoid discords discounts discusses dish dished dishy disk dismount displays dissed dissert disses
dissing dist distanced distances dit dither dive dived diver dives divide divided dividers divides divine
diviner diving divorce divorced divorcee divorces dobby dobs dock docked docs doctors documents doe doer doers
does doesn dog doge doges dogs doing doings dol dole doles doling dollar dolor dols dome domes doming don dona
done donee dong donga dongs donna donne donor dons doodle doom doors dope doped dopes doping dor dork dorks dorm
dos dose doses dosh dosing doss dost dote dotes doth doting dots dotter dottle dough dour douse douses dove
doves dow dower down downs downy doze dozes dozing drab drafting drag drain drainer draining drains dram drama
drams drank draping drat drawings drawl drawling drawn draws dray drays dread dreading dreads dream dreams
dreamy drear dree dreg dregs drench dres dress dressed dresser dressers dressy drew dri dried dries drink
drinkings drinks drip dripped drips drive drivel driven driver drives driving drivings droller drone dross
drought drove drover droves droving drown drunk drunks drying drys dual duality duck ducks ducky dude duding
dues duet dulia dull dully duly dumber dump dumped dunce dune dung dunk dunner dunning duper duping duppy duress
dust dwell dyed dyes dying dyne each ear earing earl earless earls earn earned earning ears earths earthy ease
easing east easting eat eater eaters eating eatings eats eave eaves edit eds educe eek eel eels effect effects
efforts eft egg egos egret eide eight eights either ekes eking elan elapse elapses elate elater elating eld
elect elected election elements elevators elfish ell ells els elver emails embarrasses ember emergence emery
emission emit employee employers end endings ends endued enduing endz engin engined engines english englist
enjoyer enjoys enlist enow ens ensure entranced entrances entrees environments envoy enwind epic epics epilates
equality ere ergs eric erode erotic errors erst especial esse est estate estates estop estrange eta etch ether
ethics ethnic eve even evenings evens event eventing events ever evert every eves ewer ewes exampled examples
exams exc exception excepts excerpt exch exchange exchanged exchanger exchangers exchanges excise excised
excises excising excite exciter excites excuse excused excuser excuses execs exercise exercised exerciser
exercises exes exist exited exiting exits exorcise exorcised exorcising exotica exotics expander expanses
expansive expects expedience expediences expend expended expense experience experienced experiences expert
expire expires explains explanations exploded explore explorer explores expression exsect ext extends extensive
extent extras extroverts eyas eye eyed eyer eyes fable fac faced facer faces facet fact faction factions
factually fade fadge fag fags fail failing failings fain fair fairing fairy fake fakes faking fall faller
falling fallow fallowed falser falsie falter fame familial familiars fancy fandom fane fang fanny farce fard
fare fared farina farm fart farther fash fashions fast fasted fasts fat fate fated fates fath fathers fating
fatling fats fatter faugh faults faulty fave faves favorites favors faxed faxes faxing fays faze feal fear
fearing fears feast feat feather feck fed fee feed feeding feedings feeds feel feeling feelings feels feer fees
feet feeze fel fell fella felled felling fellow fells felly felt felts females fend fended fending fends fennel
fenny ferry fess fest feta feted fetter fetters fettle feud feuding fever fevers few fewer ficus fid fiddle
fidge fie fiend fiends fife fifes fifteens fifteenths fifth fifths fifty fight fights figured figurer figures
fila file filed filer filers files filet filing fill filled filler filling fills filly film films filo fils
filses filters filth fin finale finals find finder finds fine fined finer fines finfish finger finial fining
finis finisher finishes fink finny fino fins fire fired firer fires firing firm firmed firs firsts firth fish
fishes fission fist fitter fitting five fiver fives fixed fixer fixes fixings fjeld flab flack flag flags
flailing flak flake flam flan flank flans flap flaps flat flats flavor flaw flaws flax flay flayer flaying flays
flea fled flee flees flesh flews flex flexibly flexile fley flied flier fliers flies fliest flight flights
flighty fling flips flits flock flocked flocks floes flog flogs flong flood floods floors flor flour flouting
flow flowing flt flub flue flues fluor foal foam focal focuses foes fogs foiling foin fold folder folds foll
follow follower follows folly foment fond fonder font foo food foods fool fools foot foots footy for fora forb
ford fords fore foreheads foreigner forgat forge forged forger forges forget forgets forgo forgot fork forked
forking forks form formal formally forme forms formulae formulas fort forth forum forwards fou fought foul
foully found founds fount fountains founts four fours fowl foxed foxing frack frae frag frags franc franklins
franks frauds fray freak freaking freaks freaky free freed freer frees freeways freezer freezes fremd frena
frend frendz freq fret friday fridays fridge fridges fried friend friends fries frieze fright frighting frill
fringe fro froe frog from frond frons fronts frosh frost frow froward frump frustrate frustrater frustrates
frying fuck fucks fucus fuel fueling fuels fuggy full fulling fulls fully fumbler functions fund funk funky
funny fur furl furn furry fused fuses fusing futility futures gab gable gabs gad gaggle gags gain gainer gaining
gains gait gaited gal gale gales gall galled galling gam gamb game gamed gamer gamers games gamest gamp gamps
gamy gang ganger ganging gape gapes gappy garb gars garth gases gash gashing gassed gasses gate gated gater
gates gather gating gats gave gavel gays gaze gazes gean geans gear gearing gears geed geeing geek geeks gees
geld gelled gelling gels gems gene geneal genera generals gens gent gentries gents genu geod georgic germ gest
get gets getter ghat gibe gibes gibing gid gie gift gifts giggled giggler giggles giggly gill gilled gills gilt
gilts ginger gird girds girl girlfriends girls girly giro giros girt girts gist git gite gites gits give given
givens giver givers gives giving givings glace glaces glad glade glads glam gland glans glass glasses glassy
glean gleaning glisten glistened glistening gloating gloss glove gloves glow glowing glue goa goad goals goat
gobs god gods goer goers goes goffer goggle going goings gold gone goner gong gongs gonk goo good goods goody
goof gook gooks goon goop goose goral gore gored gores gorget goring gorse gosh goth gown goys grab grabs grace
graced graceful graces grad grade graded grader grades grads grain grained grains gram grammars gran grand
grandma grandmothers grandpas grange grans grape grass grate grating grave gravel graveled graveling graving
gray graze great greats gree greed greens greeny greet grep greps grew grid gride grids grift grig grim grin
grind grins grip gripe gripes gripped grit grits gro groat grocer grocers grog grogram grograms grok groom
groping grot ground grounds groups grout grove grow growings growl growling grown grows grub grue grump guck
gucks guesser guesses guest guested guests guggle guild guilt guitars gules gull gully gums gunk gunning gunny
guns guppy gush gust guts gutting guvs guy guying gyve gyves gyving haaf haar habit hack hacked hackie had hade
hades hadn hae hag hags haik hail hailed hailer hailing hair haircuts hairs hairstyles hairy hajes hake hakes
halal hale haled hales half haling hall halls halm halo halt halted halve halving hame hames han hance hand
handing handled handler handles handy hang hanged hanger hanging hangings hangs hani hank hanks haply happens
hapten hard harden hardier hards hardy hare hared hares haring hark harking harl harm harmer harp harper harpy
harried harry hart has hash hashing hasn hasp hast haste hasted hastes hat hatch hatched hatching hate hated
hater haters hates hath hating hatred hats hatted hatter haugh haul haunting have haven havens haver haves hawed
hawing hayed haying hays haze hazed hazes hazing hazy head headaches headachy headed header headers headier
headily heading headings headline heads heady heal healed healer healing healings health healths healthy heap
heaped heaping heaps hear heard hearer hearing hearings hears heart hearth hearts hearty heat heated heater
heath heathen heather heathers heathery heathy heating heats heave heaved heaven heaver heaving heck hed heder
heed heeded heeding heel heeling heels heft height heir hek hel held hell hello hellos hells helm helms helot
help helper helpings helps helpt hem heme hemp hen hent hep her herb herd herded herder herding here heres herl
herm hern hero heron herp herring hers hest hewer hews hexad hey hick hid hide hided hider hides hiding hidings
hie hied hieing hies higgle highers highs hight hike hiked hiker hikes hiking hill hills hilly hilt hin hind
hinder hinds hing hinging hings hinny hins hinter hinting hints hippy hips hire hired hirer hires hiring his
hiss hissed hisses hissing hist hit hither hitter hitting hive hived hives hiving hoar hoard hoarder hoars
hobbits hobbles hobby hock hocked hocus hod hodden hoe hoed hoer hoers hoes hog hogs hoke hoked hoking hold
holder holds hole holed holiday holidays holler hollow hollowed holm holp hols holt holy home homed homer homes
hometowns homey homing homo hon hone honed hones honesty honey hong honk hons hood hoods hook hooked hooking
hooks hooped hoot hooter hooting hop hope hoped hopes hopped hopping hops hor horme horn horribly horrors horse
horses horst hort hose hosed hoses hosing hospitals host hostel hosts hotels hotted hough hound hounds hour
houri houris hours house housed housel houses hove hovel hover hovering how howl hows hubbies hubby hue hug
huger hugs hulk hull humbler humidify humiliated humiliates humility hummer humor hump humped hun hunch hundreds
hung hunk hunks hunt hurl hurry hurst hurting hurts husbands hush hut hwan hwen hwer hydrate hydrates hype hyped
ice iconic ideal ideas idem identity ides idols ids ign ilea ilk ill illegals ills imagine imagined imagines
imaging imine impressions improve improved improvements improver improves inane inaugurate inaugurates incest
incite inciting inconvenienced inconveniences inconveniency increase increases incredibly ind indef indic indie
indite inditing inf info ing ingle ingoing init injure inland inlet inline inly inner insaner insider insides
insp instructions insure int intake intent inter interjection interrupts intersections interviews inti into intr
intro intros introverts invited invitee invites ionic ipa ipark iphone irade ire irenic islands issue issued
issuer issuers ital items jabs jack jacked jackets jade jades jags jailing jails jakes jambs james jampan jams
jane japans japes jarl jars jays jazzy jealousy jean jeans jeep jeeps jeer jeers jehu jell jelled jelling jello
jells jelly jennies jerry jess jest jesting jests jets jetting jigger jiggle jill jingle jink jive jived jiver
jives jiving jobber jock joggle jogs john joiner joins joint jointed jointing joke joked joker jokes jokey jook
josh joss jotter journeys joust jowl joying jube juju juke jul jump jumped jumper jun junction june junk junks
jury jus just jut jute juts jutting kail kain kale kali kalong kame karaokes kart keas keck keef keek keel
keeling keels keen keening keens keep keeps kegs kelly kelp kelt kelvin kenned kennels kens kent kep kepi kernel
kero kerry kettle kevin key khan khat kiang kick kicked kickers kickier kid kids kike kikes kill killer kills
kilned kilted kilter kin kina kind kinda kinder kinds kine king kings kink kino kiosks kip kipping kips kish
kiss kissed kisses kissing kist kitchens kite kith kits kitting kittle klong knack knacks knee kneed knew
knicker knight knights knit knits knob knobs knockings knop knot knots know known knows koans kolo kong kook
kooks korea korean koreans korma koto kraits kri kuna kyles labels labs lace lacer laces lack lacked lacy lad
lade lads lady lag lager lags laid lain lair lake laker lakes lakh laky lame lamely lamer lames lamp lance
lancer lancing land lands lane lang langrage languages lank lanner lapel lapsed laptops lar lard larder lards
lardy lark larking lase laser lash lashing lasing lass lasses last lasted lasts lat latch latched latching late
lated later laterally latex lath lathe lather lati latke lats latte latten latter lattes laugher laughs launch
laurel lave laved laver laves laving lawyers laxer lay layer laying lays laze lazy lea leach leacher leaching
lead leaded leader leading leads leaf leafing leak leaking leal lean leaned leaning leans leap leaping leapt
learner learns leas lease leash leasing least leather leaved leaven leaver leaves leavings lect lection led leek
leeks leer leers lees leet lefter leftover lefts lefty leg leges legs leis leks lemonades lend lending lends
lengths lengthy lens lent les lesion less lessen lessons lessor lest let lets letter letters letting levator
lever leverages levin lewd lexis leys liard liars libel liberally lice lick licked licker lids lie lied lief
lien liens lies lieu life lifer lift lifts light lighting lights ligure like liked liken likens liker likes
likest liking lilt lime limed limes liming limiter limned lin line lined linen liner lines ling linger lining
link linked linking linn lino lint linted linter liny lips lira lire lis lisp list listed listee listel listener
listens lister lists lit lite liter lith lither litter litters littler live lived liven livens liver livers
lives livest livid living livings livre load loads loaf loafs loam loams loan loaves lobber lobbies lobby lobe
lobes locale locals loci lock locked locker locket locking lockout locks loco locus lode lodes lodger loess loft
log loge loges logger logs loin loins loller loment lone loner long longe longed longs loo look looked looker
looking lookouts looks loom loomed looming looms loon loons loop looped looping loops loos loose loosed loosen
looser looses loosing loot looted looting loots lope loped loper lopes loping lord lordly lords lore lorn lorry
lose losel loser losers loses losing losings loss lost lot lots loud lough lounger loup lour lours louse louses
lousing lout love loved lovely lover lovers loves lovey loveys loving low lower lowing lowly loyal luce luck
lucked lucks lucky lues luge lugs lull lumber lump lumped lune lung lunger lunk lurch lure luring lurk lush lust
lute lying lynch lyse lyssa mace maces mach machined machines macing mad made mads mage mages mags mai maid mail
mailing maim main mains majors make maker makers makes makeups making makings mako makos male males mall mallet
malls malm malt mams man mana manage managed managers manages mane manes mange manger mangy manhattans manic
manky manly manna manor mans mar mara marc march mare mares marg maria marina mark marked marker markers market
markets marking marl marly marred marriages marrieds marries marry mars mart marts mas masc mash mashing masked
masking masks mass massage massages massed masses massing mast masted master mastery mat match matcha matched
matching mate mated mater maters mates math matier matin mating mats matte matted matters mattes maul maun maven
maxes maxi maxing may maybes mayor maze mazes mazy mead meal meals mealy mean meanie meanings means meant meany
meas meat meats mech medal meddle medial median medias medic meed meek meekly meet meeting meetings meets mega
megs mel melange melanic melanin melanite meld melisma melt melting melts memoried memorizes mems men mend
mended mending mends mene menial menially mensal ment mentors menu menus mercy mere merry mesa mesic mess
message messaged messages messed messing messuage messuages met metal mete meth methods meting mettle mewl mews
mice mick mickey mid midden middles midi midnights mien might mights mighty mike miked mikes miking mil mild
mile miler milers miles milf milfs milks milky mill millage milled mills milo milos mils milt milter milts mim
mime mimes mimic min mince mind minder minds mine mined miner mines mingle mini mink minke mint minter minuet
minuets minus minuses minute minuted minuter minutes minutest minx mire mired mires miring mirk miscount misled
misplay miss missed missend misses missions mist mistake mistaken mistaker mistakes misted mister misting
misused misusing mite mites mither mixed mixes mixing mize mkay moan moaning moans moas moat mobs mock mocked
mod modal mode models modem modes mods moggy moire moist moistly moke mokes mold molder mole moles moll mols
molt mom momenta moments monday mondays moneys mong monger monies monkey monte montes month months moo mood
moods moody mooed mooing moon mooning moor moos moose moot mope moped mopey moping mops mora more morel mores
morgen morn mornings morrow morse mort mos mosey mosh moss most mosu mot mote motel motes moth mother mothers
moths motivate motivates mots mottle moue mound mounds mount mountain mountainy mounter mounts mourning mouse
mouses mouth mouths mouthy move moved mover moves movie movies mowed mower mowing mows moxie much muck mucks
mucky muddle mulch mules mull multure mumbler mummer mump munch mung murders mure mus muse mused muses museum
museums mush musicale musicals musics musing musk muss mussed mussing must musth musts musty mut mute muts mutt
mutter mutton myall mystery mystory myth nabs nacre nactually nae nags nail nailing naira name named namer names
nance nankin nanny nape napes napkins nappy nara narc nard nards nare naren nares naris nark naround nary natch
nates natter naught naut nave navel naves nays nbecause ndo neap near nearing nearly nears neat neaten neatest
neath nebs neck necklaced necklaces necks nee need needing needled needs needy negatived negatives neighbor
neither nek nekst nelly neon neper nerd ness nest nesting net nether netiquette nets netter netters netting
nettle nettled neut never new newer newsy newt newts next nfollow ngood nhow nice nicer nicety niche nick nicked
nicker nickle nicks nide niece nifty nigger niggle nigh nigher night nights nina nine nines ninja ninny nipa
nips nit nitro nits nixed nixing njust nme nnice nno nobby nock nocked nocking nod noddle node nodes nodi nods
noel noes nogs nohow noised noises noisy nokay nolo noma non nonce none nones nonet noodled noodles nook nooks
noon noose nope norm normalcy normals north northing nose noses nosh noshing nosing not notching note notebooks
noted notes nothings notice noticed notices noting nouses novels novice now noway nowhere nowise npretty nreally
nrelax nright nsorry nstop nsure ntake nthanks nthat nthere nude nuder null nulls numbed numbers nut nutting
nwait nwelcome nwhat nwhere nwow nyeah nyep nyes oaken oars oases oast oasts oat oaten oath oats objects objet
obtect occident ocher ochers odder ode odea odes odor ofay offed offender offers officer offices offsets ogive
ogives oily oka okas okay okays oke old older ole oles olive olives omber omen omens omer omission oms one
onside onto onus ope oped open openings opens operations opes opic opining opinions opposites optic orang orange
oranges orangs orangy orating ord orderer orderings orders ore oread ores organ organized organizer organizes
origan originals origins orle oses other others otic otter otters ouch ought ounce our ours ourself oust
outdoing outgoings outline outlined outlives outride outsider outsides outsize outskirt oven ovens over overalls
overs overt overtimes overtire overviews ovoid owes owl own oxen oyer ozone pace paced paces pacing pack
packaged packager packages packed packer packet packing packs pact paction pacts pacy pad pads page paged pager
pagers pages paging paid paige pail pain pained paining pains paint paints pair pairs pal palace palaces palate
palates pale pales paling pall palled pallet palling pally palmer pals paly pan panada pane paned panels panes
pang pangs panics panne panning pans pant panted panting panto pantos pants pappy paps papular par para
paragraphs paras pard pardners pare parent pares paries paring parish parity park parka parked parkin parks
parky parotid parr parried parring parrs parry pars parsed parses parsing parson part parted participated
participates particle particulars partied parting partly partner parts party parvis pas pase pash pasha pass
passe passed passel passels passer passers passes passible passports passus passwords past pasta pastas paste
pasted pastern pastes pasts pasty pat patch patched patching pate paten patent patents pates path patient
patients pats patten patter patterns patters patting patty paul paused pauses pave paved paves pavid paving
pavis pawing pawl paws paxes pay payer paying pays payt peace peaces peach peak peaking peal pealing pean peans
pear pearlier pearly pears peart peat peck pecked peed peeing peek peeks peel peeling peelings peels peen peep
peeping peeps peer peers pees peeve peeved pegs pelt pen pend pended pending pends penguins pennis penny pens
pent peopled peoples peppy percents percept pere perfecta perfecto perfects peris perk perking perm permissions
perpend perron perry persona personably personae personals personalty personas persons pert pes pest pets petter
petting petty pews phage phages phat phis phon phone phoned phones phonies phonography phons phony phot photo
photog photograph photographs photom photon photons photos phots phytography pianos piazza pic pica pice pick
picked picker picket pickets pickled picks picky picnics pics picture pictured pictures piddle pied pierce pies
piet pigs pike piked pikes piking pile piles pill pillage pilled pills pimple pine pined ping pinging pinion
pink pinked pinny pins pint pinto pints pips pirates pis pish piso piss pissed pisser pissers pisses pissing
pistes pith pities pits pitting pity pizz pizzas place placed placer placers places placet placing plage plages
plaice plaices plaid plain plainer plains plan plane planed planer planes planet planing plank planking planks
planned planners plannings plans plant planter planting plants plat plate plated platen plater plates plating
plats platy play playa played players playing playings plays plead pleas pleased pleases plies plight plights
ploce plow plower plowing ploy pluck plucky plush ply plying pock pocked podcast poet point points pointy poise
poke poker poking polder pole poler police policed polices policy polite polity polled pollens poller polo pome
poms ponce pond ponder pone pones pong pongs pood poodle poods pool poon poor pope poplar poppy pore pored porer
pores poring pork porn port porting ports pos pose poser posh posing posit positions positives positron poss
posses possibles possibly post posts posy pot pother pothers pots potter potting pottle pouch pound pounds pour
pours pout powder power powers practicals practice practiced practicer practices praising prank prat prate
prating pray prayer praying pre preach prebend precess pred preen pref prefect prefer prefers prem premise
premised preoccupies prep prepare preparer prepares prepaying prepend preps pres presa presentations presents
preservation preserved preset presidents press presses pret pretend pretends pretty prevent previewed previews
previous prey preys price priced prices pricey prick pricked pricks pride prides pried pries primacy prime
primes prince princes prink prinking prinks print prints prioritized prioritizes prize prizes probable problem
problems processional processor prod profess professionals professors program programs prohibits projected
projects prole prom promise promised promisee promiser promises promotions prone prong pronunciations propend
pros protect protested provably prove prow prowess prs prude prying psid psis psst pubic puck pucks pul pules
pull pulpy pump pumped pumpkins punch pung punishes punk punning punting punts purchased purchaser purchases
pure purger purgers purposed purposes purse pursued pursuer pursues pus push pushy puss pusses puttying pyres
quack qualification qualify question questions quid quiet quieting quiets quilt quilting quin quine quint quinte
quip quire quirk quirt quit quite quits quiz quoit quot quote race racing rack racked racket rad rafter rafting
rage rages raging rags raid raiding raids rail railing rails rain rained raining rains rainy raisin raising
raisings raisins rake rakes raking rale rales rall rally ramp ramping ran rance rand randoms randy ranee rang
range ranged ranger ranges ranging rangy rank ransom rant ranted ranting rants raping rappen rare raring rash
ratan rate rated rater raters rates rath rather rating ratings rats rattans ratter ratting rave raved ravel
raveled raveling raven raver raves ravin raving raw rays razing razz reach reacher reaching react reaction
reactions read reader reading readings reads ready readying real realize realized realizes really realm reals
realty ream reaming reams reap reaping rear rearing rears reason reasons reave reaving rebate rebind rebinds
recd receipts received receiver receives recept recharged recharger recharges recipes recite reck recognized
recognizee recognizer recognizes recommenced recommends rect red redaction redd rede reduced reducer reduces
reed reeding reedy reek reeks reel reelected reelection reeling reels reest reeves refection refer refers refile
refills refilm refl reflections refound refresher refreshes reft refunds regaining regal regality regally
registrations reglet regrets regrew rein reined reining reins rel relapsed relating relationships relax relay
relaying relays release releaser releases relieve relieved reliever relieves relisted relive remand remands
remember remembers remind reminds remote removed remover removes renal rend rending rends rent rental renter
renting rents reoccupied repairer reports repression rept request require requires requited res resat rescore
reseat resect resent reservations reserve reserves reset resets resew resident resister resit resiting
resolution resolutions resort resp respects rest restaurant restaurants rested restored restorer restores
restring restroom rests result results retail retails retaining retch retd retort rets retted retting returns
reunite reunites revet review reviewer revolution revolutions rewind rewinds rewove rhea rheo rhet ria rial
ribber rice riced ricer rices rich rick ricked rickets rid ridden ridding riddle ride rider rides ridge riding
rids rife rifer rift rifting rifts rigger right righting righto rights rile riles rill rilled rills rime rimes
rimple rind rinds ring ringer ringing rings rink rinks rip ripe riper ripped rips rise riser rising rite rive
rived riven rivers rives rivet riving rnt roach road roads roam roan roans roar roast roaster robbed robbers
robbery robe roble rock rocked rod rode rodeo rods roe roes role roles roll rolled rollers rom roman romanced
romancer romances romantics ronde roo rood roods roof rook rooked rooking rooks rooms roomy roose root rope
roped ropy rose rote rotten rotter rotund roue rouge rough roughest roughing roughs round rounds roup rouse
rouses routines routing rove roved rover roves roving row rower rowing rst rtnt rubber rube rubes rubles ruck
rucks rudd rude ruder rue rued rues ruin ruining ruins rule ruled ruler rulers rumbler rumen rummer rumors rump
rune runes rung runless runny runt ruse ruses rush rushed rushes rushy rusk rust rusted rusting ruth rutting
sabin sable sack sacked sacks sacred sacs sad sadden sades sadly safe safely safer safes safety sag saga sage
sagely sager sages sago sags said sail sailing sain sake sakes sal salade salads sale salep sales sallet salt
salts salty salve salved salves salving same sames samey sample sand sanding sands sandwiched sandy sane sanely
sang sank sans sapid sappiness sappy saps saran sard sards sarge sari saris sarong sash sass sassed sasses sat
satay sate sated sates satin sating sauced saucer sauces saucy saul saute save saved saver savers saves saving
savor savors savoy sawed sawing saws sawyer saxes say saying sayings says scale scaled scaly scamp scan scape
scar scare scared scares scarf scarfed scaring scarp scarped scarred scars scat scats scend scending scent sch
scheduled scheduler schedules schools schorl sciences scold scolder scone scones scoot scooting scop scope
scopes score scored scorer scorers scores scorn scorner scorns scot scour scout scow scows scratchy scream scree
screed screens screes scrip scrips scripts scrolls scubas scuff scup scurry scuta scute sea seal sealing seals
seam seamed seams sear seared searing sears seas season seasons seat seating seats sech seconds sect sections
secund sed seduce see seed seeded seeding seeds seeings seek seeking seeks seel seeled seeling seels seem
seeming seems seen seep seeped seeping seeps seer seers sees seize sel selectee selections selects self sell
selling sells selz sem semen semesters seminal seminars seminary sen send sending sends sene sens sent sente
sentence sentenced sentries sept sere serest serin serous serviced services servile sessions set seta sets sett
settee setter setters setting settle settled settler settles seven sevens sever sew sewing sewn sews sexing sext
sez shack shacking shacks shade shaded shadeless shading shake shaking shakings shale shall shalt shame shamed
shaming shampoos shank shanks shape shaped shapeless shaper shapes shaping shard share shared sharer shares
sharing shark sharked sharking sharp sharped sharping shave shaved shaven shaves shaving shaw shay shays sheaf
shear sheared shearing shed sheen sheep sheet sheets shell shells shend shes shew shewed shews shh shies shift
shill shilled shim shimming shin shine shingle shins shiny ship shipping shire shirk shirr shirt shirts shirty
shit shits shitting shiv shoat shod shoe shoes shone shoo shooed shooing shool shoos shoot shootings shop
shopped shops shore shored shores shoring short shortcuts shorting shorts shorty shot shots should shoulders
shouldn shout shouting shoved shover shoves show showed shower showers showery showier shown shows showy shred
shrike shtick shuck shucks shul shun shunting shying sibling sic sick sicked sicker sicko sicks sics side sided
sides siding sidle sidles sift sifter sifting sifts sig sigh sighed sigher sight sighting sights sigma sign
signer signet signing signs sike sild silk sill sills silly silo silt silting sim simile simitar simmer simpler
simplex simply sin sine sines sing singe singed singeing singers singes singled singles singlet singling singly
sings sinh sink sinker sinking sinned sinner sinners sinning sins sinter sinuation sip sipping sips sire sired
sires siring sises sisters sit site sites siting sits sitter sittings situations sixes size sized sizer sizes
skat skate skates skeet skep skeps skerry skew ski skid skidding skids skill skilled skim skimming skimp
skimping skin skink skips skirt skis skit skits skri skying slack slacked slacks slag slags slain slake slaking
slat slate slater slates slave slaved slaves slaw slay slayed slayer slaying slays sld sleave sleek sleeking
sleep sleepings sleeps sleepy sleet sleeting sleets sleety slept slew slice sliced slicer slices slick slid
slide sliders slides slight slights slim slime slimming sling slinger slinging slink slinking slip slipping slit
slits slitting slob sloe sloes slog slop slopped slopping slops slot slots slow slowed slower slowing slows slub
slue sluff sluice slummer slur slype smack smacks small smalls smalt smarm smart smarted smarting smarts smarty
smatter smel smell smells smelly smelt smelts smelz smew smiled smiler smiles smiley smite smocked smocking
smoke smoked smoker smokes smokey smoko smoky smote smother snack snacks snaking snare snared snaring snark
snarks sneak sneaker sneakers sneaking sneck sneering snick snicks snide snip snipping snit snitching snits snog
snogs snore snores snort snorting snorts snot snots snow snowed snows snuff soaking soap soar soared soaring
soave soba socials sociol sock socked socks sod soda sodden sofar sofas soft softa soften soke sol sola sold
solder soldo sole soled solid soling solo soloing solon solos sols som soma some someones somethings sometime
sometimes son sone sones song songs sonly sonny sons soot sop sopped sopping sops sora sore sorehead sores
sorest sori sorn sorrow sorry sort sorting sorts sot sots sou sough soughing sought souk soul sound sounds soup
soups soupy sour sourced sourcepage sourcepages sources sours sous souse souses south souther southerns southers
souvenir sow sowed sower sown sows spa space spacial spacier spading spae spain spake spall spam span spang
spank spans spar spare spared sparing spark sparking spas spat spate spates spats spavin spawn spay spayed
spaying spays speak speaker speakers speakings speaks spear spearer spearing spec specially specials specifics
specious speck specking sped speding speed speeding spel spell spelled spells spend spending spends spent spew
spewing spic spica spice spiced spicer spices spics spicy spider spidery spiel spieled spies spike spiked spikes
spikier spiky spile spiles spill spiller spin spine spines spinier spiny spire spires spiry spit spite spites
spits spitting splay splaying splice spoke spokes spoon spore spores sporing sport sports sporty spot spots
spotting spout spouting spouts sprain spring sprint spun spur spurting spurts spying sri stab stable stabs stack
stacks stacte staff staffs stag stage staged stages staging stagy staid stain stainer stains stair stake staked
stakes staking stale staled stales staling stalk stalked stalking stalks stall stamin stamps stand standards
standings stands stane stang stank stapes star stare stared stares staring stark starling starred starring stars
start starter starting startled startling starts starved starving starvings stases stat state stated stater
states stating stations stats statue statues status stave staved staves staving stayer staying stays stead steak
steaks steal steam steep steeped steeping steeps stein stele stem stems stent step steppe stepped stepper
steppes steps stept ster stere stern sterz stet stets steven stew stews stge stich stick sticks sticky sties
stiff stigmas stile still stilled stills stilly stilt sting stinger stinging stink stinko stinks stinky stint
stir stirk stirs stitcher stitching stoa stob stock stoke stoked stoking stole stomp stomped stomps stone stoned
stoner stones stony stook stoop stooped stoops stop stope stopped stopper stopping stoppled stops stor store
stored storerooms stores storing stork storm storms stormy story stoss stound stoup stoups stove stow stowed
stows str straggle straggling straights strain strained straining straits strake strand stranding stranger
strangest strangle strap straws stray strayed straying streak street streets strength strep stres stress
stresses strest strew strews stri stria striae strick stride strife striker strikes string stringer strings
stringy strip stripe stripped strive stroke stroll strolled strolling strong strop stropped strops strow stroy
struck struggled struggler struggles strung stuck stud studded studding student studied studier studiers studies
studios studly studs stuff stuffs stuffy stull stumbler stump stunk stupids sturdy sty styled styles stylet
styli suave subset suburb subways such suck sucks sucre suction sue sued suer suet sugars sugary suing suint
suit suite suites suits sulk sulks sully summed summers summery sump sundae sunder sundry sung sunk sunless sunn
sunning sunny sunsets sup superb superl supers supper supplements supporter supports suppose supposes supremo
supt sura surah surd sure surer surest surf surg surge surprise surprises surv survived survives suture swage
swain swale swam swamp swan sward swards swarm swart swash swashing swat swatch sway swayed swaying sways swear
swearing sweat sweats sweep sweeping sweeps sweet sweets swell swells swept sweven swi swig swill swilled swims
swine swing swinger swinging swingle swink swish switched switchers switches swiz swoon sword swords swore swot
swots swound swum synd tab tabes tabla table tabled tables tablet tace tach tack tacked tacker tacket tacking
tacks taco taction tads tags tail tailing tailor tain taipan taka takas take taken taker takers takes takin
taking takings takins tala talas talc tale taler tales tali talk talked talker talkers talking talks talky tall
tallier tally taluk talus tam tame tames taming tamp tamper tamping tams tan tana tanager tang tango tangs tank
tanked tanking tanks tans tansy tape tapes taping taps tare tared tares taring tarn tarns taros tarried tarry
tars tart tarted tarting tarts tarty task tasked tasking tasks tass tasse tasses taste tasted taster tastes
tasty tat tater taters tats tatter taught taus taws tax taxa taxed taxer taxers taxes taxing taxis tbs tea teach
teachers teaches teachings teak teaks teal teals team teams tear tearing tearless tears teary teas teat teats
tech technique ted tee teed teeing teem teemed teems teen teenager teethe tekst tel tell teller telling tells
telly tels temped tempeh tempera tempers tempter ten tench tend tended tender tending tends tennos tent tented
tenth tenuis ter terf term terms tern terns terr terribly terror terry terz test testa testing tests testy teth
tetter text texts thai than thane thanes thank thanking thanks thar that thaw the theaters thebe thee thees
thegn theirs them theme then therap therapists there therm therme these theses thew thewy they thick thicken
thicket thickets thicko thigh thill thin thine thing things thingy think thinks thinning thins thirds thirsty
thole thong thongs thorough those though thought thoughts thousands thrash thrawn threat threats three threes
threw throb throe through throughput throw thrown throws thrust thump thunk thunks thus thy tick ticked ticker
tickers ticket tickets tics tide tided tides tiding tie tied tier tiered ties tight tights til tile tiled tiles
tiling till tillage tilled tiller tills tilt tilter time timed timer timers times timing tine tined tines ting
tinging tingle tings tinier tinker tinner tinny tins tint tinter tip tipped tipsy tire tired tires tissues tithe
tither titled titles tits tittle toad toady toaster toasts toasty tod toddy tody toe toed toes toffee toga
toggled toggles togs tokay toke token tokes toking tola told tole toll tolu tome tomes tomorrows toms ton tonal
tonally tone toned toner tones tong tongs tongued tongues tonic tonne tons tony too took tool toot top tope
toped toper topi topic topical topics topped tops tor torch tore torn torr torse tosh toss totals tote toter
totes tother totter touch touche touchy tough toughing toughs tour tourney tours tout tow toward towed towel
tower towers towery town towns tows toxic toying trace tracer tracked trackers tracks tract tracts trad trade
traffics trail trailing trails train trained training trainings trains trait tram tramp trams transf transfers
transl transp trap trapped traps trashy trass trave traveler travelings travels traves trays tread treading
treads treas treason treat treater treats treaty tree treed treen trees trek trench trend trends tres tress
tresses tret trey tri triad trice trick tricker tricks tricksy tried trier tries trig trike trill trim trio
tripe tripled tripper trippet trips trite troat troats troller tromp trons tropic troth troubled troubler
troubles trough trove trow trowing tru truce truck trucker true trued truer trues truest trug truing trumps
trunk truss trussed trustee truster trusts trusty truths trying tryst trysted tuba tubs tuck tucket tucks tufa
tuff tumble tumbled tumblers tumbles tumidity tumor tun tunas tune tuned tunny tuns turd turds turf turfed turfs
turgent turn turner turns turps tush tusk tutting tuxes twain twangy twat twee tweet tweets twenti twenty twill
twine twink twists twisty twit twitching twits twixt tying tyke tykes typ typed types typo typw udder umber
umbrellas ump umped unawares unbated unbind uncomfortably uncrated unction undated undefiled underestimated
underestimates underlaid understands unfit unfits unforgettably uni unis unit unite unites units unity univ
unjust unkind unlit unplugs unpredictably unpretty unrefined unset unstop unsure untie unto unwelcome unwinds
update updated updater updates upend upending uprate uprated upsets upwind urea urger uric urn urns usage usages
use user uses using vacations vail vain vair vale vales valse valses valuables valuably value valued valuer
valuers valves vamp vamping vang vara varia vars vary vase vast vats vault veal veep veeps veer veers veery veld
vend vended vending vends vent vented vents verb vert very vest vesting vets vetting vice vide videos vie vied
vier vies views viewy viking vile villager villages vina vine vireo viscount visits vittle vive vivider vocal
vocation voes void vole volumed volumes volute vote votes vouch vower vulture wack wacke wacks wadding wade
wader waders wadge wading wads wafer wafers waft wafted wafting wafts wage wager wagers wages waging wags waif
wail wailed wailing wain wains waist waisted wait waited waiter waiters waiting waits waive waived waiver waives
waiving wake waked waken wakes waking wakings wale waled wales waling walk walked walker walking walks wall
walled wallets walling walls wally walt waltz wame wan wand wander wands wane waned wanes waning wank wanked
wankers wanking wanks want wantad wanted wanting wants war ward warder wards ware wares waring warm warms warn
warns warp warps wars wart warts warty wary was wash washed washin washings washy wasn wasp wast waste wasted
waster wasters wastes wasting wat watch watcher watches watching water watering waters watery watt watts wave
waved waver wavers waves waving waws waxes waxing way ways wayside weak weakly weal wealth wealthy wean weaning
weans wear wearing wearings wears weary wearying weather weathers weave weaving web webcams webs websites
weddings wedging wednesday wednesdays wee weed weeded weeding weeds weeing week weekend weekends weeks ween
weens weep weeping weeps weer wees weft weigh weighs weights weighty weir weirdo weirs wel welcome welcomed
welcomes weld welding well welled wellie welling wells welly welt wen wend wended wending wends wens went wept
wer were weren wert west wester westerns westers westing wet wether wets wetter wetters wetting whale wham whap
what whats wheat whee wheen whelp whelped whelping whelps when whens where wheres wherever whet whew whey while
whiled whiles whin whine whish whit white whited whiten whiter whites whitey whiting whits whity whole whop
whopping whore whores whose whsle why wick wicked wicker wicket wickets wide wides widow width wife wiggle wight
wights wild wilds wile wiled wiles will willed willet wills willy wilt wily wimple win wince wind winder windows
windrow windy wine wined wines wing winger winging wings winier wink winker winks winner winners winnow wino
winos wins winters winy winze wipe wiped wire wired wireds wirer wires wiring wiry wise wised wish wishes
wishing wisp wist wit witch witched witching wite with withe wither withing withy wits witter witting wive wived
wives wiving woad woald woe woes wogs wok woke woken woks wold wolds women wonders wonk wonks wont wonted wood
wooded woodmen woods wool woolen word worded wording words wordy wore work worker workings works world worlds
worm wormed worming worms wormy worn worrier worries worry worryings worse worsen worser worst worsts wort worth
worthy would wouldn woulds wound wounder wounds wove woven wow wrack wreak wreaking wreaks wreathe wreathing
wren wrench wrest wresting wright wring wrings writ write writer writes writhe writhing writing writings writs
wrongs wrote wroth wrought wrung wurst xeric xterm xxx yah yamen yang yank yappy yard yards yare yea yeah yeahs
yean yeaning yeans year yearly yearn yearned yearning yearns years yeas yeast yeggs yeld yell yells yelp yelped
yelping yelps yep yer yes yest yesterdays yews yids yikes yips yodel yogh yogi yoke yoking yolk yonder yore york
you younker your yours yous youth yowl yuck yucky yurt zany zappy zeal zealous zero zeros zest zeta zine zing
zinger zinging zips zither zone zoned zones zonk zool zoom zoon zounds`).replace(/\s+/g, " ").split(' '));

function studyWritingSimpleTypo(typed, target) {
    if (!/^[a-z]{4,24}$/.test(target) || !/^[a-z]{3,25}$/.test(typed) ||
        studyWritingProtectedWords.has(typed) || studyWritingNames.has(typed)) return false;
    let i = 0;
    while (i < target.length && typed[i] === target[i]) i++;
    if (typed.length === target.length) {
        if (i + 1 < target.length && typed[i] === target[i+1] && typed[i+1] === target[i] &&
            typed.slice(i+2) === target.slice(i+2)) return true;
        return target.length >= 5 && typed.slice(i+1) === target.slice(i+1);
    }
    const [long, short] = typed.length > target.length ? [typed, target] : [target, typed];
    if (long.length !== short.length + 1 || long.slice(i+1) !== short.slice(i)) return false;
    if (long[i] === long[i-1]) return true;
    // Keep grammatical suffixes and missing final letters for the learner to check.
    return target.length >= 5 && i < short.length;
}

function studyWritingSpacing(tokens, start, word) {
    if (!/^[a-z]{4,40}$/.test(word)) return 0;
    let joined = '';
    for (let n = 1; n <= 3 && tokens[start + n - 1]; n++) {
        joined += tokens[start + n - 1].word;
        if (!word.startsWith(joined)) break;
        if (n > 1 && joined === word) return n;
    }
    return 0;
}

// Allow omitted emphasis only in familiar degree contexts.
const writingDegreeWords = new Set((
    'good great bad nice beautiful cute fun funny cool amazing awesome wonderful terrible awful ' +
    'happy sad excited glad sorry grateful proud thankful lucky surprised nervous scared afraid ' +
    'worried tired busy hungry thirsty bored boring interesting interested frustrated upset angry ' +
    'hard easy difficult important helpful useful expensive cheap popular common strange weird ' +
    'big small long short far close late early hot warm cold fast slow quickly slowly well ' +
    'sweet kind smart simple ready comfortable uncomfortable confident disappointed embarrassing ' +
    'embarrassed stressful stressed confusing confused quiet loud strong delicious heavy'
).split(' '));
function writingOptionalEmphasis(book, i) {
    const word = book[i].word;
    if (word !== 'really' && word !== 'so') return false;
    const next = book[i+1]?.word;
    if (!next || !i) return false;
    const prev = book[i-1].word;
    if (book.slice(0,i).some(t => /^(not|never|hardly|no)$|n't$/.test(t.word))) return false;
    if (word === 'so' && book.slice(i+2).some(t => t.word === 'that')) return false;
    if (word === 'really' && /^(like|likes|liked|love|loves|loved|enjoy|enjoys|enjoyed|want|wants|wanted|need|needs|needed|miss|misses|missed|appreciate|appreciated|hope|hoped)$/.test(next))
        return /^(i|you|we|they|he|she|it)$/.test(prev);
    return writingDegreeWords.has(next) &&
        /^(am|is|are|was|were|be|been|feel|feels|felt|look|looks|looked|seem|seems|seemed|sound|sounds|sounded|get|gets|got|taste|tastes|tasted|work|works|worked|try|tried|a|an|the|and|but|i'm|you're|we're|they're|he's|she's|it's|that's)$/.test(prev);
}

function alignStudyWritingAnswer(text, input, book) {
    const optional = book.map((_, j) => writingOptionalEmphasis(book, j));
    const width = book.length + 1;
    const distance = new Uint16Array((input.length + 1) * width);
    const steps = new Int32Array(distance.length);
    const groupEdits = new Map();
    const suggestions = new Map();

    // Align words from the end so short and full forms can count as one match.
    for (let i = input.length; i >= 0; i--) {
        for (let j = book.length; j >= 0; j--) {
            const at = i * width + j;
            if (at === distance.length - 1) continue;
            const match = studyWritingMatchAdvance(input, i, book, j, width);
            let best = match ? distance[at + match] : Infinity;
            let step = match;
            if (!match && input[i] && book[j]) {
                const typed = input[i].word, target = book[j].word;
                const joined = studyWritingSpacing(book, j, typed);
                const split = studyWritingSpacing(input, i, target);
                if (joined || split || (!book[j].spelling && studyWritingSimpleTypo(typed, target))) {
                    step = (split || 1) * width + (joined || 1);
                    best = distance[at + step];
                    const before = text.slice(input[i].start, input[i + (split || 1) - 1].end);
                    const after = book.slice(j, j + (joined || 1)).map(t => t.word).join(' ');
                    suggestions.set(at, {step, note: (joined || split ? '띄어쓰기' : '철자') + ' · ' + before + ' → ' + after});
                }
            }
            if (i < input.length && j < book.length && distance[at + width + 1] + 1 < best) {
                best = distance[at + width + 1] + 1;
                step = -(width + 1);
            }
            if (i < input.length && distance[at + width] + 1 < best) {
                best = distance[at + width] + 1;
                step = -width;
            }
            if (j < book.length && distance[at + 1] + 1 < best) {
                best = distance[at + 1] + 1;
                step = -1;
            }
            if (best > 0 && input[i] && book[j]) {
                for (const form of book[j].forms) {
                    if (form.length < 2) continue;
                    const typed = input.slice(i, i + form.length);
                    const wrong = typed.filter((token, offset) => token.word !== form[offset]);
                    if (typed.length === form.length && wrong.length < form.length) {
                        const advance = form.length * width + 1;
                        const cost = distance[at + advance] + wrong.length;
                        if (cost < best) {
                            best = cost;
                            step = advance;
                            groupEdits.set(at, wrong);
                        }
                    }
                    // A correct first word can be followed by an omitted part of the contraction.
                    const prefix = form.findIndex((word, offset) => word !== typed[offset]?.word);
                    if (prefix > 0) {
                        const advance = prefix * width + 1;
                        const cost = distance[at + advance] + form.length - prefix;
                        if (cost < best || (cost === best && step < 0)) {
                            best = cost;
                            step = advance;
                            const position = input[i + prefix]?.start ?? text.length;
                            groupEdits.set(at, [{start: position, end: position, missing: true}]);
                        }
                    }
                }
                for (const form of input[i].forms) {
                    if (form.length < 2 || j + form.length > book.length) continue;
                    const mistakes = form.filter((word, offset) => word !== book[j + offset].word).length;
                    if (mistakes === 0 || mistakes === form.length) continue;
                    const advance = width + form.length;
                    const cost = distance[at + advance] + mistakes;
                    if (cost < best || (cost === best && step < 0)) {
                        best = cost;
                        step = advance;
                        groupEdits.set(at, [input[i]]);
                    }
                }
            }
            if (optional[j] && distance[at + 1] < best) {
                best = distance[at + 1];
                step = 1;
                groupEdits.delete(at);
            }
            distance[at] = best;
            steps[at] = step;
        }
    }

    const edits = [], changes = [], corrections = [];
    const spellings = new Set();
    const notes = new Set();
    for (let at = 0; steps[at]; at += Math.abs(steps[at])) {
        // Keep original offsets for inline feedback, including accepted contractions and typo matches.
        if(steps[at]<0||groupEdits.has(at)){
            const i=Math.floor(at/width), j=at%width, end=at+Math.abs(steps[at]);
            const start=input[i]?.start??text.length, k=Math.floor(end/width);
            const target=book.slice(j,end%width).map(t=>t.raw||t.word).join(' ');
            const nameTypo=steps[at]===-(width+1)&&book[j]?.spelling&&isStudyWritingNameTypo(input[i].word,book[j].word);
            if(!nameTypo){
                const last=corrections.at(-1), endOffset=k>i?input[k-1].end:start;
                if(last&&last.end<=start&&!text.slice(last.end,start).trim()){
                    last.end=endOffset;last.target=[last.target,target].filter(Boolean).join(' ');
                }else corrections.push({start,end:endOffset,target});
            }
        }
        if (groupEdits.has(at)) {
            edits.push(...groupEdits.get(at));
            continue;
        }
        if (steps[at] === 1 && optional[at % width]) {
            notes.add('원문에는 ‘' + book[at % width].word + '’가 있어요.');
            continue;
        }
        if (steps[at] > 0) {
            const suggestion = suggestions.get(at);
            if (suggestion?.step === steps[at]) notes.add(suggestion.note);
            continue;
        }
        const token = input[Math.floor(at / width)];
        const original = book[at % width];
        if (steps[at] === -(width + 1) && original?.spelling && isStudyWritingNameTypo(token.word, original.word)) {
            spellings.add(original.spelling);
            continue;
        }
        changes.push({typed: steps[at] === -1 ? '' : token.word,
            target: steps[at] === -width ? '' : original.word});
        if (steps[at] === -1 && at % width < book.length) {
            const position = token?.start ?? text.length;
            if (!edits.at(-1)?.missing || edits.at(-1).start !== position) {
                edits.push({start: position, end: position, missing: true});
            }
        } else edits.push(token);
    }
    return {filled: input.length > 0, edits, changes, corrections, spellings: [...spellings], notes: [...notes]};
}

function syncStudyWritingUnderlines(input) {
    const overlay = input.nextElementSibling;
    overlay.style.width = input.clientWidth + 'px';
    overlay.style.height = input.clientHeight + 'px';
    overlay.scrollTop = input.scrollTop;
    overlay.scrollLeft = input.scrollLeft;
}

function renderStudyWritingUnderlines(input, edits) {
    const overlay = input.nextElementSibling;
    if (!edits.length) {
        overlay.replaceChildren();
        return;
    }
    const text = input.value;
    const parts = [];
    let cursor = 0;
    for (const {start, end, missing} of edits) {
        parts.push(document.createTextNode(text.slice(cursor, start)));
        parts.push(element('span', missing ? 'study-writing-missing' : 'study-writing-error', text.slice(start, end)));
        cursor = end;
    }
    // Keep the final blank line in the overlay when the input ends with a newline.
    parts.push(document.createTextNode(text.slice(cursor) + '\u200b'));
    overlay.replaceChildren(...parts);
    syncStudyWritingUnderlines(input);
}

const studyWritingDialog = document.getElementById('study-writing-dialog');
const studyWritingResize = typeof ResizeObserver === 'function'
    ? new ResizeObserver(entries => entries.forEach(({target}) => syncStudyWritingUnderlines(target))) : null;
const studyWritingViewport = window.visualViewport;
let studyWritingSession = null;

function syncStudyWritingViewport() {
    if (!studyWritingDialog.open || !studyWritingViewport) return;
    // The keyboard can move the visible viewport within the fixed-position viewport.
    studyWritingDialog.style.setProperty('--study-writing-viewport-top', Math.max(0, studyWritingViewport.offsetTop) + 'px');
    studyWritingDialog.style.setProperty('--study-writing-viewport-height', studyWritingViewport.height + 'px');
}

studyWritingViewport?.addEventListener('resize', syncStudyWritingViewport);
studyWritingViewport?.addEventListener('scroll', syncStudyWritingViewport);

// Keep unfinished rounds separate from completed statistics and from other accounts.
function writingDraftKey(chapter, part, reviewGroup) {
    return 'stackup:writing:v1:' + JSON.stringify([currentUserUid, beginnerCourse, testMode, chapter, part, reviewGroup]);
}

function readWritingDraft(session,source) {
    try {
        const saved = source===undefined ? JSON.parse(localStorage.getItem(session.storageKey)) : source;
        if (!saved || saved.signature !== session.signature || saved.round !== session.round ||
            !Number.isInteger(saved.index) || !session.questions[saved.index] ||
            !Array.isArray(saved.drafts) || !Array.isArray(saved.attempts) ||
            saved.attempts.length !== session.questions.length ||
            !saved.attempts.every(a=>a && Number.isInteger(a.errors) && a.errors>=0) ||
            !saved.drafts.every((row,i)=>row===null || (Array.isArray(row) &&
                row.length===session.questions[i]?.length && row.every(value=>typeof value==='string')))) return;
        Object.assign(session,{index:saved.index, drafts:saved.drafts, attempts:saved.attempts, resumed:true});
    } catch { /* Storage may be disabled. The exercise still works in memory. */ }
}

const writingTransfers = new Map();
function writingSyncStatus(session, text) {
    if (studyWritingSession===session) document.getElementById('writing-sync').textContent=text;
}
function writingRevision(data,key) {
    return data.studyWritingDrafts?.[key]?.version || '';
}
function writeDraftCache(s,payload) {
    try { localStorage.setItem(s.storageKey,JSON.stringify(payload)); }
    catch { writingSyncStatus(s,'기기 저장 불가'); }
}
function flushStudyDraft(s) {
    if (!s || !s.pending || s.busy || s.uid!==currentUserUid || testMode || s.conflict) return;
    clearTimeout(s.timer);
    const payload=s.pending;
    const parent=s.version;
    s.busy=true;
    const send=transactProgress(s.uid,data=>{
        if (writingRevision(data,s.cloudKey)!==parent ||
            (data.stackUpHome?.writingPractice?.[s.partKey]?.count||0)!==s.round) return {value:false};
        return {patch:{studyWritingDrafts:{[s.cloudKey]:{version:payload.id,body:JSON.stringify(payload)}}},value:true};
    }).then(ok=>{
        if (!ok) {
            s.conflict=true;
            writingSyncStatus(s,'다른 기기에서 변경됨 · 다시 열어 주세요');
            return;
        }
        s.version=payload.id;
        if (s.uid === currentUserUid && !testMode) accountWritingDrafts()[s.cloudKey]={version:payload.id,body:JSON.stringify(payload)};
        // A new keystroke can arrive while the previous question is syncing.
        if (s.local && s.local!==payload) {
            s.local.parent=s.version;
            writeDraftCache(s,s.local);
        }
        if (s.pending===payload) {
            s.pending=null;
            writingSyncStatus(s,s.local===payload?'계정 저장됨':'기기 임시 저장');
        } else if(s.pending) {
            s.pending.parent=s.version;

        }
    }).catch(()=>{
        writingSyncStatus(s,'동기화 대기 중');
        if (studyWritingSession===s) s.timer=setTimeout(()=>flushStudyDraft(s),6000);
    }).finally(()=>{
        s.busy=false;
        writingTransfers.delete(s.storageKey);
        if (s.pending && s.pending!==payload) flushStudyDraft(s);
    });
    writingTransfers.set(s.storageKey,send);
    return send;
}

async function loadStudyDraft(s) {
    writingSyncStatus(s,'계정 기록 불러오는 중…');
    document.getElementById('study-writing-exercise').hidden=true;
    document.getElementById('study-writing-results').hidden=true;
    let remote;
    try {
        while (writingTransfers.has(s.storageKey)) await writingTransfers.get(s.storageKey);
        const data=await readProgressDocument(s.uid);
        if (s!==studyWritingSession || s.uid!==currentUserUid || testMode) return;
        s.round=data.stackUpHome?.writingPractice?.[s.partKey]?.count||0;
        rememberWritingDrafts(data);
        s.version=writingRevision(data,s.cloudKey);
        remote=JSON.parse(data.studyWritingDrafts?.[s.cloudKey]?.body||'null');
        writingSyncStatus(s,'');
    } catch { writingSyncStatus(s,'계정 기록 확인 실패 · 다시 열어 주세요'); return; }
    let local;
    try { local=JSON.parse(localStorage.getItem(s.storageKey)); } catch {}
    const useLocal=local && local.round===s.round && local.signature===s.signature &&
        ((!s.version && !local.parent) || (local.parent===s.version && local.id!==s.version));
    readWritingDraft(s,useLocal?local:remote);
    showWritingSession(s);
    if (useLocal && s.resumed) writingSyncStatus(s,'기기 임시 저장');
}

function storeWritingDraft(sync=false) {
    const s=studyWritingSession;
    if (!s || s.uid!==currentUserUid || !s.uid || s.roundState==='saving' || s.roundState==='saved' || s.conflict) return;
    const {index,drafts,attempts,signature,round}=s;
    drafts[index]=Array.from(studyWritingDialog.querySelectorAll('textarea'),input=>input.value);
    const payload=JSON.parse(JSON.stringify({index,drafts,attempts,signature,round,parent:s.version,id:Date.now()+'-'+Math.random()}));
    s.local=payload;
    writeDraftCache(s,payload);
    if (!s.cloud) return;
    if (!sync) {writingSyncStatus(s,'기기 임시 저장');return;}
    s.pending=payload;
    s.gradeToSync=false;
    writingSyncStatus(s,'저장 중…');
    clearTimeout(s.timer);
    flushStudyDraft(s);
}
window.addEventListener?.('online',()=>flushStudyDraft(studyWritingSession));
window.addEventListener?.('pagehide',()=>flushStudyDraft(studyWritingSession));
document.addEventListener?.('visibilitychange',()=>{if(document.hidden) flushStudyDraft(studyWritingSession);});

function clearWritingDraft(session) {
    try {
        const data=JSON.parse(localStorage.getItem(session.storageKey));
        if (data?.round===session.round) localStorage.removeItem(session.storageKey);
    } catch { /* Completed results remain saved even if storage is unavailable. */ }
}

function openStudyWriting(questions, chapter, part, review = false, group = 0, resumeOnly = false) {
    if ((!resumeOnly && !review && currentAppMode !== 'study') || activeCapture || studyWritingDialog.open || !questions.length) return;
    stopAll();
    const attempts = questions.map(() => ({errors: 0, lastAnswer: null, graded: false, correct: false}));
    const key = partRoundKey({wk:chapter,type:part});
    const round = missionState.writingPractice?.[key]?.count || 0;
    const storageKey = writingDraftKey(chapter,part,review ? 'review'+group : 'full');
    const signature = JSON.stringify(questions.map(q=>[q.cardId,...q.map(line=>line.english)]));
    studyWritingSession = {questions,index:0,drafts:[],attempts,chapter,part,review,uid:currentUserUid,round,storageKey,signature};
    const s=studyWritingSession;
    s.resumeOnly=resumeOnly;
    s.group=group;
    s.partKey=key;
    s.cloudKey=key+'_'+(review?'review'+group:'full');
    s.cloud=!!currentUserUid && !testMode && typeof readProgressDocument==='function';
    document.getElementById('study-writing-title').textContent=review?'작문 다시 풀기':'직접 작문해보기';
    writingSyncStatus(s,'');
    if(s.cloud) loadStudyDraft(s);
    else { if(currentUserUid) readWritingDraft(s); showWritingSession(s); }
    studyWritingDialog.showModal();
    syncStudyWritingViewport();
}

function showWritingSession(s) {
    if(s.resumeOnly && !s.resumed){
        document.getElementById('study-writing-exercise').hidden=true;
        document.getElementById('study-writing-results').hidden=true;
        writingSyncStatus(s,'이어 풀 기록이 변경됐어요. 창을 닫고 마이페이지를 다시 열어 주세요.');
        return;
    }
    if(s.resumed) document.getElementById('study-writing-title').textContent='작문 이어 풀기';
    renderStudyWritingQuestion();
}

function renderStudyWritingQuestion() {
    const {questions, index, drafts} = studyWritingSession;
    const fields = document.getElementById('study-writing-fields');
    const feedbackArea = document.getElementById('study-writing-feedback');
    feedbackArea.replaceChildren();
    studyWritingResize?.disconnect();
    fields.replaceChildren(...questions[index].map(({speaker, korean}, lineIndex) => {
        const field = element('div', 'study-writing-field');
        const editor = element('div', 'study-writing-editor');
        const input = element('textarea');
        input.id = 'study-writing-input-' + lineIndex;
        input.rows = 2;
        input.maxLength = 1200;
        input.lang = 'en';
        input.spellcheck = false;
        input.autocomplete = 'off';
        input.setAttribute('autocorrect', 'off');
        input.setAttribute('autocapitalize', 'off');
        input.placeholder = '영어로 써 보세요';
        input.value = drafts[index]?.[lineIndex] ?? '';
        const label = element('label', '', speaker ? speaker + ' · ' + korean : korean);
        label.htmlFor = input.id;
        const overlay = element('div', 'study-writing-underlines');
        overlay.setAttribute('aria-hidden', 'true');
        editor.append(input, overlay);
        input.addEventListener('scroll', () => syncStudyWritingUnderlines(input));
        studyWritingResize?.observe(input);
        field.append(label, editor);
        return field;
    }));
    document.getElementById('study-writing-exercise').hidden = false;
    document.getElementById('study-writing-results').hidden = true;
    document.getElementById('study-writing-progress').textContent = (index + 1) + ' / ' + questions.length;
    document.getElementById('study-writing-prev').disabled = index === 0;
    document.getElementById('study-writing-next').textContent = index === questions.length - 1 ? '결과 보기' : '다음 ›';
    const answer = document.getElementById('study-writing-answer');
    answer.hidden = true;
    answer.replaceChildren();
    const reveal = document.getElementById('study-writing-reveal');
    reveal.textContent = '정답 보기';
    reveal.setAttribute('aria-expanded', 'false');
    document.getElementById('study-writing-content').scrollTop = 0;
    if (studyWritingSession.attempts[index].graded) checkStudyWriting(null,true);
}

studyWritingDialog.addEventListener('close', () => {
    if (studyWritingDialog.open) return;
    const leaving=studyWritingSession;
    // If the learner stops on a graded sentence, keep that last grade across devices.
    if(leaving?.cloud && leaving.gradeToSync && leaving.local && !leaving.conflict &&
        !['saving','saved'].includes(leaving.roundState)) leaving.pending=leaving.local;
    flushStudyDraft(leaving);
    studyWritingSession = null;
    if (leaving?.resumeOnly && currentAppMode === 'home' && !beginnerCourse && mypageArea.style.display !== 'block') {
        renderRoundTracker([...new Set([...SCHEDULE.values()].map(item => item.chapter))]);
    }
    if (leaving && mypageArea.style.display === 'block') {
        renderStudyWritingHistory();
        renderDailyStudyChart(kstDay());
    }
    studyWritingResize?.disconnect();
    document.getElementById('study-writing-fields').replaceChildren();
    document.getElementById('study-writing-feedback').replaceChildren();
    document.getElementById('study-writing-answer').replaceChildren();
});

studyWritingDialog.addEventListener('input', event => {
    if (event.target.tagName !== 'TEXTAREA' || !studyWritingSession) return;
    studyWritingSession.attempts[studyWritingSession.index].graded = false;
    storeWritingDraft();
    renderStudyWritingUnderlines(event.target, []);
    event.target.removeAttribute('aria-invalid');
    const field = event.target.closest('.study-writing-field');
    field.removeAttribute('data-grade');
    if (!document.getElementById('study-writing-answer').hidden) setStudyWritingAnswerVisible(false);
    const feedbackId = event.target.getAttribute('aria-describedby');
    if (feedbackId) document.getElementById(feedbackId)?.remove();
    event.target.removeAttribute('aria-describedby');
});

function moveStudyWriting(offset) {
    if (!studyWritingSession) return;
    const {questions, index, drafts} = studyWritingSession;
    const next = index + offset;
    if (next < 0 || next > questions.length) return;
    drafts[index] = Array.from(studyWritingDialog.querySelectorAll('textarea'), input => input.value);
    if (next === questions.length) {
        if (!studyWritingSession.attempts.every(a=>a.graded)) storeWritingDraft(true);
        showStudyWritingResults();
        return;
    }
    studyWritingSession.index = next;
    renderStudyWritingQuestion();
    storeWritingDraft(offset>0);
}

function checkStudyWriting(event, restoring = false) {
    event?.preventDefault();
    if (!studyWritingSession) return;
    const {questions, index, attempts} = studyWritingSession;
    const lines = questions[index];
    let filled = 0;
    let matches = 0;
    const fields = [...studyWritingDialog.querySelectorAll('.study-writing-field')];
    const messages = fields.map((field, lineIndex) => {
        const input = field.querySelector('textarea');
        const {english, speaker} = lines[lineIndex];
        const result = compareStudyWritingAnswer(input.value, english);
        if (result.filled) filled++;
        const correct = result.filled && !result.edits.length;
        if (correct) matches++;
        const edits = result.filled ? result.edits : [];
        const grade = correct ? 'correct' : (result.filled ? 'incorrect' : 'empty');
        field.setAttribute('data-grade', grade);
        input.setAttribute('aria-invalid', String(edits.length > 0));
        renderStudyWritingUnderlines(input, edits);
        const hint = result.filled && !correct
            ? studyWritingTenseHint(input.value, english) || studyWritingWordHint(result.changes) : '';
        let message = !result.filled ? '빈칸에 영어 문장을 써 주세요.'
            : correct ? '맞았어요!' : hint || '빨간 표시를 확인하고 수정한 뒤 다시 채점해 보세요.';
        if (!hint && edits.some(edit => edit.missing)) message += '\n연한 빨간 음영은 단어가 빠진 자리예요.';
        if (result.notes.length) message += '\n' + result.notes.join('\n');
        if (result.spellings.length) message += '\n교재 표기 · ' + result.spellings.join(', ');
        const feedback = element('p', 'study-writing-feedback', lines.length > 1 && speaker ? speaker + ' · ' + message : message);
        feedback.id = 'study-writing-feedback-' + lineIndex;
        input.setAttribute('aria-describedby', feedback.id);
        feedback.setAttribute('data-grade', grade);
        return feedback;
    });
    document.getElementById('study-writing-feedback').replaceChildren(...messages);
    const attempt = attempts[index];
    if (restoring) {
        setStudyWritingAnswerVisible(attempt.correct);
        return;
    }
    attempt.graded = filled === lines.length;
    if (attempt.graded) {
        const answer = JSON.stringify(fields.map(field =>
            studyWritingTokens(field.querySelector('textarea').value).map(token => token.word)));
        attempt.correct = matches === lines.length;
        attempt.firstCorrect ??= attempt.correct;
        attempt.gradedDay=kstDay(simulatedNow());
        studyWritingSession.gradeToSync=true;
        if (!attempt.correct && answer !== attempt.lastAnswer) attempt.errors++;
        attempt.lastAnswer = answer;
    }
    setStudyWritingAnswerVisible(attempt.graded && attempt.correct);
    storeWritingDraft();
}

function showStudyWritingResults() {
    const {attempts} = studyWritingSession;
    const total = attempts.length;
    const graded = attempts.filter(attempt => attempt.graded);
    const correct = graded.filter(attempt => attempt.correct);
    const first = graded.filter(attempt => attempt.firstCorrect).length;
    const once = correct.filter(attempt => !attempt.firstCorrect && attempt.errors === 1).length;
    const twice = correct.filter(attempt => !attempt.firstCorrect && attempt.errors === 2).length;
    const score = Math.round((first * 100 + once * 50 + twice * 20) * 10 / total) / 10;
    studyWritingSession.result = {score, first, total};
    const zero = graded.length - first - once - twice;
    const results = document.getElementById('study-writing-results');
    document.getElementById('study-writing-exercise').hidden = true;
    document.getElementById('study-writing-score').textContent = score + '점';
    const count = '첫 시도 정답 ' + first + ' / ' + total;
    document.getElementById('study-writing-score-detail').textContent =
        graded.length === total ? count : count + ' · 미채점 ' + (total - graded.length) + '문제';
    document.getElementById('study-writing-partial').textContent =
        '오답 1회 후 정답 ' + once + '문제 (배점의 50%)\n' +
        '오답 2회 후 정답 ' + twice + '문제 (배점의 20%)\n' +
        '오답 3회 이상 또는 최종 오답 ' + zero + '문제 (0점)';
    results.hidden = false;
    document.getElementById('study-writing-results-title').focus({preventScroll:true});
    void saveStudyWritingRound();
}

function updateStudyWritingRoundStatus(session) {
    const status = document.getElementById('study-writing-round-status');
    const complete = session.attempts.every(attempt => attempt.graded);
    status.textContent = {
        saving: '작문 기록을 저장하고 있어요.',
        saved: session.review ? '다시 푼 문장의 첫 시도 결과를 반영했어요.' : ROUND_RECORDED_MESSAGE,
        failed: complete ? '작문 기록을 저장하지 못했어요.' : ''
    }[session.roundState] || (session.review ? '선택한 문제를 모두 채점하면 첫 시도 결과가 반영돼요.' : '모든 문제를 채점하면 1회독이 추가돼요.');
    if (session.reviewingSaved && session.roundState === 'saved') {
        status.textContent = '복습 결과예요. 처음 저장한 기록은 유지돼요.';
    }
    document.getElementById('study-writing-round-retry').hidden = session.roundState !== 'failed' || !complete;
    return complete;
}

async function saveStudyWritingRound() {
    const session = studyWritingSession;
    if (!session) return;
    const complete = updateStudyWritingRoundStatus(session);
    if (!complete || session.roundState === 'saving' || session.roundState === 'saved' || session.uid !== currentUserUid) return;

    session.roundState = 'saving';
    session.reviewingSaved = false;
    updateStudyWritingRoundStatus(session);
    try {
        const {chapter, part, review, questions, result} = session;
        const key = partRoundKey({wk: chapter, type: part});
        const ids = questions.map(lines => lines.cardId);
        const categories = session.attempts.map(writingCategory);
        const updatedAt = simulatedNow();
        const date = kstDay(updatedAt);
        if(session.cloud) {
            clearTimeout(session.timer);
            while(writingTransfers.has(session.storageKey)) await writingTransfers.get(session.storageKey);
            clearTimeout(session.timer);
            if (session.uid!==currentUserUid || testMode || session.conflict) throw new Error('계정 기록 충돌');
        }
        await updateMissionState((state,data) => {
            if(session.cloud && writingRevision(data,session.cloudKey)!==session.version) throw new Error('계정 기록 충돌');
            const previous = state.writingPractice?.[key];
            if ((previous?.count || 0) !== session.round) throw new Error('이미 완료된 회차예요.');
            // A My Page set updates only the selected sentences. It does not add a part round.
            const home=writingSnapshotPatch(state,date,questions,categories,key,review && session.group==='all'?chapter:undefined,session.attempts);
            const byDay=new Map();
            ids.forEach((id,i)=>{
                const day=session.attempts[i].gradedDay||date;
                if(!byDay.has(day))byDay.set(day,[]);
                byDay.get(day).push(id);
            });
            home.studyActivity={};
            for (const [day,keys] of byDay) {
                const patch=studyActivityPatch(state,day,'writing',keys);
                Object.assign(home.studyActivity,patch.studyActivity);
                if(!home.studyActivityStart||patch.studyActivityStart<home.studyActivityStart)home.studyActivityStart=patch.studyActivityStart;
            }
            if(!review){
                const pending=new Map();
                ids.forEach((id,i)=>{
                    if(categories[i]) pending.set(id,categories[i]);
                    else pending.delete(id);
                });
                const missed=Array.from(pending,([id,category])=>({id,category}));
                const breakdown=writingBreakdown(questions,categories);
                home.rounds={[key]:nextPartRound(state,key)};
                home.writingPractice={[key]:{chapter,part,...result,breakdown,updatedAt,count:session.round+1,missed}};
            }
            return {...(session.cloud && {studyWritingDrafts:{[session.cloudKey]:{version:'done-'+updatedAt,body:null}}}),stackUpHome:home};
        }, {refreshHome:false});
        session.pending=null;
        session.roundState = 'saved';
        writingSyncStatus(session,'');
        clearWritingDraft(session);
        if(session.uid===currentUserUid && session.cloud) delete accountWritingDrafts()[session.cloudKey];
    } catch {
        session.roundState = 'failed';
    }
    if (studyWritingSession === session) updateStudyWritingRoundStatus(session);
    if (session.roundState === 'saved' && session.resumeOnly && !studyWritingDialog.open &&
        currentAppMode === 'home' && !beginnerCourse && mypageArea.style.display !== 'block') {
        renderRoundTracker([...new Set([...SCHEDULE.values()].map(item => item.chapter))]);
    }
    if (session.roundState === 'saved' && mypageArea.style.display === 'block') {
        updateMyPageStatisticsUI();
        renderDailyStudyChart(kstDay());
    }
}

function returnToStudyWriting() {
    if (!studyWritingSession) return;
    studyWritingSession.reviewingSaved = ['saving','saved'].includes(studyWritingSession.roundState);
    renderStudyWritingQuestion();
    document.getElementById('study-writing-progress').focus();
}

function toggleStudyWritingAnswer() {
    setStudyWritingAnswerVisible(document.getElementById('study-writing-answer').hidden);
}

function setStudyWritingAnswerVisible(show) {
    if (!studyWritingSession) return;
    const {questions, index} = studyWritingSession;
    const answer = document.getElementById('study-writing-answer');
    if (show) {
        const heading = element('strong', 'study-writing-answer-label', '교재 원문');
        const lines = questions[index].map(({speaker, english}) => {
            const line = element('p', '', speaker ? speaker + ' · ' + english : english);
            line.lang = 'en';
            return line;
        });
        answer.replaceChildren(heading, ...lines);
    } else answer.replaceChildren();
    answer.hidden = !show;
    const reveal = document.getElementById('study-writing-reveal');
    reveal.setAttribute('aria-expanded', String(show));
    reveal.textContent = show ? '정답 숨기기' : '정답 보기';
}

function loadContent(wk, type, el) {
    if (isQuizMode) return; 
    const data = studyCatalog[wk]?.[type]; if (!data) return;
    
    // 💡 [핵심 추가] 사용자가 방금 클릭한 챕터와 파트를 영구 저장소에 찰칵! 기록합니다.
    localStorage.setItem(coursePreference('stackup_v2_last_study_ch'), wk);
    localStorage.setItem(coursePreference('stackup_v2_last_study_type'), type);
    lastStudyChapter = wk;
    lastStudyType = type;
    if (beginnerCourse) {
        const course = wk.startsWith('g') ? 'gabriel' : 'english';
        localStorage.setItem(coursePreference('stackup_v2_last_study_ch_' + course), wk);
        selectBeginnerStudyCourse(course);
    }

    document.querySelectorAll('.sub-item').forEach(s => s.classList.remove('active')); 
    if(el) el.classList.add('active'); // 💡 el이 있을 때만 활성화 (자동 진입 대비)
    if (window.innerWidth <= 1024) closeStudySidebar();
        
    const chapter = studyChapterContent(wk, type);
    mainStudyContainer.replaceChildren(...chapter.childNodes);
    if (beginnerCourse) document.getElementById('main-scroll-area').scrollTop = 0;
    stopAll();
    setStudyAudio(data.audio);
    updateStudyToolbar(wk, type, Boolean(data.audio?.trim()));
    attachStudyTools(wk, type);
}

function setStudyAudio(audio) {
    const source = audio?.trim();
    if (source) {
        if (player.getAttribute('src') !== source) {
            player.src = source;
            player.load();
        }
        player.playbackRate = studyPlaybackSpeed;
        if (document.body.classList.contains('mission-study') && !isDesktopRecordingDevice()) {
            void prepareMissionAudio(player.src);
        }
    } else if (player.hasAttribute('src')) {
        player.removeAttribute('src');
        player.load();
    }
}

function studyChapterContent(wk, type, includeOverview = true) {
    const data = studyCatalog[wk][type];
    const hasAudio = !!(data.audio && data.audio.trim() !== "");

    const headingLabel = beginnerCourse ? StackUpBeginner.stepLabel(wk) : wk;
    const gabrielMission = !includeOverview && /^g[0-9]+$/.test(wk);
    let html = gabrielMission ? `<h2 class="beginner-mission-day">Day ${wk.slice(1)}</h2>` :
        `<h2 class="section-title" onclick="toggleAutoPlayAll()"><span>${escapeCardText(headingLabel)}</span>| ${escapeCardText(data.title || type)} ${hasAudio ? '' : '<span style="font-size:14px; color:#888; font-weight:normal;">(🔇 텍스트 전용 세션)</span>'}</h2>`;
    
    const items = partItems(wk, type);
    const hasGroups = items && items.length > 0 && items.some(item => item.group !== undefined);

    if (hasGroups) {
        let groupedMap = {};
        let currentGroup = "Expressions";
        
        items.forEach((item, idx) => {
            let gName = item.group || (item.type === "note" ? currentGroup : "Expressions");
            currentGroup = gName;
            
            if (!groupedMap[gName]) groupedMap[gName] = [];
            groupedMap[gName].push({ item, idx });
        });

        Object.keys(groupedMap).forEach(groupName => {
            let engTitle = groupName;
            let korTitle = "";
            if(groupName.includes("|")) {
                const parts = groupName.split("|");
                engTitle = parts[0].trim();
                korTitle = parts[1].trim();
            } else if (groupName.includes(" - ")) {
                const parts = groupName.split(" - ");
                engTitle = parts[0].trim();
                korTitle = parts[1].trim();
            }
            
            if (!gabrielMission) html += `
                <div style="display: flex; align-items: center; gap: 12px; margin: 35px 0 14px 0;">
                    <span style="background: ${beginnerCourse ? 'var(--primary)' : '#5ba4ff'}; color: white; padding: 6px 16px; border-radius: 6px; font-size: 20px; font-weight: 800;">${escapeCardText(engTitle)}</span>
                    ${korTitle ? `<span style="color: #5ba4ff; font-size: 18px; font-weight: 700;">${escapeCardText(korTitle)}</span>` : ''}
                </div>
            `;

            groupedMap[groupName].forEach(obj => {
                const item = obj.item;
                const hasAudio = !!playableCourseAudio(data.audio, item);
                
                // 💡 [회색 톤 패치] 은은하고 깔끔한 차콜/회색 가이드 박스로 변경!
                if (item.type === "note") {
                    html += `
                        <div class="note-guide-box" style="background: #f1f3f5; border-left: 5px solid #868e96; padding: 14px 18px; margin: 10px 0 20px 0; border-radius: 6px; display: flex; align-items: flex-start; gap: 12px; box-shadow: 0 2px 5px rgba(0,0,0,0.03);">
                            <span style="font-size: 18px; line-height: 1.4;">💡</span>
                            <div style="font-size: 15px; color: #495057; line-height: 1.5; font-weight: 500;">${item.text}</div>
                        </div>
                    `;
                    return;
                }

                const isJub = hasJubFromOriginal(wk, sentenceText(item));
                const jubBtn = includeOverview ? `
                <button type="button" class="jub-side-btn ${isJub ? 'active' : ''}" aria-label="줍줍 장바구니" onclick="openJubEditor('${wk}','${type}',${obj.idx},this)">
                    <span class="jub-icon">🧺</span>
                    <span class="jub-text">줍줍</span>
                </button>` : '';
                
                const chunks = item.chunks?.length ? item.chunks.map(c => `<span class="chunk" ${hasAudio ? `data-s="${c.s || 0}" data-e="${c.e || 0}"` : ''}>${escapeCardText(c.text)}</span>`).join(' ') : escapeCardText(sentenceText(item));
                const content = beginnerCourse && item.dialogue?.length ? `
                    <div class="text-content">
                        ${studyDialogueMarkup(item, hasAudio)}
                        ${wk.startsWith('g') ? '' : courseTipMarkup(item, wk)}
                    </div>` : `
                    <div class="text-content">
                        ${beginnerCourse && item.speaker ? '<div class="step-speaker">'+escapeCardText(item.speaker)+'</div>' : ''}
                        <div class="sentence-eng">${beginnerCourse && item.leadIn ? escapeCardText(item.leadIn)+' ' : ''}${chunks}</div>
                        ${studyIpaMarkup(item, hasAudio)}
                        ${item.trans ? `<div class="trans-text">${escapeCardText(item.trans)}</div>` : ''}
                        ${wk.startsWith('g') ? '' : courseTipMarkup(item, wk)}
                    </div>`;
                    
                html += `
                <div class="card-with-jub">
                    <div class="card ${hasAudio ? '' : 'no-audio'}" ${hasAudio ? `data-start="${item.start || 0}" data-end="${item.end || 0}"` : ''} style="${hasAudio ? '' : 'cursor:default;'}">
                        <div class="card-main-row">${hasAudio ? '<div class="play-btn"></div>' : ''}${content}</div>
                        ${wk.startsWith('g') ? courseTipMarkup(item, wk) : ''}
                        ${studyContextMarkup(wk, type, item, obj.idx)}
                    </div>
                    ${jubBtn}
                </div>`;
            });
        });

    } else {
        items.forEach((item, idx) => {
            const hasAudio = !!playableCourseAudio(data.audio, item);
            
            // 💡 [회색 톤 패치] 은은하고 깔끔한 차콜/회색 가이드 박스로 변경!
            if (item.type === "note") {
                html += `
                    <div class="note-guide-box" style="background: #f1f3f5; border-left: 5px solid #868e96; padding: 14px 18px; margin: 10px 0 20px 0; border-radius: 6px; display: flex; align-items: flex-start; gap: 12px; box-shadow: 0 2px 5px rgba(0,0,0,0.03);">
                        <span style="font-size: 18px; line-height: 1.4;">💡</span>
                        <div style="font-size: 15px; color: #495057; line-height: 1.5; font-weight: 500;">${item.text}</div>
                    </div>
                `;
                return;
            }

            const isJub = hasJubFromOriginal(wk, sentenceText(item));
            const jubBtn = includeOverview ? `
            <button type="button" class="jub-side-btn ${isJub ? 'active' : ''}" aria-label="줍줍 장바구니" onclick="openJubEditor('${wk}','${type}',${idx},this)">
                <span class="jub-icon">🧺</span>
                <span class="jub-text">줍줍</span>
            </button>` : '';

            const chunks = item.chunks?.length ? item.chunks.map(c => `<span class="chunk" ${hasAudio ? `data-s="${c.s || 0}" data-e="${c.e || 0}"` : ''}>${escapeCardText(c.text)}</span>`).join(' ') : escapeCardText(sentenceText(item));
            const content = `
                <div class="text-content">
                    <div class="sentence-eng">${chunks}</div>
                    ${studyIpaMarkup(item, hasAudio)}
                    ${item.trans ? `<div class="trans-text">${escapeCardText(item.trans)}</div>` : ''}
                    ${wk.startsWith('g') ? '' : courseTipMarkup(item, wk)}
                </div>`;
                
            if(type === 'realconvo') { 
                html += `
                <div class="chat-row ${hasAudio ? '' : 'no-audio'}" data-speaker="${item.speaker}" ${hasAudio ? `data-start="${item.start || 0}" data-end="${item.end || 0}"` : ''}>
                    <div class="chat-main-wrapper card-with-jub">
                        <div class="badge badge-${item.speaker}">${item.speaker}</div>
                        <div class="card" style="margin:0; ${hasAudio ? '' : 'cursor:default;'}"><div class="card-main-row">${content}</div>${studyContextMarkup(wk, type, item, idx)}</div>
                        ${jubBtn}
                    </div>
                </div>`; 
            } else {
                html += `
                <div class="card-with-jub">
                    <div class="card ${hasAudio ? '' : 'no-audio'}" ${hasAudio ? `data-start="${item.start || 0}" data-end="${item.end || 0}"` : ''} style="${hasAudio ? '' : 'cursor:default;'}">
                        <div class="card-main-row">${hasAudio ? '<div class="play-btn"></div>' : ''}${content}</div>
                        ${wk.startsWith('g') ? courseTipMarkup(item, wk) : ''}
                        ${studyContextMarkup(wk, type, item, idx)}
                    </div>
                    ${jubBtn}
                </div>`; 
            }
        });
    }
    
    const section = element('section', 'study-chapter-content');
    section.innerHTML = html;
    if (includeOverview && !document.body.classList.contains('mission-study')) {
        const questions = studyWritingQuestions(items, wk);
        if (questions.length) {
            const title = section.querySelector('h2');
            const heading = element('div', 'study-chapter-heading');
            const button = missionButton('📝', 'study-writing-open', () => openStudyWriting(questions, wk, type));
            button.title = '직접 작문해보기';
            button.setAttribute('aria-label', '직접 작문해보기');
            title.replaceWith(heading);
            heading.append(title, button);
        }
    }
    if (beginnerCourse && includeOverview) {
        const gabrielDay = /^g\d+$/.test(wk) && wk.slice(1);
        let insertionPoint = section.querySelector('.study-chapter-heading, h2');
        if (gabrielDay) {
            const overview = StackUpBeginnerCourses.patternOverview(data, gabrielDay);
            if (insertionPoint) insertionPoint.after(overview);
            else section.prepend(overview);
            insertionPoint = overview;
        }

        const pages = gabrielDay ? data.sourcePages : StackUpBeginnerCourses.englishlistSourcePages(wk);
        if (pages?.length) {
            const textbook = element('details', 'beginner-source-pages');
            textbook.append(element('summary', '', '교재 원문 보기'));
            for (const page of pages) {
                const img = element('img');
                img.loading = 'lazy';
                img.decoding = 'async';
                img.alt = (gabrielDay ? '가브리엘' : '잉글리스트') + ' 교재 ' + page.page + '쪽';
                img.src = page.src;
                textbook.append(img);
            }
            if (insertionPoint) insertionPoint.after(textbook);
            else section.prepend(textbook);
        }
    }

    return section;
}

    // 화면의 버튼 상태(색상) & 4개의 그룹 체크박스를 동기화해주는 함수
    function syncTypeButtons() {
        const allTypes = ['mystory', 'useful_mystory', 'live_mystory', 'grammar', 'realconvo', 'useful_realconvo', 'live_realconvo', 'jubjub'];
        allTypes.forEach(t => {
            const btn = document.getElementById(`f-${t}`);
            if (btn) btn.classList.toggle('active', activeQuizTypes.includes(t));
        });
        
        const msAll = ['mystory', 'useful_mystory', 'live_mystory'].every(t => activeQuizTypes.includes(t));
        const rcAll = ['realconvo', 'useful_realconvo', 'live_realconvo'].every(t => activeQuizTypes.includes(t));
        const gfAll = activeQuizTypes.includes('grammar');
        const jubAll = activeQuizTypes.includes('jubjub');
        const isAll = activeQuizTypes.length === (beginnerCourse ? 2 : 8);

        if (document.getElementById('chk-all-modes')) document.getElementById('chk-all-modes').checked = isAll;
        if (document.getElementById('chk-ms-modes')) document.getElementById('chk-ms-modes').checked = msAll;
        if (document.getElementById('chk-rc-modes')) document.getElementById('chk-rc-modes').checked = rcAll;
        if (document.getElementById('chk-gf-modes')) document.getElementById('chk-gf-modes').checked = gfAll;
        if (document.getElementById('chk-jub-modes')) document.getElementById('chk-jub-modes').checked = jubAll;
    }

    // 💡 개별 파트 버튼 (MS본문, RC Live 등) 클릭 시
    function toggleQuizTypeMulti(type) {
        if (activeQuizTypes.includes(type)) {
            activeQuizTypes = activeQuizTypes.filter(t => t !== type);
        } else {
            activeQuizTypes.push(type);
        }
        syncTypeButtons();
    }

    // 💡 4가지 그룹 체크박스 (전체, MS, RC, GF) 클릭 시
    function toggleQuizTypeGroup(group) {
        const ms = ['mystory', 'useful_mystory', 'live_mystory'];
        const rc = ['realconvo', 'useful_realconvo', 'live_realconvo'];
        
        if (group === 'all') {
            const chkAll = document.getElementById('chk-all-modes');
            if (chkAll.checked) {
                activeQuizTypes = beginnerCourse ? ['mystory', 'jubjub'] :
                    ['mystory', 'useful_mystory', 'live_mystory', 'grammar', 'realconvo', 'useful_realconvo', 'live_realconvo', 'jubjub'];
            } else {
                activeQuizTypes = [];
            }
        } else if (group === 'ms') {
            const chkMs = document.getElementById('chk-ms-modes');
            if (chkMs.checked) {
                ms.forEach(t => { if(!activeQuizTypes.includes(t)) activeQuizTypes.push(t); });
            } else {
                activeQuizTypes = activeQuizTypes.filter(t => !ms.includes(t));
            }
        } else if (group === 'rc') {
            const chkRc = document.getElementById('chk-rc-modes');
            if (chkRc.checked) {
                rc.forEach(t => { if(!activeQuizTypes.includes(t)) activeQuizTypes.push(t); });
            } else {
                activeQuizTypes = activeQuizTypes.filter(t => !rc.includes(t));
            }
        } else if (group === 'gf') {
            const chkGf = document.getElementById('chk-gf-modes');
            if (chkGf.checked) {
                if (!activeQuizTypes.includes('grammar')) activeQuizTypes.push('grammar');
            } else {
                activeQuizTypes = activeQuizTypes.filter(t => t !== 'grammar');
            }
        } else if (group === 'jub') {
            const chkJub = document.getElementById('chk-jub-modes');
            if (chkJub.checked) {
                if (!activeQuizTypes.includes('jubjub')) activeQuizTypes.push('jubjub');
            } else {
                activeQuizTypes = activeQuizTypes.filter(t => t !== 'jubjub');
            }
        }
        syncTypeButtons();
    }

    function quizChapterChoices() {
        return Object.keys(studyCatalog);
    }

    const beginnerQuizAreaByCourse = new Map();

    function beginnerQuizCourse() {
        return document.querySelector('.beginner-course-picks [aria-pressed="true"]')?.dataset.course || 'english';
    }

    function selectBeginnerQuizCourse(choice) {
        for (const button of choice.parentElement.querySelectorAll('button')) {
            button.setAttribute('aria-pressed', String(button === choice));
        }
        syncQuizChapterChoices();
    }

    function currentBeginnerQuizArea(areas = StackUpBeginnerCourses.quizAreas(beginnerQuizCourse())) {
        return areas.find(area => area.id === beginnerQuizAreaByCourse.get(beginnerQuizCourse())) || areas[0];
    }

    function availableBeginnerQuizUnits(area = currentBeginnerQuizArea()) {
        return area?.units.filter(unit => Object.hasOwn(studyCatalog, unit.key)) || [];
    }

    function selectedBeginnerChapters() {
        const active = new Set(activeQuizChapters);
        return availableBeginnerQuizUnits().filter(unit => active.has(unit.key)).map(unit => unit.key);
    }

    function beginnerQuizOption(label, title, value, selected, onClick) {
        const choice = element('button', 'beginner-quiz-option');
        choice.type = 'button';
        choice.value = value;
        choice.setAttribute('aria-pressed', String(selected));
        choice.onclick = onClick;
        const text = element('span', 'beginner-quiz-option-text');
        text.append(element('strong', '', label));
        if (title) text.append(element('small', '', title));
        choice.append(text);
        return choice;
    }

    function renderBeginnerQuizAreas() {
        const course = beginnerQuizCourse();
        const areas = StackUpBeginnerCourses.quizAreas(course);
        const selected = currentBeginnerQuizArea(areas);
        document.getElementById('beginner-quiz-area-fields').hidden = false;
        document.getElementById('beginner-quiz-area-heading').textContent = course === 'gabriel'
            ? '2. CH를 하나 선택하세요' : '2. Step을 하나 선택하세요';
        const host = document.getElementById('beginner-quiz-areas');
        host.replaceChildren(...areas.map(area =>
            beginnerQuizOption(area.label, area.title, area.id, selected?.id === area.id, event => {
                for (const option of host.querySelectorAll('button')) {
                    option.setAttribute('aria-pressed', String(option === event.currentTarget));
                }
                beginnerQuizAreaByCourse.set(course, area.id);
                renderBeginnerQuizUnits(area);
            })));
        renderBeginnerQuizUnits(selected);
    }

    function syncBeginnerQuizAllUnits() {
        const units = availableBeginnerQuizUnits();
        const active = new Set(activeQuizChapters);
        const count = units.filter(unit => active.has(unit.key)).length;
        for (const option of document.querySelectorAll('#beginner-quiz-ranges button')) {
            option.setAttribute('aria-pressed', String(!option.disabled && active.has(option.value)));
        }
        const all = document.getElementById('beginner-quiz-all-units');
        all.checked = Boolean(units.length) && count === units.length;
        all.indeterminate = count > 0 && count < units.length;
        document.getElementById('beginner-quiz-all-label').hidden = !units.length;
    }

    function updateBeginnerQuizUnits(keys, checked) {
        const selected = new Set(activeQuizChapters);
        for (const key of keys) {
            if (checked) selected.add(key);
            else selected.delete(key);
        }
        activeQuizChapters = [...selected];
        localStorage.setItem(coursePreference('stackup_v2_saved_chapters'), JSON.stringify(activeQuizChapters));
        syncBeginnerQuizAllUnits();
    }

    function toggleAllBeginnerQuizUnits(checked) {
        updateBeginnerQuizUnits(availableBeginnerQuizUnits().map(unit => unit.key), checked);
    }

    function renderBeginnerQuizUnits(area) {
        const host = document.getElementById('beginner-quiz-ranges');
        const kind = beginnerQuizCourse() === 'gabriel' ? 'Day' : 'Chapter';
        document.getElementById('beginner-quiz-range-heading').textContent =
            '3. ' + (area ? area.label + '의 ' : '') + kind + '를 선택하세요';
        host.replaceChildren();
        if (!area?.units.length) {
            host.append(element('p', 'beginner-quiz-empty', '이 범위에 등록된 학습 자료가 없어요.'));
        } else {
            const active = new Set(activeQuizChapters);
            for (const unit of area.units) {
                const available = Object.hasOwn(studyCatalog, unit.key);
                const choice = beginnerQuizOption(unit.label, available ? unit.title : '자료 준비 중',
                    unit.key, available && active.has(unit.key), event => {
                        updateBeginnerQuizUnits([unit.key], event.currentTarget.getAttribute('aria-pressed') !== 'true');
                    });
                choice.disabled = !available;
                host.append(choice);
            }
        }
        syncBeginnerQuizAllUnits();
    }

    function selectedBeginnerQuizCards() {
        const chapters = selectedBeginnerChapters();
        const originals = chapters.flatMap(key => makeChapterCards(key));
        if (!document.getElementById('beginner-quiz-variants').checked) return originals;
        const sources = new Set(originals.map(card => card.wk + '\n' + normalizeExpressionSearch(sentenceText(card.data))));
        const variants = savedJubs.filter(jub => isVariantJub(jub) && jub.eng && jub.kor &&
            sources.has(beginnerJubChapter(jub) + '\n' + normalizeExpressionSearch(jub.originalEng))).map(makeBeginnerVariantCard);
        return [...originals, ...variants];
    }

    function syncQuizChapterChoices() {
        if (beginnerCourse) {
            renderBeginnerQuizAreas();
            return;
        }
        const visible = new Set(quizChapterChoices());
        const selected = new Set(activeQuizChapters);
        document.querySelectorAll('#quiz-chapter-grid .chapter-chk-btn').forEach(button => {
            button.hidden = !visible.has(button.dataset.chapterKey);
            button.classList.toggle('active', selected.has(button.dataset.chapterKey));
            button.setAttribute('aria-pressed', String(selected.has(button.dataset.chapterKey)));
        });
        const all = document.getElementById('chk-all-chapters');
        if (all) all.checked = Boolean(visible.size) && [...visible].every(key => selected.has(key));
    }

    // 💡 개별 챕터(Ch 01 등) 버튼 클릭 시
    function toggleQuizChapter(wk, btnEl) {
        if (activeQuizChapters.includes(wk)) {
            activeQuizChapters = activeQuizChapters.filter(ch => ch !== wk);
            btnEl.classList.remove('active');
        } else {
            activeQuizChapters.push(wk);
            btnEl.classList.add('active');
        }
        
        syncQuizChapterChoices();
    }

    function toggleAllChapters() {
        const keys = quizChapterChoices();
        const visible = new Set(keys);
        activeQuizChapters = activeQuizChapters.filter(key => !visible.has(key));
        if (document.getElementById('chk-all-chapters').checked) activeQuizChapters.push(...keys);
        syncQuizChapterChoices();
    }

    const PART_LABELS = {
        mystory: beginnerCourse ? '본문' : 'MS', useful_mystory: 'MS UE', live_mystory: 'MS Live',
        grammar: 'GR', realconvo: 'RC', useful_realconvo: 'RC UE', live_realconvo: 'RC Live'
    };

    function partItems(wk, type) {
        const part = studyCatalog[wk]?.[type];
        return part?.sentences || part?.chat || [];
    }

    function sentenceText(item) {
        return item.chunks?.length ? item.chunks.map(chunk => chunk.text).join(' ') : (item.text || '');
    }

    function escapeCardText(value) {
        return String(value ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
    }

    function cardKey(card) {
        if(card.mainReviewKey)return card.mainReviewKey;
        if (card.type === 'jubjub') {
            return 'jub_' + card.wk + '_' + String(card.idx ?? sentenceText(card.data));
        }
        return beginnerCourse && card.data.courseId ? card.data.courseId : card.wk + '_' + sentenceText(card.data);
    }

    function cardEvaluationKey(card) {
        return card.originalEvaluationKey || cardKey(card);
    }

    function makeChapterCards(wk, types = Object.keys(PART_LABELS)) {
        return types.flatMap(type => partItems(wk, type).flatMap((data, idx) =>
            data.type === 'note' || !data.trans || !sentenceText(data) ? [] : [{
                wk, type, idx, data, typeBadge: PART_LABELS[type], audio: playableCourseAudio(studyCatalog[wk][type].audio, data)
            }]));
    }

    function makeJubCards(chapters) {
        return savedJubs.filter(jub => {
            const key = beginnerJubChapter(jub);
            return jub.kor && jub.eng && (chapters.includes(key) ||
                (beginnerCourse && /^\d{2}$/.test(key) && chapters.some(chapter => chapter.startsWith('e' + key + '-'))));
        }).map(makeJubCard);
    }

    function makeJubCard(jub) {
        return {
            wk: jub.ch, type: 'jubjub', idx: jub.id, typeBadge: '🧺 CH ' + jub.ch,
            originalEvaluationKey: originalJubEvaluationKey(jub),
            sourceOriginal: jub.originalEng || jub.eng, sourcePart: jub.baseType, jubReviewDay: jub.jubReviewDay,
            audio: jub.audio || '', data: {
                trans: jub.kor, text: jub.eng, ipa: jub.ipa,
                start: jub.start || 0, end: jub.end || 0
            }
        };
    }

    function buildFullQuizPool(chapters, types) {
        const sortedChapters = [...chapters].sort();
        const studyParts = types.filter(type => type !== 'jubjub');
        const candidates = sortedChapters.flatMap(wk => makeChapterCards(wk, studyParts));
        if (types.includes('jubjub')) candidates.push(...makeJubCards(sortedChapters));
        return [...new Map(candidates.map(card => [cardKey(card), card])).values()];
    }

    function startQuizPool(rating, { chapters = activeQuizChapters, types = activeQuizTypes, includeStudied = false, fromSetup = false } = {}) {
        quizRoundCards = new Set();
        if (!progressReady) { alert('회원 기록을 불러오는 중이에요.'); return; }
        if (chapters.length === 0) { alert("학습할 챕터를 1개 이상 선택해 주세요!"); return; }

        const allCards = buildFullQuizPool(chapters, types);
        const cards = rating ? allCards.filter(card => cardStatus(card) === (rating === 'unrated' ? null : rating)) : allCards;
        if (!cards.length) {
            alert(rating ? '해당 성취도의 카드가 없어요.' : '선택한 챕터/모드에 해당하는 데이터가 없습니다.');
            return;
        }

        const unstudiedCards = rating || includeStudied ? [] : cards.filter(card => !cardStatus(card));
        const useUnstudied = unstudiedCards.length > 0 && unstudiedCards.length < cards.length &&
            confirm(`아직 성취도 체크를 하지 않은(미학습) 카드가 ${unstudiedCards.length}장 있습니다.
미학습 카드만 먼저 집중적으로 학습하시겠습니까?`);
        if (beginnerCourse && fromSetup) {
            visitBeginnerPage('practice');
            quizOrigin = { view: 'beginner-setup', restore: goBackInBeginner };
        }
        showQuizCards(useUnstudied ? unstudiedCards : cards);
    }

    function showQuizCards(cards) {
        quizPool = cards;

        recordedAudioUrl = null;
        // 💡 랜덤 모드가 켜져 있다면 첫 문제도 무작위로 뽑고 바구니 새로 채우기!
        if (isRandomQuiz) {
            currentQuizIndex = Math.floor(Math.random() * quizPool.length);
            initQuizRandom();
        } else {
            currentQuizIndex = 0;
        }

        quizSetupArea.style.display = 'none';
        quizPlayArea.style.display = 'block';
        // REC-FIX: 미리 마이크를 열지 않아 iOS 연속 녹음의 입력 스트림 충돌 방지
        renderQuizCard();

        document.getElementById('main-scroll-area').scrollTop = 0;
    }

    // ==========================================
    // ==========================================
    function initQuizRandom() {
    // 1. 전체 카드 번호를 배열로 만듭니다.
    let temp = Array.from({length: quizPool.length}, (_, i) => i);
    // 2. 현재 화면에 띄워둔 카드는 제외합니다.
    temp = temp.filter(i => i !== currentQuizIndex);
    
    // 3. 남은 카드들을 무작위로 마구 섞어줍니다.
    for (let index = temp.length - 1; index > 0; index--) {
        const swap = Math.floor(Math.random() * (index + 1));
        [temp[index], temp[swap]] = [temp[swap], temp[index]];
    }
    
    // 4. [현재 카드, 섞인 카드들...] 순서로 확정된 재생목록을 만듭니다.
    shuffledQuizIndices = [currentQuizIndex, ...temp];
    currentRandomStep = 0; // 시작 위치는 0번
}



    // 💡 랜덤 버튼 토글 함수
    function toggleRandomQuiz() {
        if (dailyReview || activeCapture || !quizPool.length) return;
        stopAll();
        isRandomQuiz = !isRandomQuiz;
        currentQuizIndex = isRandomQuiz ? Math.floor(Math.random() * quizPool.length) : 0;
        if (isRandomQuiz) initQuizRandom();
        renderQuizCard();
        document.getElementById('quiz-random-toggle')?.focus();
    }

function resetQuizSetup() {
    if (savingQuizRound === quizRoundCards) return;
    closeQuizMic();
    if (beginnerCourse && ['beginner-review', 'study'].includes(quizOrigin?.view)) {
        goBackInBeginner();
        return;
    }
    if (quizOrigin) {
        const { view, scrollTop, previousMode, restore, trackerOrigin } = quizOrigin;
        if (view === 'search' || view === 'learning-list' || view === 'gabriel' || view === 'beginner-pattern-practice' || view === 'beginner-setup') {
            restore();
            return;
        }
        if (view === 'study' || view === 'jub') {
            switchMainMode(view);
            if (trackerOrigin) setTrackerStudyOrigin(trackerOrigin);
        } else {
            currentAppMode = previousMode;
            toggleMyPageView();
        }
        document.getElementById('main-scroll-area').scrollTop = scrollTop;
        return;
    }

    quizRoundCards = new Set();
    endAutoQuiz();
    stopAll();
    quizPlayArea.style.display = 'none';
    quizSetupArea.style.display = 'block';
    loadSavedQuizSetup();
}

function updateQuizStatusBadge(badge, status) {
    if (!badge) return;
    const label = status || '미평가';
    badge.textContent = label;
    badge.dataset.status = label;
}

function reviewCardState(session,key){
    const record=missionReviewRecord(missionState,session.date);
    const jub=session.kind==='jubReview';
    const done=jub||session.practiceOnly?session.done:record?.done;
    const pending=session.pendingRatings?.get(key);
    const rated=!!(done?.[key]||pending);
    const editable=!pending&&(!rated||session.practiceOnly||jub||
        missionState.reviewEditBases?.some(b=>b.key===key&&b.date===session.date));
    const rating=pending?.status||(rated?session.ratings?.[key]||record?.ratings?.[key]:null);
    return {done,rated,editable,rating};
}
function reviewCounter(session,done){
    const count=quizPool.reduce((n,card)=>n+Number(!!done?.[cardKey(card)]),0);
    return ' · 평가 '+count+'장'+(session.pendingRatings?.size?' · 저장 중':'');
}
function refreshReviewRating(session,changed){
    const card=quizPool[currentQuizIndex];
    if(session!==dailyReview||!card||quizPlayArea.style.display!=='block')return;
    const key=cardKey(card),state=reviewCardState(session,key);
    const counter=quizCardRenderZone.querySelector('.quiz-pagination-counter');
    if(counter)counter.textContent=(currentQuizIndex+1)+' / '+quizPool.length+reviewCounter(session,state.done);
    if(key!==changed)return;
    if(state.rated&&session.pendingRatings?.has(key)&&document.getElementById('quiz-card-element')?.dataset.step==='korean')
        toggleQuizCardFields();
    updateQuizStatusBadge(document.getElementById('quiz-status-badge'),state.rating||cardStatus(card));
    document.getElementById('status-choice-grp')?.querySelectorAll('.status-badge-btn').forEach(button=>{
        const selected=button.textContent.trim()===state.rating;
        button.disabled=!state.editable;
        button.classList.toggle('disabled-gray',!selected);
        button.setAttribute('aria-pressed',String(selected));
    });
}
function renderQuizCard() {
    if (quizPool.length === 0) {
        quizCardRenderZone.innerHTML = `<div style="text-align:center; padding: 40px; color:var(--gray-text);">해당 조건의 카드가 없습니다.<br><br>필터를 변경하거나 챕터를 다시 선택해주세요.</div>`;
        return;
    }

    if (currentQuizIndex >= quizPool.length) currentQuizIndex = 0;
    if (currentQuizIndex < 0) currentQuizIndex = quizPool.length - 1;
    
    const qItem = quizPool[currentQuizIndex];
    const item = qItem.data;
    const wk = qItem.wk;
    
    const progressKey = cardKey(qItem);

    // 💡 세팅 화면을 나갔다 와도 기존 녹음 파일이 유지되도록 캐시에서 복구!
    const savedRecording = sessionRecordCache.get(progressKey);
    const savedStatus = cardStatus(qItem);
    const englishFullText = quizSentenceMarkup(item, Boolean(qItem.audio?.trim()));
    const dialogue = beginnerCourse && item.dialogue?.length;
    const {done:reviewDone,rated:alreadyReviewed,editable,rating:missionRating}=dailyReview
        ?reviewCardState(dailyReview,progressKey):{editable:true};
    const activeRating = dailyReview ? missionRating : pendingQuizRatings.get(cardEvaluationKey(qItem))?.status ?? savedStatus;
    const displayedRating = activeRating || savedStatus;
    const currentSpeed = parseFloat(localStorage.getItem(coursePreference('stackup_v2_speed'))) || 1.0;
    const getSpeedClass = (s) => currentSpeed === s ? 'active' : '';

    const memo = whaleMemo(qItem);
    const chapterTitle = beginnerCourse && studyCatalog[wk]?.mystory?.title;
    const pattern = wk.startsWith('g') && chapterTitle;
    const jubCount = jubsForOriginal(wk, qItem.sourceOriginal || sentenceText(item)).length;
    const hasAudio = !!qItem.audio?.trim();
    const dialogueAnswer = dialogue ? courseDialogueRows(item, line => `
        <div class="beginner-quiz-dialogue-line">
            <div class="sentence-eng quiz-card-copy">${quizSentenceMarkup(line, hasAudio)}</div>
            ${quizIpaMarkup(line, Boolean(playableCourseAudio(hasAudio, line)))}
        </div>`) : '';
    const closeLabel = quizOrigin?.view === 'beginner-review' ? '왕초보 홈으로 돌아가기'
        : quizOrigin?.view === 'learning-list' ? '학습 목록으로 돌아가기'
        : quizOrigin?.view === 'search' ? '검색 결과로 돌아가기'
        : quizOrigin?.view === 'study' ? '학습 화면으로 돌아가기'
        : quizOrigin?.view === 'mypage' ? '마이페이지로 돌아가기' : quizOrigin?.view === 'jub' ? '줍줍으로 돌아가기' : '연습 세팅으로 돌아가기';
    const shownIndex = isRandomQuiz && !dailyReview ? currentRandomStep : currentQuizIndex;
    const playbackButton = `<button class="quiz-bar-action-btn" id="play-record-btn" onclick="playRecording()" ${savedRecording ? '' : 'disabled'}><span id="record-btn-text">${beginnerCourse ? '🎧 내 발음 듣기' : '내 녹음 듣기'}</span></button>`;
    const speedControls = `
        <div class="quiz-speed-panel">
            <div class="speed-controls-row">
                <span class="quiz-speed-label">오디오 배속</span>
                <div class="btn-grp">
                    <button class="btn ${getSpeedClass(0.3)}" onclick="setSpeed(0.3, this)">x0.3</button>
                    <button class="btn ${getSpeedClass(0.5)}" onclick="setSpeed(0.5, this)">x0.5</button>
                    <button class="btn ${getSpeedClass(0.7)}" onclick="setSpeed(0.7, this)">x0.7</button>
                    <button class="btn ${getSpeedClass(1.0)}" onclick="setSpeed(1.0, this)">x1.0</button>
                </div>
            </div>
        </div>`;
    const audioControls = `
        <div class="quiz-audio-action-row">
            ${playbackButton}
            <button class="quiz-bar-action-btn" id="start-record-btn" onclick="startRecording()" style="display: flex;">🎤 녹음 시작</button>
            <button class="quiz-bar-action-btn recording-active" id="stop-record-btn" onclick="stopRecording()" style="display:none;">⏹️ 녹음 중지</button>
        </div>`;
    let html = `
        <div class="quiz-container stack-quiz-card${isAutoQuizMode ? ' auto-quiz-active' : ''}">
            <div class="quiz-card-meta-row">
                <div class="quiz-card-counter-group">
                    <div class="quiz-type-badge">${beginnerCourse && studyCatalog[wk]
                        ? escapeCardText(StackUpBeginner.stepLabel(wk)) : qItem.typeBadge + ' ' + wk}</div>
                    <div class="quiz-pagination-counter">${shownIndex + 1} / ${quizPool.length}${dailyReview ? reviewCounter(dailyReview,reviewDone) : ''}</div>
                </div>
                ${dailyReview ? '<button class="quiz-close" type="button" onclick="closeDailyReview()" aria-label="홈으로 돌아가기">×</button>'
                    : `<button class="quiz-close" type="button" onclick="closeQuizCard()" aria-label="${closeLabel}">×</button>`}
            </div>
            <div class="quiz-card-meta-row quiz-tools-row">
                <div class="quiz-status-badge" id="quiz-status-badge"></div>
                <div class="quiz-card-tools">
                    <div class="quiz-script-switch${quizMemoMode ? ' memo-mode' : ''}" role="group" aria-label="카드 보기">
                        <span class="quiz-switch-slider" aria-hidden="true"></span>
                        <button id="quiz-mode-script" type="button" aria-pressed="${!quizMemoMode}" onclick="setQuizMemoMode(false)">스크립트</button>
                        <button id="quiz-mode-memo" type="button" aria-pressed="${quizMemoMode}" onclick="setQuizMemoMode(true)">📝 메모</button>
                    </div>
                    ${!dailyReview ? `<button id="quiz-random-toggle" class="quiz-icon-tool quiz-random-tool" type="button" title="랜덤 셔플" aria-label="랜덤" aria-pressed="${isRandomQuiz}" onclick="toggleRandomQuiz()">
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h3c4 0 7 12 11 12h4m-4-4 4 4-4 4M3 18h3c4 0 7-12 11-12h4m-4-4 4 4-4 4"/></svg>
                    </button>
                    <button class="quiz-icon-tool quiz-auto-tool" type="button" title="자동학습 모드" aria-label="${isAutoQuizMode ? '자동 중지' : '자동 모드'}" aria-pressed="${isAutoQuizMode}" onclick="toggleAutoQuizMode()">
                        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="7" width="16" height="12" rx="3"/><path d="M12 3v4M1 11v4m22-4v4m-15-3h.1m7.9 0h.1M9 16h6"/></svg>
                    </button>` : ''}
                </div>
            </div>
            <div class="quiz-split-card" id="quiz-card-element" data-step="korean" onclick="toggleQuizCardFields()">
                <div class="quiz-card-top-korean-zone">
                    ${whaleMarkup(whaleSource(qItem),'quiz-memo-edit','id="quiz-memo-edit" onclick="event.stopPropagation(); openQuizWhale()"')}
                    <div class="quiz-prompt">${quizPromptMarkup(qItem, memo)}</div>
                </div>
            <div class="quiz-card-bottom-english-zone">
                <div id="quiz-english-fields-box" style="display: none; width:100%;">
                    ${pattern || !qItem.foreign ? `<div class="quiz-answer-tools">
                        ${pattern ? `<span class="beginner-quiz-chapter-title">${escapeCardText(pattern)}</span>` : ''}
                        ${!qItem.foreign ? `<button type="button" class="quiz-basket${jubCount ? ' active' : ''}" aria-label="줍줍 장바구니" aria-haspopup="dialog" onclick="event.stopPropagation(); openQuizJubEditor(this)">🧺 <span>${jubCount}</span></button>` : ''}
                    </div>` : ''}
                    ${dialogue
                        ? `<div class="beginner-quiz-dialogue">${dialogueAnswer}</div>`
                        : `<div class="sentence-eng quiz-card-copy">${englishFullText}</div>${quizIpaMarkup(item, hasAudio)}`}
                    ${chapterTitle && !pattern ? `<p class="beginner-quiz-chapter-title quiz-chapter-caption">${escapeCardText(chapterTitle)}</p>` : ''}
                    ${courseTipMarkup(item, wk)}
                </div>
                <div id="quiz-tap-guide-lbl">💡 터치해서 영어 정답 확인</div>

                <div class="quiz-in-card-nav">
                    <button class="quiz-nav-arrow" aria-label="이전 카드" ${dailyReview && currentQuizIndex === 0 ? 'disabled' : ''} onclick="event.stopPropagation(); navigateQuiz(-1)">◀</button>
                    <button class="quiz-nav-arrow" aria-label="다음 카드" onclick="event.stopPropagation(); navigateQuiz(1)">▶</button>
                </div>
            </div>
        </div>

        <div class="quiz-footer stack-quiz-card">
            ${speedControls}
            ${audioControls}
            <div class="quiz-status-panel" style="width:100%; text-align:center;">
                <h4 style="text-align: left; font-size: 14px; color: var(--gray-text); margin: 0 0 12px 0; font-weight: 700;">🎯 성취도 체크</h4>
                <div class="status-choice-grp" id="status-choice-grp">
                    <button class="status-badge-btn tg${activeRating === '술술' ? '' : ' disabled-gray'}" aria-pressed="${activeRating === '술술'}" ${editable ? '' : 'disabled'} onclick="submitStatusClick('술술', this)">술술</button>
                    <button class="status-badge-btn bb${activeRating === '버벅' ? '' : ' disabled-gray'}" aria-pressed="${activeRating === '버벅'}" ${editable ? '' : 'disabled'} onclick="submitStatusClick('버벅', this)">버벅</button>
                    <button class="status-badge-btn bg${activeRating === '막힘' ? '' : ' disabled-gray'}" aria-pressed="${activeRating === '막힘'}" ${editable ? '' : 'disabled'} onclick="submitStatusClick('막힘', this)">막힘</button>
                </div>
            </div>
        </div>
    </div>`;

    quizCardRenderZone.innerHTML = html;

    updateQuizStatusBadge(document.getElementById('quiz-status-badge'), displayedRating);

    setQuizRecordingSource(savedRecording);



    if (continuousPlayback?.kind !== 'quiz') {
        const currentSrc = decodeURI(player.src);
        if (qItem.audio && qItem.audio.trim() !== "") {
            if (!currentSrc.endsWith(qItem.audio)) {
                player.src = qItem.audio;
                player.load();
            }
        } else if(player.hasAttribute('src')){
            player.removeAttribute('src');
            player.load();
        }
    }


    if (alreadyReviewed && document.getElementById("quiz-card-element")?.dataset.step === "korean") toggleQuizCardFields();
    player.playbackRate = currentSpeed;

    // 💡 카드가 새로 렌더링될 때 자동 모드면 시퀀스 재시작
    syncMicButtons();
    if (isAutoQuizMode && continuousPlayback?.kind !== 'quiz') {
        clearTimeout(autoStepTimer1);
        clearTimeout(autoStepTimer2);
        runAutoQuizSequence();
    }
}




    function toggleQuizCardFields() {
        const card = document.getElementById('quiz-card-element'); if (!card) return;
        const currentStep = card.getAttribute('data-step');
        const engFieldsBox = document.getElementById('quiz-english-fields-box'), guideLbl = document.getElementById('quiz-tap-guide-lbl');
        
        if (currentStep === 'korean') { card.setAttribute('data-step', 'english'); engFieldsBox.style.display = 'block'; guideLbl.style.display = 'none'; } 
        else { card.setAttribute('data-step', 'korean'); engFieldsBox.style.display = 'none'; guideLbl.style.display = 'block'; }
    }

function playQuizSentence(start, end, leadIn = 0.15, onEnded = null) {
    if (activeCapture) return;
    if (isAutoQuizMode && !onEnded) {
        endAutoQuiz();
        renderQuizCard();
        toggleQuizCardFields();
    }
    const sameSegment = !player.paused && end > start && stopTime === end;
    stopAll();
    if (sameSegment) return;

    quizAudioEnded = onEnded;
    const request = ++playbackRequest;
    player.currentTime = Math.max(0, start - leadIn);
    stopTime = end > start ? end : 0;
    if (stopTime) studyAudioFrame = requestAnimationFrame(checkStudyAudioEnd);
    player.play().catch(error => {
        if (request !== playbackRequest || error.name === 'AbortError') return;
        if (onEnded && isAutoQuizMode && (player.error?.code === 4 || error.name === 'NotSupportedError')) {
            const failed = quizPool[currentQuizIndex];
            unavailableQuizAudio.add(failed.audio);
            stopAll();
            autoStepTimer2 = setTimeout(() => {
                if (isAutoQuizMode && quizPool[currentQuizIndex] === failed) navigateQuiz(1,true);
            },quizAutoTiming(failed).speak * 1000);
            return;
        }
        if (onEnded) endAutoQuiz();
        stopAll();
        if (onEnded) renderQuizCard();
        showAppNotice('원어민 음성을 재생하지 못했어요. 음원 파일을 확인해 주세요.');
    });
}

async function finishQuizRound() {
    const completed = quizRoundCards;
    if (savingQuizRound === completed) return;
    savingQuizRound = completed;
    endAutoQuiz();
    try {
        const results = await Promise.all([...pendingQuizRatings.values()].map(entry => entry.finished));
        if (results.includes(false) || completed !== quizRoundCards) return;
        const recorded = quizOrigin?.view !== 'beginner-review' && await recordCompletedQuizRounds(quizPool, completed, quizOrigin);
        if (quizRoundCards === completed) {
            savingQuizRound = null;
            if (recorded && quizOrigin?.mission && missionState.beginnerDates?.[quizOrigin.mission.date]?.[quizOrigin.chapter]) {
                const mission = quizOrigin.mission;
                const next = mission.keys.find(chapter => !missionState.beginnerDates?.[mission.date]?.[chapter]);
                if (next) StackUpBeginnerCourses.openPattern(next, mission);
                else showEntryScreen();
                showAppNotice(ROUND_RECORDED_MESSAGE, {square: true});
                return;
            }
            if (quizOrigin) {
                resetQuizSetup();
            } else {
                switchMainMode('quiz');
                document.getElementById('main-scroll-area').scrollTop = 0;
            }
            showAppNotice(recorded ? ROUND_RECORDED_MESSAGE : '툭탁 연습을 마쳤어요.', { square: recorded });
            if (!beginnerCourse) setTimeout(offerJubHarvestInvite, 2000);
        }
    } catch (error) {
        if (quizRoundCards === completed) {
            showAppNotice('회독 저장에 실패했어요. 다음 버튼을 눌러 다시 시도해 주세요.');
            renderQuizCard();
        }
    } finally {
        if (savingQuizRound === completed) savingQuizRound = null;
    }
}

function closeQuizCard() {
    if (savingQuizRound === quizRoundCards || document.getElementById('status-choice-grp')?.dataset.saving) return;
    const card = quizPool[currentQuizIndex];
    const isLast = isRandomQuiz && quizPool.length > 1
        ? currentRandomStep === shuffledQuizIndices.length - 1
        : currentQuizIndex === quizPool.length - 1;
    if (!beginnerCourse && card && isLast && !dailyReview && quizPool.every(item =>
        item === card || quizRoundCards.has(partRoundKey(item) + '_' + cardKey(item)))) {
        quizRoundCards.add(partRoundKey(card) + '_' + cardKey(card));
        stopAll();
        finishQuizRound();
        return;
    }
    resetQuizSetup();
    offerJubHarvestInvite();
}

const quizRatingDialog = document.getElementById('quiz-rating-dialog');
const quizRatingForm = quizRatingDialog.querySelector('form');
let quizRatingRequest;

quizRatingForm.addEventListener('submit', async event => {
    event.preventDefault();
    const request = quizRatingRequest;
    const rating = event.submitter?.value;
    if (!request || !quizRatingDialog.open || !Object.hasOwn(RATINGS, rating)) return;
    quizRatingRequest = null;
    quizRatingDialog.close();
    const {card, session, round} = request;
    if (dailyReview !== session || quizRoundCards !== round || quizPlayArea.style.display !== 'block' ||
        quizPool[currentQuizIndex] !== card) return;
    const button = [...document.querySelectorAll('#status-choice-grp button')].find(item => item.textContent === rating);
    if (!button || button.disabled) return;
    const advanceWhileSaving = session?.kind !== 'jubReview' && currentQuizIndex < quizPool.length - 1;
    const saving = submitStatusClick(rating, button, advanceWhileSaving);
    const pending = session ? session.pendingRatings?.has(cardKey(card))
        : pendingQuizRatings.has(cardEvaluationKey(card));
    if (pending && (!session || advanceWhileSaving)) {
        navigateQuiz(1);
        return;
    }
    const saved = await saving;
    if (!saved || dailyReview !== session || quizRoundCards !== round || quizPlayArea.style.display !== 'block') return;
    if (session?.kind === 'jubReview') await completeJubReview();
    else if (quizPool[currentQuizIndex] === card) navigateQuiz(1);
});

function requestRatingBeforeNext(card) {
    if (quizRatingDialog.open) return;
    quizRatingRequest = {card, session:dailyReview, round:quizRoundCards};
    quizRatingDialog.showModal();
}

function navigateQuiz(dir, isAuto = false) {
    const qItem = quizPool[currentQuizIndex];
    if (!qItem || activeCapture || savingQuizRound === quizRoundCards || document.getElementById('status-choice-grp')?.dataset.saving) return;
    if (continuousPlayback?.kind === 'quiz') {
        const {active, entries} = continuousPlayback;
        const destination = active + dir;
        if (dir > 0) markContinuousQuizCard(entries[active]);
        if (destination >= entries.length) { void finishQuizRound(); return; }
        if (destination >= 0) sequencePlayer.currentTime = entries[destination].at;
        return;
    }
    if (dailyReview) {
        if (dailyReview.finishing || dailyReview.waitingForRatings) return;
        const done = dailyReview.done || missionReviewRecord(missionState, dailyReview.date)?.done;
        const pending = dailyReview.pendingRatings;
        if (dir > 0 && !done?.[cardKey(qItem)] && !pending?.has(cardKey(qItem))) {
            requestRatingBeforeNext(qItem);
            return;
        }
        let destination = currentQuizIndex + dir;
        if (destination >= quizPool.length) {
            destination = quizPool.findIndex(card => !done?.[cardKey(card)] && !pending?.has(cardKey(card)));
            if (destination < 0 && pending?.size) {
                const session = dailyReview;
                session.waitingForRatings = true;
                const writes=[...pending.entries()];
                void Promise.all(writes.map(([,item])=>item.finished)).then(results=>{
                    session.waitingForRatings=false;
                    if(dailyReview!==session||quizPool[currentQuizIndex]!==qItem)return;
                    const failed=results.indexOf(false);
                    if(failed<0){navigateQuiz(1);return;}
                    const retry=quizPool.findIndex(c=>cardKey(c)===writes[failed][0]);
                    if(retry>=0&&retry!==currentQuizIndex){
                        stopAll();currentQuizIndex=retry;renderQuizCard();
                    }
                });
                return;
            }
            if (destination < 0) {
                if (dailyReview.kind === 'jubReview') {
                    void completeJubReview();
                    return;
                }
                showMissionResult(dailyReview.optional ? '자율 복습을 완료했어요.'
                    : dailyReview.makeup ? '지난 미션의 누적 복습을 완료했어요.'
                    : dailyReview.practiceOnly ? '오늘 누적 복습을 다시 완료했어요.' : '오늘 누적 복습을 완료했어요.');
                return;
            }
        }
        if (destination < 0) return;
        stopAll();
        currentQuizIndex = destination;
        renderQuizCard();
        return;
    }
    const mark = partRoundKey(qItem) + '_' + cardKey(qItem);
    const saving = pendingQuizRatings.get(cardEvaluationKey(qItem));
    if (dir > 0 && !saving && !isAutoQuizMode && !quizRoundCards.has(mark) && !cardStatus(qItem)) {
        requestRatingBeforeNext(qItem);
        return;
    }

    if (dir > 0) quizRoundCards.add(mark);
    stopAll();
    clearTimeout(autoStepTimer1);
    clearTimeout(autoStepTimer2);

    if (isRandomQuiz && quizPool.length > 1) {
        const destination = currentRandomStep + dir;
        if (destination >= shuffledQuizIndices.length) { finishQuizRound(); return; }
        if (destination < 0) { alert("첫 번째 카드입니다."); return; }
        currentRandomStep = destination;
        currentQuizIndex = shuffledQuizIndices[destination];
    } else {
        const destination = currentQuizIndex + dir;
        if (destination >= quizPool.length) { finishQuizRound(); return; }
        currentQuizIndex = destination < 0 ? quizPool.length - 1 : destination;
    }

    renderQuizCard();
}


    function endAutoQuiz() {
        isAutoQuizMode = false;
        quizAudioEnded = null;
        if (continuousPlayback?.kind === 'quiz') stopContinuousPlayback();
        clearTimeout(autoStepTimer1);
        clearTimeout(autoStepTimer2);
    }

    function syncMicButtons() {
        talkSession?.sync?.();
        writingWorkspace?.syncAudio();
        syncProgressRecorder();
        const start = document.getElementById('start-record-btn');
        const stop = document.getElementById('stop-record-btn');
        const play = document.getElementById('play-record-btn');
        if (!start || !stop || !play) return;
        const recording = activeCapture?.recorder?.state === 'recording' && activeCapture.started && !activeCapture.stopping;
        start.style.display = recording ? 'none' : 'flex';
        stop.style.display = recording ? 'flex' : 'none';
        start.textContent = activeCapture ? (activeCapture.stopping ? '녹음 저장 중…' : '마이크 준비 중…') : '🎤 녹음 시작';
        start.disabled = !!activeCapture;
        play.disabled = !!activeCapture || !recordedAudioUrl;
    }

    function startRecording() {
        if (activeCapture) return;
        const card = quizPool[currentQuizIndex];
        if (!card) return;
        const key = cardKey(card);
        const uid = currentUserUid;
        const start = () => {
            if (uid !== currentUserUid || quizPool[currentQuizIndex] !== card || quizPlayArea.style.display !== 'block') return;
            beginCardRecording(key);
        };
        if (sessionRecordCache.has(key)) showAppNotice('재녹음이 완료되면 이전 녹음을 교체해요.');
        start();
    }

    function setQuizRecordingSource(url) {
        recordedAudioUrl = url || null;
        loadCardRecording(document.getElementById('record-player'), recordedAudioUrl);
    }

    function loadCardRecording(recording, url) {
        if (recording.getAttribute('src') === url) return;
        if (url) recording.src = url;
        else recording.removeAttribute('src');
        recording.load();
    }

    function playCardRecording(recording, speed) {
        recording.playbackRate = speed;
        return recording.play();
    }

    function releaseQuizRecordingSource(url) {
        if (url?.startsWith('blob:')) URL.revokeObjectURL(url);
    }

    function readQuizRecordingDataUrl(recording) {
        return new Promise(resolve => {
            const reader = new FileReader();
            reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : null);
            reader.onerror = reader.onabort = () => resolve(null);
            reader.readAsDataURL(recording);
        }).catch(() => null);
    }

    function beginCardRecording(key) {
        return beginCapture({
            regularQuiz: !dailyReview,
            accept: (blob, dataUrl) => {
                const previous = sessionRecordCache.get(key);
                const next = dataUrl || URL.createObjectURL(blob);
                sessionRecordCache.set(key, next);
                const current = quizPool[currentQuizIndex];
                if (current && cardKey(current) === key && quizPlayArea.style.display === 'block') {
                    setQuizRecordingSource(next);
                }
                releaseQuizRecordingSource(previous);
            }
        });
    }

    function isDesktopRecordingDevice() {
        return window.matchMedia('(pointer: fine) and (hover: hover)').matches;
    }

    function prepareQuizMic(audio = true) {
        if (quizMic || !navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) return;
        const mic = {stream: null, pending: null};
        quizMic = mic;
        mic.pending = navigator.mediaDevices.getUserMedia({audio})
            .then(stream => {
                if (quizMic === mic) {
                    mic.stream = stream;
                    return stream;
                }
                stream.getTracks().forEach(track => track.stop());
                return null;
            })
            .catch(() => null)
            .finally(() => { mic.pending = null; });
    }

    function closeQuizMic() {
        const stream = quizMic?.stream;
        quizMic = null;
        if (!stream) return;
        if (activeCapture?.stream === stream) stopRecording();
        else stream.getTracks().forEach(track => track.stop());
    }

    function releaseCapture(capture) {
        if (capture.context) {
            clearInterval(capture.levelTimer);
            capture.reference?.stop();
            capture.micSource?.disconnect();
            capture.voiceMeter?.disconnect();
            capture.micGain?.disconnect();
            capture.mix?.stream.getTracks().forEach(track => track.stop());
            void capture.context.close().catch(() => {});
            capture.context = null;
        }
        clearTimeout(capture.limitTimer);
        const stream = capture.stream;
        capture.stream = null;
        if (stream) stream.getTracks().forEach(track => track.stop());
    }

    function measureRecordingChannel(samples) {
        let energy = 0;
        for (const sample of samples) energy += sample * sample;
        return {samples, energy};
    }

    function encodeRecordingWav(samples, sampleRate) {
        const bytes = new ArrayBuffer(44 + samples.length * 2);
        const view = new DataView(bytes);
        for (const [offset, text] of [[0, 'RIFF'], [8, 'WAVEfmt '], [36, 'data']]) {
            for (let i = 0; i < text.length; i++) view.setUint8(offset + i, text.charCodeAt(i));
        }
        view.setUint32(4, bytes.byteLength - 8, true);
        view.setUint32(16, 16, true);
        view.setUint16(20, 1, true); // PCM
        view.setUint16(22, 1, true); // Mono
        view.setUint32(24, sampleRate, true);
        view.setUint32(28, sampleRate * 2, true);
        view.setUint16(32, 2, true);
        view.setUint16(34, 16, true);
        view.setUint32(40, samples.length * 2, true);
        for (let i = 0; i < samples.length; i++) {
            const sample = Math.max(-1, Math.min(1, samples[i]));
            view.setInt16(44 + i * 2, Math.round(sample * 32767), true);
        }
        return new Blob([bytes], {type: 'audio/wav'});
    }

    async function centerOneSidedRecording(blob, settings) {
        const Decoder = window.OfflineAudioContext || window.webkitOfflineAudioContext;
        if (!Decoder) return blob;
        let timer;
        try {
            // Offline decoding does not open or change a live Bluetooth/audio output route.
            const inputRate = settings.sampleRate;
            const sampleRate = inputRate >= 8000 && inputRate <= 96000 ? inputRate : 48000;
            const decoder = new Decoder(1, 1, sampleRate);
            const bytes = await blob.arrayBuffer();
            const audio = await Promise.race([
                decoder.decodeAudioData(bytes),
                new Promise(resolve => { timer = setTimeout(() => resolve(null), 4000); })
            ]);
            if (!audio?.length || audio.numberOfChannels < 2) return blob;
            const channels = Array.from({length: audio.numberOfChannels}, (_, index) =>
                measureRecordingChannel(audio.getChannelData(index))).sort((a, b) => b.energy - a.energy);
            const [main, other] = channels;
            // Keep balanced stereo and center a clearly one-sided recording at its original level.
            return main.energy > other.energy * 10
                ? encodeRecordingWav(main.samples, audio.sampleRate) : blob;
        } catch {
            return blob;
        } finally {
            clearTimeout(timer);
        }
    }

    // Mobile mission: gently lift quiet mic input; leave the desktop mixer untouched.
    // Only measured speech changes the gain, and changes are smoothed to avoid pumping.
    function monitorMissionVoice(capture) {
        const meter = capture.context.createAnalyser();
        meter.fftSize = 2048;
        capture.micSource.connect(meter);
        capture.voiceMeter = meter;
        const frame = new Float32Array(meter.fftSize);
        const levels = capture.voiceLevels = [];
        capture.levelTimer = setInterval(() => {
            if (capture.stopping) return;
            if (capture.reference) {
                const levels = capture.voiceLevels;
                if (levels.length && capture.referenceMeter) {
                    capture.referenceMeter.getFloatTimeDomainData(frame);
                    const rms = Math.sqrt(measureRecordingChannel(frame).energy / frame.length);
                    if (rms > .02) {
                        const speech = levels.slice().sort((a,b) => a-b)[Math.floor(levels.length * .75)];
                        const target = Math.min(.16, Math.max(.07, speech * capture.micGain.gain.value * 1.15));
                        capture.referenceGain.gain.setTargetAtTime(Math.max(.4, Math.min(1, target/rms)), capture.context.currentTime, .12);
                    }
                }
                return;
            }
            meter.getFloatTimeDomainData(frame);
            const level = Math.sqrt(measureRecordingChannel(frame).energy / frame.length);
            if (level < 0.01) return; // Ignore silence and low noise.
            levels.push(level);
            if (levels.length > 80) levels.shift();
            if (levels.length < 5 || !capture.micGain) return;
            const ordered = levels.slice().sort((a, b) => a - b);
            const speechLevel = ordered[Math.floor(ordered.length * .75)];
            const gain = Math.max(1, Math.min(1.65, .09 / speechLevel));
            capture.micGain.gain.setTargetAtTime(gain, capture.context.currentTime, .25);
        }, 80);
    }

    function missionReferenceGain(levels, buffer, from, duration) {
        if (!levels) return 1;
        const recent = levels.slice().sort((a, b) => a - b);
        const target = recent[Math.floor(recent.length * .75)] || .06;
        const data = buffer.getChannelData(0);
        const start = Math.floor(from * buffer.sampleRate);
        const end = Math.min(data.length, Math.ceil((from + duration) * buffer.sampleRate));
        let energy = 0, count = 0;
        for (let i = start; i < end; i += 8) {
            if (Math.abs(data[i]) < .005) continue;
            energy += data[i] * data[i];
            count++;
        }
        return count ? Math.min(1, target / Math.sqrt(energy / count)) : 1;
    }

    async function playDesktopMissionReference(capture, start, end, leadIn) {
        const request = ++playbackRequest;
        const context = capture.context;
        try {
            if (context.state !== 'running') await context.resume();
            const buffer = await prepareMissionAudio(player.src, context);
            if (request !== playbackRequest || activeCapture !== capture || capture.stopping || context.state === 'closed') return;
            const source = context.createBufferSource();
            source.buffer = buffer;
            source.playbackRate.value = studyPlaybackSpeed;
            source.connect(context.destination);
            const from = Math.max(0, start - leadIn);
            const duration = Math.max(0, Math.min(end - studyEndTrim(start, end), buffer.duration) - from);
            if (!duration) {
                source.disconnect();
                throw new Error('원어민 음원에 지정된 구간이 없어요.');
            }
            const gain = context.createGain();
            gain.gain.value = missionReferenceGain(capture.voiceLevels, buffer, from, duration);
            source.connect(gain);
            gain.connect(capture.mix);
            capture.reference = source;
            source.onended = () => {
                source.disconnect();
                gain.disconnect();
                if (capture.reference !== source) return;
                capture.reference = null;
                mainStudyContainer.querySelectorAll('.playing, .active-play, .chunk.active')
                    .forEach(el => el.classList.remove('playing', 'active-play', 'active'));
            };
            source.start(0, from, duration);
        } catch (error) {
            if (request !== playbackRequest || activeCapture !== capture || capture.stopping) return;
            console.warn('PC 미션 원어민 음성을 녹음에 연결하지 못했어요:', player.src, error);
            stopAll({keepRecording: true});
            void playStudyMediaSegment(start, end, leadIn, true, () => {
                showAppNotice('원어민 음성은 재생 중이에요. 이번 문장은 녹음 파일에서 빠질 수 있어요.');
            });
        }
    }

    let missionAudio;
    function prepareMissionAudio(url, context) {
        if (!url) return Promise.reject(new Error('원어민 음원 주소가 없어요.'));
        if (missionAudio?.url !== url) {
            const entry = {url};
            missionAudio = entry;
            entry.bytes = fetch(url).then(response => {
                if (!response.ok) throw new Error('원어민 음원 다운로드 실패 (HTTP ' + response.status + ')');
                return response.arrayBuffer();
            });
            entry.bytes.catch(() => {
                if (missionAudio === entry) missionAudio = null;
            });
            const Decoder = window.OfflineAudioContext || window.webkitOfflineAudioContext;
            if (Decoder) {
                entry.decoding = entry.bytes.then(data => new Decoder(1, 1, 44100).decodeAudioData(data.slice(0)))
                    .catch(() => null);
            }
        }
        const entry = missionAudio;
        if (!context) return entry.decoding || entry.bytes.catch(() => null);
        return Promise.resolve(entry.decoding).then(buffer => buffer ||
            entry.bytes.then(bytes => context.decodeAudioData(bytes.slice(0)).catch(error => {
                console.warn('미션 원어민 음원 준비 실패:', error);
                throw new Error('원어민 음원 파일을 읽지 못했어요.');
            })));
    }

    async function playMissionClip(capture, start, end, leadIn) {
        const context = capture.context;
        const request = ++playbackRequest;
        let source, gain, meter;
        const reference = {stop() {
            if (source) {
                source.onended = null;
                if (reference.started) source.stop();
                source.disconnect();
            }
            gain?.disconnect();
            meter?.disconnect();
            capture.referenceMeter = capture.referenceGain = null;
            capture.reference = null;
        }};
        capture.reference = reference;
        const isCurrent = () => request === playbackRequest && capture === activeCapture && capture.reference === reference && !capture.stopping;
        const finish = () => {
            if (isCurrent()) stopAll({keepRecording:true});
        };
        try {
            const ready = context.state === 'running' ? undefined : context.resume().catch(() => {
                throw new Error('브라우저 오디오를 시작하지 못했어요.');
            });
            const [buffer] = await Promise.all([prepareMissionAudio(player.src, context), ready]);
            if (!isCurrent()) return;
            const from = Math.max(0, start - leadIn);
            const until = Math.min(buffer.duration, end - studyEndTrim(start, end));
            if (until <= from) throw new Error('지정한 원어민 음성 구간이 비어 있어요.');

            source = context.createBufferSource();
            source.buffer = buffer;
            source.playbackRate.value = studyPlaybackSpeed;
            source.connect(context.destination);
            if (capture.voiceLevels) {
                gain = context.createGain();
                meter = context.createAnalyser();
                meter.fftSize = 2048;
                source.connect(meter);
                source.connect(gain);
                gain.connect(capture.mix);
                capture.referenceMeter = meter;
                capture.referenceGain = gain;
            } else {
                source.connect(capture.mix);
            }
            reference.speed = source.playbackRate;
            source.onended = finish;
            source.start(0, from, until - from);
            reference.started = true;
        } catch (error) {
            if (!isCurrent()) return;
            console.warn('미션 원어민 구간 재생 실패:', error);
            finish();
            showAppNotice((error.message || '원어민 음성을 재생하지 못했어요.') + ' 내 녹음은 계속됩니다.');
        }
    }

    function createAudioRecorder(stream, preferM4a) {
        if (preferM4a && MediaRecorder.isTypeSupported?.('audio/mp4')) {
            try {
                return new MediaRecorder(stream, {mimeType: 'audio/mp4'});
            } catch (error) {
                if (error.name !== 'NotSupportedError') throw error;
            }
        }
        return new MediaRecorder(stream);
    }

    async function waitForMobileInput(capture, track) {
        const context = capture.context;
        if (context.state !== 'running') await context.resume();
        const start = context.currentTime;
        const deadline = performance.now() + 2500;
        while (activeCapture === capture && performance.now() < deadline) {
            if (track.readyState === 'ended') break;
            if (!track.muted && context.currentTime - start >= .15) return;
            await new Promise(resolve => setTimeout(resolve, 25));
        }
        throw new Error('마이크 입력이 준비되지 않았어요. 녹음을 다시 눌러 주세요.');
    }

    async function beginCapture({ accept, answer=false, preferM4a = false, regularQuiz = false, includeSpeakerAudio = false }) {
        if (activeCapture) return;
        stopAll();
        const capture = { answer, uid: currentUserUid, recorder: null, stream: null, started: false, stopping: false };
        activeCapture = capture;
        syncMicButtons();
        const chunks = [];
        const failure = message => {
            releaseCapture(capture);
            if (activeCapture !== capture) return;
            activeCapture = null;
            syncMicButtons();
            if (capture.afterStop) capture.afterStop();
            else alert(message);
        };
        try {
            if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
                throw new Error('마이크를 사용할 수 있는 HTTPS 브라우저에서 열어 주세요.');
            }
            const desktop = isDesktopRecordingDevice();
            const Context = window.AudioContext || window.webkitAudioContext;
            // 원어민 음원을 녹음에 합치는 미션에서만 Web Audio 사용.
            // 툭탁/누적 복습은 iOS에서도 마이크를 MediaRecorder에 직접 연결.
            if (includeSpeakerAudio && Context) {
                capture.context = new Context();
                capture.contextReady = capture.context.resume().then(() => true, () => false);
            }
            const mic = desktop && includeSpeakerAudio ? quizMic : null;
            const readyStream = mic?.pending ? await mic.pending : mic?.stream;
            if (activeCapture !== capture) return;
            capture.stream = readyStream?.getAudioTracks().some(track => track.readyState === 'live' && track.enabled && !track.muted)
                ? readyStream : await navigator.mediaDevices.getUserMedia({audio:true});
            if (activeCapture !== capture) { releaseCapture(capture); return; }
            if (mic && quizMic === mic) {
                if (readyStream && readyStream !== capture.stream) readyStream.getTracks().forEach(track => track.stop());
                quizMic = null;
            }
            const track = capture.stream.getAudioTracks()[0];
            const settings = track?.getSettings?.() || {};
            console.info('Stack Up 녹음 설정', {
                inputDevice: track?.label || '브라우저 미보고',
                inputChannels: settings.channelCount ?? '브라우저 미보고',
                autoGainControl: settings.autoGainControl ?? '브라우저 미보고',
                noiseSuppression: settings.noiseSuppression ?? '브라우저 미보고',
                echoCancellation: settings.echoCancellation ?? '브라우저 미보고'
            });
            let inputStream = capture.stream;
            if (includeSpeakerAudio || capture.context) {
                if (!capture.context || !await capture.contextReady) throw new Error('녹음용 오디오를 열지 못했어요. 다시 시도해 주세요.');
                if (activeCapture !== capture) { releaseCapture(capture); return; }
                capture.mix = capture.context.createMediaStreamDestination();
                capture.micSource = capture.context.createMediaStreamSource(capture.stream);
                if (!desktop && includeSpeakerAudio) {
                    capture.micGain = capture.context.createGain();
                    capture.micSource.connect(capture.micGain);
                    capture.micGain.connect(capture.mix);
                    monitorMissionVoice(capture);
                } else {
                    capture.micSource.connect(capture.mix);
                }
                inputStream = capture.mix.stream;
                if (!desktop) await waitForMobileInput(capture, track);
                if (activeCapture !== capture) { releaseCapture(capture); return; }
            }
            const recorder = createAudioRecorder(inputStream, preferM4a);
            capture.recorder = recorder;
            recorder.onstart = () => {
                if (activeCapture !== capture || capture.stopping) return;
                capture.started = true;
                capture.limitTimer = setTimeout(() => {
                    if (activeCapture === capture && !capture.stopping) stopRecording();
                }, MAX_RECORDING_MS);
                syncMicButtons();
            };
            recorder.ondataavailable = event => { if (event.data?.size) chunks.push(event.data); };
            recorder.onerror = () => failure('녹음 장치에서 오류가 발생했어요.');
            recorder.onstop = async () => {
                releaseCapture(capture);
                if (activeCapture !== capture) return;
                capture.stopping = true;
                syncMicButtons();
                const raw = new Blob(chunks, { type: recorder.mimeType || chunks[0]?.type || '' });
                const recording = raw.size && desktop && !includeSpeakerAudio ? await centerOneSidedRecording(raw, settings) : raw;
                // 직접 녹음한 카드 음성은 모바일 PWA에서도 안정적인 Data URL 우선.
                // 용량이 큰 파일은 메모리 사용을 제한하기 위해 기존 blob URL 유지.
                const dataUrl = recording.size && !includeSpeakerAudio && recording.size <= 8 * 1024 * 1024
                    ? await readQuizRecordingDataUrl(recording) : null;
                if (activeCapture !== capture) return;
                activeCapture = null;
                if (capture.uid !== currentUserUid) return;
                if (recording.size) {
                    accept(recording, dataUrl);
                } else {
                    alert('녹음 데이터가 비어 있어요. 마이크 입력을 확인한 뒤 다시 녹음해 주세요.');
                }
                syncMicButtons();
                capture.afterStop?.();
            };
            recorder.start();
        } catch (error) {
            failure(error.name === 'NotAllowedError' ? '브라우저에서 마이크 사용을 허용해 주세요.' :
                '녹음을 시작하지 못했어요. ' + error.message);
        }
    }

    function stopRecording(afterStop) {
        const capture = activeCapture;
        if (!capture) { afterStop?.(); return; }
        if (afterStop) capture.afterStop = afterStop;
        if (!capture.recorder) {
            activeCapture = null;
            releaseCapture(capture);
            syncMicButtons();
            afterStop?.();
            return;
        }
        if (capture.stopping || capture.recorder.state === 'inactive') return;
        capture.stopping = true;
        clearTimeout(capture.limitTimer);
        syncMicButtons();
        try {
            capture.recorder.stop();
        } catch (error) {
            releaseCapture(capture);
            activeCapture = null;
            syncMicButtons();
            capture.afterStop?.();
        }
    }

    async function playRecording() {
        const recording = document.getElementById('record-player');
        if (!recordedAudioUrl || activeCapture) return;
        if (!recording.paused) { stopAll(); return; }
        stopAll();
        const request = playbackRequest;
        const button = document.getElementById('play-record-btn');
        const label = document.getElementById('record-btn-text');
        try {
            await playCardRecording(recording, player.playbackRate);
            if (request !== playbackRequest || recording.paused || !button.isConnected) return;
            label.textContent = '⏹️ 재생 정지';
            button.style.background = '#a8e6cf';
            recording.onended = () => {
                button.style.background = '';
                label.textContent = beginnerCourse ? '🎧 내 발음 듣기' : '내 녹음 듣기';
            };
        } catch (error) {
            if (request === playbackRequest) alert('녹음을 재생하지 못했어요. 이어폰 연결을 확인하거나 다시 녹음해 주세요.');
        }
    }

    function syncQuizRatingSelection(key, status) {
        const current = quizPool[currentQuizIndex];
        if (dailyReview || quizPlayArea.style.display !== 'block' || !current || cardEvaluationKey(current) !== key) return;
        updateQuizStatusBadge(document.getElementById('quiz-status-badge'), status);
        document.getElementById('status-choice-grp')?.querySelectorAll('.status-badge-btn').forEach(candidate => {
            const selected = candidate.textContent.trim() === status;
            candidate.classList.toggle('disabled-gray', !selected);
            candidate.setAttribute('aria-pressed', String(selected));
        });
    }

    async function submitStatusClick(status, button, advanceWhileSaving = false) {
        const card = quizPool[currentQuizIndex];
        if (!card || dailyReview?.finishing || dailyReview?.waitingForRatings || button.parentElement.dataset.saving) return;
        const group = button.parentElement;
        const key = cardEvaluationKey(card);
        const review = dailyReview;
        if (!review && pendingQuizRatings.has(key)) return;

        const round = quizRoundCards;
        const pending = {status};
        const reviewKey = review && cardKey(card);
        if (review) {
            review.pendingRatings ||= new Map();
            if (review.pendingRatings.has(reviewKey)) return;
            const jub=review.kind==='jubReview',ratedAt=simulatedNow(),uid=currentUserUid;
            if(jub)group.dataset.saving='true';
            const previous = review.ratingQueue || Promise.resolve();
            pending.finished = previous.then(() => {
                if(uid!==currentUserUid)throw Error('로그인 정보가 바뀌었어요.');
                return jub?scoreJubDailyReview(review,card,status):scoreDailyReview(review,card,status,ratedAt);
            })
                .then(() => true, error => {
                    showAppNotice('성취도를 저장하지 못했어요. ' + error.message);
                    return false;
                }).finally(() => {
                    review.pendingRatings.delete(reviewKey);
                    delete group.dataset.saving;
                    if(jub){
                        if(dailyReview===review&&quizPool[currentQuizIndex]===card)renderQuizCard();
                    }else refreshReviewRating(review,reviewKey);
                });
            review.ratingQueue = pending.finished;
            review.pendingRatings.set(reviewKey, pending);
            if(!jub)refreshReviewRating(review,reviewKey);
            return pending.finished;
        } else {
            pending.finished = new Promise(resolve => { pending.resolve = resolve; });
            pendingQuizRatings.set(key, pending);
            syncQuizRatingSelection(key, status);
        }

        try {
            await saveSentenceStatusToCloud(card, status);
            pending.resolve(true);
            return true;
        } catch (error) {
            pending.resolve?.(false);
            round.delete(partRoundKey(card) + '_' + cardKey(card));
            if (pendingQuizRatings.get(key) === pending) syncQuizRatingSelection(key, cardStatus(card));
            alert('성취도를 저장하지 못했어요. ' + error.message);
        } finally {
            if (pendingQuizRatings.get(key) === pending) pendingQuizRatings.delete(key);
        }
    }

    function scrollToActive(el, topOffset = 0.25) {
        if (!el) return;
        const container = document.getElementById('main-scroll-area');
        const top = el.getBoundingClientRect().top - container.getBoundingClientRect().top +
            container.scrollTop - container.clientHeight * topOffset;
        container.scrollTo({ top, behavior: 'smooth' });
    }

    mainStudyContainer.addEventListener('click', event => {
        const recordingMission = document.body.classList.contains('mission-study');
        if (isQuizMode || (activeCapture && !recordingMission)) return;
        const chapter = event.target.closest('[data-study-chapter]')?.dataset.studyChapter;
        const sectionPart = event.target.closest('[data-mission-part]')?.dataset.missionPart;
        const switchAudio = () => {
            if (chapter) setStudyAudio(studyCatalog[chapter][sectionPart || studySession.mission.part].audio);
        };
        const contextButton = event.target.closest('[data-study-memo-index]');
        if (contextButton) {
            if (activeCapture) return;
            return openWhale(studyWhaleSource(contextButton));
        }
        const ipaButton = event.target.closest('.study-ipa-play');
        if (!ipaButton && event.target.closest('button, a, input, textarea, select, label')) return;

        const row = event.target.closest('.card[data-start], .chat-row[data-start]');
        const chunk = event.target.closest('.chunk');
        const chunkStart = Number(chunk?.dataset.s);
        const chunkEnd = Number(chunk?.dataset.e);

        const playbackOptions = {keepRecording: recordingMission};
        if (row && chunkEnd > chunkStart) {
            if (isAutoPlaying) showAppNotice('듣기모드 OFF', { square: true });
            stopAll(playbackOptions);
            switchAudio();
            chunk.classList.add('active');
            playPart(chunkStart, chunkEnd, undefined, playbackOptions);
            return;
        }

        const speakerRange = ipaButton?.hasAttribute('data-speaker-start');
        const start = Number(speakerRange ? ipaButton.dataset.speakerStart : row?.dataset.start);
        const end = Number(speakerRange ? ipaButton.dataset.speakerEnd : row?.dataset.end);
        const speaker = event.target.closest('.beginner-study-dialogue .beginner-dialogue-row');
        const playTarget = event.target.closest('.play-btn, .badge');
        if ((ipaButton || (playTarget && !speaker)) && end > start) {
            const shouldStop = !isAutoPlaying && (speakerRange
                ? ipaButton.classList.contains('active-play') : row.classList.contains('playing'));
            if (isAutoPlaying) showAppNotice('듣기모드 OFF', { square: true });
            stopAll(playbackOptions);
            if (!shouldStop) {
                switchAudio();
                row.classList.add('playing', 'active-play');
                if (speakerRange) ipaButton.classList.add('active-play');
                scrollToActive(row);
                if (speakerRange && !recordingMission) void playStudyMediaSegment(start, end, 0, false, undefined, false);
                else playPart(start, end, undefined, playbackOptions);
            }
            return;
        }

        const card = speaker || event.target.closest('.card');
        if (!card || (!speaker && card.querySelector('.beginner-study-dialogue'))) return;
        const hidden = document.body.classList.contains('hide-details');
        card.classList.toggle(hidden ? 'details-on' : 'details-off');
        card.classList.remove(hidden ? 'details-off' : 'details-on');
    });

    function studyAudioRows() {
        return [...mainStudyContainer.querySelectorAll('.card[data-start], .chat-row[data-start]')]
            .filter(row => Number(row.dataset.end) > Number(row.dataset.start));
    }

    function updateStudyToolbar(chapter, part, hasAudio) {
        const tuktak = document.getElementById('study-tuktak-button');
        const recordingMission = document.body.classList.contains('mission-study');
        tuktak.disabled = recordingMission || !chapter || !part || !makeChapterCards(chapter, [part]).length;
        statusIcon.disabled = recordingMission || !hasAudio || !studyAudioRows().length;
    }

    function openStudyPartQuiz() {
        if (activeCapture || isQuizMode || document.body.classList.contains('mission-study') ||
            !lastStudyChapter || !lastStudyType || document.getElementById('study-tuktak-button').disabled) return;

        const scrollTop = document.getElementById('main-scroll-area').scrollTop;
        const trackerOrigin = trackerStudyOrigin;
        switchMainMode('quiz', false, undefined, 'practice');
        quizOrigin = { view: 'study', scrollTop, trackerOrigin };
        startQuizPool(null, { chapters: [lastStudyChapter], types: [lastStudyType], includeStudied: true });
    }

    function syncStudySpeedButtons() {
        document.querySelectorAll('[data-study-speed]').forEach(button => {
            const selected = Number(button.dataset.studySpeed) === studyPlaybackSpeed;
            button.classList.toggle('active', selected);
            button.setAttribute('aria-pressed', selected);
        });
    }

    function setStudySpeed(speed) {
        studyPlaybackSpeed = speed;
        if (continuousPlayback?.kind === 'study') {
            continuousPlayback.speed = speed;
            sequencePlayer.playbackRate = speed;
        }
        player.playbackRate = speed;
        localStorage.setItem(coursePreference('stackup_v2_study_speed'), speed);
        const referenceSpeed = activeCapture?.reference?.speed;
        if (referenceSpeed) referenceSpeed.value = speed;
        if (studySegment && stopTime && !studyListeningRange) {
            stopTime = studySegment.end - studyEndTrim(studySegment.start, studySegment.end);
        }
        syncStudySpeedButtons();
    }

    function toggleAutoPlayAll() {
        if (isAutoPlaying) { stopAll(); return; }
        if (statusIcon.disabled || activeCapture || isQuizMode || document.body.classList.contains('mission-study')) return;

        const dialog = document.getElementById('study-listen-dialog');
        const settings = dialog.querySelector('form').elements;
        settings.mode.value = isShadowing ? 'shadow' : 'listen';
        settings.repeat.value = String(studyRepeatLimit);
        settings.speed.value = studyPlaybackSpeed.toFixed(1);
        const form = dialog.querySelector('form');
        const prepare = () => prepareContinuousAudio(form, settings.mode.value === 'listen' ? [player.getAttribute('src')] : []);
        form.onchange = event => { if (event.target.name === 'mode') prepare(); };
        dialog.showModal();
        prepare();
    }

    function startConfiguredStudyPlayback(event) {
        event.preventDefault();
        if (activeCapture || isQuizMode || statusIcon.disabled || document.body.classList.contains('mission-study')) return;
        const rows = studyAudioRows();
        if (!rows.length) return;
        const form = event.currentTarget;
        const settings = new FormData(form);
        const buffers = audioPreparation?.form === form ? audioPreparation.buffers : null;
        isShadowing = settings.get('mode') === 'shadow';
        studyRepeatLimit = Number(settings.get('repeat'));
        setStudySpeed(Number(settings.get('speed')));
        localStorage.setItem(coursePreference('stackup_v2_shadowing'), isShadowing);
        localStorage.setItem(coursePreference('stackup_v2_repeat'), studyRepeatLimit);
        event.currentTarget.closest('dialog').close();

        stopAll();
        isAutoPlaying = true;
        statusIcon.textContent = '⏹️';
        statusIcon.setAttribute('aria-label', '전체듣기 중지');
        statusIcon.title = '전체듣기 중지';
        studyPlaybackRows = rows;
        if (!isShadowing) {
            studyPlaybackRows.sort((a, b) => Number(a.dataset.start) - Number(b.dataset.start));
            if (buffers && startContinuousStudy(buffers)) return;
            studyListeningRange = {
                end: Math.max(...studyPlaybackRows.map(row => Number(row.dataset.end))),
                bySentence: lastStudyType === 'useful_mystory' || lastStudyType === 'useful_realconvo'
            };
        }
        playStudySentence(0);
    }

    function startContinuousStudy(buffers) {
        const track = makeContinuousTrack(buffers);
        const path = player.getAttribute('src');
        const rows = studyPlaybackRows;
        const first = Number(rows[0].dataset.start);
        const last = Math.max(...rows.map(row => Number(row.dataset.end)));
        const bySentence = lastStudyType === 'useful_mystory' || lastStudyType === 'useful_realconvo';
        const entries = [];
        try {
            for (let pass = 0; pass < studyRepeatLimit; pass++) {
                if (!bySentence) {
                    const offset = track.position;
                    const start = Math.max(0, first - 0.17 * studyPlaybackSpeed);
                    for (const [index, row] of rows.entries()) {
                        entries.push({at:offset + (index ? Number(row.dataset.start) - start : 0), index});
                    }
                    track.audio(path, start, last);
                } else {
                    for (const [index, row] of rows.entries()) {
                        const start = Number(row.dataset.start);
                        const end = Number(row.dataset.end);
                        entries.push({at: track.position, index});
                        track.audio(path, Math.max(0, start - 1), end - Math.min(0.5, (end - start) / 4));
                        if (index + 1 < rows.length || pass + 1 < studyRepeatLimit) track.silence(studyPlaybackSpeed);
                    }
                }
            }
            startContinuousPlayback('study', track.blob(), entries, studyPlaybackSpeed);
            highlightStudySentence(0);
            return true;
        } catch {
            showAppNotice('일반 리스닝으로 재생해요. 화면을 끄면 멈출 수 있어요.');
            return false;
        }
    }

    function syncStudySentenceNav() {
        studySentenceNav.hidden = !isAutoPlaying || studyPlaybackRows.length < 2;
        previousStudySentence.setAttribute('aria-disabled', String(studyPlaybackIndex <= 0));
        nextStudySentence.setAttribute('aria-disabled', String(studyPlaybackIndex >= studyPlaybackRows.length - 1));
    }

    function highlightStudySentence(index) {
        if (index === studyPlaybackIndex) return;
        studyPlaybackRows[studyPlaybackIndex]?.classList.remove('active-play', 'playing');
        studyPlaybackIndex = index;
        const row = studyPlaybackRows[index];
        row.classList.add('active-play', 'playing');
        syncStudySentenceNav();
        scrollToActive(row, 0.08);
    }

    function playStudySentence(index, leadIn) {
        const row = studyPlaybackRows[index];
        const start = Number(row.dataset.start);
        highlightStudySentence(index);
        if (studyListeningRange?.bySentence) {
            const end = Number(row.dataset.end);
            const trim = Math.min(0.5, (end - start) / 4);
            playPart(start, end - trim, 1);
            return;
        }
        if (studyListeningRange) studyListeningRange.holdHighlightUntil = leadIn > 0 ? start : 0;
        playPart(start, studyListeningRange?.end ?? Number(row.dataset.end), leadIn);
    }

    function moveStudySentence(offset) {
        const index = studyPlaybackIndex + offset;
        if (!isAutoPlaying || studyPlaybackIndex < 0 || index < 0 || index >= studyPlaybackRows.length) return;
        if (continuousPlayback?.kind === 'study') {
            const {entries,active} = continuousPlayback;
            const passStart = active - entries[active].index;
            sequencePlayer.currentTime = entries[passStart + index].at;
            return;
        }
        if (studyListeningRange) {
            playStudySentence(index, 0.5);
            return;
        }
        currentRepeat = 0;
        playStudySentence(index);
    }

    function finishListeningPassIfNeeded() {
        const ended = player.ended && player.currentTime >= player.duration - 0.05;
        if (player.seeking || (player.currentTime < studyListeningRange.end && !ended)) return false;

        currentRepeat++;
        if (currentRepeat < studyRepeatLimit) playStudySentence(0);
        else stopAll();
        return true;
    }

    function finishUsefulListeningSentence() {
        const ended = player.ended && player.currentTime >= player.duration - 0.05;
        if (stopTime <= 0 || (player.currentTime < stopTime && !ended)) return;
        player.pause();
        stopTime = 0;
        const next = studyPlaybackIndex + 1;
        if (next === studyPlaybackRows.length && ++currentRepeat >= studyRepeatLimit) {
            stopAll();
            return;
        }
        window.shadowTimer = setTimeout(() => playStudySentence(next % studyPlaybackRows.length), 1000);
    }

    function checkStudyAudioEnd() {
        studyAudioFrame = 0;
        if (stopTime > 0 && (player.currentTime >= stopTime || player.ended)) finishAudioSegment();
        if (!studyAudioFrame && stopTime > 0) studyAudioFrame = requestAnimationFrame(checkStudyAudioEnd);
    }

    function studyEndTrim(start, end) {
        return Math.min(0.32 * studyPlaybackSpeed, (end - start) / 4);
    }

    function playPart(start, end, leadIn = 0.17 * studyPlaybackSpeed, {keepRecording = false} = {}) {
        if (activeCapture && studySession?.mission && !keepRecording) return;
        clearTimeout(window.shadowTimer);
        if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) { stopAll({keepRecording}); return; }

        if (keepRecording && activeCapture) {
            if (activeCapture.mix && activeCapture.started && !activeCapture.stopping) {
                if (isDesktopRecordingDevice()) void playDesktopMissionReference(activeCapture, start, end, leadIn);
                else void playMissionClip(activeCapture, start, end, leadIn);
                return;
            }
            if (!activeCapture.started || !isDesktopRecordingDevice()) return;
        }
        void playStudyMediaSegment(start, end, leadIn, keepRecording);
    }

    function playStudyMediaSegment(start, end, leadIn, keepRecording, onPlaying, trimEnd = true) {
        player.playbackRate = studyPlaybackSpeed;
        // Keep most of short chunks even when the speed-based trim exceeds their length.
        studySegment = { start, end };
        const endTrim = !trimEnd || studyListeningRange ? 0 : studyEndTrim(start, end);
        stopTime = end - endTrim;
        player.currentTime = Math.max(0, start - leadIn);
        cancelAnimationFrame(studyAudioFrame);
        studyAudioFrame = requestAnimationFrame(checkStudyAudioEnd);
        const request = ++playbackRequest;
        // 실제 플레이 버튼 이벤트 안에서 play()를 먼저 호출해 iOS 사용자 제스처를 유지한다.
        // 첫 버퍼 해독이 느려도 원어민 음성은 바로 들리도록 한다.
        return player.play().then(() => {
            if (request === playbackRequest) onPlaying?.();
        }).catch(error => {
            if (request !== playbackRequest || error.name === 'AbortError') return;
            console.warn('Stack Up 원어민 플레이어 재생 실패:', error);
            stopAll({keepRecording});
            showAppNotice(player.error?.code === 4 ? '원어민 음원 파일을 찾지 못했거나 이 형식을 재생할 수 없어요.' : '원어민 음성을 재생하지 못했어요. 다시 눌러 주세요.');
        });
    }

    function stopAll({keepRecording = false} = {}) {
        if (continuousPlayback?.kind === 'quiz') endAutoQuiz();
        else stopContinuousPlayback();
        quizAudioEnded = null;
        if (activeCapture?.reference) {
            activeCapture.reference.stop();
            activeCapture.reference = null;
        }
        player.onloadedmetadata = null;
        player.loop = false;
        player.pause(); isAutoPlaying = false; stopTime = 0; clearTimeout(window.shadowTimer);
        currentRepeat = 0;
        studyListeningRange = null;
        studyPlaybackRows = [];
        studyPlaybackIndex = -1;
        syncStudySentenceNav();
        studySegment = null;
        cancelAnimationFrame(studyAudioFrame);
        studyAudioFrame = 0;
        statusIcon.textContent = '🎧';
        statusIcon.setAttribute('aria-label', '전체듣기 모드 설정');
        statusIcon.title = '전체듣기 모드 설정';
        
        // 💡 1. 내 녹음 플레이어 완벽 정지 및 초기화
        const recordPlayer = document.getElementById('record-player');
        if (recordPlayer) {
            recordPlayer.pause();
            recordPlayer.currentTime = 0;
        }


        playbackRequest++;
        if (activeCapture && !keepRecording) stopRecording();

        // 💡 3. 토글되었던 버튼 텍스트와 색상 원래대로 복구
        
        const playBtnText = document.getElementById('record-btn-text');
        const playBtn = document.getElementById('play-record-btn');
        if (playBtnText) playBtnText.innerText = beginnerCourse ? '🎧 내 발음 듣기' : '내 녹음 듣기';
        if (playBtn) playBtn.style.background = '';
        
        (dailyReview&&quizPlayArea.style.display==='block'?quizCardRenderZone:document).querySelectorAll('.playing, .active-play, .chunk.active').forEach(el => el.classList.remove('playing', 'active-play', 'active'));
    }



    function finishAudioSegment() {
        if (player.seeking) return;
        if (studyListeningRange?.bySentence) {
            finishUsefulListeningSentence();
            return;
        }
        if (studyListeningRange) {
            if (!finishListeningPassIfNeeded() && player.currentTime >= studyListeningRange.holdHighlightUntil) {
                const index = studyPlaybackRows.findLastIndex(row => Number(row.dataset.start) <= player.currentTime);
                if (index >= 0) highlightStudySentence(index);
            }
            return;
        }

        if (stopTime > 0 && (player.currentTime >= stopTime || player.ended)) {
            player.pause(); stopTime = 0;
            
            // 💡 오디오가 끝나면 버튼 글씨 복구

            if (isQuizMode) {
                const completed = quizAudioEnded;
                quizAudioEnded = null;
                completed?.();
                return;
            }
            const active = studyPlaybackRows[studyPlaybackIndex];
            if (isAutoPlaying && active) handleRepeatProcess(active);
            else mainStudyContainer.querySelectorAll('.playing, .chunk.active, .study-ipa-play.active-play')
                .forEach(el => el.classList.remove('playing', 'active', 'active-play'));
        }
    }
    player.addEventListener('timeupdate', finishAudioSegment);
    player.addEventListener('ended', finishAudioSegment);

    function handleRepeatProcess(el) {
        const start = Number(el.dataset.start);
        const end = Number(el.dataset.end);
        const duration = (end - start) / studyPlaybackSpeed;
        const pauseTime = isShadowing ? (duration + 1.5) * 1000 : 800;
        currentRepeat++;
        if (currentRepeat < studyRepeatLimit) {
            window.shadowTimer = setTimeout(() => playPart(start, end), pauseTime);
        } else {
            currentRepeat = 0;
            window.shadowTimer = setTimeout(() => {
                const index = studyPlaybackIndex + 1;
                if (studyPlaybackRows[index]) playStudySentence(index);
                else stopAll();
            }, pauseTime);
        }
    }

    function setSpeed(s, btn) {
        if (continuousPlayback?.kind === 'quiz') {
            showAppNotice('자동모드를 멈추고 배속을 바꿔 주세요.');
            return;
        }
        player.playbackRate = s;
        document.getElementById('record-player').playbackRate = s;
        document.querySelectorAll('#quiz-play-area .btn-grp .btn').forEach(b => { if(b.innerText.includes('x')) b.classList.remove('active'); });
        if(btn) {
            btn.classList.add('active');
        } else {
            // 버튼 없이 함수만 실행됐을 때 해당 배속 버튼에 불 켜주기
            document.querySelectorAll('#quiz-play-area .btn-grp .btn').forEach(b => {
                const label = 'x' + (Number.isInteger(s) ? s + '.0' : s);
                if (b.innerText === label) b.classList.add('active');
            });
        }
        // 💡 배속 설정 폰에 저장!
        localStorage.setItem(coursePreference('stackup_v2_speed'), s);
    }


    window.onload = () => {
        const savedId = localStorage.getItem('stackup_v2_saved_id');
        if (savedId) {
            document.getElementById('user-id').value = savedId;
            document.getElementById('remember-id').checked = true;
        }

        if (!beginnerCourse) buildStudyNavigation();
    };

    function lastBeginnerStudyKey() {
        return localStorage.getItem(coursePreference('stackup_v2_last_study_ch')) || lastStudyChapter;
    }

    function lastBeginnerStudyCourse() {
        return lastBeginnerStudyKey()?.startsWith('g') ? 'gabriel' : 'english';
    }

    function selectBeginnerStudyCourse(course) {
        document.querySelectorAll('#beginner-study-course button').forEach(button => {
            button.setAttribute('aria-pressed', String(button.dataset.course === course));
        });
        document.querySelectorAll('#nav-list .beginner-study-section').forEach(section => {
            section.hidden = section.dataset.course !== course;
        });

        const remembered = localStorage.getItem(coursePreference('stackup_v2_last_study_ch_' + course));
        const key = lastBeginnerStudyCourse() === course ? lastBeginnerStudyKey() : remembered;
        const row = key && document.getElementById('group-' + key);
        const section = row?.closest('.beginner-study-section');
        if (section?.dataset.course !== course || row.querySelector('button')?.disabled) return;
        section.open = true;
        if (sidebar.classList.contains('open')) row.scrollIntoView({block: 'nearest'});
    }

    function buildBeginnerStudyNavigation(navList) {
        const sections = ['english', 'gabriel'].flatMap(course =>
            StackUpBeginnerCourses.quizAreas(course).map(area => {
                const section = element('details', 'beginner-study-section');
                section.dataset.course = course;
                const label = course === 'english' ? area.label.toUpperCase() : area.label + ' · ' + area.title;
                section.append(element('summary', '', label));
                if (!area.units.length) {
                    section.append(element('p', 'beginner-study-empty', '자료 준비 중'));
                    return section;
                }
                const list = element('ul', 'beginner-study-unit-list');
                for (const unit of area.units) {
                    const row = element('li');
                    row.id = 'group-' + unit.key;
                    const item = missionButton('', 'sub-item beginner-study-unit', event => {
                        closeStudySidebar();
                        loadContent(unit.key, 'mystory', event.currentTarget);
                    });
                    item.dataset.part = 'mystory';
                    item.disabled = !Object.hasOwn(studyCatalog, unit.key);
                    item.append(element('strong', 'beginner-study-unit-number', unit.label.replace(/^Chapter /i, 'CH')),
                        element('span', 'beginner-study-unit-title', unit.title || '자료 준비 중'));
                    row.append(item);
                    list.append(row);
                }
                section.append(list);
                return section;
            }));
        navList.replaceChildren(...sections);
        document.getElementById('beginner-study-course').hidden = false;
        selectBeginnerStudyCourse(lastBeginnerStudyCourse());
    }

    function buildStudyNavigation() {
        const menuItems = [
            "01 Work", "02 Introducing", "03 Personality", "04 How was your day", 
            "05 Catching up", "06 Directions", "07 Dating", "08 Health", 
            "09 Favorite Food", "10 Travel", "11 Boot camp", "12 Beautiful Memories"
        ];
        
        const navList = document.getElementById('nav-list');
        const quizGrid = document.getElementById('quiz-chapter-grid');

        if (beginnerCourse) {
            buildBeginnerStudyNavigation(navList);
            loadSavedQuizSetup();
            return;
        }

        if (navList && quizGrid) {
            navList.replaceChildren();
            quizGrid.replaceChildren();
            if (!Object.keys(studyCatalog).length) {
                mainStudyContainer.textContent = '학습 데이터를 불러오지 못했어요. data.js를 확인해 주세요.';
            }
            Object.keys(studyCatalog).sort().filter(wk => /^\d{2}$/.test(wk)).forEach(wk => {
                const name = menuItems[Number(wk) - 1] || 'Chapter ' + wk;

                const subMenuHtml = `
                    <div class="sub-item" data-part="mystory" onclick="loadContent('${wk}', 'mystory', this)">1. My Story</div>
                    <div class="sub-item" data-part="useful_mystory" onclick="loadContent('${wk}', 'useful_mystory', this)">1-1. Useful (MS)</div>
                    <div class="sub-item" data-part="live_mystory" onclick="loadContent('${wk}', 'live_mystory', this)">1-2. Live (MS)</div>
                    <div class="sub-item" data-part="grammar" onclick="loadContent('${wk}', 'grammar', this)">2. Grammar Focus</div>
                    <div class="sub-item" data-part="realconvo" onclick="loadContent('${wk}', 'realconvo', this)">3. Real Conversations</div>
                    <div class="sub-item" data-part="useful_realconvo" onclick="loadContent('${wk}', 'useful_realconvo', this)">3-1. Useful (RC)</div>
                    <div class="sub-item" data-part="live_realconvo" onclick="loadContent('${wk}', 'live_realconvo', this)">3-2. Live (RC)</div>
                `;

                navList.insertAdjacentHTML('beforeend', `
                    <div class="menu-group" id="group-${wk}">
                        <div class="menu-item" onclick="toggleAccordion('${wk}')">
                            <span class="arrow">▶</span> ${name}
                        </div>
                        <div class="sub-menu">
                            ${subMenuHtml}
                        </div>
                    </div>
                `);
                
                const button = missionButton('Ch ' + wk, 'chapter-chk-btn', event => toggleQuizChapter(wk, event.currentTarget));
                button.dataset.chapterKey = wk;
                quizGrid.append(button);
            });
        }
        loadSavedQuizSetup();
    }


    // 💡 화면 빈 공간 클릭 시 왼쪽 네비게이션 닫기 기능 (모바일/좁은 화면 전용)
    document.addEventListener('click', function(event) {
        const sidebarEl = document.getElementById('sidebar');
        
        const isMenuBtn = event.target.closest('.mobile-menu-btn') || 
                          (event.target.closest('.btn') && event.target.closest('.btn').getAttribute('onclick') === 'toggleSidebar()');
        
        if (window.innerWidth <= 1024 && sidebarEl.classList.contains('open')) {
            // 💡 사이드바 영역 '바깥쪽(!contains)'을 클릭했을 때만 닫히도록 수정!
            if (!sidebarEl.contains(event.target) && !isMenuBtn) {
                closeStudySidebar();
            }
        }
    });


// 💡 퀴즈 세팅(파트 및 챕터) 마지막 저장값 불러오기 엔진
    function loadSavedQuizSetup() {
        // --- 1. 회색 컨트롤 바 5종 토글 마지막 세팅 불러오기 ---
        const savedLang = localStorage.getItem(coursePreference('stackup_v2_lang_ko'));
        if (savedLang !== null) {
            if (savedLang === 'true') {
                document.body.classList.add('lang-ko');
                document.getElementById('btn-lang-toggle').classList.add('active');
            } else {
                document.body.classList.remove('lang-ko');
                document.getElementById('btn-lang-toggle').classList.remove('active');
            }
        }

        const savedDetail = localStorage.getItem(coursePreference('stackup_v2_hide_details'));
        if (savedDetail !== null) {
            if (savedDetail === 'true') {
                document.body.classList.add('hide-details');
                document.getElementById('btn-detail-toggle').classList.remove('active');
            } else {
                document.body.classList.remove('hide-details');
                document.getElementById('btn-detail-toggle').classList.add('active');
            }
        }

        const savedSpeed = localStorage.getItem(coursePreference('stackup_v2_speed'));
        if (savedSpeed !== null) {
            setSpeed(parseFloat(savedSpeed));
        }

        // --- 2. 챕터 및 파트 세팅 불러오기 ---
        const savedTypes = localStorage.getItem(coursePreference('stackup_v2_saved_types'));
        const savedChapters = localStorage.getItem(coursePreference('stackup_v2_saved_chapters'));
        
        if (savedTypes) activeQuizTypes = JSON.parse(savedTypes);
        const previousChapters = savedChapters ? JSON.parse(savedChapters) : null;
        if (previousChapters) activeQuizChapters = previousChapters;
        if (beginnerCourse) {
            activeQuizChapters = activeQuizChapters.filter(key => Object.hasOwn(studyCatalog, key));
            if (!previousChapters || (!activeQuizChapters.length && previousChapters.length)) {
                activeQuizChapters = Object.keys(studyCatalog);
            }
        }
        
        syncTypeButtons(); // 파트 버튼 UI 동기화
        
        syncQuizChapterChoices();
    }




// ==========================================
// 🔝 탑 버튼 전용 스크롤 감지 로직 (하단 노출 제어)
// ==========================================
window.addEventListener('DOMContentLoaded', function() {
    const mainScrollArea = document.getElementById('main-scroll-area');
    const topBtn = document.getElementById('scrollTopBtn');
    const entryScreen = document.getElementById('entry-screen');
    const mypageArea = document.getElementById('mypage-area');

    if (mainScrollArea && topBtn) {
        mainScrollArea.addEventListener('scroll', function() {
            // 엔트리 화면이나 마이페이지 화면일 때는 탑 버튼 작동 금지!
            if ((entryScreen && entryScreen.style.display !== 'none') || 
                (mypageArea && mypageArea.style.display !== 'none')) {
                topBtn.style.display = 'none';
                return;
            }
            
            // 실제 학습 화면에서 200px 이상 내려갔을 때만 우측 하단에 노출
            if (mainScrollArea.scrollTop > 200) {
                topBtn.style.display = 'flex';
            } else {
                topBtn.style.display = 'none';
            }
        });

        topBtn.addEventListener('click', function() {
            mainScrollArea.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
});
