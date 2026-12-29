import { useEffect, useRef, useState } from 'react'
import Icon from './Icon'
import './keyring-designer.css'

export const DESIGNER_PATH = '/disena-tu-llavero'
const COLOURS = [
  { name: 'Negro', hex: '#25282a' }, { name: 'Blanco', hex: '#f7f5ed' },
  { name: 'Rojo', hex: '#c73838' }, { name: 'Azul', hex: '#2458a5' },
  { name: 'Verde', hex: '#416846' }, { name: 'Amarillo', hex: '#f2c539' },
  { name: 'Rosa', hex: '#d66f92' }, { name: 'Beige', hex: '#cdb99a' },
]
const SHAPES = [
  { id: 'rect', name: 'Rectangular', w: 60, h: 35, rx: 6, hole: 'left' },
  { id: 'oval', name: 'Ovalado', w: 60, h: 30, rx: 15, hole: 'left' },
  { id: 'round', name: 'Redondo', w: 45, h: 45, rx: 22.5, hole: 'top' },
  { id: 'heart', name: 'Corazón', w: 52, h: 46, hole: 'heart' },
  { id: 'shield', name: 'Escudo', w: 46, h: 50, hole: 'top' },
]
const STYLES = [
  { name: 'Clásica', family: 'Arial, Helvetica, sans-serif' },
  { name: 'Redondeada', family: 'Trebuchet MS, Arial, sans-serif' },
  { name: 'Técnica', family: 'Courier New, monospace' },
]
const defaultDesign = { shape: 'rect', name: '', base: 0, accent: 1, style: 0, quantity: 1, textSize: 100, textOffset: 0, logoSize: 100, logoOffset: 0, composition: 'above' }
const COMPOSITIONS = [{id:'above',name:'Logo arriba'},{id:'below',name:'Logo abajo'},{id:'side',name:'Logo al lado'}]
const DEMO_LOGO = 'data:image/png;base64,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7T1yWHuPHH5rt+Ti3DxNLBmtsqIijS4oVGlhkYqyc1zvjtXU1qbaw4e048B+bandHbNrciORiAYiEQ0MDKivv1+9fX0K9/WpJ9yr7t5edfZ0q7O7W+2dnWrrPK22jg61tLersa1Vja0tamhpttq2M14Y/+levPwqLoZhSFKSk1WSX6DC4dnKCYWUnRlSTmiYcjJDGp6ZqdRgUMHkZKUkJSuY/MafhEBAff396uvvV7i/T109PTrVeVqnTp9W2+kONbS06NjJJh092aS6huNso4RBe27FamN5yYwXvtMTDr81MwZiEU1yAMAyghcALCN4AcAyghcALCN4AcAyghcALCN4AcAyghcALCN4AcAyghcALCN4AcAyghcALCN4AcAyghcALCN4AcAyghcALCN4AcAyghcALCN4AcAyghcALCN4AcAyghcALCN4AcAyghcALCN4AcAyghcALCN4AcAyghcALCN4AcAyghcALCN4AcAyghcALCN4AcAyghcALCN4AcAyghcALCN4AcAyghcALCN4AcAyghcALCN4AcAyghcALCN4AcAyghcALCN4AcAyghcALCN4AcAyghcALCN4AcAyghcALCN4AcAyghcALCN4AcAyghcALCN4AcAyghcALDMevM+tWB0wXRMAvGQ615jxAoBlBC8AWEbwAoBlBC8AWOZK8HKDDUCscCPPmPECgGWuBS+zXgDRzq0cY8YLAJYRvABgmavBy+UGANHKzfxixgsAlrkevMx6AUQbt3PLyoyX8AUQLWzkFZcaAMAya8HLrBeA39nKKaszXsIXgF/ZzCfrlxoIXwB+YzuXPLnGS/gC8Asv8sizm2uELwCveZVDnq5qIHwBeMXL/PF8ORnhC8A2r3PH8+CVvH8RAMQPP+SNL4JX8seLASC2+SVnfDGIsy1eflXE6zEAiB1+CdwzfDPjfTu/vUgAopcf88R3Azobs18ATvgxcM/w7cDeDSEM4Fz8HLZvFxWDPBsBDODtoiVwz4iqwZ4LYQzEh2gLWQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMGT/B6pGZ0/KkkOjAAAAAElFTkSuQmCC'

export function DesignerLink({ className = '' }) {
  return <a className={'keyring-design-link ' + className} href={DESIGNER_PATH}><Icon name="pencil" /><span>Diseñá tu llavero</span><Icon name="arrow-right" /></a>
}

function outline(shape,x,y,w,h) {
  if(shape.id==='heart') return <path d={`M ${x+w*.5} ${y+h*.98} C ${x+w*.35} ${y+h*.82}, ${x} ${y+h*.59}, ${x} ${y+h*.3} C ${x} ${y+h*.02}, ${x+w*.3} ${y-h*.05}, ${x+w*.5} ${y+h*.17} C ${x+w*.7} ${y-h*.05}, ${x+w} ${y+h*.02}, ${x+w} ${y+h*.3} C ${x+w} ${y+h*.59}, ${x+w*.65} ${y+h*.82}, ${x+w*.5} ${y+h*.98} Z`}/>
  if(shape.id==='shield') return <path d={`M ${x+w*.05} ${y+h*.05} Q ${x+w*.5} ${y-h*.045} ${x+w*.95} ${y+h*.05} Q ${x+w} ${y+h*.06} ${x+w} ${y+h*.13} L ${x+w} ${y+h*.46} Q ${x+w} ${y+h*.77} ${x+w*.53} ${y+h*.985} Q ${x+w*.5} ${y+h*1.015} ${x+w*.47} ${y+h*.985} Q ${x} ${y+h*.77} ${x} ${y+h*.46} L ${x} ${y+h*.13} Q ${x} ${y+h*.06} ${x+w*.05} ${y+h*.05} Z`}/>
  return <rect x={x} y={y} width={w} height={h} rx={shape.rx/shape.w*w}/>
}

function ShapeIcon({ shape }) {
  const w = shape.w / 3, h = shape.h / 3, x=(28-w)/2,y=(22-h)/2
  return <svg viewBox="0 0 28 22" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth="1.5">{outline(shape,x,y,w,h)}</g><circle cx={shape.hole==='left'?x+3.4:shape.hole==='heart'?x+w*.27:14} cy={shape.hole==='left'?11:shape.hole==='heart'?y+h*.23:y+3.7} r="1.5" fill="currentColor"/></svg>
}

function RangeControl({label,min,max,value,onChange,unit='',caption}) {
  return <label className="designer-range"><span>{label}<strong>{value}{unit}</strong></span><input type="range" min={min} max={max} step={unit==='%'?5:1} value={value} onChange={e=>onChange(Number(e.target.value))}/>{caption&&<small>{caption}</small>}</label>
}

function Swatches({ label, value, onChange }) {
  return <fieldset className="designer-fieldset swatch-fieldset"><legend>{label}: <strong>{COLOURS[value].name}</strong></legend><div className="designer-swatches">{COLOURS.map((colour, index) => <button key={colour.name} type="button" className="designer-swatch" aria-label={label + ': ' + colour.name} aria-pressed={value === index} title={colour.name} onClick={() => onChange(index)} style={{'--swatch':colour.hex}}><span />{value===index && <svg viewBox="0 0 18 18" aria-hidden="true"><path d="m4 9 3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}</button>)}</div></fieldset>
}

function designLayout(design,logo) {
  const shape = SHAPES.find(s => s.id === design.shape) ?? SHAPES[0]
  const width = shape.w*4.15, height = shape.h*4.15, x=(340-width)/2, y=(224-height)/2
  const left=shape.hole==='left', heart=shape.hole==='heart', shield=shape.id==='shield'
  const holeX=left?x+17.5:heart?x+width*.26:170, holeY=left?112:heart?y+height*.23:y+18
  const value=design.name.trim() || (!logo?'TU NOMBRE':'')
  const count=Array.from(value).length
  const mode=logo&&value?design.composition:'solo'
  const side=mode==='side'
  const centerX=left?185:170
  const centerY=heart?y+height*.48:shield?y+height*.47:left?112:122
  const safeW=heart?width*.68:shield?width*.72:width-(left?62:38)
  const textX=side?centerX+safeW*.21:centerX
  const rawTextY=centerY+(mode==='above'?35:mode==='below'?(heart?-10:-26):0)+design.textOffset
  const available=side?safeW*.55:safeW
  const baseFont=Math.min(mode==='solo'?35:29,available/(Math.max(1,count)*.64))
  const fontSize=Math.max(11,baseFont*(design.textSize/100))
  const textY=heart?Math.max(holeY+9.2+fontSize*.52+3,Math.min(y+height*.64,rawTextY)):rawTextY
  const fit=count*fontSize*.64>available?available:undefined
  const base=COLOURS[design.base].hex, accent=COLOURS[design.accent].hex
  const textProps={x:textX,y:textY,textAnchor:'middle',dominantBaseline:'middle',fontFamily:STYLES[design.style].family,fontWeight:900,fontSize,...(fit?{textLength:fit,lengthAdjust:'spacingAndGlyphs'}:{})}
  const logoScale=design.logoSize/100
  const logoHeight=(mode==='solo'?75:side?50:42)*logoScale
  const logoWidth=(side?safeW*.36:safeW)*logoScale
  const logoCenterX=side?centerX-safeW*.30:centerX
  const logoCenterY=centerY+(mode==='above'?-20:mode==='below'?28:0)+design.logoOffset
  return {shape,width,height,x,y,holeX,holeY,value,base,accent,textProps,logoCenterX,logoCenterY,logoWidth,logoHeight}
}

function DesignImage({ design, logo, svgRef, prefix='keyring-main' }) {
  const {shape,width,height,x,y,holeX,holeY,value,base,accent,textProps,logoCenterX,logoCenterY,logoWidth,logoHeight}=designLayout(design,logo)
  const cut=prefix+'-hole', clip=prefix+'-shape',shadow=prefix+'-shadow'
  return <svg className="designer-art" ref={svgRef} xmlns="http://www.w3.org/2000/svg" width="680" height="448" viewBox="0 0 340 224" role="img" aria-label={'Vista previa del llavero '+shape.name+' '+value+', base '+COLOURS[design.base].name+', detalle '+COLOURS[design.accent].name}>
    <defs>
      <mask id={cut} maskUnits="userSpaceOnUse" x="0" y="0" width="340" height="224"><rect width="340" height="224" fill="#fff"/><circle cx={holeX} cy={holeY} r="9.2" fill="#000"/></mask>
      <clipPath id={clip}>{outline(shape,x,y,width,height)}</clipPath>
      <filter id={shadow} x="-25%" y="-30%" width="150%" height="170%"><feDropShadow dx="1" dy="8" stdDeviation="7" floodColor="#1c281c" floodOpacity=".22"/></filter>
    </defs>
    <g filter={`url(#${shadow})`} mask={`url(#${cut})`}>
      <g fill={base} transform="translate(0 4.5)">{outline(shape,x,y,width,height)}</g>
      <g fill={base} stroke="#697367" strokeOpacity=".38" strokeWidth="1">{outline(shape,x,y,width,height)}</g>
      <g transform={`translate(170 112) scale(.978) translate(-170 -112)`} fill="none" stroke="#fff" strokeOpacity=".20" strokeWidth=".9">{outline(shape,x,y,width,height)}</g>
      <g clipPath={`url(#${clip})`}>
        {logo && <image href={logo.data} x={logoCenterX-logoWidth/2} y={logoCenterY-logoHeight/2} width={logoWidth} height={logoHeight} preserveAspectRatio="xMidYMid meet"/>}
        {value && <><text {...textProps} y={textProps.y+1.6} fill="#101510" fillOpacity=".42">{value}</text><text {...textProps} fill={accent}>{value}</text></>}
      </g>
    </g>
    <circle cx={holeX} cy={holeY} r="9.5" fill="none" stroke="#9da89a" strokeOpacity=".65" strokeWidth="1.2"/>
  </svg>
}

// Orthographic 3D geometry: extruded front/back planes, outer walls and bore.
const DEFAULT_ANGLE={pitch:24,yaw:-29}
const DEG=Math.PI/180
const THICKNESS=3*4.15
const RELIEF=.7*4.15
function shade(hex,factor) {
  const values=hex.slice(1).match(/../g).map(v=>Math.min(255,Math.round(parseInt(v,16)*factor)))
  return '#'+values.map(v=>v.toString(16).padStart(2,'0')).join('')
}
function project3D(angles) {
  const a=angles.pitch*DEG,b=angles.yaw*DEG,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b)
  const p=(x,y,z)=>{
    const u=x-170,v=y-112
    const z1=-sb*u+cb*z
    return [170+cb*u+sb*z,112+ca*v-sa*z1,sa*v+ca*z1]
  }
  const matrix=z=>{
    const o=p(0,0,z),i=p(1,0,z),j=p(0,1,z)
    return `matrix(${i[0]-o[0]} ${i[1]-o[1]} ${j[0]-o[0]} ${j[1]-o[1]} ${o[0]} ${o[1]})`
  }
  return {p,matrix,front:ca*cb>0,normalDepth:(nx,ny)=>-ca*sb*nx+sa*ny}
}
function contours(l){
  const {shape,x,y,width:w,height:h,holeX,holeY}=l
  const outer=[]
  const v=(u,t)=>[x+w*u,y+h*t]
  const line=(a,b,n=12)=>{for(let i=0;i<n;i++){const t=i/n;outer.push([a[0]*(1-t)+b[0]*t,a[1]*(1-t)+b[1]*t])}}
  const curve=(a,b,c,d,n=30)=>{for(let i=0;i<n;i++){const t=i/n,u=1-t;outer.push([u*u*u*a[0]+3*u*u*t*b[0]+3*u*t*t*c[0]+t*t*t*d[0],u*u*u*a[1]+3*u*u*t*b[1]+3*u*t*t*c[1]+t*t*t*d[1]])}}
  const quad=(a,b,c,n=24)=>curve(a,[a[0]+2*(b[0]-a[0])/3,a[1]+2*(b[1]-a[1])/3],[c[0]+2*(b[0]-c[0])/3,c[1]+2*(b[1]-c[1])/3],c,n)
  if(shape.id==='heart'){
    curve(v(.5,.98),v(.35,.82),v(0,.59),v(0,.3))
    curve(v(0,.3),v(0,.02),v(.3,-.05),v(.5,.17))
    curve(v(.5,.17),v(.7,-.05),v(1,.02),v(1,.3))
    curve(v(1,.3),v(1,.59),v(.65,.82),v(.5,.98))
  } else if(shape.id==='shield'){
    quad(v(.05,.05),v(.5,-.045),v(.95,.05))
    quad(v(.95,.05),v(1,.06),v(1,.13))
    line(v(1,.13),v(1,.46))
    quad(v(1,.46),v(1,.77),v(.53,.985))
    quad(v(.53,.985),v(.5,1.015),v(.47,.985))
    quad(v(.47,.985),v(0,.77),v(0,.46))
    line(v(0,.46),v(0,.13))
    quad(v(0,.13),v(0,.06),v(.05,.05))
  } else {
    const r=Math.min(shape.rx*4.15,h/2,w/2)
    const arc=(cx,cy,start)=>{for(let i=0;i<=24;i++){const t=(start+i*90/24)*DEG;outer.push([cx+r*Math.cos(t),cy+r*Math.sin(t)])}}
    arc(x+w-r,y+r,-90);arc(x+w-r,y+h-r,0);arc(x+r,y+h-r,90);arc(x+r,y+r,180)
  }
  const hole=Array.from({length:64},(_,i)=>[holeX+9.2*Math.cos(i*Math.PI/32),holeY+9.2*Math.sin(i*Math.PI/32)])
  return [{points:outer,inner:false},{points:hole,inner:true}]
}
const DRAFT_KEY='malten-keyring-draft-v1'
const PALETTES=[{name:'Clásico',base:0,accent:1},{name:'Azul',base:3,accent:1},{name:'Aurinegro',base:0,accent:5},{name:'Cálido',base:7,accent:0},{name:'Romántico',base:2,accent:1}]
const limit=(v,min,max,fallback)=>Number.isFinite(Number(v))?Math.max(min,Math.min(max,Number(v))):fallback
function sanitizeDraft(raw){
  if(!raw||raw.version!==1||!raw.design) return null
  const d=raw.design, shape=SHAPES.some(s=>s.id===d.shape)?d.shape:defaultDesign.shape
  const integer=(v,min,max,fallback)=>Math.round(limit(v,min,max,fallback))
  const design={...defaultDesign,shape,name:typeof d.name==='string'?d.name.slice(0,16):'',base:integer(d.base,0,COLOURS.length-1,0),accent:integer(d.accent,0,COLOURS.length-1,1),style:integer(d.style,0,STYLES.length-1,0),quantity:integer(d.quantity,1,1000,1),textSize:integer(d.textSize,70,125,100),textOffset:integer(d.textOffset,-15,15,0),logoSize:integer(d.logoSize,60,125,100),logoOffset:integer(d.logoOffset,-15,15,0),composition:COMPOSITIONS.some(c=>c.id===d.composition)?d.composition:'above'}
  const logo=typeof raw.logo?.data==='string'&&/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(raw.logo.data)&&raw.logo.data.length<=4000000?{data:raw.logo.data,name:String(raw.logo.name||'Imagen guardada').slice(0,160)}:null
  return {design,logo}
}
function readDraft(){try{return sanitizeDraft(JSON.parse(localStorage.getItem(DRAFT_KEY)))}catch{return null}}
function luminance(hex){
  const v=hex.slice(1).match(/../g).map(c=>parseInt(c,16)/255).map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4)
  return .2126*v[0]+.7152*v[1]+.0722*v[2]
}
function contrast(a,b){const aa=luminance(a),bb=luminance(b);return (Math.max(aa,bb)+.05)/(Math.min(aa,bb)+.05)}
function pointInside(points,x,y){
  let inside=false
  for(let i=0,j=points.length-1;i<points.length;j=i++){
    const a=points[i],b=points[j]
    if(((a[1]>y)!==(b[1]>y))&&(x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0]))inside=!inside
  }return inside
}
function reviewDesign(design,logo){
  if(!design.name.trim()&&!logo)return []
  const l=designLayout(design,logo),t=l.textProps,points=contours(l)[0].points
  const problems=[]
  const rect=(x,y,w,h)=>({x:x-w/2,y:y-h/2,w,h})
  // Conservative visual estimate; not a printability or manufacturing check.
  const textBox=l.value?rect(t.x,t.y,t.textLength||Array.from(l.value).length*t.fontSize*.64,t.fontSize*.88):null
  const logoBox=logo?rect(l.logoCenterX,l.logoCenterY,l.logoWidth,l.logoHeight):null
  const outside=b=>{
    if(!b)return false
    const samples=[[b.x,b.y],[b.x+b.w,b.y],[b.x,b.y+b.h],[b.x+b.w,b.y+b.h],[b.x+b.w/2,b.y],[b.x+b.w/2,b.y+b.h],[b.x,b.y+b.h/2],[b.x+b.w,b.y+b.h/2]]
    const dx=l.holeX-Math.max(b.x,Math.min(l.holeX,b.x+b.w)),dy=l.holeY-Math.max(b.y,Math.min(l.holeY,b.y+b.h))
    return samples.some(([x,y])=>!pointInside(points,x,y))||Math.hypot(dx,dy)<10.5
  }
  if(textBox&&contrast(l.base,l.accent)<2.5)problems.push('Hay poco contraste entre el texto y la base.')
  if(outside(textBox))problems.push('El texto podría tocar un borde o el agujero. Reducí su tamaño o movelo.')
  if(outside(logoBox))problems.push('La imagen podría tocar un borde o el agujero. Ajustá el tamaño o la posición.')
  if(textBox&&logoBox&&textBox.x<logoBox.x+logoBox.w&&textBox.x+textBox.w>logoBox.x&&textBox.y<logoBox.y+logoBox.h&&textBox.y+textBox.h>logoBox.y)problems.push('El texto y el logo podrían superponerse. Probá otra composición.')
  return problems
}
function Keyring3D({design,logo,angles,onAngles,prefix,zoom=1,onZoom=()=>{}}) {
  const l=designLayout(design,logo)
  const pointers=useRef(new Map())
  const loops=contours(l)
  const {p,matrix,front,normalDepth}=project3D(angles)
  const near=THICKNESS/2,far=-near
  const mask=prefix+'-bore',clip=prefix+'-clip',surface=prefix+'-finish'
  const facets=[]
  for(const {points,inner} of loops) {
    for(let i=0;i<points.length;i++){
      const a=points[i],b=points[(i+1)%points.length]
      const dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy)||1
      // Surface normals are reversed at the actual through-hole.
      const nx=(inner?-1:1)*dy/len,ny=(inner?1:-1)*dx/len
      if(normalDepth(nx,ny)<-0.001)continue
      const corners=[p(...a,far),p(...b,far),p(...b,near),p(...a,near)]
      const depth=corners.reduce((sum,c)=>sum+c[2],0)/4
      const light=inner?.52:Math.max(.48,Math.min(.9,.73+.17*(-nx-ny)))
      facets.push({key:(inner?'h':'o')+i,depth,points:corners.map(c=>c.slice(0,2).map(v=>v.toFixed(3)).join(',')).join(' '),fill:shade(l.base,light)})
    }
  }
  facets.sort((a,b)=>a.depth-b.depth)
  const rotate=(dx,dy)=>onAngles(old=>({yaw:((old.yaw+dx+180)%360+360)%360-180,pitch:Math.max(-85,Math.min(85,old.pitch+dy))}))
  const clampZoom=v=>Math.max(.75,Math.min(1.6,v))
  const changeZoom=factor=>onZoom(old=>clampZoom(old*factor))
  function handleKey(e){
    const keys={ArrowLeft:[-12,0],ArrowRight:[12,0],ArrowUp:[0,-10],ArrowDown:[0,10]}
    if(keys[e.key]){e.preventDefault();rotate(...keys[e.key])}
    else if(e.key==='+'||e.key==='='){e.preventDefault();changeZoom(1.15)}
    else if(e.key==='-'){e.preventDefault();changeZoom(1/1.15)}
    else if(e.key==='Home'){e.preventDefault();onAngles({...DEFAULT_ANGLE});onZoom(1)}
  }
  const distance=pts=>pts.length>=2?Math.hypot(pts[0].x-pts[1].x,pts[0].y-pts[1].y):0
  function pointerDown(e){
    if(e.pointerType==='mouse'&&e.button!==0)return
    if(pointers.current.size>=2)return
    pointers.current.set(e.pointerId,{x:e.clientX,y:e.clientY})
    try{e.currentTarget.setPointerCapture(e.pointerId)}catch{/* Older browsers may not support pointer capture. */}
  }
  function pointerMove(e){
    const old=pointers.current.get(e.pointerId)
    if(!old)return
    const previous=[...pointers.current.values()]
    const next={x:e.clientX,y:e.clientY}
    pointers.current.set(e.pointerId,next)
    if(previous.length===2){
      const before=distance(previous),after=distance([...pointers.current.values()])
      if(before>5&&after>5)changeZoom(after/before)
    }else{
      const scale=Math.max(1,e.currentTarget.getBoundingClientRect().width)
      rotate((next.x-old.x)*300/scale,(next.y-old.y)*250/scale)
    }
  }
  const pointerEnd=e=>pointers.current.delete(e.pointerId)
  const face=(z,decorated)=> <g transform={matrix(z)} mask={`url(#${mask})`}>
    <g fill={l.base} stroke={shade(l.base,.83)} strokeWidth=".65">{outline(l.shape,l.x,l.y,l.width,l.height)}</g>
    <g fill={`url(#${surface})`}>{outline(l.shape,l.x,l.y,l.width,l.height)}</g>
    <g clipPath={`url(#${clip})`}>{decorated&&logo&&<image href={logo.data} x={l.logoCenterX-l.logoWidth/2} y={l.logoCenterY-l.logoHeight/2} width={l.logoWidth} height={l.logoHeight} preserveAspectRatio="xMidYMid meet"/>}</g>
  </g>
  // Glyph stacks occupy different depths rather than a flat painted shadow.
  const labelLayer=(z,fill,key)=><g key={key} transform={matrix(z)} mask={`url(#${mask})`} clipPath={`url(#${clip})`}><text {...l.textProps} fill={fill}>{l.value}</text></g>
  return <svg className="designer-art designer-art-3d" viewBox="0 0 340 224" width="680" height="448" role="img" aria-label="Modelo 3D del llavero. Arrastrá o usá las flechas para girar; pellizcá o usá más y menos para acercar." tabIndex={0}
    onKeyDown={handleKey}
    onPointerDown={pointerDown} onPointerMove={pointerMove}
    onPointerUp={pointerEnd} onPointerCancel={pointerEnd} onLostPointerCapture={pointerEnd}>
    <defs>
      <mask id={mask} maskUnits="userSpaceOnUse" x="0" y="0" width="340" height="224"><rect width="340" height="224" fill="white"/><circle cx={l.holeX} cy={l.holeY} r="9.2" fill="black"/></mask>
      <clipPath id={clip}>{outline(l.shape,l.x,l.y,l.width,l.height)}</clipPath>
      <linearGradient id={surface} x1="0" y1="0" x2="1" y2="1"><stop stopColor="white" stopOpacity=".12"/><stop offset="1" stopColor="black" stopOpacity=".09"/></linearGradient>
    </defs>
    <ellipse cx="170" cy="199" rx={Math.min(103,l.width*.36)} ry="7" fill="#31432c" opacity=".08"/>
    <g transform={`translate(170 112) scale(${zoom}) translate(-170 -112)`} data-model-zoom={zoom.toFixed(2)}>
    {!front&&l.value&&labelLayer(near+RELIEF,l.accent,'reverse-relief')}
    {front?face(far,false):face(near,true)}
    {facets.map(f=><polygon key={f.key} points={f.points} fill={f.fill} stroke={f.fill} strokeWidth=".3"/>)}
    {front?face(near,true):face(far,false)}
    {front&&l.value&&Array.from({length:7},(_,i)=>labelLayer(near+i*RELIEF/6,i===6?l.accent:shade(l.accent,.63),'relief'+i))}
    </g>
  </svg>
}
function CameraControls({mode,setMode,angles,onAngles,onZoom,expanded=false}){
  const at=(pitch,yaw)=>Math.abs(angles.pitch-pitch)<.1&&Math.abs(((angles.yaw-yaw+180)%360+360)%360-180)<.1
  return <div className={'designer-camera'+(expanded?' designer-camera-expanded':'')}>
    <div className="designer-view-toggle" role="group" aria-label="Tipo de vista"><button type="button" aria-pressed={mode==='2d'} onClick={()=>setMode('2d')}>2D</button><button type="button" aria-pressed={mode==='3d'} onClick={()=>setMode('3d')}>3D</button></div>
    {mode==='3d'&&<div className="designer-camera-presets" role="group" aria-label="Ángulo de cámara">
      <button type="button" aria-pressed={at(0,0)} onClick={()=>onAngles({pitch:0,yaw:0})} title="Vista frontal">Frente</button>
      <button type="button" aria-pressed={at(9,82)} onClick={()=>onAngles({pitch:9,yaw:82})} title="Vista lateral">Perfil</button>
      <button type="button" aria-pressed={at(0,180)} onClick={()=>onAngles({pitch:0,yaw:180})} title="Vista posterior">Dorso</button>
      <button type="button" onClick={()=>{onAngles({...DEFAULT_ANGLE});onZoom(1)}} title="Restablecer ángulo y zoom" aria-label="Restablecer ángulo">↻</button>
    </div>}
  </div>
}
function ZoomControls({zoom,onZoom}) {
  const change=delta=>onZoom(old=>Math.max(.75,Math.min(1.6,Math.round((old+delta)*100)/100)))
  return <div className="designer-zoom-controls"><span>Arrastrá para girar<br/><small>Dos dedos para acercar</small></span><div role="group" aria-label="Zoom del modelo 3D"><button type="button" aria-label="Alejar modelo" onClick={()=>change(-.15)} disabled={zoom<=.751}>−</button><button type="button" aria-label="Restablecer zoom" onClick={()=>onZoom(1)} title="Restablecer zoom">{Math.round(zoom*100)}%</button><button type="button" aria-label="Acercar modelo" onClick={()=>change(.15)} disabled={zoom>=1.599}>+</button></div></div>
}
async function pngFromSvg(svg, specs) {
  if (!svg) throw new Error('No hay boceto')
  const copy=svg.cloneNode(true)
  copy.setAttribute('xmlns','http://www.w3.org/2000/svg')
  copy.setAttribute('width','1360'); copy.setAttribute('height','896')
  const serialized=new XMLSerializer().serializeToString(copy)
  const url=URL.createObjectURL(new Blob([serialized], {type:'image/svg+xml;charset=utf-8'}))
  try {
    const picture=new Image()
    picture.src=url
    await picture.decode()
    const canvas=document.createElement('canvas')
    canvas.width=1360; canvas.height=1120
    const ctx=canvas.getContext('2d')
    ctx.fillStyle='#f2f3ed';ctx.fillRect(0,0,canvas.width,canvas.height)
    ctx.drawImage(picture,0,0,1360,896)
    ctx.fillStyle='#273326';ctx.fillRect(0,903,1360,217)
    ctx.fillStyle='#fff';ctx.font='bold 34px Arial';ctx.fillText('MALTEN 3D LAB · BOCETO DE COTIZACIÓN',48,952)
    ctx.font='26px Arial';ctx.fillText(specs.dimension+'  |  '+specs.form+'  |  Cantidad: '+specs.quantity,48,998)
    ctx.fillText('Base: '+specs.base+'  ·  Relieve: '+specs.accent+'  ·  '+specs.style,48,1035)
    ctx.fillStyle='#cddbc6';ctx.font='23px Arial';ctx.fillText('Referencia visual · Medidas, colores y producción por confirmar',48,1081)
    return await new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(new Error('No se generó el PNG')),'image/png'))
  } finally {URL.revokeObjectURL(url)}
}

export default function KeyringDesigner({ preview = import.meta.env.VITE_KEYRING_PREVIEW === '1' }) {
  const [design,setDesign]=useState(defaultDesign)
  const [mode,setMode]=useState('3d')
  const [angles,setAngles]=useState(DEFAULT_ANGLE)
  const [zoom,setZoom]=useState(1)
  const [logo,setLogo]=useState(null)
  const [hasDraft,setHasDraft]=useState(false)
  const [draftNotice,setDraftNotice]=useState('')
  const [collapsed,setCollapsed]=useState(false)
  const [previous,setPrevious]=useState(null)
  useEffect(()=>{setHasDraft(Boolean(readDraft()))},[])
  const [notice,setNotice]=useState('')
  const [busy,setBusy]=useState(false)
  const [imageBusy,setImageBusy]=useState(false)
  const expandRef=useRef(null)
  const art=useRef(null)
  const fileInput=useRef(null)
  const example=useRef(null)
  const change=(key,value)=>setDesign(old=>({...old,[key]:value}))
  const shape=SHAPES.find(s=>s.id===design.shape) ?? SHAPES[0]
  const dimension=shape.id==='round'?`Ø ${shape.w} mm`:`${shape.w} × ${shape.h} mm`
  const quantity=Number(design.quantity)
  const validQuantity=Number.isInteger(quantity)&&quantity>=1&&quantity<=1000
  const validDesign=(design.name.trim().length>0||Boolean(logo))&&validQuantity&&!imageBusy
  const problems=reviewDesign(design,logo)
  const message=[
    'Hola, Malten 3D Lab. Quiero cotizar este llavero personalizado:',
    'Forma: '+shape.name+' ('+dimension+')',
    'Texto: '+(design.name.trim()||'Sin texto'),
    'Tipografía: '+STYLES[design.style].name+' | Tamaño de texto: '+design.textSize+'% | Posición vertical: '+design.textOffset,
    ...(logo?['Composición: '+COMPOSITIONS.find(c=>c.id===design.composition).name+' | Tamaño de logo: '+design.logoSize+'% | Posición vertical: '+design.logoOffset]:[]),
    'Base: '+COLOURS[design.base].name+' | Relieve: '+COLOURS[design.accent].name,
    'Cantidad: '+quantity,
    logo?'Logo o imagen: voy a adjuntar mi referencia junto al boceto.':'Voy a adjuntar el boceto si es necesario.',
    '¿Me confirman precio, viabilidad, colores y plazo de entrega?'
  ].join('\n')
  const quoteUrl='https://wa.me/59899999101?text='+encodeURIComponent(message)
  async function addLogo(e) {
    const file=e.target.files?.[0]
    if (!file) return
    if (!['image/jpeg','image/png','image/webp'].includes(file.type) || file.size>5*1024*1024) {
      setNotice('Elegí una imagen PNG, JPG o WebP de hasta 5 MB.');e.target.value='';return
    }
    setImageBusy(true)
    try {
      const reader=new FileReader()
      const data=await new Promise((resolve,reject)=>{reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(file)})
      const img=new Image();img.src=data;await img.decode()
      // Downsample in the browser: no image or personal content is uploaded.
      const scale=Math.min(1,800/Math.max(img.width,img.height))
      const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale))
      canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height)
      setLogo({data:canvas.toDataURL('image/png'),name:file.name})
      setNotice('Imagen añadida al boceto. Se revisará su viabilidad de impresión.')
    } catch {setNotice('No pudimos leer la imagen. Probá otro archivo.')}
    finally {setImageBusy(false);e.target.value=''}
  }
  async function savePreview(share=false) {
    if (!validDesign||busy) return
    setBusy(true);setNotice('')
    try {
      const blob=await pngFromSvg(art.current,{dimension,form:shape.name,quantity,base:COLOURS[design.base].name,accent:COLOURS[design.accent].name,style:STYLES[design.style].name})
      const file=new File([blob],'mi-llavero-malten.png',{type:'image/png'})
      if (share && navigator.canShare?.({files:[file]}) && navigator.share) {
        await navigator.share({files:[file],title:'Mi llavero Malten',text:message})
        setNotice('Boceto compartido. Recordá confirmar la cotización con Malten.')
      } else {
        const url=URL.createObjectURL(blob)
        const link=document.createElement('a');link.href=url;link.download=file.name;document.body.append(link);link.click();link.remove()
        window.setTimeout(()=>URL.revokeObjectURL(url),2000)
        setNotice(share?'Descargamos el boceto. Adjuntalo al chat de Malten.':'Boceto descargado. Podés adjuntarlo en WhatsApp.')
      }
    } catch (error) {if(error?.name!=='AbortError')setNotice('No pudimos guardar el boceto. Podés pedir una cotización con los detalles igualmente.')}
    finally {setBusy(false)}
  }
  function reset() {setPrevious({design,logo});setDesign({...defaultDesign});setAngles({...DEFAULT_ANGLE});setZoom(1);setLogo(null);setNotice('Diseño reiniciado.');if(fileInput.current)fileInput.current.value=''}
  function undoReset(){if(previous){setDesign(previous.design);setLogo(previous.logo);setPrevious(null);setNotice('Diseño recuperado.')}}
  function saveDraft(){
    try{localStorage.setItem(DRAFT_KEY,JSON.stringify({version:1,design,logo}));setHasDraft(true);setDraftNotice('Borrador guardado solo en este navegador.')}
    catch{setDraftNotice('No se pudo guardar. Probá descargar el boceto.')}
  }
  function restoreDraft(){
    const draft=readDraft()
    if(!draft){setHasDraft(false);setDraftNotice('No hay un borrador disponible.');return}
    setPrevious({design,logo});setDesign(draft.design);setLogo(draft.logo);setDraftNotice('Borrador recuperado.');setCollapsed(false)
  }
  function removeDraft(){try{localStorage.removeItem(DRAFT_KEY);setHasDraft(false);setDraftNotice('Borrador eliminado de este navegador.')}catch{setDraftNotice('No se pudo borrar el borrador.')}}
  return <section className="section-wrap keyring-designer">
    {preview && <div className="designer-preview-mode">VISTA PREVIA PRIVADA · No se envían pedidos reales</div>}
    <a href={preview && typeof window!=='undefined' && window.location.protocol==='file:'?'#':'/productos?producto=llaveros'} className="designer-back"><Icon name="undo"/> Volver a llaveros</a>
    <div className="designer-heading"><div><p className="eyebrow"><Icon name="pencil"/> Personalización 3D</p><h1>Diseñá tu llavero.</h1><p>Elegí una forma, agregá tu nombre o logo y ajustá los colores. Te cotizamos antes de imprimir.</p></div><span className="designer-small-badge">Hecho en Minas, Uruguay</span></div>
    <div className="designer-layout">
      <div className={"designer-stage"+(collapsed?" designer-stage-collapsed":"")}>
        <div className="designer-stage-top"><span><span className="designer-dot"/> Vista del diseño</span><div className="designer-stage-actions"><button type="button" className="designer-reset designer-mobile-collapse" onClick={()=>setCollapsed(v=>!v)} aria-expanded={!collapsed}>{collapsed?"Ver":"Plegar"}</button><button type="button" onClick={()=>expandRef.current?.showModal()} className="designer-reset"><Icon name="grid"/> Ampliar</button><button onClick={reset} disabled={imageBusy} type="button" className="designer-reset"><Icon name="undo"/> Reiniciar</button></div></div>
        <div className="designer-stage-body"><CameraControls mode={mode} setMode={setMode} angles={angles} onAngles={setAngles} onZoom={setZoom}/>
        <div className="designer-canvas"><span className="designer-watermark">MALTEN <small>3D LAB</small></span>
          <div className={mode==='3d'?'designer-hidden-art':'designer-flat-art'}><DesignImage design={design} logo={logo} svgRef={art}/></div>
          {mode==='3d'&&<><Keyring3D design={design} logo={logo} angles={angles} onAngles={setAngles} zoom={zoom} onZoom={setZoom} prefix="model-main"/><ZoomControls zoom={zoom} onZoom={setZoom}/></>}
          <div className="designer-measure"><span />{dimension}{mode==='3d'?' · 3 mm de base aprox.':''}<span /></div></div>
        <div className="designer-specs"><div><small>Forma</small><strong>{shape.name}</strong></div><div><small>Base</small><strong>{COLOURS[design.base].name}</strong></div><div><small>Relieve</small><strong>{COLOURS[design.accent].name}</strong></div></div>
        <p className="designer-disclaimer">Boceto 3D orientativo, no es un archivo imprimible. Las medidas, los colores disponibles y los detalles finales se confirman antes de producir.</p></div>
        {previous&&<button type="button" className="designer-undo" onClick={undoReset} disabled={imageBusy}>↶ Recuperar diseño anterior</button>}
      </div>
      <div className="designer-controls">
        <div className="designer-draft"><div><strong>Tu diseño, a tu ritmo</strong><small>Guardá un borrador en este dispositivo. No se envía a Malten.</small></div><div className="designer-draft-buttons"><button type="button" disabled={!validDesign} onClick={saveDraft}>Guardar borrador</button>{hasDraft&&<><button type="button" onClick={restoreDraft} disabled={imageBusy}>Recuperar</button><button type="button" className="designer-draft-delete" onClick={removeDraft}>Borrar guardado</button></>}</div>{draftNotice&&<p role="status">{draftNotice}</p>}</div>
        <fieldset className="designer-fieldset"><legend>1. Elegí la forma</legend><div className="designer-shapes">{SHAPES.map(item=><button key={item.id} type="button" aria-pressed={design.shape===item.id} onClick={()=>change('shape',item.id)}><ShapeIcon shape={item}/><strong>{item.name}</strong><small>{item.id==='round'?`Ø ${item.w} mm`:`${item.w} × ${item.h} mm`}</small></button>)}</div></fieldset>
        <div className="designer-fieldset"><label htmlFor="keyring-name">2. Escribí el nombre o una palabra</label><div className="designer-input-wrap"><input id="keyring-name" value={design.name} onChange={e=>change('name',e.target.value.slice(0,16))} maxLength={16} placeholder="Ej. LUANA" autoComplete="off"/><span>{design.name.length}/16</span></div><div className="designer-fonts" role="group" aria-label="Tipografía">{STYLES.map((item,index)=><button key={item.name} type="button" aria-pressed={design.style===index} onClick={()=>change('style',index)} style={{fontFamily:item.family}}>{item.name}</button>)}</div></div>
        <div className="designer-fieldset"><label htmlFor="keyring-logo">3. Agregá un logo o imagen <span>(opcional)</span></label><div className="designer-upload"><input ref={fileInput} disabled={imageBusy} onChange={addLogo} id="keyring-logo" type="file" accept="image/png,image/jpeg,image/webp"/><label className="designer-file-button" htmlFor="keyring-logo"><Icon name="box"/>{imageBusy?'Cargando…':logo?'Cambiar imagen':'Elegir imagen'}</label>{logo&&<button type="button" onClick={()=>{setLogo(null);setNotice('Imagen eliminada.')}}>Quitar imagen</button>}</div>{preview&&!logo&&<button className="designer-example-logo" type="button" onClick={()=>{setLogo({data:DEMO_LOGO,name:'Logo de muestra'});setNotice('Logo de muestra añadido. Podés ajustar su composición.')}}>Probar logo de muestra</button>}<small>{logo?logo.name:'PNG, JPG o WebP · máx. 5 MB · Solo se usa en tu dispositivo.'}</small></div>
        <details className="designer-layout-options" open><summary>Ajustar tamaño y posición</summary><div>
        {logo && design.name.trim() && <div className="designer-fonts designer-compositions" role="group" aria-label="Posición del logo">{COMPOSITIONS.map(c=><button key={c.id} type="button" aria-pressed={design.composition===c.id} onClick={()=>change('composition',c.id)}>{c.name}</button>)}</div>}
        <RangeControl label="Tamaño del texto" min={70} max={125} value={design.textSize} onChange={v=>change('textSize',v)} unit="%"/>
        <RangeControl label="Subir o bajar texto" min={-15} max={15} value={design.textOffset} onChange={v=>change('textOffset',v)}/>
        {logo&&<><RangeControl label="Tamaño del logo" min={60} max={125} value={design.logoSize} onChange={v=>change('logoSize',v)} unit="%"/><RangeControl label="Subir o bajar logo" min={-15} max={15} value={design.logoOffset} onChange={v=>change('logoOffset',v)}/><p className="designer-help">La imagen es una referencia. Revisamos los colores y simplificamos el diseño según sea necesario antes de imprimir.</p></>}
        <button type="button" className="designer-adjust-reset" onClick={()=>setDesign(old=>({...old,textSize:100,textOffset:0,logoSize:100,logoOffset:0,composition:'above'}))}>Restablecer ajustes</button>
      </div></details>
      <div className="designer-palette"><div><strong>Combinaciones rápidas</strong><button type="button" className="designer-swap" onClick={()=>setDesign(old=>({...old,base:old.accent,accent:old.base}))}>⇄ Invertir colores</button></div><div className="designer-presets">{PALETTES.map(p=><button key={p.name} type="button" aria-pressed={design.base===p.base&&design.accent===p.accent} onClick={()=>setDesign(old=>({...old,base:p.base,accent:p.accent}))}><span style={{background:COLOURS[p.base].hex,borderColor:COLOURS[p.accent].hex}}/><small>{p.name}</small></button>)}</div></div>
      <div className="designer-colours"><Swatches label="Color de base" value={design.base} onChange={v=>change('base',v)}/><Swatches label="Color del relieve" value={design.accent} onChange={v=>change('accent',v)}/></div>
        {(design.name.trim()||logo)&&<div className={"designer-review"+(problems.length?" designer-review-warn":"")} aria-live="polite"><strong>{problems.length?"Revisá estos detalles":"✓ Composición visual sin avisos"}</strong>{problems.length>0?<ul>{problems.map(p=><li key={p}>{p}</li>)}</ul>:<p>Revisá el frente en 2D y los ángulos en 3D.</p>}<small>Control orientativo: Malten confirma la viabilidad de impresión.</small></div>}
        <div className="designer-quantity"><label htmlFor="keyring-quantity">Cantidad</label><div><button type="button" aria-label="Restar cantidad" disabled={!(quantity>1)} onClick={()=>change('quantity',Math.max(1,quantity-1))}>−</button><input id="keyring-quantity" type="number" min="1" max="1000" step="1" value={design.quantity} onChange={e=>change('quantity',e.target.value)}/><button type="button" aria-label="Sumar cantidad" disabled={!(quantity<1000)} onClick={()=>change('quantity',quantity+1)}>+</button></div></div>
        {!validDesign&&!imageBusy&&<p className="designer-warning">Agregá texto o imagen y una cantidad entre 1 y 1000 para pedir presupuesto.</p>}
        <div className="designer-actions"><button className="designer-secondary" disabled={busy || !validDesign} onClick={()=>savePreview(false)} type="button"><Icon name="download"/> Descargar boceto</button><button className="designer-secondary" disabled={busy || !validDesign} onClick={()=>savePreview(true)} type="button"><Icon name="share"/> Compartir boceto</button><a className={'button primary designer-quote'+(!validDesign?' designer-disabled':'')} aria-disabled={!validDesign||undefined} href={validDesign?quoteUrl:undefined} target="_blank" rel="noopener noreferrer" data-product-id="llaveros-personalizados" data-product-name="Llavero personalizado" data-category="souvenirs" onClick={event=>{if(!validDesign||preview){event.preventDefault();if(validDesign)example.current?.showModal()}}}><Icon name="whatsapp"/> Pedir cotización por WhatsApp</a></div>
        <p className="designer-help">El mensaje incluye las opciones elegidas. Si agregaste una imagen, descargá o compartí el boceto y adjuntalo al chat. Es una referencia visual, no un archivo imprimible ni una compra confirmada.</p>
        <p className="designer-status" role="status" aria-live="polite">{notice|| (busy?'Preparando boceto…':'')}</p>
      </div>
    </div>
    <dialog ref={expandRef} className="designer-example designer-enlarged" aria-labelledby="designer-expand-title"><h2 id="designer-expand-title">Tu diseño</h2><CameraControls mode={mode} setMode={setMode} angles={angles} onAngles={setAngles} onZoom={setZoom} expanded/><div className="designer-canvas">{mode==='3d'?<><Keyring3D design={design} logo={logo} angles={angles} onAngles={setAngles} zoom={zoom} onZoom={setZoom} prefix="model-large"/><ZoomControls zoom={zoom} onZoom={setZoom}/></>:<DesignImage design={design} logo={logo} prefix="keyring-large"/>}</div><p>{shape.name} · {dimension} · {COLOURS[design.base].name} / {COLOURS[design.accent].name}</p><form method="dialog"><button className="button primary">Volver al editor</button></form></dialog>
    {preview&&<dialog ref={example} className="designer-example" aria-labelledby="designer-example-title"><h2 id="designer-example-title">Así recibe Malten tu pedido</h2><p>Simulación privada. No se ha enviado ningún mensaje.</p><pre>{message}</pre><form method="dialog"><button className="button primary">Cerrar</button></form></dialog>}
  </section>
}
