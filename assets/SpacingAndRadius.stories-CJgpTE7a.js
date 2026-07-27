import{j as n}from"./jsx-runtime-DFAAy_2V.js";import"./index-Bc2G9s8g.js";const y={title:"Foundations/Spacing & Radius",parameters:{layout:"fullscreen"}},c=[4,8,12,16,20,24,28,32,36,40,44,48,52,56,60,64,68,72],p=["sm","md","lg","xl","full"],a={render:()=>n.jsx("div",{style:{padding:32,display:"flex",flexDirection:"column",gap:10},children:c.map(e=>n.jsxs("div",{style:{display:"flex",alignItems:"center",gap:16},children:[n.jsxs("code",{style:{width:160,fontFamily:"ui-monospace, monospace",fontSize:12,color:"var(--gray-600)"},children:["--spacing-",e]}),n.jsx("div",{style:{height:16,width:`var(--spacing-${e})`,background:"var(--violet-400)",borderRadius:3}}),n.jsxs("span",{style:{fontSize:12,color:"var(--gray-600)"},children:[e,"px"]})]},e))})},r={render:()=>n.jsx("div",{style:{padding:32,display:"flex",gap:24,flexWrap:"wrap"},children:p.map(e=>n.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:8,alignItems:"center"},children:[n.jsx("div",{style:{width:96,height:96,background:"var(--violet-100)",border:"2px solid var(--violet-400)",borderRadius:`var(--radius-${e})`}}),n.jsxs("code",{style:{fontFamily:"ui-monospace, monospace",fontSize:12,color:"var(--gray-700)"},children:["--radius-",e]})]},e))})};var i,s,o;a.parameters={...a.parameters,docs:{...(i=a.parameters)==null?void 0:i.docs,source:{originalSource:`{
  render: () => <div style={{
    padding: 32,
    display: 'flex',
    flexDirection: 'column',
    gap: 10
  }}>
      {spacings.map(s => <div key={s} style={{
      display: 'flex',
      alignItems: 'center',
      gap: 16
    }}>
          <code style={{
        width: 160,
        fontFamily: 'ui-monospace, monospace',
        fontSize: 12,
        color: 'var(--gray-600)'
      }}>
            --spacing-{s}
          </code>
          <div style={{
        height: 16,
        width: \`var(--spacing-\${s})\`,
        background: 'var(--violet-400)',
        borderRadius: 3
      }} />
          <span style={{
        fontSize: 12,
        color: 'var(--gray-600)'
      }}>{s}px</span>
        </div>)}
    </div>
}`,...(o=(s=a.parameters)==null?void 0:s.docs)==null?void 0:o.source}}};var d,l,t;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: () => <div style={{
    padding: 32,
    display: 'flex',
    gap: 24,
    flexWrap: 'wrap'
  }}>
      {radii.map(r => <div key={r} style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      alignItems: 'center'
    }}>
          <div style={{
        width: 96,
        height: 96,
        background: 'var(--violet-100)',
        border: '2px solid var(--violet-400)',
        borderRadius: \`var(--radius-\${r})\`
      }} />
          <code style={{
        fontFamily: 'ui-monospace, monospace',
        fontSize: 12,
        color: 'var(--gray-700)'
      }}>
            --radius-{r}
          </code>
        </div>)}
    </div>
}`,...(t=(l=r.parameters)==null?void 0:l.docs)==null?void 0:t.source}}};const v=["Spacing","Radius"];export{r as Radius,a as Spacing,v as __namedExportsOrder,y as default};
