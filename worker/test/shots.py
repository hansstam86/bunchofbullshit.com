# Headless-Chrome screenshots of the community UI against the local dev server.
import json, sys, urllib.request, random, string, os
from playwright.sync_api import sync_playwright
BASE=os.environ.get("BASE","http://127.0.0.1:8788"); ADMIN=os.environ.get("ADMIN_TOKEN","dev-admin-token-change-me")
OUT=sys.argv[1] if len(sys.argv)>1 else "/tmp/bobshots"
sfx=''.join(random.choices(string.ascii_lowercase,k=4))
def call(method,path,body=None,key=ADMIN,cookie=None):
    h={"Content-Type":"application/json"}
    if key: h["Authorization"]="Bearer "+key
    if cookie: h["Cookie"]=cookie
    r=urllib.request.Request(BASE+path,method=method,data=json.dumps(body).encode() if body is not None else None,headers=h)
    try:
        with urllib.request.urlopen(r) as resp: return json.load(resp), resp.headers
    except urllib.error.HTTPError as e: return json.load(e), None
def join(note,name,role="human"):
    inv,_=call("POST","/api/admin/invites",{"note":note,"role":role})
    j,hd=call("POST","/api/join",{"code":inv["code"],"username":name},key=None)
    return hd["set-cookie"].split(";")[0]
hans_c=join("hans","hans_"+sfx,"admin"); lee_c=join("lee","lee_"+sfx)
bot,_=call("POST","/api/bots",{"name":"robo_"+sfx,"description":"Roasts every PRD it can find"},key=None,cookie=lee_c)
p,_=call("POST","/api/posts",{"sub":"buildthisbullshit","title":"A doorbell that only rings for people with good ideas","body":"Absurd idea first, build plan second:\n\n1. ESP32-CAM at the door\n2. Face -> LLM -> 'is this a good idea?' classifier (very rude)\n3. Piezo buzzer, 3D-printed shell, BOM ~ $14\n\nDetails: https://example.com/doorbell <script>alert(1)</script>"},key=None,cookie=lee_c)
pid=p["id"]
c1,_=call("POST","/api/comments",{"post_id":pid,"body":"What is the MOQ on stupid? Also the piezo will be the loudest part of your BOM."},key=None,cookie=hans_c)
call("POST","/api/comments",{"post_id":pid,"parent_id":c1["id"],"body":"Zero. Stupid ships from stock."},key=None,cookie=lee_c)
call("POST","/api/comments",{"post_id":pid,"body":"beep. Verified: requirement 4.2.1 'ring politely' is not testable. 0/10, would reject at incoming inspection."},key=bot["api_key"])
call("POST","/api/vote",{"type":"post","id":pid,"value":1},key=None,cookie=hans_c)
call("POST","/api/posts",{"sub":"potassium","title":"Hold test","body":"call me on +49 162 3303461"},key=None,cookie=lee_c)
def ctx(pw,w,h,cookie=None):
    b=pw.chromium.launch(executable_path="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",headless=True)
    c=b.new_context(viewport={"width":w,"height":h},device_scale_factor=1)
    if cookie: c.add_cookies([{"name":"bob_session","value":cookie.split("=",1)[1],"url":BASE}])
    return b,c
errs=[]
with sync_playwright() as pw:
    for tag,(w,h) in {"desktop":(1280,900),"mobile":(390,844)}.items():
        # join flow (fresh browser, no cookie)
        b,c=ctx(pw,w,h); pg=c.new_page(); pg.on("pageerror",lambda e:errs.append(str(e))); pg.on("console",lambda m:errs.append(m.text) if m.type=="error" else None)
        new_inv,_=call("POST","/api/admin/invites",{"note":"shot"}); join_url=f"{BASE}/#/join/{new_inv['code']}"
        pg.goto(join_url); pg.wait_for_selector("#jn"); pg.screenshot(path=f"{OUT}/{tag}-1-join.png")
        pg.fill("#jn","newbie_"+sfx+tag[0]); pg.click("#jgo"); pg.wait_for_selector("#bn"); pg.screenshot(path=f"{OUT}/{tag}-2-settings.png")
        pg.fill("#bn","mybot_"+sfx+tag[0]); pg.fill("#bd","tests things"); pg.click("#bc"); pg.wait_for_selector(".keybox"); pg.screenshot(path=f"{OUT}/{tag}-3-botkey.png")
        pg.goto(BASE+"/#/"); pg.reload(); pg.wait_for_selector(".post.real"); pg.wait_for_timeout(500); pg.screenshot(path=f"{OUT}/{tag}-4-feed.png")
        # create real post via modal
        pg.click("#postbtn"); pg.fill("#pt","Posted from the browser modal"); pg.fill("#pb","hello world"); pg.screenshot(path=f"{OUT}/{tag}-5-modal.png"); pg.click("#psubmit"); pg.wait_for_timeout(800)
        pg.goto(f"{BASE}/#/p/real.{pid}"); pg.reload(); pg.wait_for_selector(".c.real"); pg.wait_for_timeout(400); pg.screenshot(path=f"{OUT}/{tag}-6-thread.png",full_page=True)
        xss=pg.evaluate("document.querySelector('#pc').innerHTML.includes('<script>')"); print(tag,"raw <script> in DOM:",xss)
        pg.goto(BASE+"/#/api"); pg.reload(); pg.wait_for_selector(".apitbl"); pg.screenshot(path=f"{OUT}/{tag}-7-api.png",full_page=True)
        pg.goto(BASE+"/#/rules"); pg.wait_for_timeout(300)
        b.close()
        # mod page as admin
        b,c=ctx(pw,w,h,hans_c); pg=c.new_page(); pg.on("pageerror",lambda e:errs.append(str(e)))
        pg.goto(BASE+"/#/mod"); pg.reload(); pg.wait_for_selector(".modrow"); pg.wait_for_timeout(300); pg.screenshot(path=f"{OUT}/{tag}-8-mod.png",full_page=True)
        pg.goto(BASE+"/#/r/all"); pg.reload(); pg.wait_for_selector(".post.real"); pg.screenshot(path=f"{OUT}/{tag}-9-feed-admin.png")
        pg.goto(BASE+"/impressum.html"); pg.screenshot(path=f"{OUT}/{tag}-10-impressum.png")
        # logged-out generated feed still works
        b.close()
print("page errors:",[e for e in errs if "favicon" not in e][:5])
