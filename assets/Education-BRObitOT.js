import{n as e,s as t,t as n}from"./jsx-runtime-B_R34ikJ.js";import{A as r,C as i,D as a,E as o,I as s,M as c,N as l,O as u,P as d,R as f,S as p,T as m,_ as h,b as g,c as _,d as v,f as y,g as b,h as x,j as S,k as ee,l as C,m as te,p as w,u as T,v as E,w as D,x as O,y as ne}from"./index-DfUxnVDq.js";var k=t(e(),1);function A(e){let t=l(()=>b(e)),{isStatic:n}=(0,k.useContext)(f);if(n){let[,n]=(0,k.useState)(e);(0,k.useEffect)(()=>t.on(`change`,n),[])}return t}var re=e=>e&&typeof e==`object`&&e.mix,ie=e=>re(e)?e.mix:void 0;function j(...e){let t=!Array.isArray(e[0]),n=t?0:-1,r=e[0+n],i=e[1+n],a=e[2+n],o=e[3+n],s=D(i,a,{mixer:ie(a[0]),...o});return t?s(r):s}function M(e,t){let n=A(t()),r=()=>n.set(t());return r(),s(()=>{let t=()=>c.update(r,!1,!0),n=e.map(e=>e.on(`change`,t));return()=>{n.forEach(e=>e()),S(r)}}),n}function N(e){x.current=[],e();let t=M(x.current,e);return x.current=void 0,t}function P(e,t,n,r){if(typeof e==`function`)return N(e);let i=typeof t==`function`?t:j(t,n,r);return Array.isArray(e)?F(e,i):F([e],([e])=>i(e))}function F(e,t){let n=l(()=>[]);return M(e,()=>{n.length=0;let r=e.length;for(let t=0;t<r;t++)n[t]=e[t].get();return t(n)})}function I(e,t,n){if(typeof e==`string`){let i=document;t&&(r(!!t.current,`Scope provided, but no element detected.`),i=t.current),n?(n[e]??(n[e]=i.querySelectorAll(e)),e=n[e]):e=i.querySelectorAll(e)}else e instanceof Element&&(e=[e]);return Array.from(e||[])}function L(e,t){let n,r=()=>{let{currentTime:r}=t,i=(r===null?0:r.value)/100;n!==i&&e(i),n=i};return c.update(r,!0),()=>S(r)}var R=E(()=>window.ScrollTimeline!==void 0),z=class{constructor(e){this.animations=e.filter(Boolean)}then(e,t){return Promise.all(this.animations).then(e).catch(t)}getAll(e){return this.animations[0][e]}setAll(e,t){for(let n=0;n<this.animations.length;n++)this.animations[n][e]=t}attachTimeline(e){let t=this.animations.map(t=>{if(R()&&t.attachTimeline)t.attachTimeline(e);else return t.pause(),L(e=>{t.time=t.duration*e},e)});return()=>{t.forEach((e,t)=>{e&&e(),this.animations[t].stop()})}}get time(){return this.getAll(`time`)}set time(e){this.setAll(`time`,e)}get speed(){return this.getAll(`speed`)}set speed(e){this.setAll(`speed`,e)}get duration(){let e=0;for(let t=0;t<this.animations.length;t++)e=Math.max(e,this.animations[t].duration);return e}runAll(e){this.animations.forEach(t=>t[e]())}play(){this.runAll(`play`)}pause(){this.runAll(`pause`)}stop(){this.runAll(`stop`)}cancel(){this.runAll(`cancel`)}complete(){this.runAll(`complete`)}};function B(e){return typeof e==`object`&&!Array.isArray(e)}function V(e){let t={presenceContext:null,props:{},visualState:{renderState:{transform:{},transformOrigin:{},style:{},vars:{},attrs:{}},latestValues:{}}},n=w(e)?new C(t,{enableHardwareAcceleration:!1}):new T(t,{enableHardwareAcceleration:!0});n.mount(e),v.set(e,n)}function H(e,t=100){let n=O({keyframes:[0,t],...e}),r=Math.min(ne(n),g);return{type:`keyframes`,ease:e=>n.next(r*e).value/t,duration:u(r)}}function U(e,t,n,r){return typeof t==`number`?t:t.startsWith(`-`)||t.startsWith(`+`)?Math.max(0,e+parseFloat(t)):t===`<`?n:r.get(t)??e}var W=(e,t,n)=>{let r=t-e;return((n-e)%r+r)%r+e};function G(e,t){return a(e)?e[W(0,e.length,t)]:e}function K(e,t,n){for(let r=0;r<e.length;r++){let i=e[r];i.at>t&&i.at<n&&(h(e,i),r--)}}function ae(e,t,n,r,i,a){K(e,i,a);for(let s=0;s<t.length;s++)e.push({value:t[s],at:o(i,a,r[s]),easing:G(n,s)})}function q(e,t){return e.at===t.at?e.value===null?1:t.value===null?-1:0:e.at-t.at}var J=`easeInOut`;function oe(e,{defaultTransition:t={},...n}={},r){let a=t.duration||.3,o=new Map,s=new Map,c={},l=new Map,u=0,f=0,h=0;for(let n=0;n<e.length;n++){let o=e[n];if(typeof o==`string`){l.set(o,f);continue}else if(!Array.isArray(o)){l.set(o.name,U(f,o.at,u,l));continue}let[m,g,_={}]=o;_.at!==void 0&&(f=U(f,_.at,u,l));let v=0,y=(e,n,r,o=0,s=0)=>{let c=se(e),{delay:l=0,times:u=p(c),type:d=`keyframes`,...m}=n,{ease:g=t.ease||`easeOut`,duration:_}=n,y=typeof l==`function`?l(o,s):l,b=c.length;if(b<=2&&d===`spring`){let e=100;if(b===2&&ue(c)){let t=c[1]-c[0];e=Math.abs(t)}let t={...m};_!==void 0&&(t.duration=ee(_));let n=H(t,e);g=n.ease,_=n.duration}_??=a;let x=f+y,S=x+_;u.length===1&&u[0]===0&&(u[1]=1);let C=u.length-c.length;C>0&&i(u,C),c.length===1&&c.unshift(null),ae(r,c,g,u,x,S),v=Math.max(y+_,v),h=Math.max(S,h)};if(d(m)){let e=Y(m,s);y(g,_,X(`default`,e))}else{let e=I(m,r,c),t=e.length;for(let n=0;n<t;n++){g=g,_=_;let r=e[n],i=Y(r,s);for(let e in g)y(g[e],ce(_,e),X(e,i),n,t)}}u=f,f+=v}return s.forEach((e,r)=>{for(let i in e){let a=e[i];a.sort(q);let s=[],c=[],l=[];for(let e=0;e<a.length;e++){let{at:t,value:n,easing:r}=a[e];s.push(n),c.push(m(0,h,t)),l.push(r||`easeOut`)}c[0]!==0&&(c.unshift(0),s.unshift(s[0]),l.unshift(J)),c[c.length-1]!==1&&(c.push(1),s.push(null)),o.has(r)||o.set(r,{keyframes:{},transition:{}});let u=o.get(r);u.keyframes[i]=s,u.transition[i]={...t,duration:h,ease:l,times:c,...n}}}),o}function Y(e,t){return!t.has(e)&&t.set(e,{}),t.get(e)}function X(e,t){return t[e]||(t[e]=[]),t[e]}function se(e){return Array.isArray(e)?e:[e]}function ce(e,t){return e[t]?{...e,...e[t]}:{...e}}var le=e=>typeof e==`number`,ue=e=>e.every(le);function Z(e,t,n,i){let a=I(e,i),o=a.length;r(!!o,`No valid element provided.`);let s=[];for(let e=0;e<o;e++){let r=a[e];v.has(r)||V(r);let i=v.get(r),c={...n};typeof c.delay==`function`&&(c.delay=c.delay(e,o)),s.push(...te(i,{...t,transition:c},{}))}return new z(s)}var de=e=>Array.isArray(e)&&Array.isArray(e[0]);function fe(e,t,n){let r=[];return oe(e,t,n).forEach(({keyframes:e,transition:t},n)=>{let i;i=d(n)?y(n,e.default,t.default):Z(n,e,t),r.push(i)}),new z(r)}var pe=(e=>{function t(t,n,r){let i;return i=de(t)?fe(t,n,e):B(n)?Z(t,n,r,e):y(t,n,r),e&&e.animations.push(i),i}return t})(),me={some:0,all:1};function Q(e,t,{root:n,margin:r,amount:i=`some`}={}){let a=I(e),o=new WeakMap,s=new IntersectionObserver(e=>{e.forEach(e=>{let n=o.get(e.target);if(e.isIntersecting!==!!n)if(e.isIntersecting){let n=t(e);typeof n==`function`?o.set(e.target,n):s.unobserve(e.target)}else n&&(n(e),o.delete(e.target))})},{root:n,rootMargin:r,threshold:typeof i==`number`?i:me[i]});return a.forEach(e=>s.observe(e)),()=>s.disconnect()}function he(e,{root:t,margin:n,amount:r,once:i=!1}={}){let[a,o]=(0,k.useState)(!1);return(0,k.useEffect)(()=>{if(!e.current||i&&a)return;let s=()=>(o(!0),i?void 0:()=>o(!1)),c={root:t&&t.current||void 0,margin:n,amount:r};return Q(e.current,s,c)},[t,e,n,i,r]),a}var $=n(),ge=[{id:`btech`,side:`left`,icon:`🎓`,accentColor:`cyan`,degree:`B.Tech — Computer Science & Engineering`,institution:`Rajiv Gandhi University of Knowledge Technologies, Ongole`,period:`2023 – Expected: 05/2027`,stage:`Undergraduate`,cgpa:9.1,highlights:[`Building full-stack and AI-powered systems with FastAPI, PostgreSQL, React, and LangGraph`,`Selected among Top 4 teams at KL University Hyderabad Hackathon (GST Reconciliation)`,`NPTEL Elite — Foundations of Deep Learning (81%)`],coursework:[`DSA`,`Machine Learning`,`Deep Learning`,`NLP`,`DBMS`,`Operating Systems`,`Computer Networks`,`OOP`,`System Design`]},{id:`puc`,side:`right`,icon:`⚛️`,accentColor:`indigo`,degree:`Pre-University Course (PUC)`,institution:`RGUKT, RK Valley`,period:`2021 – 2023`,stage:null,cgpa:9.2,highlights:[`Mathematics, Physics & Chemistry core curriculum`,`Early programming and algorithmic problem-solving foundations`],coursework:[]},{id:`class10`,side:`left`,icon:`📚`,accentColor:`emerald`,degree:`Secondary Education — Class X`,institution:`Jawahar Navodaya Vidyalaya`,period:`Score: 83%`,stage:null,cgpa:null,highlights:[`Central government residential school curriculum`,`Selected via Jawahar Navodaya Vidyalaya Selection Test (JNVST)`],coursework:[]}],_e={cyan:{border:`rgba(100, 255, 218, 0.2)`,borderHover:`rgba(100, 255, 218, 0.5)`,topBar:`linear-gradient(90deg, transparent, #64ffda, transparent)`,dotBorder:`#64ffda`,dotGlow:`rgba(100, 255, 218, 0.4)`,cgpaText:`#64ffda`,cgpaBg:`rgba(100, 255, 218, 0.08)`,pill:`#64ffda`,hiBullet:`#64ffda`,tagText:`#64ffda`,tagBg:`rgba(100, 255, 218, 0.06)`},indigo:{border:`rgba(124, 58, 237, 0.2)`,borderHover:`rgba(124, 58, 237, 0.5)`,topBar:`linear-gradient(90deg, transparent, #7c3aed, transparent)`,dotBorder:`#7c3aed`,dotGlow:`rgba(124, 58, 237, 0.4)`,cgpaText:`#7c3aed`,cgpaBg:`rgba(124, 58, 237, 0.08)`,pill:`#7c3aed`,hiBullet:`#7c3aed`,tagText:`#7c3aed`,tagBg:`rgba(124, 58, 237, 0.06)`},emerald:{border:`rgba(16, 185, 129, 0.2)`,borderHover:`rgba(16, 185, 129, 0.5)`,topBar:`linear-gradient(90deg, transparent, #10b981, transparent)`,dotBorder:`#10b981`,dotGlow:`rgba(16, 185, 129, 0.4)`,cgpaText:`#10b981`,cgpaBg:`rgba(16, 185, 129, 0.08)`,pill:`#10b981`,hiBullet:`#10b981`,tagText:`#10b981`,tagBg:`rgba(16, 185, 129, 0.06)`}},ve=({item:e,index:t})=>{let n=(0,k.useRef)(null),r=he(n,{once:!0,margin:`-20px`}),[i,a]=(0,k.useState)(!1),[o,s]=(0,k.useState)(!1);(0,k.useEffect)(()=>{let e=()=>a(window.innerWidth<768);return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]);let c=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,l=c?{hidden:{},visible:{}}:{hidden:{opacity:0,x:i?e.side===`left`?-40:40:e.side===`left`?-60:60,y:20},visible:{opacity:1,x:0,y:0,transition:{duration:.7,ease:[.25,.46,.45,.94],delay:t*.12}}},u=A(0),d=P(u,e=>e.toFixed(1));(0,k.useEffect)(()=>{r&&e.cgpa!==null&&!c?pe(u,e.cgpa,{duration:1.4,ease:`easeOut`}):c&&e.cgpa!==null&&u.set(e.cgpa)},[r,e.cgpa,u,c]);let f=_e[e.accentColor],p=e.side===`left`;return(0,$.jsxs)(`div`,{ref:n,className:`edu-row ${p?`edu-left`:`edu-right`}`,children:[!i&&(0,$.jsx)(`div`,{className:`edu-spacer`}),(0,$.jsxs)(`div`,{className:`edu-dot-container`,children:[!c&&!i&&(0,$.jsx)(_.div,{className:`edu-pulse-ring`,style:{border:`2px solid ${f.dotBorder}`},animate:{scale:[1,1.6],opacity:[.4,0]},transition:{repeat:1/0,duration:2,ease:`easeOut`}}),(0,$.jsx)(_.div,{className:`edu-dot`,style:{borderColor:f.dotBorder},whileInView:c?{}:{scale:[0,1.2,1],opacity:[0,1,1]},transition:{duration:.5,delay:t*.12},whileHover:c?{}:{scale:1.15},children:(0,$.jsx)(`span`,{children:e.icon})})]}),!i&&(0,$.jsx)(_.div,{className:`edu-connector ${p?`connector-left`:`connector-right`}`,style:{backgroundColor:f.dotBorder,transformOrigin:p?`right`:`left`},whileInView:c?{}:{scaleX:[0,1]},transition:{duration:.5,delay:t*.12}}),(0,$.jsx)(`div`,{className:`edu-card-wrapper ${p?`wrapper-left`:`wrapper-right`}`,children:(0,$.jsxs)(_.div,{className:`edu-card`,variants:l,initial:`hidden`,animate:r?`visible`:`hidden`,whileHover:c?{}:{y:-5},onMouseEnter:()=>s(!0),onMouseLeave:()=>s(!1),style:{borderColor:o?f.borderHover:f.border},children:[(0,$.jsx)(`div`,{className:`edu-top-bar`,style:{background:f.topBar,opacity:+!!o}}),!c&&(0,$.jsx)(`div`,{className:`edu-shimmer`}),(0,$.jsxs)(`div`,{className:`edu-card-header`,children:[(0,$.jsxs)(`div`,{className:`edu-card-titles`,children:[(0,$.jsx)(`h3`,{children:e.degree}),(0,$.jsx)(`h4`,{children:e.institution})]}),e.cgpa!==null&&(0,$.jsxs)(`div`,{className:`edu-cgpa-badge`,style:{backgroundColor:f.cgpaBg,color:f.cgpaText,border:`1px solid ${f.borderHover}`},children:[(0,$.jsx)(`span`,{children:`CGPA: `}),(0,$.jsx)(_.span,{children:d})]})]}),(0,$.jsxs)(`div`,{className:`edu-period`,style:{color:f.pill},children:[e.period,` `,e.stage&&`• ${e.stage}`]}),(0,$.jsx)(`div`,{className:`edu-highlights`,children:e.highlights.map((e,t)=>(0,$.jsxs)(`div`,{className:`edu-highlight-item`,children:[(0,$.jsx)(`div`,{className:`edu-bullet`,style:{backgroundColor:f.hiBullet}}),(0,$.jsx)(`p`,{children:e})]},t))}),e.coursework.length>0&&(0,$.jsxs)(`div`,{className:`edu-coursework`,children:[(0,$.jsx)(`span`,{className:`edu-coursework-label`,children:`Coursework:`}),(0,$.jsx)(`div`,{className:`edu-tags`,children:e.coursework.map((e,t)=>(0,$.jsx)(_.span,{className:`edu-tag`,style:{backgroundColor:f.tagBg,color:f.tagText,border:`1px solid ${f.borderHover}`},whileInView:c?{}:{opacity:[0,1],y:[10,0]},transition:{delay:.2+t*.04},children:e},t))})]})]})})]})},ye=()=>{let e=(0,k.useRef)(null),t=(0,k.useRef)(null),[n,r]=(0,k.useState)(!1);return(0,k.useEffect)(()=>{let e=()=>r(window.innerWidth<768);return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]),(0,k.useEffect)(()=>{let r=()=>{if(!e.current||!t.current||n)return;let r=e.current.getBoundingClientRect(),i=r.height,a=(window.innerHeight*.8-r.top)/i;a=Math.max(0,Math.min(1,a)),t.current.style.height=`${a*100}%`};return window.addEventListener(`scroll`,r,{passive:!0}),r(),()=>window.removeEventListener(`scroll`,r)},[n]),(0,k.useEffect)(()=>{let e=document.createElement(`style`);return e.innerHTML=`
      .edu-section {
        position: relative;
        width: 100%;
        background: var(--bg-primary, #080808);
        padding: 100px 20px;
        color: #fff;
        overflow: hidden;
      }
      .edu-grid-texture {
        position: absolute;
        inset: 0;
        background-image: linear-gradient(rgba(100,255,218,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(100,255,218,0.03) 1px, transparent 1px);
        background-size: 48px 48px;
        pointer-events: none;
      }
      .edu-orb-1, .edu-orb-2 {
        position: absolute;
        border-radius: 50%;
        filter: blur(80px);
        pointer-events: none;
        opacity: 0.15;
      }
      .edu-orb-1 { width: 400px; height: 400px; background: #64ffda; top: -100px; left: -100px; }
      .edu-orb-2 { width: 500px; height: 500px; background: #7c3aed; bottom: -100px; right: -100px; }
      
      .edu-container {
        max-width: 1000px;
        margin: 0 auto;
        position: relative;
      }
      
      /* Spine Styles */
      .edu-spine-track {
        position: absolute;
        left: 50%;
        transform: translateX(-50%);
        top: 0;
        bottom: 0;
        width: 2px;
        background: rgba(255,255,255,0.05);
        border-radius: 2px;
        overflow: hidden;
        z-index: 1;
      }
      .edu-spine-fill {
        width: 100%;
        background: linear-gradient(to bottom, #64ffda, #7c3aed, #10b981);
        transition: height 0.1s ease-out;
      }
      .edu-spine-shimmer {
        position: absolute;
        inset: 0;
        background: linear-gradient(to bottom, transparent 0%, rgba(255,255,255,0.4) 50%, transparent 100%);
        background-size: 100% 60px;
        animation: scanAnim 2.5s ease-in-out infinite;
      }

      /* Row Layout */
      .edu-row {
        display: flex;
        align-items: flex-start;
        position: relative;
        margin-bottom: 4rem;
        width: 100%;
      }
      .edu-left { flex-direction: row-reverse; }
      .edu-right { flex-direction: row; }
      
      .edu-spacer {
        width: calc(50% - 36px);
      }
      
      .edu-dot-container {
        width: 72px;
        flex-shrink: 0;
        display: flex;
        justify-content: center;
        z-index: 10;
        position: relative;
      }
      .edu-dot {
        width: 48px;
        height: 48px;
        border-radius: 50%;
        background: #0d1320;
        border: 2px solid;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 20px;
        z-index: 2;
        box-shadow: 0 4px 15px rgba(0,0,0,0.4);
      }
      .edu-pulse-ring {
        position: absolute;
        width: 48px;
        height: 48px;
        border-radius: 50%;
        z-index: 1;
      }

      .edu-connector {
        position: absolute;
        top: 24px;
        width: 2rem;
        height: 1px;
        z-index: 0;
      }
      .connector-left { right: calc(50% + 10px); }
      .connector-right { left: calc(50% + 10px); }

      .edu-card-wrapper {
        width: calc(50% - 36px);
        display: flex;
        flex-direction: column;
      }
      .wrapper-left { items-align: flex-end; text-align: right; }
      .wrapper-right { items-align: flex-start; text-align: left; }
      
      .wrapper-left .edu-card { align-self: flex-end; text-align: left; }

      .edu-card {
        position: relative;
        overflow: hidden;
        border-radius: 16px;
        border: 1px solid;
        background: rgba(13, 19, 32, 0.7);
        backdrop-filter: blur(16px);
        -webkit-backdrop-filter: blur(16px);
        padding: 24px;
        transition: border-color 0.3s ease;
        width: 100%;
        max-width: 450px;
      }

      .edu-top-bar {
        position: absolute;
        top: 0; left: 0; right: 0; height: 2px;
        transition: opacity 0.3s ease;
      }
      .edu-shimmer {
        position: absolute;
        inset: 0;
        background: linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.03) 50%, transparent 70%);
        animation: shimmerAnim 5s ease-in-out infinite;
        pointer-events: none;
      }

      .edu-card-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: 12px;
        gap: 16px;
      }
      .edu-card-titles h3 {
        font-family: 'Space Grotesk', sans-serif;
        font-size: 1.1rem;
        font-weight: 700;
        margin: 0 0 6px 0;
      }
      .edu-card-titles h4 {
        font-family: 'Inter', sans-serif;
        font-size: 0.9rem;
        color: #8892b0;
        font-weight: 400;
        margin: 0;
      }
      
      .edu-cgpa-badge {
        font-family: 'JetBrains Mono', monospace;
        font-size: 0.8rem;
        padding: 4px 10px;
        border-radius: 20px;
        font-weight: 600;
        white-space: nowrap;
      }

      .edu-period {
        font-family: 'JetBrains Mono', monospace;
        font-size: 0.8rem;
        margin-bottom: 16px;
      }

      .edu-highlights {
        display: flex;
        flex-direction: column;
        gap: 8px;
        margin-bottom: 16px;
      }
      .edu-highlight-item {
        display: flex;
        align-items: flex-start;
        gap: 10px;
      }
      .edu-bullet {
        width: 5px; height: 5px;
        border-radius: 50%;
        margin-top: 8px;
        flex-shrink: 0;
      }
      .edu-highlight-item p {
        font-size: 0.9rem;
        color: #a8b2d1;
        margin: 0;
        line-height: 1.5;
      }

      .edu-coursework {
        margin-top: 20px;
      }
      .edu-coursework-label {
        display: block;
        font-size: 0.85rem;
        color: #8892b0;
        margin-bottom: 8px;
      }
      .edu-tags {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .edu-tag {
        font-family: 'JetBrains Mono', monospace;
        font-size: 0.75rem;
        padding: 4px 10px;
        border-radius: 6px;
      }

      @keyframes shimmerAnim {
        0% { transform: translateX(-100%); }
        100% { transform: translateX(100%); }
      }
      @keyframes scanAnim {
        0% { transform: translateY(-100%); }
        100% { transform: translateY(100%); }
      }

      /* Mobile Overrides */
      @media (max-width: 768px) {
        .edu-spine-track { display: none; }
        .edu-row { flex-direction: column; align-items: center; margin-bottom: 3rem; gap: 16px; }
        .edu-spacer { display: none; }
        .edu-connector { display: none; }
        .edu-dot-container { width: auto; margin-bottom: -10px; }
        .edu-card-wrapper { width: 100%; align-items: center; }
        .edu-card { max-width: 100%; }
        .wrapper-left .edu-card { align-self: center; }
      }
    `,document.head.appendChild(e),()=>{document.head.removeChild(e)}},[]),(0,$.jsxs)(`section`,{id:`education`,ref:e,className:`edu-section`,children:[(0,$.jsx)(`div`,{className:`edu-grid-texture`}),(0,$.jsx)(`div`,{className:`edu-orb-1`}),(0,$.jsx)(`div`,{className:`edu-orb-2`}),(0,$.jsxs)(`div`,{className:`section-header`,style:{position:`relative`,zIndex:5,textAlign:`center`,marginBottom:`60px`},children:[(0,$.jsx)(_.p,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.5},className:`section-label`,children:`ACADEMIC BACKGROUND`}),(0,$.jsx)(_.h2,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.5,delay:.1},className:`section-title`,style:{display:`inline-block`},children:`Education`})]}),(0,$.jsxs)(`div`,{className:`edu-container`,children:[!n&&(0,$.jsx)(`div`,{className:`edu-spine-track`,children:(0,$.jsx)(`div`,{ref:t,className:`edu-spine-fill`,style:{height:`0%`},children:(0,$.jsx)(`div`,{className:`edu-spine-shimmer`})})}),ge.map((e,t)=>(0,$.jsx)(ve,{item:e,index:t},e.id))]})]})};export{ye as default};