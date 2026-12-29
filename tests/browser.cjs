const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),http=require("node:http");
const {chromium}=require("playwright");
const root=path.resolve(__dirname,"../site"),prefix="/factor-lattice-atelier/";
const known=new Set(fs.readdirSync(root,{recursive:true})
  .filter(f=>fs.statSync(path.join(root,f)).isFile()));
const mime={".html":"text/html",".mjs":"text/javascript",".css":"text/css",
  ".svg":"image/svg+xml",".xml":"application/xml",".txt":"text/plain"};
const server=http.createServer((req,res)=>{
  const u=new URL(req.url,"http://localhost");
  let file=u.pathname===prefix?"index.html":
    u.pathname.startsWith(prefix)?u.pathname.slice(prefix.length):"";
  const ok=known.has(file);
  if(!ok)file="404.html";
  res.writeHead(ok?200:404,{"Content-Type":mime[path.extname(file)]||"text/plain"});
  res.end(fs.readFileSync(path.join(root,file)));
});

async function run(browser,url,width,motion){
  const c=await browser.newContext({viewport:{width,height:900},
    hasTouch:width<=390,reducedMotion:motion});
  const p=await c.newPage(),errors=[];
  p.on("pageerror",e=>errors.push(e.message));
  assert.equal((await p.goto(url)).status(),200);
  await p.getByRole("link",{name:"Enter the factor lab ↗"}).click();
  const read=id=>p.locator("#"+id).textContent();
  const value=id=>p.locator("#"+id).inputValue();
  const click=async id=>{
    if(width<=390)await p.locator("#"+id).tap();
    else await p.locator("#"+id).click();
  };
  await p.waitForFunction(()=>document.querySelector("#graph .power"));
  const marks=id=>p.locator("#"+id+" .power").evaluateAll(els=>
   els.map(el=>["data-prime","data-column","data-exp","x","y"].map(k=>el.getAttribute(k))));
  const original=await marks("graph");
  assert.equal(original.length,8);assert.deepEqual(original[0],["2","a","1","64","25"]);
  assert.equal(await read("applied-receipt"),"gcd(12, 18) = 6");
  assert.deepEqual(await p.locator("#rows tr").first().locator("td").allTextContents(),["2","2","1","1"]);
  await p.locator("#op").selectOption("lcm");
  assert.equal(await read("draft-receipt"),"lcm(12, 18) = 36");
  assert.deepEqual(await marks("graph"),original);await click("apply");
  assert.equal(await read("history"),"1");
  assert.equal(await p.locator('#graph .power[data-column="c"]').count(),4);
  await click("undo");assert.deepEqual(await marks("graph"),original);
  await click("preset-2");await click("apply");assert.equal(await read("applied-receipt"),"product(12, 18) = 216");
  assert.equal(await p.locator('#graph .power[data-column="c"]').count(),6);
  await p.locator("#a").focus();await p.keyboard.press("ArrowUp");assert.equal(await value("a"),"13");
  assert.equal(await read("draft-receipt"),"product(13, 18) = 234");
  await p.locator("#a").fill("61");assert.equal(await read("draft-receipt"),"Invalid draft");
  assert.ok(await p.locator("#apply").isDisabled());
  await click("preset-3");await click("apply");assert.equal(await read("applied-receipt"),"gcd(1, 1) = 1");
  assert.equal((await marks("graph")).length,0);
  await click("preset-4");await click("apply");assert.equal(await read("applied-receipt"),"gcd(59, 53) = 1");
  assert.equal(await p.locator('#graph .power[data-column="c"]').count(),0);
  await click("preset-5");await click("apply");assert.equal(await read("applied-receipt"),"product(32, 32) = 1024");
  const last=await p.locator('#graph .power[data-column="c"]').last().evaluate(el=>
   [el.getAttribute("data-exp"),el.getAttribute("x"),el.getAttribute("y")]);
  assert.deepEqual(last,["10","344","25"]);
  await click("reset");assert.deepEqual(await marks("graph"),original);assert.equal(await read("history"),"0");
  const layout=await p.evaluate(()=>({viewport:innerWidth,width:document.documentElement.scrollWidth,
    table:document.querySelector(".tablewrap").clientWidth,
    tableScroll:document.querySelector(".tablewrap").scrollWidth}));
  assert.ok(layout.width<=layout.viewport,JSON.stringify({width,motion,layout}));
  if(width===320)assert.ok(layout.tableScroll>layout.table);
  for(const route of ["","work.html","notes.html"]){
    assert.equal((await p.goto(url+route)).status(),200);
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  }
  assert.equal((await p.goto(url+"absent")).status(),404);
  assert.deepEqual(errors,[]);
  await c.close();
}
(async()=>{
  assert.ok(process.env.CHROMIUM_PATH);
  await new Promise(r=>server.listen(0,"127.0.0.1",r));
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,
    headless:true,args:["--no-sandbox"]});
  try{
    for(const width of [1280,768,390,320]){
      for(const motion of ["reduce","no-preference"]){
        await run(browser,"http://127.0.0.1:"+server.address().port+prefix,width,motion);
      }
    }
  }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
