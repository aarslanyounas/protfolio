// Builds the resume PDF from resume.html (text-based, ATS-readable).
//   node build.js          -> public PDF (no phone number) for the website
//   node build.js --full <out.pdf> -> full PDF; reads the phone number from resume/private.json
//                                    ({"phone":"..."}), which is gitignored and never committed
const {chromium}=require('playwright');
const i=process.argv.indexOf('--full');const full=i>-1;
const out=full?process.argv[i+1]:__dirname+'/../sites/vercel/resume/Arslan-Younas-Resume.pdf';
if(!out){console.error('usage: node build.js --full <output.pdf>');process.exit(1);}
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.goto('file://'+__dirname+'/resume.html',{waitUntil:'networkidle'});
await p.evaluate(()=>document.fonts.ready);
if(full){const {phone}=require('./private.json');await p.evaluate(v=>document.querySelectorAll('.phone').forEach(e=>e.textContent=v),phone);}
else await p.evaluate(()=>document.querySelectorAll('.phone').forEach(e=>e.remove()));
await p.pdf({path:out,format:'A4',printBackground:true,preferCSSPageSize:true,
 displayHeaderFooter:true,headerTemplate:'<span></span>',
 footerTemplate:'<div style="width:100%;font:7.5pt Arial,sans-serif;color:#8a929c;padding:0 16mm;display:flex;justify-content:space-between"><span>Arslan Younas · AI Search Optimization Expert</span><span>Page <span class="pageNumber"></span> of <span class="totalPages"></span></span></div>'});
await b.close();})();
