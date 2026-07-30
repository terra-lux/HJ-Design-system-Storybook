import{j as e}from"./jsx-runtime-DFAAy_2V.js";import{r as g}from"./index-Bc2G9s8g.js";import{B as s}from"./Button-CvbWMLfo.js";const C={title:"Overview",parameters:{layout:"fullscreen",docs:{description:{component:`A single "system at a glance" page that renders every foundation and
component together — the view Storybook's per-story sidebar can't give you.
Doubles as the portfolio screenshot for the design-system case.`}}}},x=[0,50,100,200,300,400,500,600,700,800,900].map(n=>`gray-${n}`),h=[50,100,200,300,400,500,600,700,800,900].map(n=>`violet-${n}`),v=["caption-regular","caption-medium","caption-bold","paragraph-14-regular","paragraph-14-medium","paragraph-14-bold","paragraph-16-regular","paragraph-16-medium","paragraph-16-bold"],f=[4,8,12,16,24,32,48,64],u=["sm","md","lg","xl","full"],j=["color-system-color-primary","color-system-color-text-primary","color-system-color-text-secondary","color-system-color-background-gray","color-system-color-background-violet","color-system-color-error"],b={fontFamily:"var(--font-family-base)",color:"var(--gray-900)",padding:48,maxWidth:1160,margin:"0 auto"},i={font:"700 13px/1 var(--font-family-base)",letterSpacing:1,textTransform:"uppercase",color:"#979797",margin:"0 0 18px"},t={border:"1px solid var(--gray-300)",borderRadius:"var(--radius-lg)",padding:28,marginBottom:24},d={fontFamily:"ui-monospace, monospace",fontSize:11,color:"#979797"};function a({name:n,big:l,label:y}){return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:6,width:l?118:64},children:[e.jsx("div",{style:{height:l?56:40,borderRadius:8,background:`var(--${n})`,border:"1px solid var(--gray-200)"}}),e.jsx("code",{style:{...d,fontSize:10},children:y??n})]})}function r({label:n,children:l}){return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:8,alignItems:"flex-start"},children:[e.jsx("span",{style:{fontSize:12,fontWeight:500,color:"#979797"},children:n}),l]})}const o={name:"전체 보기",render:()=>e.jsxs("div",{style:b,children:[e.jsxs("header",{style:{marginBottom:44},children:[e.jsx("h1",{style:{font:"700 34px/1.2 var(--font-family-base)",margin:"0 0 8px"},children:"HJ Design System"}),e.jsx("p",{style:{margin:0,color:"var(--gray-600)",fontSize:16},children:"Tokens → Semantic → Components · system at a glance"})]}),e.jsxs("section",{style:t,children:[e.jsx("h2",{style:i,children:"Color · Primitives"}),e.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:12,marginBottom:18},children:x.map(n=>e.jsx(a,{name:n},n))}),e.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:12,marginBottom:24},children:[h.map(n=>e.jsx(a,{name:n},n)),e.jsx(a,{name:"red-500"})]}),e.jsx("h2",{style:i,children:"Color · Semantic"}),e.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:12},children:j.map(n=>e.jsx(a,{name:n,big:!0,label:n.replace("color-system-","")},n))})]}),e.jsxs("section",{style:t,children:[e.jsx("h2",{style:i,children:"Typography"}),e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:v.map(n=>e.jsxs("div",{style:{display:"flex",alignItems:"baseline",gap:20},children:[e.jsx("code",{style:{...d,width:200},children:n}),e.jsx("span",{className:`text-${n}`,children:"다람쥐 헌 쳇바퀴에 타고파 · Ag 123"})]},n))})]}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:24,marginBottom:24},children:[e.jsxs("section",{style:{...t,marginBottom:0},children:[e.jsx("h2",{style:i,children:"Spacing"}),e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8},children:f.map(n=>e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12},children:[e.jsxs("code",{style:{...d,width:110},children:["spacing-",n]}),e.jsx("div",{style:{height:14,width:`var(--spacing-${n})`,background:"var(--violet-400)",borderRadius:3}}),e.jsxs("span",{style:{fontSize:11,color:"#979797"},children:[n,"px"]})]},n))})]}),e.jsxs("section",{style:{...t,marginBottom:0},children:[e.jsx("h2",{style:i,children:"Radius"}),e.jsx("div",{style:{display:"flex",gap:16,flexWrap:"wrap"},children:u.map(n=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:6,alignItems:"center"},children:[e.jsx("div",{style:{width:64,height:64,background:"var(--violet-100)",border:"2px solid var(--violet-400)",borderRadius:`var(--radius-${n})`}}),e.jsxs("code",{style:{...d,fontSize:10},children:["radius-",n]})]},n))})]})]}),e.jsxs("section",{style:t,children:[e.jsx("h2",{style:i,children:"Components · Button"}),e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(4, max-content)",gap:20,alignItems:"end"},children:["solid","text"].map(n=>e.jsxs(g.Fragment,{children:[e.jsx(r,{label:`${n} · default`,children:e.jsx(s,{variant:n,children:"버튼명"})}),e.jsx(r,{label:`${n} · hovered`,children:e.jsx(s,{variant:n,className:"hj-force-hovered",children:"버튼명"})}),e.jsx(r,{label:`${n} · pressed`,children:e.jsx(s,{variant:n,className:"hj-force-pressed",children:"버튼명"})}),e.jsx(r,{label:`${n} · disabled`,children:e.jsx(s,{variant:n,disabled:!0,children:"버튼명"})})]},n))})]}),e.jsxs("section",{style:{...t,background:"var(--violet-50)",borderColor:"var(--violet-200)",marginBottom:0},children:[e.jsx("h2",{style:{...i,color:"var(--violet-600)"},children:"Coverage — 정직한 구축 현황"}),e.jsxs("div",{style:{display:"flex",gap:56,flexWrap:"wrap"},children:[e.jsxs("div",{children:[e.jsx("div",{style:{fontSize:13,fontWeight:700,color:"var(--gray-700)",marginBottom:10},children:"✅ Built"}),e.jsxs("ul",{style:{margin:0,paddingLeft:18,color:"var(--gray-700)",fontSize:14,lineHeight:1.8},children:[e.jsx("li",{children:"Color tokens (Primitives · Semantic)"}),e.jsx("li",{children:"Typography scale"}),e.jsx("li",{children:"Spacing · Radius"}),e.jsx("li",{children:"Button (solid · text)"})]})]}),e.jsxs("div",{children:[e.jsx("div",{style:{fontSize:13,fontWeight:700,color:"#979797",marginBottom:10},children:"⬜ Planned"}),e.jsxs("ul",{style:{margin:0,paddingLeft:18,color:"#979797",fontSize:14,lineHeight:1.8},children:[e.jsx("li",{children:"TextField · Select · ListItem"}),e.jsx("li",{children:"AppBar · BottomNavigation"}),e.jsx("li",{children:"Heading type scale (16px+)"})]})]})]})]})]})};var c,p,m;o.parameters={...o.parameters,docs:{...(c=o.parameters)==null?void 0:c.docs,source:{originalSource:`{
  name: '전체 보기',
  render: () => <div style={wrap}>
      <header style={{
      marginBottom: 44
    }}>
        <h1 style={{
        font: '700 34px/1.2 var(--font-family-base)',
        margin: '0 0 8px'
      }}>HJ Design System</h1>
        <p style={{
        margin: 0,
        color: 'var(--gray-600)',
        fontSize: 16
      }}>
          Tokens → Semantic → Components · system at a glance
        </p>
      </header>

      <section style={card}>
        <h2 style={sectionTitle}>Color · Primitives</h2>
        <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 12,
        marginBottom: 18
      }}>
          {grays.map(n => <Sw key={n} name={n} />)}
        </div>
        <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 12,
        marginBottom: 24
      }}>
          {violets.map(n => <Sw key={n} name={n} />)}
          <Sw name="red-500" />
        </div>
        <h2 style={sectionTitle}>Color · Semantic</h2>
        <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 12
      }}>
          {semantic.map(n => <Sw key={n} name={n} big label={n.replace('color-system-', '')} />)}
        </div>
      </section>

      <section style={card}>
        <h2 style={sectionTitle}>Typography</h2>
        <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 12
      }}>
          {typeStyles.map(s => <div key={s} style={{
          display: 'flex',
          alignItems: 'baseline',
          gap: 20
        }}>
              <code style={{
            ...mono,
            width: 200
          }}>{s}</code>
              <span className={\`text-\${s}\`}>다람쥐 헌 쳇바퀴에 타고파 · Ag 123</span>
            </div>)}
        </div>
      </section>

      <div style={{
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 24,
      marginBottom: 24
    }}>
        <section style={{
        ...card,
        marginBottom: 0
      }}>
          <h2 style={sectionTitle}>Spacing</h2>
          <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 8
        }}>
            {spacings.map(s => <div key={s} style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12
          }}>
                <code style={{
              ...mono,
              width: 110
            }}>spacing-{s}</code>
                <div style={{
              height: 14,
              width: \`var(--spacing-\${s})\`,
              background: 'var(--violet-400)',
              borderRadius: 3
            }} />
                <span style={{
              fontSize: 11,
              color: '#979797'
            }}>{s}px</span>
              </div>)}
          </div>
        </section>
        <section style={{
        ...card,
        marginBottom: 0
      }}>
          <h2 style={sectionTitle}>Radius</h2>
          <div style={{
          display: 'flex',
          gap: 16,
          flexWrap: 'wrap'
        }}>
            {radii.map(r => <div key={r} style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 6,
            alignItems: 'center'
          }}>
                <div style={{
              width: 64,
              height: 64,
              background: 'var(--violet-100)',
              border: '2px solid var(--violet-400)',
              borderRadius: \`var(--radius-\${r})\`
            }} />
                <code style={{
              ...mono,
              fontSize: 10
            }}>radius-{r}</code>
              </div>)}
          </div>
        </section>
      </div>

      <section style={card}>
        <h2 style={sectionTitle}>Components · Button</h2>
        <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, max-content)',
        gap: 20,
        alignItems: 'end'
      }}>
          {(['solid', 'text'] as const).map(v => <Fragment key={v}>
              <BtnCell label={\`\${v} · default\`}><Button variant={v}>버튼명</Button></BtnCell>
              <BtnCell label={\`\${v} · hovered\`}><Button variant={v} className="hj-force-hovered">버튼명</Button></BtnCell>
              <BtnCell label={\`\${v} · pressed\`}><Button variant={v} className="hj-force-pressed">버튼명</Button></BtnCell>
              <BtnCell label={\`\${v} · disabled\`}><Button variant={v} disabled>버튼명</Button></BtnCell>
            </Fragment>)}
        </div>
      </section>

      <section style={{
      ...card,
      background: 'var(--violet-50)',
      borderColor: 'var(--violet-200)',
      marginBottom: 0
    }}>
        <h2 style={{
        ...sectionTitle,
        color: 'var(--violet-600)'
      }}>Coverage — 정직한 구축 현황</h2>
        <div style={{
        display: 'flex',
        gap: 56,
        flexWrap: 'wrap'
      }}>
          <div>
            <div style={{
            fontSize: 13,
            fontWeight: 700,
            color: 'var(--gray-700)',
            marginBottom: 10
          }}>✅ Built</div>
            <ul style={{
            margin: 0,
            paddingLeft: 18,
            color: 'var(--gray-700)',
            fontSize: 14,
            lineHeight: 1.8
          }}>
              <li>Color tokens (Primitives · Semantic)</li>
              <li>Typography scale</li>
              <li>Spacing · Radius</li>
              <li>Button (solid · text)</li>
            </ul>
          </div>
          <div>
            <div style={{
            fontSize: 13,
            fontWeight: 700,
            color: '#979797',
            marginBottom: 10
          }}>⬜ Planned</div>
            <ul style={{
            margin: 0,
            paddingLeft: 18,
            color: '#979797',
            fontSize: 14,
            lineHeight: 1.8
          }}>
              <li>TextField · Select · ListItem</li>
              <li>AppBar · BottomNavigation</li>
              <li>Heading type scale (16px+)</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
}`,...(m=(p=o.parameters)==null?void 0:p.docs)==null?void 0:m.source}}};const k=["AllInOne"];export{o as AllInOne,k as __namedExportsOrder,C as default};
