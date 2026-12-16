(()=>{document.querySelectorAll('.mega52').forEach(panel=>{const tabs=[...panel.querySelectorAll('[role=tab]')];function select(t,focus=false){tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',String(on));x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on});if(focus)t.focus()}tabs.forEach((t,i)=>{t.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')select(t)});t.addEventListener('click',()=>select(t));t.addEventListener('keydown',e=>{let j;if(e.key==='ArrowDown')j=(i+1)%tabs.length;else if(e.key==='ArrowUp')j=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')j=0;else if(e.key==='End')j=tabs.length-1;else return;e.preventDefault();select(tabs[j],true)})})});document.addEventListener('keydown',e=>{if(e.key==='Escape'){const m=e.target.closest('.mega5');if(m){m.open=false;m.querySelector('summary').focus()}}})})();

/* Expert Inc. model explorer: available on the Products > Thin Clients & Mini PCs tab. */
(()=>{const models=[
{brand:"vCloudPoint",items:[
["S100","VGA zero client with 10/100 Mbps Ethernet for centrally hosted vMatrix sessions. Host capacity and compatible licences must be confirmed."],
["V1","HDMI/VGA zero client with Gigabit Ethernet for supported vMatrix shared desktop deployments."],
["A1","Compact HDMI zero client with 10/100 Mbps Ethernet for centralized classroom or office desktops."]]},
{brand:"NComputing",items:[
["L400","vSpace thin client for shared classroom and office desktops; check supported vSpace host software and licences."],
["RX300+","Centralized desktop thin client for supported vSpace/RDS environments. Validate exact host and licensing requirements."],
["RX-RDP+","Remote desktop endpoint for supported Microsoft RDP, Azure Virtual Desktop and Windows 365 scenarios; applicable access licences are separate."],
["RX420(RDP)","Raspberry Pi 4B RDP thin client with dual-display capability for supported Microsoft remote desktop environments."],
["RX420(VSpace)","Raspberry Pi 4B thin client for supported vSpace Pro Enterprise deployments, with dual-user or dual-display modes where eligible."]]}];
document.querySelectorAll('.mega52 #nav-products-6').forEach(panel=>{
 const left=panel.querySelector('.mega-links');if(!left||left.querySelector('.mega-model-catalog'))return;
 const old=left.querySelector('.mega-topics');if(old)old.remove();
 const info=document.createElement('p');info.className='mega-model-hint';info.textContent='Choose a brand, then click a model to view its description and request a quotation.';left.appendChild(info);
 const catalog=document.createElement('div');catalog.className='mega-model-catalog';
 models.forEach(group=>{
  const brand=document.createElement('details');brand.className='mega-model-brand';brand.open=group.brand==='NComputing';
  const header=document.createElement('summary');header.textContent=group.brand+' models';brand.appendChild(header);
  const list=document.createElement('div');list.className='mega-model-list';
  group.items.forEach(([model,description])=>{
   const item=document.createElement('details');item.className='mega-model-item';
   const summary=document.createElement('summary');summary.textContent=model;item.appendChild(summary);
   const text=document.createElement('p');text.textContent=description;item.appendChild(text);
   const link=document.createElement('a');link.className='mega-model-quote';link.href='/contact.html?product='+encodeURIComponent(group.brand+' '+model);link.textContent='Request '+model+' quotation →';item.appendChild(link);
   list.appendChild(item);
  });brand.appendChild(list);catalog.appendChild(brand);
 });
 const mini=document.createElement('a');mini.className='mega-model-mini';mini.href='/thin-clients.html';mini.textContent='All thin clients & mini PCs →';
 catalog.appendChild(mini);left.appendChild(catalog);
});
})();
