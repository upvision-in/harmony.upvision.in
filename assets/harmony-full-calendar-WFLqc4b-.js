import{j as e}from"./vendor-query-DyyXhRN0.js";import{R as Pe,r as n}from"./vendor-react-leTgguca.js";import{F as Le,b as Ie,c as Ve,d as ze,i as Ae,a as Oe}from"./vendor-calendar-S-Ps-L85.js";import{H as se}from"./harmony-dialog-NNSHKND9.js";import{H as Re}from"./HarmonyForm-B9v8fc9z.js";import{V as Ye,C as $}from"./constants-pKRqGfLk.js";import{x as ae,H as Fe,K as He,N as We,o as q,Q as _e,V as qe,r as K,L as Ke,e as U,g as Ue}from"./vendor-ui-VU4Nh7EP.js";import{b as oe,g as ne,c as B,s as Be,a as Xe}from"./utils-DpwCdslZ.js";import{a as de}from"./leaveService-BlBDecUo.js";import{g as Ge}from"./index-DAkO_5t0.js";import{a as Qe,D as Je}from"./enums-BUGXUj1j.js";import{j as Ze,d as er,k as rr,c as tr,f as F,p as le}from"./vendor-utils-CQ2Pv2WG.js";(function(){try{var l=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},h=new l.Error().stack;h&&(l._sentryDebugIds=l._sentryDebugIds||{},l._sentryDebugIds[h]="ccc90557-1424-4aa0-ac3a-8d44d9ce8854",l._sentryDebugIdIdentifier="sentry-dbid-ccc90557-1424-4aa0-ac3a-8d44d9ce8854")}catch{}})();const sr=({currentView:l,handleViewChange:h})=>e.jsx("div",{className:"flex flex-wrap items-center gap-2",children:Ye.map(f=>e.jsx("div",{className:"flex items-center bg-muted border border-border rounded-lg p-0.5",children:f.views.map(y=>e.jsx("button",{onClick:()=>h(y.key),"aria-pressed":l===y.key,className:`px-3 py-1 text-[11px] font-bold rounded-md transition-all ${l===y.key?"bg-card text-foreground shadow-sm border border-border":"text-muted-foreground hover:text-foreground"}`,children:y.label},y.key))},f.label))}),ar=({teamMembers:l,selectedMembers:h,toggleAllMembers:f,handleMemberToggle:y})=>{const[D,j]=Pe.useState(""),T=h.length===l.length,C=h.length===0,E=l.filter(p=>p.name.toLowerCase().includes(D.toLowerCase()));return e.jsxs("div",{className:"flex flex-col gap-4 w-full",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsxs("div",{className:"relative group",children:[e.jsx(ae,{className:"absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground group-focus-within:text-primary transition-colors"}),e.jsx("input",{type:"text",placeholder:"Search team members...",value:D,onChange:p=>j(p.target.value),className:"pl-9 pr-4 py-1.5 bg-muted/50 border border-border rounded-xl text-xs font-medium placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all w-64"})]}),e.jsxs("div",{className:"flex items-center gap-1.5",children:[e.jsxs("button",{onClick:()=>f(!0),className:`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[11px] font-black uppercase tracking-wider transition-all ${T?"bg-foreground text-background border-transparent":"bg-card text-muted-foreground border-border hover:bg-muted"}`,children:[e.jsx(Fe,{className:"w-3.5 h-3.5"}),"Select All"]}),e.jsxs("button",{onClick:()=>f(!1),className:`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[11px] font-black uppercase tracking-wider transition-all ${C?"bg-foreground text-background border-transparent":"bg-card text-muted-foreground border-border hover:bg-muted"}`,children:[e.jsx(He,{className:"w-3.5 h-3.5"}),"Clear"]})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2 max-h-32 overflow-y-auto pr-2 custom-scrollbar",children:[E.map(p=>{const S=h.includes(p.id);return e.jsxs("button",{onClick:()=>y(p.id),className:`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-medium transition-all border select-none ${S?"shadow-sm":"bg-card text-muted-foreground border-border hover:border-border/80"}`,style:S?{backgroundColor:`${p.hexColor}15`,color:p.hexColor,borderColor:`${p.hexColor}40`}:{},children:[e.jsx("span",{className:`w-3.5 h-3.5 rounded-full flex items-center justify-center shrink-0 transition-all ${S?"bg-current":"border-2 border-border"}`,style:S?{opacity:.2}:{},children:S&&e.jsx(We,{className:"w-2.5 h-2.5 text-white"})}),e.jsx("span",{className:"uppercase tracking-widest",children:p.name})]},p.id)}),E.length===0&&e.jsxs("span",{className:"text-muted-foreground italic text-[11px] flex items-center gap-2 py-2",children:[e.jsx(ae,{className:"w-3.5 h-3.5"})," No matching members found."]})]})]})},br=({schedules:l,members:h,publicHolidays:f=[],leaves:y=[],extraShifts:D=[],initialDate:j,editable:T=!1,planFixed:C=!1,showMemberFilter:E=!1,onDayEdit:p,toolbarActions:S,isLoading:ie=!1,onDateContextMenu:H,onDateChange:ce})=>{const X=n.useRef(null),G=n.useRef(null),[b,V]=n.useState(j??new Date),[me,pe]=n.useState(j);j!==me&&(pe(j),j&&V(j));const[v,ue]=n.useState("dayGridMonth"),[P,xe]=n.useState(!0),[z,W]=n.useState([]),[c,A]=n.useState(null),[O,R]=n.useState(null),[Q,Y]=n.useState(!1),[fe,J]=n.useState(!1),[Z,L]=n.useState(null),[g,ee]=n.useState(null),[he,re]=n.useState(!1),te=n.useRef(b);n.useEffect(()=>{const r=te.current;te.current=b,!(r.getFullYear()===b.getFullYear()&&r.getMonth()===b.getMonth())&&ce?.(b)},[b]),n.useEffect(()=>{const r=X.current?.getApi();r&&(r.gotoDate(b),r.changeView(v))},[b,v]);const i=n.useMemo(()=>{const r=new Map;let a=0;for(const o of l){const t=oe(o);if(!r.has(t)){const s=$[a%$.length];r.set(t,{id:t,name:ne(o),fullName:o.userProfile?.fullName,email:o.userProfile?.email,bgClass:s.bgClass,hexColor:s.hexColor,scheduleId:o.id}),a++}}for(const o of h??[]){if([...r.keys()].some(s=>s.toLowerCase()===o.id.toLowerCase()))continue;const t=$[a%$.length];r.set(o.id,{id:o.id,name:o.firstName||o.fullName,fullName:o.fullName,bgClass:t.bgClass,hexColor:t.hexColor}),a++}if(r.size===1){const[o,t]=Array.from(r.entries())[0];r.set(o,{...t,bgClass:$[0].bgClass,hexColor:$[0].hexColor})}return Array.from(r.values())},[l,h]),[be,ge]=n.useState([]);i!==be&&(ge(i),i.length>0&&z.length===0&&W(i.map(r=>r.id)));const _=n.useMemo(()=>new Set((f??[]).map(r=>r.date.slice(0,10))),[f]),ye=n.useMemo(()=>{const r=[],a=new Map(i.map(t=>[t.id,t])),o=z.map(t=>t.toLowerCase());if(P)for(const t of f??[]){const s=t.date.slice(0,10);r.push({id:`holiday-bg-${s}`,date:s,allDay:!0,display:"background",color:"var(--color-warning, #fde68a)"}),r.push({id:`holiday-${s}`,title:t.name,date:s,allDay:!0,backgroundColor:"var(--color-warning)",borderColor:"var(--color-warning)",textColor:"var(--color-warning-foreground)",extendedProps:{type:"public-holiday",description:t.description}})}for(const t of l){if(!t?.days)continue;const s=oe(t),u=s.toLowerCase(),x=Array.from(a.values()).find(d=>d.id.toLowerCase()===u);for(const d of t.days){const m=d.date.slice(0,10);if(!d.shiftType){d.dayType==="WeeklyOff"&&!_.has(m)&&r.push({id:`weekend-bg-${m}-${s}`,date:m,allDay:!0,display:"background",color:"var(--color-muted)",extendedProps:{type:"weekend-background"}});continue}if(d.shiftType.toLowerCase().includes("holiday")){P&&!_.has(m)&&r.push({id:`sched-holiday-tile-${m}-${s}`,title:B(d.shiftType),date:m,allDay:!0,extendedProps:{type:"public-holiday"}});continue}if(x&&o.includes(u)){const k=ne(t),M=i.length>1,N=d.dayType==="WeeklyOff"||d.workDescription&&d.workDescription.startsWith("Extra Shift:"),I=M?`${k} — ${B(d.shiftType)}`:B(d.shiftType);r.push({id:`shift-${m}-${s}`,title:I,date:m,className:N?"premium-extra-shift":"premium-member-shift",extendedProps:{type:"member-shift",member:x,task:d.workDescription,isEditable:d.isEditable,scheduleId:t.id,scheduleStatus:t.status,isExtraShift:N}})}}}for(const t of y??[]){const s=t.leaveDate.slice(0,10),u=t.userProfileId.toLowerCase();if(o.includes(u)){const x=Array.from(a.values()).find(N=>N.id.toLowerCase()===u),d=x?x.name:"Member",m=i.length>1,w="id"in t?t.id:`${t.userProfileId}-${s}`,k="isPending"in t?t.isPending:t.status==="Submitted",M="leaveType"in t?`${de.leaveType[t.leaveType]}${k?" · Pending":""}`:`${de.leaveSize[t.leaveSize]}${k?" · Pending":""}`;r.push({id:`leave-${w}`,title:m?`${d} — Leave`:"Leave",date:s,allDay:!0,className:"premium-leave-event",extendedProps:{type:"leave-request",leaveDetail:M,isPending:k},backgroundColor:"transparent",borderColor:"transparent",textColor:"var(--color-foreground)"}),r.push({id:`leave-bg-${w}`,date:s,allDay:!0,display:"background",backgroundColor:"var(--color-muted)"})}}for(const t of D??[]){if(t.status==="Rejected"||t.status==="Cancelled")continue;const s=t.date.slice(0,10),u=t.userProfileId.toLowerCase();if(o.includes(u)){const x=Array.from(a.values()).find(M=>M.id.toLowerCase()===u),d=t.userFullName||(x?x.name:"Member"),m=Be(t.shiftType),k=i.length>1?`${d} — ${m} (EXTRA)`:`${m} (EXTRA)`;r.push({id:`extra-shift-${t.id}`,title:k,date:s,className:"premium-extra-shift",extendedProps:{type:"extra-shift",member:x,task:t.notes,isPending:t.status==="Requested",isExtraShift:!0,extraShiftId:t.id}})}}return r},[l,D,f,_,i,z,P,y]),ve=n.useCallback(()=>V(r=>v==="multiMonthYear"?Ze(r):er(r,1)),[v]),we=n.useCallback(()=>V(r=>v==="multiMonthYear"?rr(r,1):tr(r,1)),[v]),Ne=n.useCallback(()=>V(new Date),[]),je=n.useCallback(r=>ue(r),[]),ke=v==="multiMonthYear"?`${b.getFullYear()}`:F(b,"MMMM yyyy"),Ce=n.useCallback(r=>W(r?i.map(a=>a.id):[]),[i]),Se=n.useCallback(r=>W(a=>a.includes(r)?a.filter(o=>o!==r):[...a,r]),[]),Me=n.useCallback(r=>{if(!T)return;const a=l[0];if(!a)return;const o=a.days?.find(t=>t.date.slice(0,10)===r.dateStr);o?.isEditable&&(L(null),A(o),R(a.id),Y(!0))},[T,l]),Te=n.useCallback(r=>{const{type:a,member:o,task:t,scheduleId:s,isEditable:u}=r.event.extendedProps;if(a!=="member-shift")return;if(i.length>1){const w=r.event.startStr.slice(0,10),M=l.find(I=>I.id===s)?.days.find(I=>I.date.slice(0,10)===w);let N=r.event.title;N.includes(" — ")&&(N=N.split(" — ")[1]),ee({userName:o?.name||"Unknown Member",date:w,shiftType:N,dayType:M?.dayType||"WorkDay",workDescription:t||"No description provided.",member:o}),re(!0);return}if(!T||!u)return;const d=l[0];if(!d)return;const m=d.days?.find(w=>w.date.slice(0,10)===r.event.startStr.slice(0,10));m&&(L(null),A(m),R(d.id),Y(!0))},[l,T,i.length]),$e=n.useMemo(()=>{if(c)return{MonthId:O||"",Date:c.date||"",DayType:c.dayType||"",ShiftType:c.shiftType||"",WorkDescription:c.workDescription||""}},[c,O]),De=n.useCallback(async r=>{if(!c?.date||!p)return;const a=r.MonthId??r.monthId??O,o=r.Date??r.date??c.date,t=r.DayType??r.dayType,s=r.ShiftType??r.shiftType,u=r.WorkDescription??r.workDescription;if(!a||!o)return;const x={monthId:a,date:o,dayType:C?c.dayType:t||Qe.WorkDay,shiftType:C?c.shiftType||null:s||null,workDescription:u?String(u):""};L(null),J(!0);try{await p(x),Y(!1),R(null),A(null)}catch(d){L(Ge(d))}finally{J(!1)}},[c,O,p,C]),Ee=n.useCallback(r=>{H&&(r.el.oncontextmenu=a=>{a.preventDefault();const o=r.el.getAttribute("data-date")||F(r.date,"yyyy-MM-dd");H(o,a.pageX,a.pageY)})},[H]);return e.jsxs("div",{className:"section-card overflow-hidden",children:[e.jsxs("div",{className:"px-8 py-5 border-b border-border flex flex-wrap items-center justify-between gap-5",children:[e.jsxs("div",{className:"flex items-center gap-4",children:[e.jsx("div",{className:"w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shadow-sm",children:e.jsx(q,{className:"w-5 h-5 text-primary"})}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-bold text-foreground leading-tight tracking-tight",children:ke}),e.jsx("p",{className:"text-muted-foreground text-[11px] mt-0.5 font-semibold uppercase tracking-widest",children:"Work Schedule Overview"})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsxs("div",{className:"flex items-center bg-muted/50 rounded-xl p-1",children:[e.jsx("button",{onClick:ve,className:"p-2 text-muted-foreground hover:text-foreground hover:bg-card rounded-lg transition-all",children:e.jsx(_e,{className:"w-4 h-4"})}),e.jsx("button",{onClick:Ne,className:"px-5 py-2 text-xs font-bold text-foreground hover:bg-card rounded-lg transition-all uppercase tracking-widest",children:"Today"}),e.jsx("button",{onClick:we,className:"p-2 text-muted-foreground hover:text-foreground hover:bg-card rounded-lg transition-all",children:e.jsx(qe,{className:"w-4 h-4"})})]}),e.jsx("div",{className:"h-7 w-px bg-border mx-0.5 hidden sm:block"}),e.jsx("div",{className:"hidden lg:block",children:e.jsx(sr,{currentView:v,handleViewChange:je})}),S]})]}),e.jsxs("div",{className:"px-6 py-3.5 flex flex-wrap items-center gap-4 bg-muted/20 border-b border-border",children:[e.jsxs("button",{onClick:()=>xe(r=>!r),className:`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-semibold transition-all ${P?"bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-400 shadow-sm":"bg-card border-border text-muted-foreground hover:border-border hover:bg-muted"}`,children:[e.jsx(K,{className:"w-3.5 h-3.5"}),P?`Holidays Visible (${f?.length??0})`:"Holidays Hidden"]}),!E&&i.length>0&&e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"w-px h-5 bg-border hidden sm:block"}),e.jsxs("div",{className:"flex items-center gap-3 overflow-x-auto no-scrollbar py-0.5",children:[i.slice(0,8).map(r=>e.jsxs("div",{className:"flex items-center gap-1.5 shrink-0",children:[e.jsx("div",{className:`w-2.5 h-2.5 rounded-full ${r.bgClass} ring-2 ring-card shadow-sm`}),e.jsx("span",{className:"text-[11px] font-semibold text-foreground",children:r.name.split(" ")[0]})]},r.id)),i.length>8&&e.jsxs("span",{className:"text-[11px] font-bold text-muted-foreground",children:["+",i.length-8," more"]})]})]})]}),E&&e.jsx("div",{className:"px-6 pb-5 pt-3 border-b border-border",children:e.jsx(ar,{teamMembers:i,selectedMembers:z,toggleAllMembers:Ce,handleMemberToggle:Se})}),e.jsxs("div",{className:"p-6 relative",children:[ie&&e.jsx("div",{className:"absolute inset-0 z-10 flex items-center justify-center bg-background/60 rounded-xl",children:e.jsxs("div",{className:"flex flex-col items-center gap-3 text-muted-foreground",children:[e.jsx(Ke,{className:"w-6 h-6 animate-spin text-primary"}),e.jsx("p",{className:"text-xs font-semibold",children:"Loading schedule…"})]})}),e.jsx(Le,{ref:X,plugins:[Ie,Ve,ze,Ae,Oe],initialView:v,initialDate:b,headerToolbar:!1,events:ye,dateClick:Me,eventClick:Te,dayCellDidMount:Ee,height:"auto",dayMaxEvents:4,firstDay:0,multiMonthMaxColumns:3,eventContent:r=>{const{type:a,member:o,description:t}=r.event.extendedProps;if(a==="holiday-background"||a==="weekend-background")return null;if(a==="public-holiday")return e.jsxs("div",{className:"px-2 py-1 rounded-md text-[10px] font-semibold bg-amber-100 text-amber-800 flex items-center gap-1.5 w-full",title:t??r.event.title,children:[e.jsx(K,{className:"w-3 h-3 shrink-0 text-amber-600"}),e.jsx("span",{className:"truncate",children:r.event.title})]});if(a==="member-shift"){const s=o,u=r.event.extendedProps.isExtraShift,x=r.event.title.split(" — ").pop(),d=i.length>1;return e.jsxs("div",{className:"flex items-center gap-2 px-2.5 py-1 rounded-md transition-all",style:{borderLeft:`2px solid ${s.hexColor}`,backgroundColor:`${s.hexColor}15`},children:[e.jsx("span",{className:"text-[10px] font-medium truncate",style:{color:s.hexColor},children:d?`${s.name.split(" ")[0]}: ${x}`:x}),u&&e.jsx("span",{className:"px-1.5 py-0.5 bg-emerald-500 text-white text-[8px] font-black rounded uppercase tracking-tighter leading-none shrink-0",children:"Extra"})]})}if(a==="extra-shift"){const s=r.event.extendedProps.isPending;return e.jsxs("div",{className:`flex items-center gap-1.5 px-2 py-1 rounded-md border-l-2 border-emerald-500 bg-emerald-500/10 ${s?"opacity-60 border-dashed":""}`,title:s?"Extra shift — waiting for approval":"Extra shift",children:[s&&e.jsx(U,{className:"w-2.5 h-2.5 shrink-0 text-muted-foreground","aria-label":"Pending"}),e.jsx("span",{className:"text-[10px] font-medium truncate text-foreground",children:r.event.title})]})}if(a==="leave-request"){const s=r.event.extendedProps.isPending;return e.jsxs("div",{className:`flex items-center gap-2 px-2 py-1 rounded-md bg-primary/5 border-l-2 border-primary/30 ${s?"opacity-60 border-dashed":""}`,children:[s?e.jsx(U,{className:"w-2.5 h-2.5 text-muted-foreground","aria-label":"Pending"}):e.jsx(q,{className:"w-2.5 h-2.5 text-primary/60"}),e.jsxs("div",{className:"flex flex-col min-w-0",children:[e.jsx("span",{className:"text-[10px] font-bold text-foreground truncate leading-tight",children:r.event.title}),e.jsx("span",{className:"text-[8px] font-medium text-muted-foreground uppercase tracking-wide",children:r.event.extendedProps.leaveDetail})]})]})}return e.jsx("div",{className:"px-1.5 py-0.5 text-[11px] font-medium text-foreground",children:r.event.title})},noEventsContent:()=>e.jsx("div",{className:"text-center py-16 bg-muted/30 rounded-2xl border border-dashed border-border m-8",children:e.jsx("p",{className:"text-muted-foreground text-sm font-medium",children:"No events listed for this period."})})})]}),e.jsx("style",{children:`
        .fc {
          --fc-border-color: var(--color-border);
          --fc-today-bg-color: var(--color-muted);
          --fc-page-bg-color: transparent;
          --fc-small-font-size: 0.8em;
        }
        .fc .fc-scrollgrid {
          border: none !important;
          border-radius: 12px;
          overflow: hidden;
        }
        .fc .fc-col-header-cell {
          padding: 14px 0 !important;
          background: var(--color-muted);
          border: none !important;
          border-bottom: 1px solid var(--color-border) !important;
        }
        .fc .fc-col-header-cell-cushion {
          font-size: 11px;
          font-weight: 700;
          color: var(--color-muted-foreground);
          text-transform: uppercase;
          letter-spacing: 0.08em;
          text-decoration: none !important;
        }
        .fc .fc-day {
          border: 1px solid var(--color-border);
        }
        .fc .fc-daygrid-day-number {
          font-size: 12px;
          font-weight: 700;
          color: var(--color-foreground);
          padding: 8px 12px;
          text-decoration: none !important;
        }
        .fc .fc-daygrid-day-number:hover {
          color: var(--color-primary);
        }
        .fc .fc-day-today {
          background-color: var(--color-muted) !important;
        }
        .fc .fc-day-today .fc-daygrid-day-number {
          color: var(--color-primary);
          font-weight: 800;
        }
        .fc .fc-day-today .fc-daygrid-day-frame {
          background: color-mix(in oklab, var(--color-primary) 8%, var(--color-card));
        }
        .fc .fc-daygrid-event {
          margin: 2px 4px !important;
          border: none !important;
          background: transparent !important;
          border-radius: 6px !important;
        }
        .fc .fc-daygrid-more-link {
          font-size: 10px;
          font-weight: 700;
          color: var(--color-primary);
          background: color-mix(in oklab, var(--color-primary) 12%, var(--color-card));
          padding: 2px 7px;
          border-radius: 6px;
          text-transform: uppercase;
          margin-left: 6px;
          letter-spacing: 0.04em;
        }
        .fc .fc-daygrid-more-link:hover {
          background: color-mix(in oklab, var(--color-primary) 20%, var(--color-card));
        }
        .fc-popover {
          background-color: var(--color-card) !important;
          border: 1px solid var(--color-border) !important;
          border-radius: 16px !important;
          box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1) !important;
          z-index: 1000 !important;
          overflow: hidden !important;
        }
        .fc-popover .fc-popover-header {
          background: var(--color-muted) !important;
          padding: 8px 12px !important;
          border-bottom: 1px solid var(--color-border) !important;
          font-weight: 700 !important;
          font-size: 12px !important;
          color: var(--color-foreground) !important;
        }
        .fc-popover .fc-popover-body {
          padding: 8px !important;
          background-color: var(--color-card) !important;
        }
        .fc-popover .fc-daygrid-event {
          margin: 4px 0 !important;
        }
        .fc-theme-standard .fc-list-day-cushion {
          background-color: var(--color-muted);
          font-weight: 700;
          color: var(--color-foreground);
          font-size: 12px;
          letter-spacing: 0.04em;
        }
        .fc .fc-list-event-title {
          font-weight: 600;
          color: var(--color-foreground);
          font-size: 13px;
        }
        .fc .fc-list-event-time {
          color: var(--color-muted-foreground);
          font-size: 11px;
          font-weight: 600;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .ws-label {
          display: block;
          font-size: 10px;
          font-weight: 700;
          color: var(--color-muted-foreground);
          text-transform: uppercase;
          letter-spacing: 0.08em;
          margin-bottom: 6px;
        }
        .ws-section-divider {
          height: 1px;
          background: linear-gradient(to right, transparent, var(--color-border), transparent);
        }
      `}),e.jsxs(se,{open:Q&&!!c,onOpenChange:r=>{r||(Y(!1),R(null),A(null),L(null))},title:"Edit Schedule Entry",description:c?F(le(c.date),"EEEE, dd MMMM yyyy"):"",size:"xl",onSubmit:()=>{G.current=document.getElementById("edit-schedule-day-form"),G.current?.requestSubmit()},submitLabel:"Save Entry",isSubmitting:fe,children:[Z&&e.jsxs("div",{className:"mb-5 p-3.5 bg-destructive/10 border border-destructive/20 rounded-xl flex items-start gap-2.5",children:[e.jsx(Ue,{className:"w-4 h-4 text-destructive shrink-0 mt-0.5"}),e.jsx("p",{className:"text-destructive text-sm font-medium",children:Z})]}),c&&e.jsx(Re,{id:"edit-schedule-day-form",dtoName:"UpdateWorkScheduleDayDTO",onSubmit:De,defaultValues:$e,hideSubmitButton:!0,disabledFields:C?["DayType","ShiftType"]:void 0},`${c.date}-${Q}`),c&&C&&e.jsx("p",{className:"mt-3 text-xs text-muted-foreground",children:"Your plan is submitted, so the day and shift are fixed. Add a work note on or after the day. To change the plan, ask an admin to reopen it."})]}),e.jsx(se,{open:he&&!!g,onOpenChange:r=>{r||(re(!1),ee(null))},title:g?.userName??"",size:"xl",showFooter:!1,children:g&&e.jsxs("div",{className:"space-y-7",children:[e.jsxs("div",{className:"flex items-center gap-4",children:[e.jsx("div",{className:`w-12 h-12 rounded-2xl flex items-center justify-center text-white text-base font-bold shadow-md ring-4 ring-white ${g.member.bgClass}`,children:Xe(g.userName)}),e.jsx("span",{className:"text-muted-foreground text-[10px] font-bold uppercase tracking-wide",children:"Task Details"})]}),e.jsxs("div",{className:"grid grid-cols-3 gap-5",children:[e.jsxs("div",{className:"space-y-2.5",children:[e.jsx("p",{className:"ws-label",children:"Date"}),e.jsxs("div",{className:"flex items-center gap-2.5",children:[e.jsx("div",{className:"w-8 h-8 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0",children:e.jsx(q,{className:"w-3.5 h-3.5 text-primary"})}),e.jsx("span",{className:"text-sm font-semibold text-foreground",children:F(le(g.date),"dd MMM yyyy")})]})]}),e.jsxs("div",{className:"space-y-2.5",children:[e.jsx("p",{className:"ws-label",children:"Shift Type"}),e.jsxs("div",{className:"flex items-center gap-2.5",children:[e.jsx("div",{className:"w-8 h-8 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center shrink-0",children:e.jsx(U,{className:"w-3.5 h-3.5 text-amber-500"})}),e.jsx("span",{className:"text-sm font-semibold text-foreground",children:g.shiftType})]})]}),e.jsxs("div",{className:"space-y-2.5",children:[e.jsx("p",{className:"ws-label",children:"Day Category"}),e.jsxs("div",{className:"flex items-center gap-2.5",children:[e.jsx("div",{className:"w-8 h-8 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0",children:e.jsx(K,{className:"w-3.5 h-3.5 text-emerald-500"})}),e.jsx("span",{className:"text-sm font-semibold text-foreground",children:Je[g.dayType]??g.dayType})]})]})]}),e.jsx("div",{className:"ws-section-divider"}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("p",{className:"ws-label",children:"Work Description"}),e.jsx("div",{className:"bg-muted/30 rounded-2xl border border-border p-5 min-h-30",children:g.workDescription?e.jsx("p",{className:"text-sm text-foreground font-medium leading-relaxed whitespace-pre-wrap",children:g.workDescription.replace(/<[^>]+>/g,"")}):e.jsx("p",{className:"text-sm text-muted-foreground italic",children:"No description provided."})})]})]})})]})};export{br as H};
