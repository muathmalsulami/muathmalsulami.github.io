'use strict'
const $ = id => document.getElementById(id)
const make = (tag, text='', cls='') => {
  const n=document.createElement(tag)
  n.textContent=text
  if(cls)n.className=cls
  return n
}
let english=false, mode=0, tab=0, inputs=[], result=null, revealed=false, revision=0
const tr=(ar,en)=>english?en:ar
const ltr=s=>'\u2066'+s+'\u2069'
const names=i=>i?'ABCD'[i-1]:tr('الاستعلام','Query')
const lines=s=>s.replace(/\r\n?/g,'\n').replace(/\n$/,'').split('\n')
const bytes=s=>new TextEncoder().encode(s).length
const valid=s=>s.trim() && !/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(s) && bytes(s)<=32768 && lines(s).length<=600
function sample(missing){
  const pair=(n,k)=>['def subtotal(price, qty):\n    return price * qty * '+n,
    'def shipping(items):\n    return '+k+' + items']
  return [...pair('1.15',8), ...pair('1.05',3), ...pair('1.10',8),
    ...pair('1.15',4), ...pair('1.12',missing?5:6)]
}
// Exact longest common subsequence, limited to 600 lines per input.
function diff(a,b){
  const x=lines(a),y=lines(b),n=x.length,m=y.length
  const l=Array.from({length:n+1},()=>new Uint16Array(m+1))
  for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)
    l[i][j]=x[i]===y[j]?1+l[i+1][j+1]:Math.max(l[i+1][j],l[i][j+1])
  const ops=[]
  let i=0,j=0
  while(i<n||j<m){
    if(i<n&&j<m&&x[i]===y[j]){ops.push([' ',x[i++]]);j++}
    else if(i<n&&(j===m||l[i+1][j]>=l[i][j+1]))ops.push(['-',x[i++]])
    else ops.push(['+',y[j++]])
  }
  const tokens=s=>s.match(/[\p{L}_][\p{L}\p{N}_]*|\p{N}+|[^\s]/gu)||[]
  const counts=new Map()
  for(const [s,d] of [[a,-1],[b,1]])for(const v of tokens(s))counts.set(v,(counts.get(v)||0)+d)
  let gained=0,lost=0
  for(const d of counts.values())if(d>0)gained+=d;else lost-=d
  return {ops,plus:m-l[0][0],minus:n-l[0][0],gained,lost}
}
function choose(){
  $('present').classList.toggle('active',mode===0)
  $('absent').classList.toggle('active',mode===1)
  $('clear').textContent=mode===2?tr('مسح الكل','Clear all'):tr('ملفاتي','My files')
}
function reset(next){
  if(mode===2&&inputs.some(Boolean)&&!confirm(tr('مسح مدخلاتك الحالية؟','Clear your current inputs?')))return
  revision++;mode=next;tab=0;revealed=false;result=null
  inputs=mode===2?Array(10).fill(''):sample(mode===1)
  $('error').textContent=''
  render()
  if(next!==2)compare()
}
function changed(){
  revision++;mode=2;revealed=false;result=null
  $('error').textContent=''
  choose();show()
}
function issue(i){
  $('error').textContent=names(Math.floor(i/2))+' · '+(1+i%2)+tr(' — أدخل نصًا غير فارغ بصيغة py أو txt وضمن الحدود.',' — Use nonempty UTF-8 .py or .txt text within the limits.')
}
function editor(){
  $('slots').replaceChildren();$('fields').replaceChildren()
  for(let i=0;i<5;i++){
    const b=make('button',names(i),tab===i?'active':'')
    b.setAttribute('aria-pressed',String(tab===i))
    b.onclick=()=>{tab=i;editor()}
    $('slots').append(b)
  }
  for(let j=0;j<2;j++){
    const i=2*tab+j, row=make('div','','row'), label=make('label',names(tab)+' · '+ltr((j+1)+'.py'))
    const field=make('textarea'),pick=make('input'),button=make('button',tr('استيراد','Import'))
    field.id='file'+i;label.htmlFor=field.id;field.value=inputs[i]
    field.spellcheck=false;field.autocomplete='off';field.wrap='off'
    field.oninput=()=>{inputs[i]=field.value;changed();if(field.value&&!valid(field.value))issue(i)}
    pick.hidden=true;pick.type='file';pick.accept='.py,.txt'
    button.onclick=()=>pick.click()
    pick.onchange=async()=>{
      const f=pick.files[0],v=revision
      if(!f)return
      try{
        if(!/\.(py|txt)$/i.test(f.name)||!f.size||f.size>32768)throw Error()
        const s=new TextDecoder('utf-8',{fatal:true}).decode(await f.arrayBuffer())
        if(!valid(s))throw Error()
        if(revision!==v||!field.isConnected)return
        field.value=s;inputs[i]=field.value;changed()
      }catch{
        if(revision===v&&field.isConnected){inputs[i]='';field.value='';changed();issue(i)}
      }finally{pick.value=''}
    }
    row.append(label,button,pick);$('fields').append(row,field)
  }
}
function compare(){
  $('error').textContent=''
  const bad=inputs.findIndex(s=>!valid(s))
  if(bad!==-1){
    result=null;show();tab=Math.floor(bad/2);editor();issue(bad);$('file'+bad).focus();return
  }
  result=inputs.slice(2).map((s,i)=>diff(s,inputs[i%2]))
  show()
  if(mode===2&&innerWidth<=780)$('evidence').scrollIntoView()
}
function show(){
  const area=$('result')
  area.replaceChildren();$('answer').replaceChildren()
  if(!result){
    area.append(make('p',inputs.filter(valid).length+' / 10 · '+tr('ملفات جاهزة للمقارنة','files ready to compare')))
    return
  }
  area.append(make('small',ltr('10 / 10 · '+inputs.reduce((n,s)=>n+bytes(s),0)+' B')+' · '+tr('دون جلب إضافي','No additional reads')))
  for(let k=0;k<4;k++){
    const pair=result.slice(k*2,k*2+2),box=make('details'),head=make('summary',tr('المرشح ','Candidate ')+names(k+1)),badge=make('b')
    badge.append(make('ins','+'+(pair[0].plus+pair[1].plus)),' ',make('del','−'+(pair[0].minus+pair[1].minus)))
    head.append(badge);box.append(head);box.open=k===0
    pair.forEach((r,i)=>{
      box.append(make('p',ltr((i+1)+'.py')+' · '+tr('تغيّر الرموز','Token changes')+'  '+ltr('+'+r.gained+'  −'+r.lost)))
      const code=make('pre')
      if(!r.plus&&!r.minus)code.textContent=tr('الأسطر متطابقة','Identical lines')
      else for(const [op,line] of r.ops)code.append(make('span',op+' '+line,op==='+'?'add':op==='-'?'remove':''))
      box.append(code)
    })
    area.append(box)
  }
  if(mode===2)return
  const b=make('button',tr('اكشف تاريخ المثال','Reveal sample history'))
  b.onclick=()=>{revealed=true;show()}
  const truth=mode===0?tr('الأب هو D. أنشأنا الاستعلام بتغيير 1.12 إلى 1.15 و6 إلى 8. يشترك B وC مع الاستعلام في ملف كامل، لكنهما من فرعين آخرين.','D is the parent. We changed 1.12 to 1.15 and 6 to 8. B and C each share a whole file with the query but belong to other branches.'):tr('الأب غائب. أنشأنا الاستعلام من نسخة تستخدم 1.12 و6، ثم استبعدناها. بقي التشابه مع B وC كما هو.','Parent missing. We created the query from a version using 1.12 and 6, then omitted it. B and C remain just as similar.')
  $('answer').append(revealed?make('div',truth+' '+tr('هذا تاريخ المثال المصطنع، وليس تنبؤًا.','This is the synthetic history, not a prediction.')):b)
}
function render(){
  document.documentElement.lang=english?'en':'ar'
  document.documentElement.dir=english?'ltr':'rtl'
  const copy={
    language:tr('English','العربية'),eyebrow:tr('مستكشف الأدلة   /   داخل متصفحك','EVIDENCE EXPLORER   /   IN YOUR BROWSER'),
    title:tr('هل النسخة الأقرب هي الأصل؟','Is the closest match the parent?'),
    intro:tr('قارن ملفّين من كود Python بأربع نسخ محتملة. الأب هو النسخة التي عُدّلت مباشرة لإنتاج الاستعلام. قد تبدو نسخة أخرى أقرب، حتى لو كان الأب غائبًا.','Compare two Python files with four possible predecessors. The parent is the revision edited to produce the query. A different branch can look closer, even when the parent is missing.'),
    present:tr('مثال · الأب موجود','Parent present'),absent:tr('مثال · الأب غائب','Parent absent'),
    source:tr('ملفات المقارنة','Snapshots'),evidence:tr('الفروق النصية','Text evidence'),
    help:tr('ضع ملفين في كل تبويب، بالترتيب نفسه. يمكنك تعديل المثال أو اختيار «ملفاتي» للبدء من الصفر.','Add two files in each tab in matching order. Edit the example or choose My files to start fresh.'),
    limits:tr('لكل ملف '+ltr('.py')+' أو '+ltr('.txt')+' بترميز UTF-8 حتى '+ltr('32 KiB')+' و600 سطر.','UTF-8 .py or .txt · Up to 32 KiB and 600 lines per file.'),
    compare:tr('قارن الملفات','Compare files'),
    hint:tr('من المرشح إلى الاستعلام. الأخضر للأسطر المضافة والأحمر للمحذوفة. العرض أبجدي دون ترتيب ثقة أو قرار نسب.','From candidate to query. Green marks added lines and red marks removed lines. Alphabetical display only. No ranking or ancestry decision.'),
    privacy:tr('الكود يبقى على جهازك','Your code stays on your device'),
    notes:tr('لا ينفّذ المستكشف الكود ولا يرفعه أو يحفظه أو يتتبّعك. يقارن الأسطر ويتجاهل اختلاف نهاياتها. يحسب تغيّر تكرار الكلمات والأرقام وعلامات الترقيم، بما فيها التعليقات والنصوص. لا يفحص صحة Python أو بنية البرنامج.','No code execution, uploads, persistent app storage or analytics. Line comparison ignores line endings. Token counts compare frequencies of words, numbers and punctuation, including comments and strings. No Python syntax or structural analysis.'),
    method:tr('هذا مستكشف تعليمي مستقل عن النموذج المحلي ونتيجة البحث التاريخية. لا يشغّل نموذج ذكاء اصطناعي.','An educational explorer separate from the local model and historical benchmark. No AI inference runs here.')
  }
  for(const [id,v] of Object.entries(copy))$(id).textContent=v
  $('error').textContent='';choose();editor();show()
}
$('language').onclick=()=>{english=!english;render()}
$('present').onclick=()=>reset(0)
$('absent').onclick=()=>reset(1)
$('clear').onclick=()=>reset(2)
$('compare').onclick=compare
reset(0)
