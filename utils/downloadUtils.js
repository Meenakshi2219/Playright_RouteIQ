const fs=require('fs');
const path=require('path');
const{expect}=require('@playwright/test')


async function verifyCSVDownload(download,minRows=2) {
    const fileName=download.suggestedFilename();
    expect(fileName).toMatch(/\.csv$/i);
    const filePath=path.join(process.cwd(),'downloads',fileName);
    await download.saveAs(filePath);
    const rows=fs.readFileSync(filePath,'utf-8').split(/\r?\n/).filter(row=>row.trim()!=='');
    
    expect(rows.length).toBeGreaterThanOrEqual(minRows);
}

module.exports={verifyCSVDownload}