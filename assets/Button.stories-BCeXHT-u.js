import{j as e}from"./jsx-runtime-DFAAy_2V.js";import{r as B}from"./index-Bc2G9s8g.js";import{B as a}from"./Button-CvbWMLfo.js";const D={title:"Components/Button",component:a,args:{children:"버튼명"},argTypes:{variant:{control:"inline-radio",options:["solid","text"]},disabled:{control:"boolean"},children:{control:"text"}},parameters:{layout:"centered"}},l={args:{variant:"solid"}},n={args:{variant:"text"}},i={args:{variant:"solid",disabled:!0}},t={parameters:{layout:"padded"},render:()=>{const r={display:"flex",flexDirection:"column",gap:8,alignItems:"flex-start"},o={fontFamily:"var(--font-family-base)",fontSize:12,fontWeight:500,color:"var(--color-system-color-text-secondary)"};return e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(4, max-content)",gap:24,alignItems:"end"},children:["solid","text"].map(s=>e.jsxs(B.Fragment,{children:[e.jsxs("div",{style:r,children:[e.jsxs("span",{style:o,children:[s," · default"]}),e.jsx(a,{variant:s,children:"버튼명"})]}),e.jsxs("div",{style:r,children:[e.jsxs("span",{style:o,children:[s," · hovered"]}),e.jsx(a,{variant:s,className:"hj-force-hovered",children:"버튼명"})]}),e.jsxs("div",{style:r,children:[e.jsxs("span",{style:o,children:[s," · pressed"]}),e.jsx(a,{variant:s,className:"hj-force-pressed",children:"버튼명"})]}),e.jsxs("div",{style:r,children:[e.jsxs("span",{style:o,children:[s," · disabled"]}),e.jsx(a,{variant:s,disabled:!0,children:"버튼명"})]})]},s))})}};var d,c,p;l.parameters={...l.parameters,docs:{...(d=l.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    variant: 'solid'
  }
}`,...(p=(c=l.parameters)==null?void 0:c.docs)==null?void 0:p.source}}};var m,v,u;n.parameters={...n.parameters,docs:{...(m=n.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    variant: 'text'
  }
}`,...(u=(v=n.parameters)==null?void 0:v.docs)==null?void 0:u.source}}};var h,x,y;i.parameters={...i.parameters,docs:{...(h=i.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    variant: 'solid',
    disabled: true
  }
}`,...(y=(x=i.parameters)==null?void 0:x.docs)==null?void 0:y.source}}};var f,g,b,j,S;t.parameters={...t.parameters,docs:{...(f=t.parameters)==null?void 0:f.docs,source:{originalSource:`{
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
}`,...(b=(g=t.parameters)==null?void 0:g.docs)==null?void 0:b.source},description:{story:"The full status matrix from Figma. `default` and `disabled` are real props;\n`hovered`/`pressed` are shown here with forced helper classes, but at runtime\nthey come from :hover / :active — hover the buttons above to see the real thing.",...(S=(j=t.parameters)==null?void 0:j.docs)==null?void 0:S.description}}};const I=["Solid","Text","Disabled","AllStates"];export{t as AllStates,i as Disabled,l as Solid,n as Text,I as __namedExportsOrder,D as default};
