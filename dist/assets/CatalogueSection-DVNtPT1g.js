import{c as ee,a as l,j as e,A as b,m as y}from"./motion-vendor-Ba6VJU6W.js";import{u as te,C as ae,m as g}from"./index-C6SmhcAp.js";function m(o,c){return{fontFamily:o?.fontFamily??c.fontFamily,fontSize:o?.fontSize??c.fontSize,fontWeight:o?.fontWeight??c.fontWeight,letterSpacing:o?.letterSpacing??c.letterSpacing,lineHeight:o?.lineHeight??c.lineHeight,textTransform:o?.textTransform??c.textTransform,fontStyle:o?.fontStyle,textAlign:o?.textAlign}}function N({direction:o="right"}){return e.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:e.jsx("g",{transform:o==="left"?"rotate(180 12 12)":void 0,children:e.jsx("path",{d:"M5 12h13M13 5l7 7-7 7"})})})}function ie(){return e.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:e.jsx("path",{d:"M8 5v14M16 5v14"})})}function re(){return e.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:e.jsx("path",{d:"M9 5l10 7-10 7z"})})}const oe=`
.aperture-relay {
  --ar-ink: #f7f2ee;
  --ar-muted: rgba(247, 242, 238, 0.72);
  background: var(--ar-spine, #572b2b);
  color: var(--ar-ink);
  display: block;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 100dvh;
  overflow: hidden;
  position: relative;
  font-family: var(--font-methane);
  pointer-events: auto;
  transition: background-color 0.75s cubic-bezier(0.22, 1, 0.36, 1), color 0.75s cubic-bezier(0.22, 1, 0.36, 1);
}

.aperture-relay * {
  box-sizing: border-box;
}

.ar-stage {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: max(310px, var(--ar-spine-width, 32%));
  overflow: hidden;
  z-index: 0;
  background: var(--ar-spine, #572b2b);
  transition: background-color 0.75s cubic-bezier(0.22, 1, 0.36, 1);
}

.ar-image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  transform-origin: center center;
  z-index: 0;
  pointer-events: none;
}

.ar-image picture,
.ar-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.ar-wash {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(180deg, rgba(0, 0, 0, 0.04) 55%, rgba(0, 0, 0, 0.42) 100%);
  pointer-events: none;
  z-index: 1;
}

.ar-spine {
  position: absolute;
  top: 0;
  left: 0;
  width: max(310px, var(--ar-spine-width, 32%));
  height: 100%;
  padding: var(--ar-content-padding, 48px);
  background: var(--ar-left-bg, #572b2b);
  color: var(--ar-ink);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
  z-index: 4;
  transition: background-color 0.75s cubic-bezier(0.22, 1, 0.36, 1), color 0.75s cubic-bezier(0.22, 1, 0.36, 1);
}

.ar-copy {
  margin: auto 0 0;
  position: relative;
  z-index: 1;
}

.ar-copy > p,
.ar-dock-head {
  color: var(--ar-muted);
  margin: 0;
}

.ar-copy h2 {
  margin: 14px 0 0;
  text-wrap: balance;
}

.ar-copy h2 span {
  display: block;
}

.ar-copy svg,
.ar-spine-controls svg {
  fill: none;
  width: 20px;
  height: 20px;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.6;
}

.ar-spine-controls button:nth-child(2) svg {
  width: 18px;
  height: 18px;
}

.ar-note {
  margin: clamp(24px, 4.5vh, 52px) 0 0;
  max-width: 340px;
  padding: 0;
  position: relative;
  z-index: 1;
}

.ar-note p {
  margin: 0;
}

.ar-spine-controls {
  align-items: center;
  display: flex;
  gap: 8px;
  margin-top: 24px;
  position: relative;
  z-index: 10;
  pointer-events: auto;
}

.ar-spine-controls button {
  align-items: center;
  justify-content: center;
  background: transparent;
  border: 1px solid color-mix(in srgb, currentColor 22%, transparent);
  border-radius: 999px;
  color: var(--ar-ink);
  cursor: pointer;
  display: inline-flex;
  width: 44px;
  height: 44px;
  min-width: 44px;
  min-height: 44px;
  opacity: 0.88;
  padding: 0;
  position: relative;
  z-index: 11;
  pointer-events: auto;
  touch-action: manipulation;
  transition: opacity 0.18s ease, transform 0.18s ease, background-color 0.2s ease;
}

.ar-spine-controls button:hover {
  opacity: 1;
  background-color: color-mix(in srgb, currentColor 10%, transparent);
  transform: translateX(2px);
}

.ar-spine-controls button:first-child:hover {
  transform: translateX(-2px);
}

.ar-dock {
  position: absolute;
  bottom: clamp(24px, 4vw, 44px);
  left: calc(max(310px, var(--ar-spine-width, 32%)) + clamp(20px, 3vw, 44px));
  right: clamp(20px, 3vw, 44px);
  padding: 14px 16px;
  border-radius: 16px;
  background: rgba(15, 15, 18, 0.42);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  color: #ffffff;
  z-index: 5;
}

.ar-dock-head {
  margin-bottom: 10px;
  color: rgba(255, 255, 255, 0.78);
}

.ar-cells {
  display: grid;
  gap: 10px;
  grid-template-columns: repeat(var(--ar-thumb-count), minmax(0, 1fr));
}

.ar-cells button {
  background: transparent;
  border: 0;
  color: #ffffff;
  cursor: pointer;
  min-width: 0;
  min-height: 44px;
  padding: 0;
  text-align: left;
  touch-action: manipulation;
}

.ar-cell-image {
  display: block;
  width: 100%;
  height: clamp(56px, 7.5vh, 84px);
  border-radius: 8px;
  overflow: hidden;
  filter: saturate(0.68) brightness(0.72);
  transition: filter 0.28s ease, transform 0.28s ease;
}

.ar-cell-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.ar-cells button b {
  display: block;
  margin-top: 6px;
  opacity: 0.68;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ar-cells button:hover .ar-cell-image,
.ar-cells button.is-active .ar-cell-image {
  filter: saturate(1) brightness(1);
  transform: translateY(-3px);
}

.ar-cells button:hover b,
.ar-cells button.is-active b {
  opacity: 1;
}

@media (max-width: 900px) {
  .aperture-relay {
    display: flex;
    flex-direction: column;
    min-height: 100dvh;
    height: auto;
  }

  .ar-stage {
    position: relative;
    inset: auto;
    left: auto;
    width: 100%;
    height: 46dvh;
    min-height: 290px;
  }

  .ar-spine {
    position: relative;
    top: auto;
    left: auto;
    width: 100%;
    height: auto;
    flex: 1 1 auto;
    padding: 24px 20px 28px;
    justify-content: flex-start;
    gap: 14px;
  }

  .ar-copy {
    margin: 0;
  }

  .ar-copy h2 {
    margin-top: 8px;
  }

  .ar-note {
    margin: 0;
    max-width: 100%;
  }

  .ar-spine-controls {
    margin-top: 8px;
  }

  .ar-dock {
    position: relative;
    bottom: auto;
    left: auto;
    right: auto;
    margin: 0 20px 24px;
    padding: 12px;
    background: color-mix(in srgb, var(--ar-ink) 8%, transparent);
    backdrop-filter: none;
    color: var(--ar-ink);
  }

  .ar-dock-head {
    color: var(--ar-muted);
  }

  .ar-cells button {
    color: var(--ar-ink);
  }

  .ar-cells {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 8px;
  }

  .ar-cell-image {
    height: 52px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .aperture-relay,
  .ar-stage,
  .ar-spine,
  .ar-cell-image {
    transition-duration: 0.01ms !important;
  }
}
`;function ne(o){const{projects:c=[],selectedProjectsLabel:L="Collection",autoPlay:v=!0,interval:w=7.04,panelWidth:I=34,contentPadding:E=48,categoryFont:W,titleFont:H,statementFont:R,thumbnailFont:k,showThumbnails:$=!0,thumbnailLimit:G=4,style:B}=o,S=te(),s=ee(),j=l.useRef(null),[C,z]=l.useState(!1);l.useEffect(()=>{const t=j.current;if(!t||typeof IntersectionObserver>"u"){z(!0);return}const i=new IntersectionObserver(([p])=>z(p.isIntersecting),{threshold:.05});return i.observe(t),()=>i.disconnect()},[S]);const x=c,[D,O]=l.useState(0),[F,V]=l.useState(1),[h,X]=l.useState(!1),[P,T]=l.useState(!1),u=l.useRef(null),n=x.length,a=n>0?Math.min(D,n-1):0,r=x[a],A=Math.min(Math.max(1,Math.floor(G)),n),_=Array.from({length:A},(t,i)=>({project:x[i],projectIndex:i})),d=l.useCallback((t,i)=>{if(n<2)return;const p=(t%n+n)%n;if(p===a)return;const Z=i??(a===n-1&&p===0?1:a===0&&p===n-1?-1:p>a?1:-1);V(Z),O(p)},[a,n]);l.useEffect(()=>{if(s||!v||h||P||!C||n<2)return;const t=window.setTimeout(()=>d(a+1,1),Math.max(2,w)*1e3);return()=>window.clearTimeout(t)},[S,s,v,h,P,C,n,w,a,d]);const U=t=>{u.current=t.clientX},q=t=>{if(u.current===null)return;const i=t.clientX-u.current;u.current=null,!(Math.abs(i)<42)&&d(i<0?a+1:a-1,i<0?1:-1)},f=(r?.title||"").split(" "),K=s?{initial:{opacity:0},animate:{opacity:1},exit:{opacity:0}}:{initial:t=>({clipPath:t>0?"circle(18% at 82% 50%)":"circle(18% at 18% 50%)",scale:1.24,opacity:.96}),animate:{clipPath:"circle(150% at 50% 50%)",scale:1,opacity:1},exit:{clipPath:"circle(150% at 50% 50%)",opacity:0,scale:1.06}},M=r?.bgColor||"#572b2b",Y=r?.inkColor||"#f7f2ee",J=r?.mutedColor||"rgba(247, 242, 238, 0.72)",Q={...B,"--ar-spine":M,"--ar-left-bg":M,"--ar-ink":Y,"--ar-muted":J,"--ar-spine-width":`${I}%`,"--ar-content-padding":`${E}px`,"--ar-thumb-count":A};return r?e.jsxs("div",{ref:j,className:"aperture-relay",style:Q,tabIndex:0,"aria-label":"020 Shoe Game Product Catalogue",onKeyDown:t=>{t.key==="ArrowRight"&&d(a+1,1),t.key==="ArrowLeft"&&d(a-1,-1)},onPointerDown:U,onPointerUp:q,children:[e.jsx("style",{children:oe}),e.jsxs("div",{className:"ar-stage","aria-label":`${r.title} showcase`,onMouseEnter:()=>T(!0),onMouseLeave:()=>T(!1),children:[e.jsx(b,{mode:"sync",initial:!1,custom:F,children:e.jsx(y.div,{className:"ar-image",variants:K,custom:F,initial:"initial",animate:"animate",exit:"exit",transition:{duration:s?.15:1.04,ease:[.77,0,.175,1]},children:e.jsxs("picture",{children:[e.jsx("source",{type:"image/avif",srcSet:r.media.avifSrcSet,sizes:"(max-width: 900px) 100vw, 68vw"}),e.jsx("source",{type:"image/webp",srcSet:r.media.webpSrcSet,sizes:"(max-width: 900px) 100vw, 68vw"}),e.jsx("img",{src:r.media.defaultWebp,alt:r.alt,width:r.media.width,height:r.media.height,loading:"lazy",decoding:"async",draggable:!1})]})},`image-${a}`)}),e.jsx("div",{className:"ar-wash"})]}),e.jsxs("aside",{className:"ar-spine","aria-label":"Active catalogue item",children:[e.jsx(b,{mode:"wait",initial:!1,children:e.jsxs(y.div,{className:"ar-copy",initial:s?{opacity:0}:{y:20,opacity:0},animate:{y:0,opacity:1},exit:s?{opacity:0}:{y:-14,opacity:0},transition:{duration:s?.12:.45,ease:[.23,1,.32,1]},children:[e.jsx("p",{style:m(W,{fontFamily:"var(--font-methane)",fontSize:"0.75rem",fontWeight:600,letterSpacing:"0.14em",lineHeight:1.2,textTransform:"uppercase"}),children:r.category}),e.jsxs("h2",{style:m(H,{fontFamily:"var(--font-methane)",fontSize:"clamp(2.25rem, 4.5vw, 3.75rem)",fontWeight:700,letterSpacing:"-0.03em",lineHeight:.96,textTransform:"none"}),children:[f[0],f.length>1&&e.jsx("span",{children:f.slice(1).join(" ")})]})]},`copy-${a}`)}),e.jsx(b,{mode:"wait",initial:!1,children:e.jsx(y.div,{className:"ar-note",initial:s?{opacity:0}:{y:12,opacity:0},animate:{y:0,opacity:1},exit:s?{opacity:0}:{y:-8,opacity:0},transition:{duration:s?.12:.34,ease:[.23,1,.32,1]},children:e.jsx("p",{style:m(R,{fontFamily:"var(--font-methane)",fontSize:"clamp(0.95rem, 1.3vw, 1.08rem)",fontWeight:400,letterSpacing:"0em",lineHeight:1.6,textTransform:"none"}),children:r.statement})},`note-${a}`)}),e.jsxs("div",{className:"ar-spine-controls",children:[e.jsx("button",{type:"button",onClick:()=>d(a-1,-1),"aria-label":"Previous category",children:e.jsx(N,{direction:"left"})}),e.jsx("button",{type:"button",onClick:()=>X(t=>!t),"aria-label":h?"Resume autoplay":"Pause autoplay","aria-pressed":h,children:h?e.jsx(re,{}):e.jsx(ie,{})}),e.jsx("button",{type:"button",onClick:()=>d(a+1,1),"aria-label":"Next category",children:e.jsx(N,{})})]})]}),$&&e.jsxs("div",{className:"ar-dock","aria-label":"Select a category",children:[e.jsx("div",{className:"ar-dock-head",children:e.jsx("span",{style:m(k,{fontFamily:"var(--font-methane)",fontSize:"0.75rem",fontWeight:600,letterSpacing:"0.08em",lineHeight:1.2,textTransform:"uppercase"}),children:L})}),e.jsx("div",{className:"ar-cells",children:_.map(({project:t,projectIndex:i})=>e.jsxs("button",{className:i===a?"is-active":"",type:"button",onClick:()=>d(i),"aria-label":`Show ${t.title}`,children:[e.jsx("span",{className:"ar-cell-image",children:e.jsxs("picture",{children:[e.jsx("source",{type:"image/avif",srcSet:t.media.mobileAvif}),e.jsx("source",{type:"image/webp",srcSet:t.media.mobileWebp}),e.jsx("img",{src:t.media.mobileWebp,alt:"",width:240,height:240,loading:"lazy",decoding:"async"})]})}),e.jsx("b",{style:m(k,{fontFamily:"var(--font-methane)",fontSize:"0.75rem",fontWeight:500,letterSpacing:"0.01em",lineHeight:1.2}),children:t.shortLabel||t.title})]},`${t.title}-${i}`))})]})]}):null}const se=[{id:"shoe",title:"Shoes",shortLabel:"Shoes",category:"01 / Signature Footwear",statement:"Command every room from the ground up with silhouettes built for presence and enduring comfort. Step into the pair that turns everyday motion into a statement.",alt:"Signature brown leather shoes at 020 Shoe Game",bgColor:"#572b2b",inkColor:"#FBF7F5",mutedColor:"rgba(251, 247, 245, 0.74)",media:g.shoe},{id:"perfume",title:"Perfumes",shortLabel:"Perfumes",category:"02 / Fine Fragrances",statement:"Leave an unforgettable signature in the air long after you have left the room. Curated scents crafted to elevate your presence from morning focus to midnight.",alt:"Fine citrus and aromatic perfume bottle at 020 Shoe Game",bgColor:"#1c4725",inkColor:"#F4FAF5",mutedColor:"rgba(244, 250, 245, 0.74)",media:g.perfume},{id:"cloth",title:"Clothes",shortLabel:"Clothes",category:"03 / Curated Apparel",statement:"Tailored streetwear and sharp essentials cut to move effortlessly with your ambition. Dress with quiet authority and own every setting you walk into.",alt:"Curated apparel collection on rack at 020 Shoe Game",bgColor:"#ededed",inkColor:"#141414",mutedColor:"rgba(20, 20, 20, 0.68)",media:g.cloth},{id:"cap",title:"Caps",shortLabel:"Caps",category:"04 / Structured Headwear",statement:"Precision-stitched crowns that frame your look with effortless edge and polish. Top off your rotation with the finishing detail that sets the standard.",alt:"Structured two-tone cap at 020 Shoe Game",bgColor:"#643600",inkColor:"#FCF6EE",mutedColor:"rgba(252, 246, 238, 0.74)",media:g.cap}];function de(){return e.jsx("div",{className:"relative w-full min-h-[100dvh]",children:e.jsx(ne,{projects:se,selectedProjectsLabel:"Explore Collection",autoPlay:!0,interval:ae,panelWidth:34,contentPadding:48,showThumbnails:!0,thumbnailLimit:4})})}export{de as default};
