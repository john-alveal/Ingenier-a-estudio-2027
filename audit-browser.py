import os, threading, functools
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
import re
root=os.path.dirname(os.path.abspath(__file__))
srv=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(SimpleHTTPRequestHandler,directory=root))
threading.Thread(target=srv.serve_forever,daemon=True).start()
base=f'http://127.0.0.1:{srv.server_port}'
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
 for width in [320,390,1280]:
  c=browser.new_context(viewport={'width':width,'height':830},is_mobile=width<800,has_touch=width<800)
  c.add_init_script("""window.labUtterances=[]; window.SpeechSynthesisUtterance=class{constructor(text){this.text=text}}; Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{speaking:false,speak:u=>window.labUtterances.push({text:u.text,lang:u.lang}),cancel(){}}});""")
  page=c.new_page(); page.set_default_timeout(5000); errors=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  page.goto(base,wait_until='load')
  def trainer_check(value, ok, value_y=None):
   page.locator('#answer').fill(value)
   if value_y is not None:
    page.locator('#answerY').fill(value_y)
   page.locator('.trainer-actions .check-action').click()
   assert bool(page.locator('#feedback .ok').count())==ok, (value,value_y,page.locator('#feedback').inner_text())
  def lesson(number):
   page.locator('.lesson-picker summary').click()
   page.locator('#choose').select_option(str(number))
  trainer_check('y=5',False)
  trainer_check('x = 5',True)
  lesson(11)
  for value in ['F=12 V','1 2 V','12 kg','12 V V','V==12 V']:
   trainer_check(value,False)
  trainer_check('V = 12 V',True)
  lesson(4)
  trainer_check('x=10 m',False)
  trainer_check('opuesto = 10 m',True)
  lesson(6)
  trainer_check('v(3)=12',False)
  trainer_check('v(2)=12',True)
  lesson(1)
  trainer_check('y=8',False,'y=4')
  trainer_check('8',True,'4')
  page.get_by_text('Más opciones de práctica',exact=True).click()
  page.get_by_role('button',name='Otro problema',exact=True).click()
  prompt=page.locator('.practice-question').inner_text()
  a,b=map(int,re.findall(r'= (\d+)',prompt))
  x,y=(a+b)//2,(a-b)//2
  trainer_check(f'y={x}',False,f'y={y}')
  trainer_check(f'x={x}',False,f'x={y}')
  trainer_check(f'x={x}',True,f'y={y}')
  page.locator('#menuToggle').click()
  page.locator('#studyMenu [data-tab="tercero"]').click()
  page.get_by_role('button',name=re.compile('^MA1101')).click()
  bank=page.locator('#coursePractice')
  for _ in range(2):
   bank.get_by_role('button',name='Siguiente ejercicio',exact=True).click()
  assert 'Escribe x' in bank.locator('.practice-question').inner_text()
  for raw,valid in [('y=5',False),('0 5',False),('x = 10 / 2',True)]:
   bank.locator('#courseNumeric').fill(raw)
   bank.get_by_role('button',name='Comprobar',exact=True).click()
   assert bank.locator('#bankFeedback').inner_text().startswith('Correcto.')==valid, raw
  canonical=page.evaluate('''() => ({
    fixed: D.lessons.every((l,i) => i===1 ? answerCorrect(i,'8','4') : answerCorrect(i,l[6])),
    bank: Object.values(courseBank).flat().every(q=>q.options.length ? q.options.includes(q.answer) : bankNumericMatches(q.answer,q.answer,q.answerLabels)),
    rounding: bankNumericMatches('0,333333','1/3') && !bankNumericMatches('0,33','1/3'),
    fraction: parseAnswer(' 1 / 3 ')===1/3 && Number.isNaN(parseAnswer('1/0')),
    count: Object.values(courseBank).flat().length
  })''')
  assert canonical == {'fixed':True,'bank':True,'rounding':True,'fraction':True,'count':276}, canonical
  toggle=page.locator('#menuToggle'); menu=page.locator('#studyMenu')
  (toggle.tap() if width<800 else toggle.click()); assert menu.is_visible() and toggle.get_attribute('aria-expanded')=='true'
  assert page.locator('#studyMenu nav').evaluate('(e)=>getComputedStyle(e).gridTemplateColumns').count('px')==1
  (toggle.tap() if width<800 else toggle.click()); assert not menu.is_visible()
  toggle.click()
  menu.get_by_role('button',name='Ingeniería Civil Industrial',exact=True).click()
  assert not menu.is_visible()
  assert page.get_by_role('heading',name='Ingeniería Civil Industrial').is_visible()
  count=0; expressions=0
  picker=page.locator('#industrial-case-picker')
  for code in ['IN3171','IN3101','IN3141','IN3272','IN3221','IN3242','IN3301','LOG']:
   page.locator(f'[data-industrial-course="{code}"]').click()
   assert page.locator('[data-industrial-delta="-1"]').is_disabled()
   for i in range(picker.locator("option").count()):
    if i:
     picker.select_option(str(i))
     assert page.evaluate('document.activeElement.id')=='industrial-case-title'
    assert page.locator('#industrial-case-title').is_visible()
    page.locator('#industrial-solution summary').click()
    f=page.locator('.industrial-equations .formula'); audio=page.locator('[data-industrial-read]')
    assert 1<=f.count()==audio.count()
    for j in range(audio.count()):
     assert audio.nth(j).is_visible()
     audio.nth(j).click()
     speech=page.evaluate('window.labUtterances.at(-1)')
     expected=audio.nth(j).locator('..').locator('p').nth(1).inner_text().removeprefix('La ecuación dice: ').strip()
     assert speech['lang']=='es-CL' and speech['text']==expected
    expressions+=f.count()
    assert page.locator('body').evaluate('(b)=>b.scrollWidth <= innerWidth+1')
    count+=1
  assert count==58 and expressions==124
  page.locator('[data-industrial-course="IN3141"]').click()
  draft=page.locator('#industrial-draft'); draft.fill('Comparar dentro de las piezas defectuosas.')
  page.locator('[data-industrial-delta="1"]').click(); assert picker.input_value()=='1'
  page.locator('[data-industrial-delta="-1"]').click(); assert picker.input_value()=='0'
  assert draft.input_value().startswith('Comparar')
  page.locator('#industrial-solution summary').click()
  assert 'P(B | D)' in page.locator('.industrial-equations').inner_text()
  assert '62,5 %' in page.locator('#industrial-solution').inner_text()
  assert page.locator('table tbody tr').count()==2
  page.goto(base+'/?ruta=industrial',wait_until='load')
  assert page.get_by_role('heading',name='Ingeniería Civil Industrial').is_visible()
  page.wait_for_function('!!navigator.serviceWorker.controller')
  c.set_offline(True)
  page.reload(wait_until='load')
  assert page.get_by_role('heading',name='Ingeniería Civil Industrial').is_visible()
  c.set_offline(False)
  assert not errors, errors
  print(f'{width}px: {count} ejercicios, {expressions} lecturas, menú, borrador, acceso directo y recarga sin red',flush=True)
  c.close()
 browser.close()
srv.shutdown()
