from pathlib import Path
from playwright.sync_api import sync_playwright
import json
import os
root=Path(__file__).resolve().parents[1]
url=(root/'game/index.html').as_uri()
out=root/'tests/browser-output'
out.mkdir(exist_ok=True)
errors=[]
init="""(() => {
 const original=CanvasRenderingContext2D.prototype.drawImage;
 window.__pngDraws=[];
 CanvasRenderingContext2D.prototype.drawImage=function(...args){
   if(args[0] instanceof HTMLImageElement && args[0].src.startsWith('data:image/png')) {
     const d={src:args[0].src,coords:args.slice(1)};
     if(window.__pngDraws.length>1000)window.__pngDraws.shift();
     window.__pngDraws.push(d);
   }
   return original.apply(this,args);
 };
})();"""
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=os.environ.get('CHROME_PATH') or None)
 ctx=browser.new_context(viewport={'width':1280,'height':720},device_scale_factor=1)
 ctx.add_init_script(init)
 page=ctx.new_page()
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
 page.goto(url)
 page.wait_for_timeout(200)
 page.evaluate("localStorage.clear()")
 page.reload()
 page.wait_for_timeout(250)
 # observe actual lexical globals without modifying production artifact
 info=lambda:page.evaluate("({scene:state.scene,id:state.characterId,x:joyce.x,y:joyce.y,sel:playerSelect.sel,confirm:playerSelect.confirm})")
 def wait_scene(name):page.wait_for_function("(name)=>state.scene===name",arg=name,timeout=5000)
 def press(key):page.keyboard.press(key);page.wait_for_timeout(95)
 def screenshot(name): page.screenshot(path=str(out/name))
 assert info()['scene']=='title',info()
 press('Enter');wait_scene('selectPlayer')
 page.wait_for_timeout(150)
 screenshot('trio-seletor.png')
 for i,id in enumerate(['joyce','matheus','lavinia']):
  if i: press('Enter');wait_scene('selectPlayer')
  press(str(i+1));assert info()['sel']==i
  press('Enter');wait_scene('intro');assert info()['id']==id,info()
  for _ in range(4):press('Enter')
  wait_scene('walk')
  page.evaluate('window.__pngDraws=[]')
  page.wait_for_timeout(160)
  ok=page.evaluate("(id)=>window.__pngDraws.some(d=>d.src===TRIO_SHEETS[id].idle&&d.coords.length===8&&d.coords[1]===C1_MANIFEST.characters[id].animations.idle.y)",id)
  assert ok,(id,'idle PNG not rendered')
  start=info()
  page.keyboard.down('ArrowRight');page.wait_for_timeout(380);page.keyboard.up('ArrowRight')
  page.wait_for_timeout(70)
  assert info()['x']>start['x']+10,(id,start,info())
  assert page.evaluate("(id)=>window.__pngDraws.some(d=>d.src===TRIO_SHEETS[id].walk&&d.coords[1]===C1_MANIFEST.characters[id].animations.walk.y)",id),(id,'walk png')
  assert page.evaluate("(id)=>window.__pngDraws.some(d=>d.src===PLAYER_PORTRAITS[id])",id),(id,'portrait PNG')
  screenshot('trio-'+id+'.png')
  # test phone + pause + save/menu via actual keystrokes
  press('p');wait_scene('phone');press('Escape');wait_scene('walk')
  press('Escape');wait_scene('pause');press('ArrowUp');press('Enter');wait_scene('title')
  print('PASS desktop:',id, 'PNG/movimento/menu/save',flush=True)
 # reload, continue one and inspect existing three saves
 page.reload();page.wait_for_timeout(200)
 press('ArrowDown');press('Enter');wait_scene('selectPlayer')
 screenshot('trio-campanhas.png')
 press('2');press('Enter');wait_scene('walk')
 assert info()['id']=='matheus'
 assert page.evaluate("PLAYER_IDS.every(id=>readPlayerSave(id).kind==='saved')")
 print('PASS reload + continuar Matheus; três slots salvos',flush=True)
 # mobile: click/tap canvas selection using actual touch events
 mobile=browser.new_context(viewport={'width':390,'height':844},device_scale_factor=1,is_mobile=True,has_touch=True)
 mp=mobile.new_page();mp.on('pageerror',lambda e:errors.append(str(e)));mp.goto(url)
 mp.wait_for_timeout(250)
 # touch virtual button for title
 mp.locator('#btnE').tap();mp.wait_for_function("state.scene==='selectPlayer'")
 assert mp.locator('#touchUI').evaluate("(e)=>getComputedStyle(e).display")=='none'
 box=mp.locator('#cv').bounding_box()
 def tap(x,y):mp.touchscreen.tap(box['x']+x*box['width']/640,box['y']+y*box['height']/360);mp.wait_for_timeout(120)
 tap(36+384+80,146);assert mp.evaluate('playerSelect.sel')==2
 mp.screenshot(path=str(out/'trio-mobile.png'))
 tap(480,311);mp.wait_for_function("state.scene==='intro' && state.characterId==='lavinia'")
 assert mp.locator('#touchUI').evaluate("(e)=>getComputedStyle(e).display")=='block'
 for _ in range(4):mp.locator('#btnE').tap();mp.wait_for_timeout(120)
 mp.wait_for_function("state.scene==='walk'")
 assert mp.evaluate("JSON.parse(localStorage.getItem(playerSaveKey('lavinia'))).characterId==='lavinia'")
 print('PASS mobile: touch E + cartão Lavínia + confirmar + intro e save',flush=True)
 assert not errors,errors
 print('PASS browser Chromium: 0 erros JS',flush=True)
 browser.close()
