import os, threading, functools
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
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
  page.locator('#answer').fill('x=5')
  page.get_by_role('button',name='Comprobar',exact=True).click()
  assert 'Correcto' in page.locator('#feedback').inner_text()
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
