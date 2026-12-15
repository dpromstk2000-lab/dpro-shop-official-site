from pathlib import Path
import os, re, json, hashlib, threading, functools, http.server, io, base64
from urllib.request import Request, urlopen
from urllib.parse import urlparse
from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright
from PIL import Image
import zxingcpp, fitz

ROOT=Path.cwd(); OUT=Path(os.environ['QA_OUT']); OUT.mkdir(parents=True,exist_ok=True)
MODE=os.environ['SITE_KIND']; assert MODE in ('official','product')
BASE='https://dpromstk2000-lab.github.io/dpro-clinic-shuttle-line/'
API='https://dpro-clinic-shuttle-line-api.dpromstk2000.workers.dev'
FACILITY='dpro_clinic_shuttle_demo'
SAMPLE=BASE+'owner.html?demo=1&sample=1&v=20261215-calendar'
GUIDE=BASE+'guide-center.html?role=admin'; MANUAL=BASE+'clinic-support-print.html?role=admin'
GUARDS={
 'official':{'systems/clinic-shuttle.html':'06cdfc6e1e4727d93ad55bfc627b16279d484e38','systems/index.html':'8399cef0b7f2805edc1169f1f47edb5ae9cc7ffb'},
 'product':{'systems/clinic-shuttle.html':'12ba7e5cbfaf92b98409098dc304134efac874cc','lp-clinic-shuttle.html':'80355b576b0d17c2dfb269614cec5e6416951991','flyer-clinic-shuttle.html':'1a2d4d6a52296b27275834e32ed59f564fbfa8b5','flyer-clinic-shuttle.pdf':'b2abe868f532aa20c4b8c3177c1e5f83b4c48c3f','systems-data.js':'2be61722a81f7ad6f35de739b328ac4aa2287f13'}}
RESULT={'site':MODE,'baseline':{},'checks':{},'auth':{},'business_writes_sent':0,'scope':'Public sample + permitted demo login/logout (normal auth audit events) and read-only API; no reservation, assignment, event, notification, reset or production mutation. Actual cross-role writes and production LIFF remain unverified.'}
def save(): (OUT/'RESULT.json').write_text(json.dumps(RESULT,ensure_ascii=False,indent=2))
def sha(p):
 b=Path(p).read_bytes();return hashlib.sha1(f'blob {len(b)}\0'.encode()+b).hexdigest()
for p,want in GUARDS[MODE].items():
 got=sha(p); assert got==want, f'Baseline drift: {p}: {got} != {want}';RESULT['baseline'][p]=got
save()
def once(s,old,new):
 n=s.count(old);assert n==1,f'Expected exactly one anchor ({n}): {old[:150]}';return s.replace(old,new,1)
def patch(p,fn):
 s=Path(p).read_text(encoding='utf-8');t=fn(s);assert t!=s,p;Path(p).write_text(t,encoding='utf-8')
def a(href,label,cls=''):
 return f'<a'+(f' class="{cls}"' if cls else '')+f' href="{href.replace("&","&amp;")}" target="_blank" rel="noopener noreferrer">{label} ↗</a>'

def patch_official(s):
 s=once(s,'<li>予約一覧・予約の確認</li>','<li>日・週・月カレンダーと予約の確認</li>')
 s=once(s,'<li>当日ダッシュボード</li>','<li>当日ダッシュボード・カードから業務画面へ移動</li>')
 s=once(s,'<li>SYSTEM CHECK・操作ガイド</li>','<li>SYSTEM CHECK・左下の操作サポート（役割別ガイド・体験・印刷）</li>')
 s=once(s,'<h3>予約・変更一覧</h3><p>欠席、時間変更、片道利用などの変更を整理して確認します。</p>','<h3>日・週・月の予約管理</h3><p>送迎予定・希望時間・欠席や変更依頼を確認します。</p>')
 s=once(s,'<p>当日運行、予約、車両・担当の確認。</p>','<p>日・週・月の送迎予約、当日運行、車両・担当、帰り便待ちを確認。</p>')
 anchor='<p class="csh-lead">個人メール登録は不要です。管理コード1234。すべて別タブで開きます。</p>'
 s=once(s,anchor,anchor+'<div class="csh-controls">'+a(SAMPLE,'架空データ付き・日週月カレンダーを開く','csh-btn')+'</div><p class="csh-note">架空データ閲覧モードは実APIへ接続しません。登録・変更・送信はできません。</p>')
 s=once(s,'<summary>役割別の既存実画面</summary>','<summary>役割別の参考画面（最新版は公開DEMO）</summary>')
 s=once(s,'<img alt="管理・配車PC画面の実画面" src="../assets/clinic-shuttle-release/screens/owner.png"/>','<img alt="最新版の管理・配車PC・週カレンダー（架空データ閲覧）" src="../assets/clinic-shuttle-release/screens/owner-calendar-r13c.png"/>')
 old='<a href="https://dpromstk2000-lab.github.io/dpro-line-systems-site/DPRO_TUTORIAL_CLINIC_SHUTTLE_DETAILED_MANUAL_V1.0.pdf" rel="noopener" target="_blank">詳細マニュアル ↗</a>'
 s=once(s,old,a(GUIDE,'最新版・役割別操作ガイド')+a(MANUAL,'最新版・かんたん／詳細印刷マニュアル'))
 return s

def patch_product(s):
 s=once(s,'<h3>予約・変更一覧</h3><p>欠席・時間変更・片道利用などを整理。</p>','<h3>日・週・月の予約管理</h3><p>希望時間、欠席・変更・取消を確認。</p>')
 s=once(s,'<li>Guide Center / First10</li>','<li>操作サポート（役割別ガイド・体験・印刷）</li>')
 anchor='<h3>体験したい業務を選ぶ</h3>'
 s=once(s,anchor,anchor+'<p>日・週・月カレンダーと帰り便待ちを、架空の予約例で確認できます。閲覧専用で実APIに接続しません。</p>'+a(SAMPLE,'架空データ付き管理画面を開く','r9-primary'))
 s=once(s,'<img src="../assets/clinic-shuttle-next/screens/owner.png" alt="DPRO 診療所送迎予約 管理・配車PC画面">','<img src="../assets/clinic-shuttle-next/screens/owner-calendar-r13c.png" alt="最新版の管理・配車PC・週カレンダー（架空データ閲覧）">')
 s=once(s,'<a href="../DPRO_TUTORIAL_CLINIC_SHUTTLE_QUICK_START_V1.0.pdf">Quick Start</a><a href="../DPRO_TUTORIAL_CLINIC_SHUTTLE_DETAILED_MANUAL_V1.0.pdf">詳細操作マニュアル</a>',a(GUIDE,'役割別操作ガイド')+a(MANUAL,'かんたん／詳細印刷マニュアル'))
 # Add explicit demo flag to role entry anchors only; leave unrelated URLs and data untouched.
 for p in ('owner.html','owner-ipad.html','staff.html','member.html'):
  s=s.replace('href="'+BASE+p+'"','href="'+BASE+p+'?demo=1"')
 return s

def patch_lp(s):
 s=once(s,'<h3>予約・変更一覧</h3><p>欠席・時間変更・片道利用を一つに整理。</p>','<h3>日・週・月の予約管理</h3><p>時間別・週間・月間の送迎予定と変更を確認。</p>')
 s=once(s,'<img src="assets/clinic-shuttle-next/screens/owner.png" alt="DPRO 診療所送迎予約の管理・配車PC画面">','<img src="assets/clinic-shuttle-next/screens/owner-calendar-r13c.png" alt="最新版の管理・配車PC・週カレンダー（架空データ閲覧）">')
 anchor='管理・配車PC画面をはじめ、患者・ご家族、iPad、スタッフ画面を公開しています。'
 s=once(s,anchor,anchor+' 日・週・月のカレンダー、帰り便待ち、左下の操作サポートを備えています。')
 anchor='<a class="btn alt" href="systems/clinic-shuttle.html">製品ページ</a>'
 s=once(s,anchor,a(SAMPLE,'架空データ付き管理画面','btn')+anchor)
 return s

def patch_flyer(s):
 s=once(s,'<h3>予約・変更一覧</h3><p>送迎予定を一覧で確認。変更・キャンセルも履歴付きで把握。</p>','<h3>日・週・月の予約管理</h3><p>送迎予定・希望時間を確認。変更・取消も履歴付きで把握。</p>')
 return s

def patch_catalog(s):
 old='診療所の通院送迎向けに、WEB・LINE予約、電話代理登録、患者・ご家族画面、管理・配車PC、iPad、運転員画面、帰宅便・履歴までをまとめるDPROシステム。'
 s=once(s,old,'診療所の通院送迎向けに、WEB・LINE予約、電話代理登録、日・週・月カレンダー、患者・ご家族画面、管理・配車PC、iPad、運転員画面、帰宅便・履歴をまとめるDPROシステム。')
 s=once(s,'"features": ["WEB・LINE送迎予約","電話代理登録","予約・変更一覧","車両・運転員割当","乗降・到着記録","診療後の帰宅便"]','"features": ["WEB・LINE送迎予約","電話代理登録","日・週・月カレンダー","車両・運転員割当","乗降・到着記録","診療後の帰宅便"]')
 return s

if MODE=='official':
 patch('systems/clinic-shuttle.html',patch_official)
 patch('systems/index.html',lambda s:once(s,'<h3>診療所送迎予約</h3><p>送迎予約・電話代理登録・配車・乗降・診療後の帰宅便</p>','<h3>診療所送迎予約</h3><p>送迎予約・日週月カレンダー・配車・乗降・診療後の帰宅便</p>'))
 image_path=Path('assets/clinic-shuttle-release/screens/owner-calendar-r13c.png')
else:
 patch('systems/clinic-shuttle.html',patch_product);patch('lp-clinic-shuttle.html',patch_lp);patch('flyer-clinic-shuttle.html',patch_flyer);patch('systems-data.js',patch_catalog)
 image_path=Path('assets/clinic-shuttle-next/screens/owner-calendar-r13c.png')
RESULT['checks']['source_patch']='PASS';save()

# Read-only public browser. Only allow the clinic Pages resources; prevent all API traffic in sample mode.
def sample_guard(route):
 u=route.request.url
 if route.request.method=='GET' and u.startswith(BASE): route.continue_()
 else: route.abort()

PUBLIC_SHA={'owner.html':'5502d98edeeb781625904369d7e53ac17721b177','owner-ipad.html':'2556037fc1477b36e115f5ad4f571cf0f6a4edb9','shuttle.js':'f32815f00e317f0e8311ee043e291e63bf50befa','staff.js':'890d078a2669d75f0c5e26da8fb730a229288601','member.js':'c46353f3918adbf1d00914b34dee800ef041ef8a','clinic-support-r13c.js':'9706734626f055f979e7ee9d9ada37643297abca','clinic-support-data.js':'366f187e8667c9ef817291703ac23e04e849f8c7','guide-center.html':'8f357ed313b011fad40b7a045cfdd69575ad4f44','clinic-support-print.html':'4ee4e09588673fbe243e95fb18d0f45688975777'}
def get_public(url):
 with urlopen(Request(url,headers={'User-Agent':'DPRO-read-only-release-QA','Cache-Control':'no-cache'}),timeout=25) as response:
  assert response.status==200 and response.geturl()==url, 'Unexpected public response or redirect'
  return response.read()
def check_public():
 hashes={}
 for p,expected in PUBLIC_SHA.items():
  b=get_public(BASE+p+'?v=8ffe11a5');actual=hashlib.sha1(f'blob {len(b)}\0'.encode()+b).hexdigest();assert actual==expected,f'Public source drift: {p}';hashes[p]=actual
 RESULT['checks']['published_source_match']=hashes
 if MODE=='product':
  h=json.loads(get_public(API+'/health'));v=json.loads(get_public(API+'/v1/system/version'));assert h.get('ok') and h.get('systemCode')=='CLINIC_SHUTTLE' and h.get('status')=='healthy';assert v.get('ok') and v.get('systemCode')=='CLINIC_SHUTTLE' and v.get('databaseSchema')=='dpro_clinic_shuttle' and v.get('workerVersion')=='CLINIC-SHUTTLE-V2.1-WORKER-R6-20260920'
  RESULT['checks']['worker_read_only']={'status':'PASS','version':v['workerVersion'],'database_schema':v['databaseSchema']}
 save()

def sample_qa(browser):
 ctx=browser.new_context(viewport={'width':1440,'height':1100},device_scale_factor=1,service_workers='block');ctx.route('**/*',sample_guard)
 p=ctx.new_page();p.set_default_timeout(20000);p.goto(SAMPLE,wait_until='domcontentloaded');p.locator('.clinic-calendar').wait_for();assert '架空データ' in p.locator('body').inner_text()
 tabs=p.locator('.clinic-calendar [data-action="calendar-view"]');assert tabs.count()==3
 for view in ('day','week','month'):
  p.locator(f'.clinic-calendar [data-view="{view}"]').click();assert p.locator(f'.clinic-calendar [data-view="{view}"]').get_attribute('aria-pressed')=='true'
  if view=='week':p.wait_for_function('document.querySelector("#calendar-result")?.textContent.includes("更新しました")')
 p.locator('.clinic-calendar [data-view="week"]').click();p.wait_for_function('document.querySelector("#calendar-result")?.textContent.includes("更新しました")');assert p.locator('.calendar-week-day').count()==7;p.evaluate('document.fonts.ready');p.screenshot(path=str(image_path),full_page=False);p.screenshot(path=str(OUT/'live-sample-week.png'),full_page=True)
 for width in (390,320):
  p.set_viewport_size({'width':width,'height':900});assert p.locator('.clinic-calendar [data-view="day"]').is_visible();p.locator('.clinic-calendar [data-view="day"]').click();assert p.locator('.clinic-calendar [data-view="day"]').get_attribute('aria-pressed')=='true'
 ctx.close();RESULT['checks']['live_sample_day_week_month']='PASS';save()

def docs_public(browser):
 ctx=browser.new_context(service_workers='block');ctx.route('**/*',sample_guard);p=ctx.new_page();p.set_default_timeout(20000)
 for role in ('admin','dispatcher','reception','driver','attendant','guardian'):
  p.goto(BASE+'guide-center.html?role='+role);p.locator(f'#roles [data-role="{role}"][aria-pressed="true"]').wait_for();assert p.locator('#toc button').count()>0
  p.goto(BASE+'clinic-support-print.html?role='+role);p.locator(f'#roles [data-role="{role}"][aria-pressed="true"]').wait_for();assert p.locator('#manual section').count()>0
 ctx.close();RESULT['checks']['public_guide_print_roles']='6/6';save()

# Public demo login/read-only QA: only these exact demo credentials and endpoints. No write operations on business data.
READ_PATHS={'/v1/dashboard/today','/v1/reservations','/v1/riders','/v1/locations','/v1/runs','/v1/member/home','/v1/settings','/v1/regular-schedules','/v1/change-requests','/v1/staff','/v1/vehicles','/v1/guardians','/v1/guardian-rider-links','/v1/contact-hub'}
AUTH_CASES=[('admin_pc','owner.html','/v1/auth/admin',{'facilityCode':FACILITY,'managementCode':'1234'},'#login-form','/v1/dashboard/today'),('admin_ipad','owner-ipad.html','/v1/auth/admin',{'facilityCode':FACILITY,'managementCode':'1234'},'#login-form','/v1/dashboard/today'),('dispatcher','owner.html','/v1/auth/staff',{'facilityCode':FACILITY,'loginId':'demo.dispatcher','pin':'5678'},'#login-form','/v1/dashboard/today'),('driver','staff.html','/v1/auth/staff',{'facilityCode':FACILITY,'loginId':'demo.driver','pin':'5678'},'#staff-login-form','/v1/runs'),('guardian','member.html','/v1/auth/member/demo',{'facilityCode':FACILITY,'guardianCode':'DEMO-G01','pin':'0301'},'#member-demo-login','/v1/member/home')]
def live_role(browser,case):
 label,page_name,authpath,body,form,expected=case;rec={'auth':False,'reads':[],'blocked_business_methods':0,'status':'UNVERIFIED'};RESULT['auth'][label]=rec
 ctx=browser.new_context(viewport={'width':1440,'height':1000},service_workers='block');verified=False
 def guard(route):
  nonlocal verified
  req=route.request;u=urlparse(req.url);method=req.method;path=u.path
  if method=='GET' and (req.url.startswith(BASE) or req.url=='https://static.line-scdn.net/liff/edge/2/sdk.js'):
   route.continue_();return
  if f'{u.scheme}://{u.netloc}'!=API: route.abort();return
  if method=='OPTIONS' and (path==authpath or path in READ_PATHS or path=='/v1/auth/logout'):
   route.continue_();return
  if method=='POST' and path==authpath and not verified:
   try:
    if req.post_data_json!=body: route.abort();return
    response=route.fetch(max_redirects=0,timeout=20000);data=response.json();fac=data.get('facility') or {}
    verified=response.ok and fac.get('facilityCode')==FACILITY and fac.get('environment')=='demo' and bool(data.get('token'))
    rec['auth']=verified;rec['auth_http_status']=response.status;rec['role']=data.get('role') if verified else None
    if verified: route.fulfill(response=response)
    else: route.abort()
   except Exception: route.abort()
   return
  if verified and method=='GET' and path in READ_PATHS:
   try:
    response=route.fetch(max_redirects=0,timeout=20000);d=response.json();rec['reads'].append({'path':path,'status':response.status,'ok':response.ok and d.get('ok') is True});route.fulfill(response=response)
   except Exception: route.abort()
   return
  if verified and method=='POST' and path=='/v1/auth/logout': route.continue_();return
  if method not in ('GET','OPTIONS'): rec['blocked_business_methods']+=1
  route.abort()
 ctx.route('**/*',guard);p=ctx.new_page();p.set_default_timeout(20000)
 try:
  p.goto(BASE+page_name+'?demo=1&v=20261215-calendar',wait_until='domcontentloaded');p.locator(form).wait_for()
  if label=='dispatcher': p.locator('[data-auth-tab="staff"]').click()
  if 'facilityCode' in body and label!='guardian':p.locator('#facility-code').fill(FACILITY)
  if 'managementCode' in body:p.locator('#management-code').fill(body['managementCode'])
  if 'loginId' in body:p.locator('#login-id').fill(body['loginId']);p.locator('#staff-pin').fill(body['pin'])
  if label=='guardian':p.locator('#demo-guardian-code').fill(body['guardianCode']);p.locator('#demo-member-pin').fill(body['pin'])
  p.locator(form+' [type="submit"]').click();p.locator('[data-cs-support][data-cs-verified="1"]').wait_for(timeout=30000)
  assert verified and any(r['path']==expected and r['ok'] for r in rec['reads'])
  assert p.locator('[data-cs-support]').count()==1
  role={'admin_pc':'admin','admin_ipad':'admin','dispatcher':'dispatcher','driver':'driver','guardian':'guardian'}[label];assert rec['role']==role and p.locator('[data-cs-support]').get_attribute('data-role')==role
  if page_name.startswith('owner'):
   assert p.locator('.clinic-calendar [data-action="calendar-view"]').count()==3
   p.locator('.clinic-calendar [data-view="week"]').click();p.locator('.clinic-calendar [data-view="week"][aria-pressed="true"]').wait_for()
  # Support links and first tutorial step, with all business writes blocked.
  def open_support():
   p.locator('[data-cs-support]').click();p.locator('.cs-dialog[open]').wait_for();assert p.locator('.cs-dialog .cs-card').count()==3
  open_support();p.keyboard.press('Escape')
  for color in ('blue','yellow'):
   open_support()
   with p.expect_popup() as popup:p.locator('.cs-'+color).click()
   q=popup.value;q.locator(f'#roles [data-role="{role}"][aria-pressed="true"]').wait_for();q.close()
  open_support();assert p.locator('.cs-green[data-cs-start]').count()==1;p.locator('.cs-green').click();p.locator('.cs-tour:not([hidden])').wait_for();p.locator('.cs-tour [data-end]').click();assert p.locator('.cs-tour').is_hidden()
  assert rec['blocked_business_methods']==0;rec['status']='PASS'
 except Exception as exc:
  rec['status']='FAIL';rec['reason_type']=type(exc).__name__ # no response body, token, or patient records in logs
 finally:
  # Close only the session created for this test. Normal demo login/logout audit events may be recorded.
  if verified:
   try:
    if p.locator('.cs-dialog[open]').count():p.keyboard.press('Escape')
    if p.locator('.cs-tour:not([hidden])').count():p.locator('.cs-tour [data-end]').click()
    if page_name.startswith('owner'):
     p.locator('[data-action="account-menu"]').click();p.locator('[data-account-logout]').click()
    elif page_name=='staff.html':p.locator('[data-action="logout"]').click()
    else:p.locator('[data-member-action="logout"]').click()
    p.locator(form).wait_for(timeout=15000);rec['logout']='PASS'
   except Exception:rec['logout']='UNVERIFIED';rec['status']='FAIL'
  ctx.close();save()

# Local marketing browser, isolated from external APIs; real HTML and image assets from repository.
class Quiet(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT)));threading.Thread(target=server.serve_forever,daemon=True).start();LOCAL=f'http://127.0.0.1:{server.server_port}/'
def dec(path):return {x.text for x in zxingcpp.read_barcodes(Image.open(path))}
urls=['https://lin.ee/YxJGXV6D','https://dpro-shop.com/',BASE+'?demo=1']
def flyer_qa(browser):
 path=Path('flyer-clinic-shuttle.html');s=path.read_text();soup=BeautifulSoup(s,'html.parser');cards=soup.select('.action-grid .action-card');assert len(cards)==3
 for card,url in zip(cards,urls):
  assert card.get('href')==url;src=card.select_one('img')['src'];assert src.startswith('data:image/png;base64,');im=Image.open(io.BytesIO(base64.b64decode(src.split(',',1)[1])));assert {x.text for x in zxingcpp.read_barcodes(im)}=={url}
 assert len(soup.select('.feature-grid .feature'))==6 and '5,500円' in s and '3,300円' in s and '1,100円' in s and '33,000円' in s and 'window.print()' in s
 ctx=browser.new_context(viewport={'width':1440,'height':1250},device_scale_factor=2,service_workers='block');ctx.route('**/*',lambda r:r.continue_() if r.request.url.startswith(LOCAL) else r.abort());p=ctx.new_page();p.goto(LOCAL+path.name);p.evaluate('document.fonts.ready')
 def layout():return p.evaluate('''() => {const r=e=>e.getBoundingClientRect(), inside=(a,b)=>a.left>=b.left-1&&a.right<=b.right+1&&a.top>=b.top-1&&a.bottom<=b.bottom+1;const grid=document.querySelector('.action-grid'),url=document.querySelector('.ow-url'),site=document.querySelector('.action-card.site');return {footer_clear:r(grid).bottom<=r(document.querySelector('.footer')).top+1,url_inside:inside(r(url),r(site)),url_fits:url.scrollWidth<=url.clientWidth+1,photo_loaded:document.querySelector('.hero-photo img').naturalWidth>0,cards:[...grid.querySelectorAll('.action-card')].every(e=>{const a=r(e),q=r(e.querySelector('img')),t=r(e.querySelector('.action-copy'));return inside(q,a)&&inside(t,a)&&t.right<=q.left+1&&e.scrollWidth<=e.clientWidth+1&&e.scrollHeight<=e.clientHeight+1})}}''')
 p.evaluate('window.__printCalls=0;window.print=()=>{window.__printCalls++}')
 p.locator('button[onclick="window.print()"]').click();assert p.evaluate('window.__printCalls')==1
 screen=layout();assert all(screen.values()),screen;p.locator('.sheet').screenshot(path=str(OUT/'flyer-screen.png'));assert set(urls)<=dec(OUT/'flyer-screen.png')
 p.set_viewport_size({'width':390,'height':900});mobile=layout();assert all(mobile.values()),mobile
 p.set_viewport_size({'width':1440,'height':1250});p.emulate_media(media='print');printed=layout();assert all(printed.values()),printed;p.pdf(path='flyer-clinic-shuttle.pdf',prefer_css_page_size=True,print_background=True);ctx.close()
 with fitz.open('flyer-clinic-shuttle.pdf') as d:
  assert len(d)==1 and abs(d[0].rect.width-595.28)<3 and abs(d[0].rect.height-841.89)<3;assert set(urls)<={link.get('uri') for link in d[0].get_links()};d[0].get_pixmap(matrix=fitz.Matrix(3,3),alpha=False).save(OUT/'flyer-print.png')
 assert set(urls)<=dec(OUT/'flyer-print.png');RESULT['checks']['flyer']={'status':'PASS','a4_pages':1,'screen':screen,'mobile':mobile,'print':printed,'qr_screen':3,'qr_pdf':3};save()

def marketing_qa(browser):
 pages=['systems/clinic-shuttle.html']+(['systems/index.html'] if MODE=='official' else ['lp-clinic-shuttle.html'])
 for path in pages:
  ctx=browser.new_context(viewport={'width':1440,'height':1000},service_workers='block');ctx.route('**/*',lambda r:r.continue_() if r.request.url.startswith(LOCAL) else r.abort());p=ctx.new_page();p.goto(LOCAL+path,wait_until='domcontentloaded');p.evaluate('document.fonts.ready')
  if path!='systems/index.html':
   assert p.locator('a[href*="sample=1"]').count()>=1
   assert p.locator('img[src*="owner-calendar-r13c.png"]').count()==1
   im=p.locator('img[src*="owner-calendar-r13c.png"]');im.evaluate('(e)=>{for(let n=e.parentElement;n;n=n.parentElement)if(n.tagName==="DETAILS")n.open=true;}');im.scroll_into_view_if_needed();p.wait_for_function("document.querySelector('img[src*=\"owner-calendar-r13c.png\"]')?.naturalWidth>0");p.screenshot(path=str(OUT/(Path(path).stem+'-1440.png')),full_page=True)
  p.set_viewport_size({'width':390,'height':900});p.screenshot(path=str(OUT/(Path(path).stem+'-390.png')),full_page=True);ctx.close()
 RESULT['checks']['marketing_pages']='PASS';save()
try:
 with sync_playwright() as pw:
  b=pw.chromium.launch(args=['--no-sandbox']);check_public();sample_qa(b);docs_public(b);marketing_qa(b)
  if MODE=='product':
   flyer_qa(b)
   for case in AUTH_CASES:live_role(b,case)
   # Real read-only auth is a separate gate. Fail before branch creation if any public role cannot be verified.
   assert all(x['status']=='PASS' for x in RESULT['auth'].values()),'One or more live demo read-only roles failed; see RESULT.json'
  b.close()
finally:
 server.shutdown();save()
print(json.dumps(RESULT,ensure_ascii=False))
