import{o as e,t}from"./jsx-runtime-DVpe7PXp.js";import{t as n}from"./react-ByFLoWig.js";import{_ as r,b as i,c as a,f as o,i as s,l as c,t as l,u,x as d}from"./utils-D3T5VwYI.js";import{M as f,P as p,d as m,i as h}from"./app-CB8wylHT.js";import{t as g}from"./createSimplePaletteValueFilter-Bt9IjErz.js";var _=h,v=e(n(),1);function y(e){return d(`MuiCircularProgress`,e)}i(`MuiCircularProgress`,[`root`,`determinate`,`indeterminate`,`colorPrimary`,`colorSecondary`,`svg`,`track`,`circle`,`circleDisableShrink`]);var b=t(),x=44,S=p`
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
`,C=p`
  0% {
    stroke-dasharray: 1px, 200px;
    stroke-dashoffset: 0;
  }

  50% {
    stroke-dasharray: 100px, 200px;
    stroke-dashoffset: -15px;
  }

  100% {
    stroke-dasharray: 1px, 200px;
    stroke-dashoffset: -126px;
  }
`,w=typeof S==`string`?null:f`
        animation: ${S} 1.4s linear infinite;
      `,T=typeof C==`string`?null:f`
        animation: ${C} 1.4s ease-in-out infinite;
      `,E=e=>{let{classes:t,variant:n,color:i,disableShrink:o}=e;return r({root:[`root`,n,`color${a(i)}`],svg:[`svg`],track:[`track`],circle:[`circle`,o&&`circleDisableShrink`]},y,t)},D=o(`span`,{name:`MuiCircularProgress`,slot:`Root`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.root,t[n.variant],t[`color${a(n.color)}`]]}})(u(({theme:e})=>{let t=l(e,{animation:`none`});return{display:`inline-block`,variants:[{props:{variant:`determinate`},style:{...s(e,`transform`)}},{props:{variant:`indeterminate`},style:w||{animation:`${S} 1.4s linear infinite`}},...t?[{props:{variant:`indeterminate`},style:t}]:[],...Object.entries(e.palette).filter(g()).map(([t])=>({props:{color:t},style:{color:(e.vars||e).palette[t].main}}))]}})),O=o(`svg`,{name:`MuiCircularProgress`,slot:`Svg`})({display:`block`}),k=o(`circle`,{name:`MuiCircularProgress`,slot:`Circle`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.circle,n.disableShrink&&t.circleDisableShrink]}})(u(({theme:e})=>{let t=l(e,{animation:`none`});return{stroke:`currentColor`,variants:[{props:{variant:`determinate`},style:{...s(e,`stroke-dashoffset`)}},{props:{variant:`indeterminate`},style:{strokeDasharray:`80px, 200px`,strokeDashoffset:0}},{props:({ownerState:e})=>e.variant===`indeterminate`&&!e.disableShrink,style:T||{animation:`${C} 1.4s ease-in-out infinite`}},...t?[{props:({ownerState:e})=>e.variant===`indeterminate`&&!e.disableShrink,style:t}]:[]]}})),A=o(`circle`,{name:`MuiCircularProgress`,slot:`Track`})(u(({theme:e})=>({stroke:`currentColor`,opacity:(e.vars||e).palette.action.activatedOpacity}))),j=v.forwardRef(function(e,t){let n=c({props:e,name:`MuiCircularProgress`}),{className:r,color:i=`primary`,disableShrink:a=!1,enableTrackSlot:o=!1,min:s,max:l,size:u=40,style:d,thickness:f=3.6,value:p=n.min??0,variant:h=`indeterminate`,...g}=n,_=s??0,v=l??100,y={...n,color:i,disableShrink:a,size:u,thickness:f,value:p,variant:h,enableTrackSlot:o},S=E(y),C={},w={},T={};if(h===`determinate`){let e=2*Math.PI*((x-f)/2),t=v-_;C.strokeDasharray=e.toFixed(3),C.strokeDashoffset=t>0?`${((v-p)/t*e).toFixed(3)}px`:`${e.toFixed(3)}px`,w.transform=`rotate(-90deg)`,T[`aria-valuenow`]=p,T[`aria-valuemin`]=_,T[`aria-valuemax`]=v}return(0,b.jsx)(D,{className:m(S.root,r),style:{width:u,height:u,...w,...d},ownerState:y,ref:t,role:`progressbar`,...T,...g,children:(0,b.jsxs)(O,{className:S.svg,ownerState:y,viewBox:`${x/2} ${x/2} ${x} ${x}`,children:[o?(0,b.jsx)(A,{className:S.track,ownerState:y,cx:x,cy:x,r:(x-f)/2,fill:`none`,strokeWidth:f,"aria-hidden":`true`}):null,(0,b.jsx)(k,{className:S.circle,style:C,ownerState:y,cx:x,cy:x,r:(x-f)/2,fill:`none`,strokeWidth:f})]})})});export{_ as n,j as t};