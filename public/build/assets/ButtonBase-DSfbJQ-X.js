import{ft as e,gt as t,i as n,ut as r}from"./app-D4_Y8zQL.js";import{t as i}from"./clsx-DB0hHKMi.js";import{D as a,E as o,F as s,I as c,L as l,M as u,N as d,P as f,R as p,Z as m,d as h,l as g,u as _,z as v}from"./utils-SCWplMUe.js";import{n as y,r as b,t as x}from"./useReducedMotion-BCJQHLoC.js";import{i as S,n as C,r as ee}from"./useTimeout-Dor97sSN.js";import{t as w}from"./useTheme-C0QcY0XR.js";var T=e((e=>{var t=typeof Symbol==`function`&&Symbol.for,n=t?Symbol.for(`react.element`):60103,r=t?Symbol.for(`react.portal`):60106,i=t?Symbol.for(`react.fragment`):60107,a=t?Symbol.for(`react.strict_mode`):60108,o=t?Symbol.for(`react.profiler`):60114,s=t?Symbol.for(`react.provider`):60109,c=t?Symbol.for(`react.context`):60110,l=t?Symbol.for(`react.async_mode`):60111,u=t?Symbol.for(`react.concurrent_mode`):60111,d=t?Symbol.for(`react.forward_ref`):60112,f=t?Symbol.for(`react.suspense`):60113,p=t?Symbol.for(`react.suspense_list`):60120,m=t?Symbol.for(`react.memo`):60115,h=t?Symbol.for(`react.lazy`):60116,g=t?Symbol.for(`react.block`):60121,_=t?Symbol.for(`react.fundamental`):60117,v=t?Symbol.for(`react.responder`):60118,y=t?Symbol.for(`react.scope`):60119;function b(e){if(typeof e==`object`&&e){var t=e.$$typeof;switch(t){case n:switch(e=e.type,e){case l:case u:case i:case o:case a:case f:return e;default:switch(e&&=e.$$typeof,e){case c:case d:case h:case m:case s:return e;default:return t}}case r:return t}}}function x(e){return b(e)===u}e.AsyncMode=l,e.ConcurrentMode=u,e.ContextConsumer=c,e.ContextProvider=s,e.Element=n,e.ForwardRef=d,e.Fragment=i,e.Lazy=h,e.Memo=m,e.Portal=r,e.Profiler=o,e.StrictMode=a,e.Suspense=f,e.isAsyncMode=function(e){return x(e)||b(e)===l},e.isConcurrentMode=x,e.isContextConsumer=function(e){return b(e)===c},e.isContextProvider=function(e){return b(e)===s},e.isElement=function(e){return typeof e==`object`&&!!e&&e.$$typeof===n},e.isForwardRef=function(e){return b(e)===d},e.isFragment=function(e){return b(e)===i},e.isLazy=function(e){return b(e)===h},e.isMemo=function(e){return b(e)===m},e.isPortal=function(e){return b(e)===r},e.isProfiler=function(e){return b(e)===o},e.isStrictMode=function(e){return b(e)===a},e.isSuspense=function(e){return b(e)===f},e.isValidElementType=function(e){return typeof e==`string`||typeof e==`function`||e===i||e===u||e===o||e===a||e===f||e===p||typeof e==`object`&&!!e&&(e.$$typeof===h||e.$$typeof===m||e.$$typeof===s||e.$$typeof===c||e.$$typeof===d||e.$$typeof===_||e.$$typeof===v||e.$$typeof===y||e.$$typeof===g)},e.typeOf=b})),E=e(((e,t)=>{t.exports=T()})),D=e(((e,t)=>{var n=E(),r={childContextTypes:!0,contextType:!0,contextTypes:!0,defaultProps:!0,displayName:!0,getDefaultProps:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,mixins:!0,propTypes:!0,type:!0},i={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},a={$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},o={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},s={};s[n.ForwardRef]=a,s[n.Memo]=o;function c(e){return n.isMemo(e)?o:s[e.$$typeof]||r}var l=Object.defineProperty,u=Object.getOwnPropertyNames,d=Object.getOwnPropertySymbols,f=Object.getOwnPropertyDescriptor,p=Object.getPrototypeOf,m=Object.prototype;function h(e,t,n){if(typeof t!=`string`){if(m){var r=p(t);r&&r!==m&&h(e,r,n)}var a=u(t);d&&(a=a.concat(d(t)));for(var o=c(e),s=c(t),g=0;g<a.length;++g){var _=a[g];if(!i[_]&&!(n&&n[_])&&!(s&&s[_])&&!(o&&o[_])){var v=f(t,_);try{l(e,_,v)}catch{}}}}return e}t.exports=h})),O=t(r());D();var k=function(e,t){var n=arguments;if(t==null||!s.call(t,`css`))return O.createElement.apply(void 0,n);var r=n.length,i=Array(r);i[0]=u,i[1]=f(e,t);for(var a=2;a<r;a++)i[a]=n[a];return O.createElement.apply(null,i)};(function(e){var t;t||=e.JSX||={}})(k||={});var A=c(function(e,t){var n=e.styles,r=p([n],void 0,O.useContext(d)),i=O.useRef();return l(function(){var e=t.key+`-global`,n=new t.sheet.constructor({key:e,nonce:t.sheet.nonce,container:t.sheet.container,speedy:t.sheet.isSpeedy}),a=!1,o=document.querySelector(`style[data-emotion="`+e+` `+r.name+`"]`);return t.sheet.tags.length&&(n.before=t.sheet.tags[0]),o!==null&&(a=!0,o.setAttribute(`data-emotion`,e),n.hydrate([o])),i.current=[n,a],function(){n.flush()}},[t]),l(function(){var e=i.current,n=e[0];e[1]?e[1]=!1:(r.next!==void 0&&v(t,r.next,!0),n.tags.length&&(n.before=n.tags[n.tags.length-1].nextElementSibling,n.flush()),t.insert(``,r,n,!1))},[t,r.name]),null});function j(){return p([...arguments])}function M(){var e=j.apply(void 0,arguments),t=`animation-`+e.name;return{name:t,styles:`@keyframes `+t+`{`+e.styles+`}`,anim:1,toString:function(){return`_EMO_`+this.name+`_`+this.styles+`_EMO_`}}}var N=n();function te(e){return a(`MuiButtonBase`,e)}var P=o(`MuiButtonBase`,[`root`,`disabled`,`focusVisible`]);function F(e){try{return e.matches(`:focus-visible`)}catch{}return!1}function ne(e){let{focusableWhenDisabled:t,disabled:n,composite:r=!1,tabIndex:i=0,isNativeButton:a}=e,o=r&&t!==!1,s=r&&t===!1;return O.useMemo(()=>{let e={onKeyDown(e){n&&t&&e.key!==`Tab`&&e.preventDefault()}};return r||(e.tabIndex=i,!a&&n&&(e.tabIndex=t?i:-1)),(a&&(t||o)||!a&&n)&&(e[`aria-disabled`]=n),a&&(!t||s)&&(e.disabled=n),e},[r,n,t,o,s,a,i])}var re={};function ie(e){let{nativeButton:t,nativeButtonProp:n,internalNativeButton:r=t,allowInferredHostMismatch:i=!1,disabled:a,type:o,hasFormAction:s=!1,tabIndex:c=0,focusableWhenDisabled:l,stopEventPropagation:u=!1,onBeforeKeyDown:d,onBeforeKeyUp:f}=e,p=O.useRef(null),m=l===!0,h=ne({focusableWhenDisabled:m,disabled:a,isNativeButton:t,tabIndex:c}),g=O.useCallback(()=>{let e=p.current;return e==null?t:e.tagName===`BUTTON`||!!(e.tagName===`A`&&e.href)},[t]),_=O.useMemo(()=>{let e=m?{}:{tabIndex:a?-1:c};return t?(e.type=o===void 0&&!s?`button`:o,m||(e.disabled=a)):(e.role=`button`,!m&&a&&(e[`aria-disabled`]=a)),m?{...e,...h}:e},[a,m,h,s,t,c,o]);return{getButtonProps:O.useCallback((e=re)=>{let{onClick:t,onKeyDown:n,onKeyUp:r,...i}=e,o=e=>{u&&e.stopPropagation(),a?e.preventDefault():t?.(e)},s=e=>{m&&h.onKeyDown(e),a||(d?.(e),n?.(e),e.defaultMuiPrevented||e.target!==e.currentTarget||g()||(e.key===` `?e.preventDefault():e.key===`Enter`&&(e.preventDefault(),e.currentTarget.click())))},c=e=>{a||(f?.(e),r?.(e),e.defaultMuiPrevented||e.target!==e.currentTarget||g()||e.key!==` `||e.defaultPrevented||e.currentTarget.click())};return{..._,...i,onClick:o,onKeyDown:s,onKeyUp:c}},[_,a,m,h,g,d,f,u]),rootRef:p}}var I=class e{ref={current:null};shouldMount=!1;mounted=null;didMount=!1;setShouldMount=null;static create(){return new e}static use(){let t=y(e.create).current,[n,r]=O.useState(!1);return t.shouldMount=n,t.setShouldMount=r,O.useEffect(t.mountEffect,[n]),t}mount(){return this.mounted||(this.mounted=L(),this.shouldMount=!0,this.setShouldMount(this.shouldMount)),this.mounted}mountEffect=()=>{this.shouldMount&&!this.didMount&&(this.ref.current!==null&&(this.didMount=!0),this.mounted.resolve())};start(...e){this.mount().then(()=>this.ref.current?.start(...e))}stop(...e){this.mount().then(()=>this.ref.current?.stop(...e))}pulsate(...e){this.mount().then(()=>this.ref.current?.pulsate(...e))}};function ae(){return I.use()}function L(){let e,t,n=new Promise((n,r)=>{e=n,t=r});return n.resolve=e,n.reject=t,n}function R(e){let{className:t,classes:n,pulsate:r=!1,rippleX:a,rippleY:o,rippleSize:s,in:c,onExited:l,timeout:u}=e,[d,f]=O.useState(!1),p=C(),m=O.useRef(!1),h=O.useRef(l);h.current=l;let g=l!=null,_=i(t,n.ripple,n.rippleVisible,r&&n.ripplePulsate),v={width:s,height:s,top:-(s/2)+o,left:-(s/2)+a},y=i(n.child,d&&n.childLeaving,r&&n.childPulsate);return!c&&!d&&f(!0),O.useEffect(()=>{!c&&g?m.current||(m.current=!0,p.start(u,()=>{m.current=!1,h.current?.()})):(m.current=!1,p.clear())},[p,g,c,u]),(0,N.jsx)(`span`,{className:_,style:v,children:(0,N.jsx)(`span`,{className:y})})}var z=o(`MuiTouchRipple`,[`root`,`ripple`,`rippleVisible`,`ripplePulsate`,`child`,`childLeaving`,`childPulsate`]),B=550,V={},H=[],U=()=>{};function W(e,t){let n=new Set(t),r=new Map,i=[];for(let t of e)n.has(t)?i.length>0&&(r.set(t,i),i=[]):i.push(t);let a=[];for(let e of t){let t=r.get(e);t&&a.push(...t),a.push(e)}return a.push(...i),a}function G({event:e,element:t,center:n}){let r=t?t.getBoundingClientRect():{width:0,height:0,left:0,top:0},i,a;if(n||e===void 0||e.clientX===0&&e.clientY===0||!e.clientX&&!e.touches)i=Math.round(r.width/2),a=Math.round(r.height/2);else{let{clientX:t,clientY:n}=e.touches&&e.touches.length>0?e.touches[0]:e;i=Math.round(t-r.left),a=Math.round(n-r.top)}let o;if(n)o=Math.sqrt((2*r.width**2+r.height**2)/3),o%2==0&&(o+=1);else{let e=Math.max(Math.abs((t?t.clientWidth:0)-i),i)*2+2,n=Math.max(Math.abs((t?t.clientHeight:0)-a),a)*2+2;o=Math.sqrt(e**2+n**2)}return{rippleX:i,rippleY:a,rippleSize:o}}var K=M`
  0% {
    transform: scale(0);
    opacity: 0.1;
  }

  100% {
    transform: scale(1);
    opacity: 0.3;
  }
`,q=M`
  0% {
    opacity: 1;
  }

  100% {
    opacity: 0;
  }
`,J=M`
  0% {
    transform: scale(1);
  }

  50% {
    transform: scale(0.92);
  }

  100% {
    transform: scale(1);
  }
`;function Y(e){if(e.motion.reducedMotion===`always`)return null;let t=j`
    &.${z.rippleVisible} {
      animation-name: ${K};
      animation-duration: ${B}ms;
      animation-timing-function: ${e.transitions.easing.easeInOut};
    }

    &.${z.ripplePulsate} {
      animation-duration: ${e.transitions.duration.shorter}ms;
    }

    & .${z.childLeaving} {
      animation-name: ${q};
      animation-duration: ${B}ms;
      animation-timing-function: ${e.transitions.easing.easeInOut};
    }

    & .${z.childPulsate} {
      animation-name: ${J};
      animation-duration: 2500ms;
      animation-timing-function: ${e.transitions.easing.easeInOut};
      animation-iteration-count: infinite;
      animation-delay: 200ms;
    }
  `;return e.motion.reducedMotion===`system`?j`
      @media (prefers-reduced-motion: no-preference) {
        ${t}
      }
    `:t}var oe=h(`span`,{name:`MuiTouchRipple`,slot:`Root`})({overflow:`hidden`,pointerEvents:`none`,position:`absolute`,zIndex:0,top:0,right:0,bottom:0,left:0,borderRadius:`inherit`}),se=h(R,{name:`MuiTouchRipple`,slot:`Ripple`})`
  opacity: 0;
  position: absolute;

  &.${z.rippleVisible} {
    opacity: 0.3;
    transform: scale(1);
  }

  /*
   * Order matters: 'child', 'childLeaving' and 'childPulsate' apply to the same
   * element with equal specificity, so the later rule wins. 'child' must come
   * before 'childLeaving' so the leaving 'opacity: 0' takes precedence. A focus
   * (pulsate) ripple keeps 'pulsateKeyframe' (no opacity animation) on exit, so
   * it relies on this static 'opacity: 0' to disappear on blur instead of
   * lingering until removal.
   */
  & .${z.child} {
    opacity: 1;
    display: block;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background-color: currentColor;
  }

  & .${z.childLeaving} {
    opacity: 0;
  }

  & .${z.childPulsate} {
    position: absolute;
    /* @noflip */
    left: 0px;
    top: 0;
  }

  ${({theme:e})=>Y(e)}
`,ce=O.forwardRef(function(e,t){let n=g({props:e,name:`MuiTouchRipple`}),r=w(),a=x(r.motion.reducedMotion,!1),{center:o=!1,classes:s=V,className:c,...l}=n,[u,d]=O.useState({items:H,order:H}),f=u.items,p=O.useRef(0),m=O.useRef(null),h=O.useRef(!1);ee(()=>(h.current=!0,()=>{h.current=!1})),O.useEffect(()=>{m.current&&=(m.current(),null)},[f]);let _=O.useRef(!1),v=C(),y=O.useRef(null),b=O.useRef(null),T=S(e=>{h.current&&d(t=>{let n=t.items.filter(t=>t.key!==e);return{items:n,order:W(t.order.filter(t=>t!==e),n.filter(e=>!e.exiting).map(e=>e.key))}})}),E=S(e=>{let{pulsate:t,rippleX:n,rippleY:r,rippleSize:i,cb:a}=e,o=p.current;p.current+=1,d(e=>{let a=[...e.items,{key:o,pulsate:t,rippleX:n,rippleY:r,rippleSize:i,exiting:!1}];return{items:a,order:W(e.order,a.filter(e=>!e.exiting).map(e=>e.key))}}),m.current=a}),D=S((e=V,t=V,n=U)=>{let{pulsate:r=!1,center:i=o||t.pulsate,fakeElement:a=!1}=t;if(e?.type===`mousedown`&&_.current){_.current=!1;return}e?.type===`touchstart`&&(_.current=!0);let{rippleX:s,rippleY:c,rippleSize:l}=G({event:e,element:a?null:b.current,center:i});e?.touches?y.current===null&&(y.current=()=>{E({pulsate:r,rippleX:s,rippleY:c,rippleSize:l,cb:n})},v.start(80,()=>{y.current&&=(y.current(),null)})):E({pulsate:r,rippleX:s,rippleY:c,rippleSize:l,cb:n})}),k=S(()=>{D(V,{pulsate:!0})}),A=S((e,t)=>{v.clear(),e?.type===`touchend`&&y.current?(y.current(),y.current=null,v.start(0,()=>{A(e,t)})):(y.current=null,d(e=>{let t=e.items.findIndex(e=>!e.exiting);if(t===-1)return e;let n=e.items.slice();return n[t]={...n[t],exiting:!0},{items:n,order:W(e.order,n.filter(e=>!e.exiting).map(e=>e.key))}}),m.current=t)});O.useImperativeHandle(t,()=>({pulsate:k,start:D,stop:A}),[k,D,A]);let j=new Map(f.map(e=>[e.key,e])),M=u.order.map(e=>j.get(e)).filter(Boolean);return(0,N.jsx)(oe,{className:i(z.root,s.root,c),ref:b,...l,children:M.map(e=>(0,N.jsx)(se,{classes:{ripple:i(s.ripple,z.ripple),rippleVisible:i(s.rippleVisible,z.rippleVisible),ripplePulsate:i(s.ripplePulsate,z.ripplePulsate),child:i(s.child,z.child),childLeaving:i(s.childLeaving,z.childLeaving),childPulsate:i(s.childPulsate,z.childPulsate)},timeout:a.shouldReduceMotion?0:B,pulsate:e.pulsate,rippleX:e.rippleX,rippleY:e.rippleY,rippleSize:e.rippleSize,in:!e.exiting,onExited:()=>T(e.key)},e.key))})}),le=e=>{let{disabled:t,focusVisible:n,focusVisibleClassName:r,suppressFocusVisible:i,classes:a}=e,o=m({root:[`root`,t&&`disabled`,n&&!i&&`focusVisible`]},te,a);return n&&!i&&r&&(o.root+=` ${r}`),o},ue=h(`button`,{name:`MuiButtonBase`,slot:`Root`})(_(({theme:e})=>({display:`inline-flex`,alignItems:`center`,justifyContent:`center`,position:`relative`,boxSizing:`border-box`,WebkitTapHighlightColor:`transparent`,backgroundColor:`transparent`,outline:0,border:0,margin:0,borderRadius:0,padding:0,cursor:`pointer`,userSelect:`none`,verticalAlign:`middle`,MozAppearance:`none`,WebkitAppearance:`none`,textDecoration:`none`,color:`inherit`,"&::-moz-focus-inner":{borderStyle:`none`},[`&.${P.disabled}`]:{pointerEvents:`none`,cursor:`default`},"@media print":{colorAdjust:`exact`},variants:[{props:{internalDisabledThemeFocusVisible:!1},style:e.focusVisible&&{[`&.${P.focusVisible}`]:e.focusVisible}}]}))),de=O.forwardRef(function(e,t){let n=g({props:e,name:`MuiButtonBase`}),{action:r,centerRipple:a=!1,children:o,className:s,component:c=`button`,disabled:l=!1,disableRipple:u=!1,disableTouchRipple:d=!1,focusRipple:f=!1,focusVisibleClassName:p,focusableWhenDisabled:m,suppressFocusVisible:h=!1,internalNativeButton:_,internalDisabledThemeFocusVisible:v=!1,LinkComponent:y=`a`,nativeButton:x,onBlur:C,onClick:ee,onContextMenu:w,onDragLeave:T,onFocus:E,onFocusVisible:D,onKeyDown:k,onKeyUp:A,onMouseDown:j,onMouseLeave:M,onMouseUp:te,onTouchEnd:P,onTouchMove:ne,onTouchStart:re,tabIndex:I=0,TouchRippleProps:L,touchRippleRef:R,type:z,...B}=n,V=!!(B.href||B.to),H=!!B.formAction,U=c;U===`button`&&V&&(U=y);let W=typeof U==`string`?U===`button`:_??!1,G=x??W,K=ae(),q=b(K.ref,R),[J,Y]=O.useState(!1);(l||h)&&J&&Y(!1);let oe=S(e=>{f&&!e.repeat&&J&&e.key===` `&&K.stop(e,()=>{K.start(e)})}),se=S(e=>{f&&e.key===` `&&J&&!e.defaultPrevented&&K.stop(e,()=>{K.pulsate(e)})}),{getButtonProps:de,rootRef:Z}=ie({nativeButton:G,nativeButtonProp:x,internalNativeButton:W,allowInferredHostMismatch:V||typeof U==`string`,disabled:l,type:z,hasFormAction:H,tabIndex:I,onBeforeKeyDown:oe,onBeforeKeyUp:se}),{onClick:fe,onKeyDown:pe,onKeyUp:me,...he}=de({onClick:ee,onKeyDown:k,onKeyUp:A});O.useImperativeHandle(r,()=>({focusVisible:()=>{Y(!0),Z.current.focus()}}),[Z]);let ge=K.shouldMount&&!u&&!l;O.useEffect(()=>{J&&f&&!u&&K.pulsate()},[u,f,J,K]);let _e=X(K,`start`,j,d),ve=X(K,`stop`,w,d),ye=X(K,`stop`,T,d),be=X(K,`stop`,te,d),xe=X(K,`stop`,e=>{J&&e.preventDefault(),M&&M(e)},d),Se=X(K,`start`,re,d),Ce=X(K,`stop`,P,d),we=X(K,`stop`,ne,d),Te=X(K,`stop`,e=>{F(e.target)||Y(!1),C&&C(e)},!1),Ee=S(e=>{Z.current||=e.currentTarget,!h&&F(e.target)&&(Y(!0),D&&D(e)),E&&E(e)}),Q={};V&&(Q.tabIndex=l?-1:I,l&&(Q[`aria-disabled`]=l),Q.type=z);let De=b(t,Z),$={...n,centerRipple:a,component:c,disabled:l,disableRipple:u,disableTouchRipple:d,focusRipple:f,suppressFocusVisible:h,tabIndex:I,focusVisible:J,internalDisabledThemeFocusVisible:v},Oe=le($);return(0,N.jsxs)(ue,{as:U,className:i(Oe.root,s),ownerState:$,onBlur:Te,onClick:fe,onContextMenu:ve,onFocus:Ee,onKeyDown:pe,onKeyUp:me,onMouseDown:_e,onMouseLeave:xe,onMouseUp:be,onDragLeave:ye,onTouchEnd:Ce,onTouchMove:we,onTouchStart:Se,ref:De,...V?Q:he,...B,children:[o,ge?(0,N.jsx)(ce,{ref:q,center:a,...L}):null]})});function X(e,t,n,r=!1){return S(i=>(n&&n(i),r||e[t](i),!0))}export{j as a,A as i,F as n,k as o,P as r,M as s,de as t};