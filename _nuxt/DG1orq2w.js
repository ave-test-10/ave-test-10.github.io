//# allFunctionsCalledOnLoad
import{s as e}from"./Cu_xJmJ7.js";import{E as t,On as n,_ as r,b as i,g as a,k as o,mt as s,nr as c,rr as l,xt as u,y as d}from"./BE8L_o33.js";import{I as f}from"./CjecjIdV.js";import{g as p}from"./D1-_RA0E.js";import{p as m,t as h}from"./Bfz_M96A.js";var g=e(p(),1);function _(e,t,n=(0,g.default)().format(`YYYY-MM-DD`)){let r=(0,g.default)(e).startOf(`month`).add(t,`month`);return r.isSame(n,`month`)?n:r.endOf(`month`).format(`YYYY-MM-DD`)}function v(e){let t=Number(e||0);return t<0?{bg:`var(--fall-two)`,color:`var(--market-down)`}:t>2e3?{bg:`var(--rise-one-30)`,color:`var(--market-up)`}:t>0?{bg:`var(--rise-two)`,color:`var(--market-up)`}:{bg:`var(--rise-one-3)`,color:`var(--third-text)`}}function y(e){return`${Number(e)>0?`+`:``}${m(e||0)}`}var b=(e,t)=>t?`$`+h(e):m(e);function x(e,t,n=b){let r=Number(e.profit||0),i=`color: var(--market-up)`,a=`color: var(--market-down)`;return`
    <div>
      <div class="text-12px color-[--main-text] mb-12px">${(0,g.default)(e.date).format(`YYYY-MM-DD`)}</div>
      <div class="text-12px color-[--third-text] flex items-center gap-16px">
        <div class="flex flex-col items-center gap-4px">
          <span class="lh-16px">${t(r>0?`dailyProfit`:`dailyLoss`)}</span>
          <span class="lh-16px" style="color: ${v(r).color}">${n(Math.abs(r))}</span>
        </div>
        <div class="flex flex-col items-center gap-4px">
          <span class="lh-16px">${t(`dailyTxns`)}</span>
          <span class="lh-16px"><span style="${i}">${e.total_buy_count||0}</span>/<span style="${a}">${e.total_sell_count||0}</span></span>
        </div>
        <div class="flex flex-col items-center gap-4px">
          <span class="lh-16px">${t(`dailyVolume`)}</span>
          <span class="lh-16px"><span style="${i}">${n(Math.abs(e.buy_volume||0),!0)}</span>/<span style="${a}">${n(Math.abs(e.sell_volume||0),!0)}</span></span>
        </div>
      </div>
    </div>
  `}function S(){return{backgroundColor:f(`--bg-module`),borderColor:f(`--divider-1`),borderWidth:1,padding:12,extraCssText:`border-radius: 8px; box-shadow: none;`}}var C=`--el-popover-bg-color: var(--bg-module); --el-bg-color-overlay: var(--bg-module); --el-popover-border-color: var(--divider-1); --el-popover-padding: 12px; border-radius: 8px; box-shadow: none`,w={key:0,class:`font-500`},T=Object.assign(o({__name:`pnlDayCell`,props:{date:{},profit:{},sold:{type:Boolean},selected:{type:Boolean}},setup(e){let o=e,f=a(()=>o.profit!==null&&(!!Number(o.profit)||!!o.sold)),p=a(()=>{let e=Number(o.profit||0);return e<0?{bg:`color-mix(in srgb, var(--market-down) 10%, transparent)`,color:`var(--market-down)`}:e>0?{bg:`color-mix(in srgb, var(--market-up) 10%, transparent)`,color:`var(--market-up)`}:{bg:`var(--deepen-3)`,color:o.profit!==null&&!(0,g.default)(o.date).isAfter((0,g.default)(),`day`)?`var(--fg-1)`:`var(--fg-3)`}});return(a,o)=>(s(),i(`div`,{class:`flex flex-col items-center justify-center h-full min-h-42px box-border rounded-4px cursor-pointer text-11px lh-normal`,style:c({background:n(p).bg,color:n(p).color,boxShadow:e.selected?`inset 0 0 0 1px currentColor`:void 0})},[r(`span`,null,l(n(g.default)(e.date).format(`D`)),1),n(f)?(s(),i(`span`,w,[u(a.$slots,`default`,{},()=>[t(l(n(y)(e.profit)),1)])])):d(``,!0)],4))}}),{__name:`PnlCalendarPnlDayCell`});export{_ as a,x as i,C as n,S as r,T as t};