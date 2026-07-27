import{j as e}from"./jsx-runtime-DFAAy_2V.js";import{r as N}from"./index-Bc2G9s8g.js";function r({variant:s="solid",children:a,className:t="",...S}){return e.jsx("button",{className:["hj-btn",`hj-btn--${s}`,t].filter(Boolean).join(" "),...S,children:a})}r.__docgenInfo={description:"HJ Button.\n\nNote the design→code translation: in Figma the button has four `status`\nvariants (default / hovered / pressed / disabled). In code, only two of\nthose are a real API — `default` is the base and `disabled` is a prop.\n`hovered` and `pressed` are interaction states the browser handles via the\n`:hover` and `:active` pseudo-classes (see Button.css). Same tokens, but the\nruntime, not the developer, decides when they apply.",methods:[],displayName:"Button",props:{variant:{required:!1,tsType:{name:"union",raw:"'solid' | 'text'",elements:[{name:"literal",value:"'solid'"},{name:"literal",value:"'text'"}]},description:"Maps to the Figma component sets `solid-button` / `text-button`.",defaultValue:{value:"'solid'",computed:!1}},children:{required:!0,tsType:{name:"ReactNode"},description:""},className:{defaultValue:{value:"''",computed:!1},required:!1}},composes:["ButtonHTMLAttributes"]};const I={title:"Components/Button",component:r,args:{children:"버튼명"},argTypes:{variant:{control:"inline-radio",options:["solid","text"]},disabled:{control:"boolean"},children:{control:"text"}},parameters:{layout:"centered"}},o={args:{variant:"solid"}},l={args:{variant:"text"}},i={args:{variant:"solid",disabled:!0}},n={parameters:{layout:"padded"},render:()=>{const s={display:"flex",flexDirection:"column",gap:8,alignItems:"flex-start"},a={fontFamily:"var(--font-family-base)",fontSize:12,fontWeight:500,color:"var(--color-system-color-text-secondary)"};return e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(4, max-content)",gap:24,alignItems:"end"},children:["solid","text"].map(t=>e.jsxs(N.Fragment,{children:[e.jsxs("div",{style:s,children:[e.jsxs("span",{style:a,children:[t," · default"]}),e.jsx(r,{variant:t,children:"버튼명"})]}),e.jsxs("div",{style:s,children:[e.jsxs("span",{style:a,children:[t," · hovered"]}),e.jsx(r,{variant:t,className:"hj-force-hovered",children:"버튼명"})]}),e.jsxs("div",{style:s,children:[e.jsxs("span",{style:a,children:[t," · pressed"]}),e.jsx(r,{variant:t,className:"hj-force-pressed",children:"버튼명"})]}),e.jsxs("div",{style:s,children:[e.jsxs("span",{style:a,children:[t," · disabled"]}),e.jsx(r,{variant:t,disabled:!0,children:"버튼명"})]})]},t))})}};var d,c,p;o.parameters={...o.parameters,docs:{...(d=o.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    variant: 'solid'
  }
}`,...(p=(c=o.parameters)==null?void 0:c.docs)==null?void 0:p.source}}};var m,u,h;l.parameters={...l.parameters,docs:{...(m=l.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    variant: 'text'
  }
}`,...(h=(u=l.parameters)==null?void 0:u.docs)==null?void 0:h.source}}};var v,f,y;i.parameters={...i.parameters,docs:{...(v=i.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    variant: 'solid',
    disabled: true
  }
}`,...(y=(f=i.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};var x,g,b,j,B;n.parameters={...n.parameters,docs:{...(x=n.parameters)==null?void 0:x.docs,source:{originalSource:`{
  parameters: {
    layout: 'padded'
  },
  render: () => {
    const cell: React.CSSProperties = {
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      alignItems: 'flex-start'
    };
    const label: React.CSSProperties = {
      fontFamily: 'var(--font-family-base)',
      fontSize: 12,
      fontWeight: 500,
      color: 'var(--color-system-color-text-secondary)'
    };
    return <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(4, max-content)',
      gap: 24,
      alignItems: 'end'
    }}>
        {(['solid', 'text'] as const).map(v => <Fragment key={v}>
            <div style={cell}><span style={label}>{v} · default</span><Button variant={v}>버튼명</Button></div>
            <div style={cell}><span style={label}>{v} · hovered</span><Button variant={v} className="hj-force-hovered">버튼명</Button></div>
            <div style={cell}><span style={label}>{v} · pressed</span><Button variant={v} className="hj-force-pressed">버튼명</Button></div>
            <div style={cell}><span style={label}>{v} · disabled</span><Button variant={v} disabled>버튼명</Button></div>
          </Fragment>)}
      </div>;
  }
}`,...(b=(g=n.parameters)==null?void 0:g.docs)==null?void 0:b.source},description:{story:"The full status matrix from Figma. `default` and `disabled` are real props;\n`hovered`/`pressed` are shown here with forced helper classes, but at runtime\nthey come from :hover / :active — hover the buttons above to see the real thing.",...(B=(j=n.parameters)==null?void 0:j.docs)==null?void 0:B.description}}};const w=["Solid","Text","Disabled","AllStates"];export{n as AllStates,i as Disabled,o as Solid,l as Text,w as __namedExportsOrder,I as default};
