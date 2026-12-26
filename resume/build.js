// Builds the resume PDF from resume.html (text-based, ATS-readable) and page previews.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.goto('file://'+__dirname+'/resume.html',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
await p.pdf({path:__dirname+'/../sites/vercel/resume/Arslan-Younas-Resume.pdf',format:'A4',printBackground:true,preferCSSPageSize:true,
 displayHeaderFooter:true,headerTemplate:'<span></span>',
 footerTemplate:'<div style="width:100%;font:7.5pt Arial,sans-serif;color:#8a929c;padding:0 16mm;display:flex;justify-content:space-between"><span>Muhammad Arslan Younas · SEO Strategist</span><span>Page <span class="pageNumber"></span> of <span class="totalPages"></span></span></div>'});
await b.close();})();
