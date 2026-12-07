import{a as o,j as e}from"./motion-vendor-Ba6VJU6W.js";import{R as N,a as Y}from"./index-C6SmhcAp.js";const H=["slide","underline","roll","fade"],K=`
.gf-root {
  container-type: inline-size;
  container-name: gf;
  position: relative;
  overflow: hidden;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  transition: background-color 0.75s cubic-bezier(0.22, 1, 0.36, 1), color 0.75s cubic-bezier(0.22, 1, 0.36, 1);
}
.gf-root *, .gf-root *::before, .gf-root *::after { box-sizing: border-box; }
.gf-glow {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  isolation: isolate;
  -webkit-mask-image: linear-gradient(180deg, transparent 0%, #000 24%);
  mask-image: linear-gradient(180deg, transparent 0%, #000 24%);
}
.gf-glow-motion {
  position: absolute;
  inset: 0;
  transform-origin: 50% 100%;
  transition: opacity 1.4s var(--gf-ease), transform 2s var(--gf-ease);
}
.gf-root[data-glow-in='false'] .gf-glow-motion {
  opacity: 0.15;
  transform: translateY(12%) scaleY(0.8);
}
.gf-glow-base { position: absolute; inset: 0; transform-origin: 50% 100%; }
.gf-blob { position: absolute; border-radius: 50%; will-change: transform; }
.gf-blob-a { left: -14%; bottom: -40%; width: 70%; height: 95%; opacity: 0.32; }
.gf-blob-b { right: -16%; bottom: -36%; width: 66%; height: 88%; opacity: 0.28; }
.gf-root[data-drift='true'] .gf-blob-a { animation: gf-drift-a 19s ease-in-out infinite alternate; }
.gf-root[data-drift='true'] .gf-blob-b { animation: gf-drift-b 25s ease-in-out infinite alternate; }
.gf-root[data-drift='true'] .gf-glow-base { animation: gf-breathe 11s ease-in-out infinite; }
@keyframes gf-drift-a {
  0% { transform: translate3d(-4%, 3%, 0) scale(1); }
  50% { transform: translate3d(8%, -4%, 0) scale(1.15); }
  100% { transform: translate3d(-1%, 1%, 0) scale(0.95); }
}
@keyframes gf-drift-b {
  0% { transform: translate3d(5%, 1%, 0) scale(1.06); }
  50% { transform: translate3d(-9%, -5%, 0) scale(0.93); }
  100% { transform: translate3d(2%, 3%, 0) scale(1.12); }
}
@keyframes gf-breathe {
  0%, 100% { transform: scale(1); opacity: 0.9; }
  50% { transform: scale(1.05); opacity: 1; }
}
.gf-inner {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: center;
  padding: clamp(48px, 8vw, 96px) clamp(14px, 3vw, 32px) clamp(16px, 3vw, 32px);
}
.gf-card {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  width: 100%;
  background-color: transparent;
  border: 1px solid var(--gf-border);
  padding: clamp(28px, 5vw, 56px) clamp(20px, 5vw, 56px) clamp(24px, 4vw, 44px);
  transition: border-color 0.75s cubic-bezier(0.22, 1, 0.36, 1);
}
.gf-card-light {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background: radial-gradient(620px circle at var(--gf-cx, 50%) var(--gf-cy, 0px), color-mix(in srgb, var(--gf-hover) 10%, transparent), transparent 70%);
  opacity: 0;
  transition: opacity 0.7s var(--gf-ease);
}
.gf-edge {
  position: absolute;
  inset: -1px;
  z-index: 2;
  pointer-events: none;
  border-radius: inherit;
  padding: 1px;
  background: radial-gradient(360px circle at var(--gf-cx, 50%) var(--gf-cy, 0px), color-mix(in srgb, var(--gf-core) 85%, white), transparent 70%);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0);
  opacity: 0;
  transition: opacity 0.7s var(--gf-ease);
}
.gf-card[data-hover='true'] .gf-card-light,
.gf-card[data-hover='true'] .gf-edge { opacity: 1; }
.gf-grid {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) repeat(var(--gf-cols), minmax(0, 1fr));
  column-gap: clamp(20px, 3vw, 32px);
  row-gap: 32px;
  align-items: start;
}
.gf-brand { min-width: 0; }
.gf-brand-link {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  gap: 12px;
  color: var(--gf-title);
  text-decoration: none;
  transition: color 0.75s cubic-bezier(0.22, 1, 0.36, 1);
}
.gf-spark {
  display: block;
  flex: none;
  transition: transform 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.gf-col { min-width: 0; display: flex; flex-direction: column; gap: 14px; }
.gf-col-title {
  margin: 0;
  color: var(--gf-title);
  font-weight: 700;
  transition: color 0.75s cubic-bezier(0.22, 1, 0.36, 1);
}
.gf-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
}
.gf-list li { margin: 0; padding: 0; max-width: 100%; }
.gf-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  min-width: 44px;
  min-height: 44px;
  padding: 6px 8px 6px 0;
  color: var(--gf-link);
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: color 0.35s var(--gf-ease), opacity 0.35s var(--gf-ease);
}
.gf-label { position: relative; display: inline-block; transition: transform 0.5s var(--gf-ease); }
.gf-dot {
  position: absolute;
  left: 0;
  top: 50%;
  width: 5px;
  height: 5px;
  margin-top: -2.5px;
  border-radius: 50%;
  background: currentColor;
  opacity: 0;
  transform: scale(0.2);
  transition: opacity 0.3s var(--gf-ease), transform 0.5s var(--gf-ease);
}
@media (hover: hover) {
  .gf-link:hover { color: var(--gf-hover); }
  .gf-link[data-effect='slide']:hover .gf-dot { opacity: 1; transform: scale(1); }
  .gf-link[data-effect='slide']:hover .gf-label { transform: translateX(13px); }
  a.gf-brand-link:hover .gf-spark { transform: rotate(90deg) scale(1.06); }
}
.gf-bottom {
  position: relative;
  z-index: 1;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: clamp(32px, 5vw, 56px);
  padding-top: 20px;
  border-top: 1px solid var(--gf-border);
  transition: border-color 0.75s cubic-bezier(0.22, 1, 0.36, 1);
}
.gf-copy {
  margin: 0;
  color: var(--gf-link);
  transition: color 0.75s cubic-bezier(0.22, 1, 0.36, 1);
}
.gf-top {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  padding: 0 12px 0 18px;
  border-radius: 999px;
  border: 1px solid var(--gf-border);
  background: transparent;
  color: var(--gf-title);
  font-weight: 600;
  cursor: pointer;
  transition: color 0.35s var(--gf-ease), border-color 0.35s var(--gf-ease), background-color 0.35s var(--gf-ease);
}
.gf-top:hover {
  background-color: color-mix(in srgb, var(--gf-title) 10%, transparent);
}
.gf-wm-wrap {
  position: relative;
  z-index: 1;
  margin-top: clamp(28px, 5vw, 48px);
  text-align: center;
  user-select: none;
  -webkit-user-select: none;
}
.gf-wm-stack {
  display: flex;
  flex-direction: column;
  align-items: center;
  line-height: 0.88;
  transition: transform 1.4s var(--gf-ease), opacity 1s var(--gf-ease);
}
.gf-root[data-wm-in='false'] .gf-wm-stack {
  transform: translateY(28%);
  opacity: 0;
}
.gf-wm-line1 {
  font-family: var(--font-optigamma);
  font-weight: 800;
  text-transform: uppercase;
  font-size: clamp(5.5rem, 23vw, 18rem);
  letter-spacing: -0.03em;
  line-height: 0.82;
  color: var(--gf-wm);
  transition: color 0.75s cubic-bezier(0.22, 1, 0.36, 1);
}
.gf-wm-line2 {
  font-family: var(--font-optigamma);
  font-weight: 800;
  text-transform: uppercase;
  font-size: clamp(1.75rem, 6.2vw, 4.9rem);
  letter-spacing: 0.08em;
  line-height: 1;
  margin-top: 0.06em;
  color: var(--gf-wm);
  transition: color 0.75s cubic-bezier(0.22, 1, 0.36, 1);
}
@container gf (max-width: 900px) {
  .gf-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .gf-brand {
    grid-column: 1 / -1;
  }
}
@container gf (max-width: 520px) {
  .gf-grid {
    grid-template-columns: 1fr;
    row-gap: 24px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .gf-root * { animation: none !important; transition-duration: 0.01ms !important; }
  .gf-root .gf-wm-stack, .gf-root .gf-glow-motion { opacity: 1 !important; transform: none !important; }
}
`;function V(){return e.jsx("svg",{className:"gf-spark",width:"24",height:"24",viewBox:"0 0 28 28","aria-hidden":"true",children:e.jsx("path",{d:"M14 1.5C14.9 9.4 18.6 13.1 26.5 14C18.6 14.9 14.9 18.6 14 26.5C13.1 18.6 9.4 14.9 1.5 14C9.4 13.1 13.1 9.4 14 1.5Z",fill:"currentColor"})})}function X({item:r,effect:c}){if(!r?.label)return null;const g=!!(r.link&&r.newTab);return e.jsxs("a",{className:"gf-link","data-effect":c,href:r.link||void 0,target:g?"_blank":void 0,rel:g?"noopener noreferrer":void 0,children:[c==="slide"&&e.jsx("span",{className:"gf-dot","aria-hidden":"true"}),e.jsx("span",{className:"gf-label",children:r.label})]})}function z(r){const{brand:c="020 SHOE GAME",brandLink:g="#home",columns:b=[],copyright:S="© {year} 020 Shoe Game, Kutus. All rights reserved.",background:F="#FFFFFF",cardBorder:E="rgba(115, 115, 115, 0.22)",wordmarkColor:f="#737373",glow:i={core:"#A8A8A8",middle:"#737373",edge:"#DCDCDC",drift:!0},hoverEffect:x="slide",spotlight:p=!0,animateIn:m=!0,style:T}=r,h=N.current()===N.canvas,v=o.useRef(null),d=o.useRef(null),w=o.useRef(null),s=o.useRef({cx:0,cy:0,frame:0}),[A,k]=o.useState(!1),[I,y]=o.useState(!m),[R,j]=o.useState(!m);o.useEffect(()=>{if(typeof IntersectionObserver>"u"){y(!0),j(!0),k(!0);return}const t=v.current,a=w.current,n=new IntersectionObserver(u=>{for(const l of u)l.target===t&&(k(l.isIntersecting),l.isIntersecting&&y(!0)),l.target===a&&l.intersectionRatio>=.15&&j(!0)},{threshold:[0,.15]});return t&&n.observe(t),a&&n.observe(a),()=>n.disconnect()},[m,h]);const C=o.useCallback(()=>{const t=s.current;t.frame=0;const a=d.current;a&&(a.style.setProperty("--gf-cx",`${t.cx.toFixed(1)}px`),a.style.setProperty("--gf-cy",`${t.cy.toFixed(1)}px`))},[]),G=o.useCallback(t=>{if(t.pointerType==="touch")return;const a=d.current;if(!a)return;const n=a.getBoundingClientRect();s.current.cx=t.clientX-n.left,s.current.cy=t.clientY-n.top,a.getAttribute("data-hover")!=="true"&&a.setAttribute("data-hover","true"),s.current.frame||(s.current.frame=requestAnimationFrame(C))},[C]),L=o.useCallback(()=>{d.current?.setAttribute("data-hover","false")},[]);o.useEffect(()=>{const t=s.current;return()=>{t.frame&&cancelAnimationFrame(t.frame)}},[]);const M=H.includes(x)?x:"slide",B={"--gf-ease":"cubic-bezier(0.22, 1, 0.36, 1)","--gf-cols":String(Math.max(1,b.length)),"--gf-core":i.core,"--gf-middle":i.middle,"--gf-edge":i.edge,"--gf-border":E,"--gf-title":f,"--gf-link":f,"--gf-hover":f,"--gf-wm":f},O=`radial-gradient(130% 120% at 50% 100%, ${i.core} 0%, ${i.middle} 25%, ${i.edge} 52%, transparent 80%)`,P=`radial-gradient(closest-side, ${i.core} 0%, transparent 100%)`,$=`radial-gradient(closest-side, ${i.middle} 0%, transparent 100%)`,W=String(new Date().getFullYear()),D=String(S).split("{year}").join(W);return e.jsxs("footer",{ref:v,className:"gf-root","data-drift":i.drift&&!h&&A?"true":"false","data-glow-in":I?"true":"false","data-wm-in":R?"true":"false",style:{position:"relative",width:"100%",backgroundColor:F,fontFamily:"var(--font-methane)",...T,...B},children:[e.jsx("style",{children:K}),e.jsx("div",{className:"gf-glow","aria-hidden":"true",children:e.jsxs("div",{className:"gf-glow-motion",children:[e.jsx("div",{className:"gf-glow-base",style:{backgroundImage:O}}),e.jsx("div",{className:"gf-blob gf-blob-a",style:{backgroundImage:P}}),e.jsx("div",{className:"gf-blob gf-blob-b",style:{backgroundImage:$}})]})}),e.jsx("div",{className:"gf-inner",children:e.jsxs("div",{ref:d,className:"gf-card",style:{maxWidth:1360,borderRadius:28},onPointerMove:p?G:void 0,onPointerLeave:p?L:void 0,children:[p&&e.jsx("div",{className:"gf-card-light","aria-hidden":"true"}),e.jsx("div",{className:"gf-edge","aria-hidden":"true"}),e.jsxs("nav",{className:"gf-grid","aria-label":"Footer",children:[e.jsx("div",{className:"gf-brand",children:e.jsxs("a",{className:"gf-brand-link",href:g,children:[e.jsx(V,{}),e.jsx("span",{style:{fontWeight:700,letterSpacing:"0.04em",fontSize:"1rem"},children:c})]})}),b.map((t,a)=>e.jsxs("div",{className:"gf-col",children:[t.title&&e.jsx("p",{className:"gf-col-title",style:{fontSize:"0.9rem"},children:t.title}),e.jsx("ul",{className:"gf-list",style:{fontSize:"0.9rem"},children:t.links?.map((n,u)=>e.jsx("li",{children:e.jsx(X,{item:n,effect:M})},u))})]},a))]}),e.jsxs("div",{className:"gf-bottom",children:[e.jsx("p",{className:"gf-copy",style:{fontSize:"0.875rem"},children:D}),e.jsxs("button",{type:"button",className:"gf-top",onClick:()=>window.scrollTo({top:0,behavior:"smooth"}),"aria-label":"Back to top",children:[e.jsx("span",{children:"Back to top"}),e.jsx("svg",{width:"14",height:"14",viewBox:"0 0 12 12",fill:"none","aria-hidden":"true",children:e.jsx("path",{d:"M6 10V2M6 2L2.5 5.5M6 2L9.5 5.5",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"})})]})]}),e.jsx("div",{ref:w,className:"gf-wm-wrap",children:e.jsxs("div",{className:"gf-wm-stack",children:[e.jsx("span",{className:"gf-wm-line1",children:"020"}),e.jsx("span",{className:"gf-wm-line2",children:"GAME COLLECTION"})]})})]})})]})}z.displayName="Glow Footer";const _=[{title:"Navigate",links:[{label:"Home",link:"#home"},{label:"Catalogue",link:"#catalogue"},{label:"Location",link:"#location"},{label:"Contact us",link:"#contact"}]},{title:"Categories",links:[{label:"Shoes",link:"#catalogue"},{label:"Perfumes",link:"#catalogue"},{label:"Clothes",link:"#catalogue"},{label:"Caps",link:"#catalogue"}]},{title:"Connect",links:[{label:"WhatsApp",link:"https://wa.me/254702585885",newTab:!0},{label:"TikTok",link:"https://www.tiktok.com/@020collectionshoegame",newTab:!0},{label:"Facebook",link:"https://www.facebook.com/p/020-ShoeGame-collection-100083176570157/",newTab:!0}]}];function J(){const{theme:r}=Y();return e.jsx(z,{brand:"020 SHOE GAME",brandLink:"#home",columns:_,background:r.headerBg,wordmarkColor:r.navbarBg,cardBorder:r.footerCardBorder,glow:{core:r.footerGlowCore,middle:r.footerGlowMid,edge:r.footerGlowEdge,drift:!0},copyright:"© {year} 020 Shoe Game — Kutus, Kenya. Deliveries available."})}export{J as default};
