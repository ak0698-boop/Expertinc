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


/* EXPERT_MODEL_CATALOG_V55 — Manufacturer model & product selector. */
(()=>{const catalogs=[{"panel":"nav-products-0","label":"Enterprise Servers","groups":[{"brand":"Dell PowerEdge","items":[["R760xs","16th-generation 2U rack server for virtualization, databases and business workloads. Processor, RAM, drive bays and redundancy selected to specification."],["R770","17th-generation rack server family for compute-heavy enterprise infrastructure; configuration and availability are verified before quotation."],["R350","Compact 1U entry rack server option. Confirm generation, lifecycle, availability and suitable workload before procurement."]]},{"brand":"HPE ProLiant","items":[["DL380 Gen11","Flexible 2U enterprise rack server for virtualization, storage-intensive applications and business databases; configure CPU, RAM, RAID and warranty."],["DL360 Gen11","Dense 1U rack server for business applications and virtual machines with configuration-dependent CPUs, memory and storage."],["ML350 Gen11","Tower server for offices and branches needing expandable local server capacity; final hardware specification on quotation."]]},{"brand":"Lenovo ThinkSystem","items":[["SR650 V3","Flexible 2U rack server for enterprise virtualization, databases and infrastructure consolidation."],["SR630 V3","Compact 1U rack server aimed at performance and density in modern data centres."],["ST650 V3","Tower server option for business applications and offices needing expansion and local deployment."]]}]},{"panel":"nav-products-1","label":"NAS & Storage","groups":[{"brand":"Synology","items":[["DS225+","2-bay business NAS with 2.5GbE and 1GbE connectivity for file sharing and backup; usable space depends on drives and protection layout."],["DS925+","4-bay Synology DiskStation with dual 2.5GbE connections and M.2 NVMe slots. Drive compatibility and expansion plan must be checked."],["RS2423RP+ / RS2423RP+II","RackStation class for rack-based multi-bay business storage, backup repositories and scalable capacity. Confirm exact generation and warranty."]]},{"brand":"QNAP","items":[["TS-464","4-bay QNAP NAS with 2.5GbE networking for business files, backup and compatible applications; verify selected QTS or QuTS hero features."],["TS-664","6-bay NAS family for businesses needing additional drive bays, shared file storage and backup workflows. Confirm exact SKU, RAM and drive compatibility."]]},{"brand":"ASUSTOR","items":[["LOCKERSTOR 4 Gen3 AS6804T","4-bay NAS with AMD Ryzen Embedded CPU, DDR5 ECC support and multi-gigabit networking, for demanding storage and backup workloads."],["LOCKERSTOR 6 Gen3 AS6806T","6-bay Gen3 NAS option for growing business data sets, with configuration-dependent SSD/network upgrades. Confirm drive compatibility."]]}]},{"panel":"nav-products-2","label":"Firewall","groups":[{"brand":"Sophos XGS","items":[["XGS 88","Small office and branch next-generation firewall. Review WAN bandwidth, users, enabled protection and subscription term before selection."],["XGS 118","Desktop firewall for growing office traffic and VPN use; supported port count and security throughput vary with inspection features."],["XGS 128","Desktop Sophos firewall option for SMB and branch networks with multiple security policies; confirm appropriate bundle and support."],["XGS 138","Higher desktop tier for busy branch and business networks; verify SSL inspection, VPN and security throughput against requirements."],["XGS 2100","1U rack-mounted firewall for larger office infrastructure and centralized security policies; confirm appliance generation and subscription."]]},{"brand":"Fortinet FortiGate","items":[["70G","NGFW for distributed offices and branches combining FortiOS security and SD-WAN; FortiGuard and FortiCare licence choices quoted separately."],["90G","Branch/business firewall with Gigabit and shared 10GbE connectivity options, suitable for more demanding networks."],["120G","FortiGate midrange NGFW family for multi-site network segmentation, VPN and SD-WAN; check inspection requirements and subscription."],["200G","Higher-capacity FortiGate NGFW series for enterprise firewall and SD-WAN use; exact ports, throughput and bundles depend on model."]]},{"brand":"SonicWall","items":[["TZ Series","Firewall solutions for small and medium business branches; current eligible hardware, warranty and security bundle chosen by requirement."]]}]},{"panel":"nav-products-7","label":"TSplus Software","groups":[{"brand":"TSplus Remote Access","items":[["Desktop Edition","Publish secure remote desktops for licensed users on compatible Windows Server environments. Confirm Microsoft access licensing."],["Web Mobile Edition","Remote access edition offering web-enabled access for compatible business application and desktop publishing."],["Enterprise Edition","Remote access package for enterprise publishing and management requirements. Verify edition capabilities and user count."]]},{"brand":"TSplus Security & Tools","items":[["Advanced Security","Adds protections for remote access infrastructure; review supported policies and deployment requirements."],["Remote Support","Software for remote assistance and customer/employee IT support, subject to licence and consent."],["Server Monitoring","Monitoring and reporting for supported servers and applications, with service scope based on licence."],["Two-Factor Authentication","Additional login verification for compatible TSplus access deployments, subject to edition and setup."]]}]}];
catalogs.forEach(({panel,label,groups})=>{
 document.querySelectorAll('.mega52 #'+panel).forEach(area=>{
  const left=area.querySelector('.mega-links');if(!left||left.querySelector('.mega-model-catalog'))return;
  const topics=left.querySelector('.mega-topics');if(topics)topics.remove();
  const hint=document.createElement('p');hint.className='mega-model-hint';hint.textContent='Select a brand, click a model to see details, and request a configuration-based quotation.';left.appendChild(hint);
  const catalog=document.createElement('div');catalog.className='mega-model-catalog';
  groups.forEach((g,i)=>{
   const brand=document.createElement('details');brand.className='mega-model-brand';brand.open=i===0;
   const summary=document.createElement('summary');summary.textContent=g.brand+' models';brand.appendChild(summary);
   const list=document.createElement('div');list.className='mega-model-list';
   g.items.forEach(([model,description])=>{
    const item=document.createElement('details');item.className='mega-model-item';
    const title=document.createElement('summary');title.textContent=model;item.appendChild(title);
    const text=document.createElement('p');text.textContent=description;item.appendChild(text);
    const link=document.createElement('a');link.className='mega-model-quote';link.href='/contact.html?product='+encodeURIComponent(g.brand+' '+model);link.textContent='Request '+model+' quotation →';item.appendChild(link);
    list.appendChild(item)
   });
   brand.appendChild(list);catalog.appendChild(brand)
  });
  left.appendChild(catalog);
 })
})
})();

/* EXPERT_ENDPOINT_SOFTWARE_V56: expandable cybersecurity and software families */
(()=>{const items=[{"panel":"nav-products-3","groups":[{"brand":"Enterprise Endpoint Protection","items":[["Sophos Endpoint / Intercept X","Endpoint malware and ransomware protection, with detection or managed response depending on subscription."],["Seqrite Endpoint Protection Cloud","Cloud-managed endpoint protection for corporate PCs and servers; review device count and protection policies."],["ESET PROTECT","Business endpoint security with central administration and optional EDR capabilities by subscription."],["Bitdefender GravityZone","Centralised business endpoint protection with optional EDR and XDR tiers."],["Kaspersky Next","Business endpoint security product family with prevention and detection offerings subject to local availability."],["Trend Micro / Trend Vision One","Endpoint security and extended visibility options; exact capabilities are licence-dependent."],["K7 Business Security","Managed enterprise antivirus and device protection options depending on edition."]]},{"brand":"EDR / XDR / MDR","items":[["CrowdStrike Falcon","Cloud-managed endpoint protection and detection, plus optional response or managed services."],["SentinelOne Singularity","Business endpoint security with behavioural detection and automated response options."],["Trellix Endpoint Security / EDR","Enterprise endpoint protection, investigation and response products depending on software tier."],["Palo Alto Cortex XDR","Endpoint and broader security analytics for supported enterprise environments."],["Check Point Harmony Endpoint","Endpoint security with ransomware and threat prevention capabilities, subject to selected modules."],["Microsoft Defender for Endpoint","Microsoft endpoint protection and threat detection with licence-dependent enterprise management."],["EDR / MDR Service Enquiry","Compare response workflows, monitoring coverage, SLA and 24/7 service requirements before selection."]]}]},{"panel":"nav-products-7","groups":[{"brand":"Microsoft & Productivity","items":[["Microsoft 365 Business","Microsoft productivity, email and collaboration subscriptions sized to user needs."],["Windows Server / CAL / RDS CAL","Windows Server OS and applicable user/device access licences, including Remote Desktop requirements."],["Windows 11 Pro / Enterprise","Licensed business PC operating systems and endpoint upgrades."],["Microsoft SQL Server","Relational database server software and core/CAL licensing for supported business applications."],["Adobe Acrobat for Business","Licensed PDF editing, signing and document workflows."]]},{"brand":"Backup & Virtualization Software","items":[["Veeam Data Platform","Backup and recovery for eligible virtual, physical and cloud business workloads."],["Veeam Data Cloud for Microsoft 365","Cloud-delivered backup for supported Microsoft 365 services."],["Acronis Cyber Protect","Business backup and endpoint protection offerings; licensing by workload and features."],["VMware vSphere / Cloud Foundation","Enterprise virtualization products, subject to licensing eligibility and vendor availability."]]},{"brand":"CAD, Accounting & IT Tools","items":[["Autodesk AutoCAD","Business CAD drafting and engineering design applications."],["ZWCAD","DWG-compatible drafting software with edition-dependent features."],["TallyPrime","Accounting and business GST workflow applications."],["ManageEngine Endpoint Central","Endpoint patch management, software deployment and administration."],["PRTG Network Monitor","Network and infrastructure health monitoring based on sensor/licensing requirements."],["RDPGuard","Business remote access security product; feature availability and support to be confirmed."]]}]}];
items.forEach(({panel,groups})=>document.querySelectorAll('.mega52 #'+panel).forEach(area=>{
const left=area.querySelector('.mega-links');if(!left)return;
const topics=left.querySelector('.mega-topics');if(topics)topics.remove();
let catalog=left.querySelector('.mega-model-catalog');
if(!catalog){catalog=document.createElement('div');catalog.className='mega-model-catalog';left.appendChild(catalog)}
if(catalog.querySelector('[data-expert-v56]'))return;
const intro=document.createElement('p');intro.className='mega-model-hint';intro.textContent='Select a solution to see what it covers and request a business quotation.';left.insertBefore(intro,catalog);
groups.forEach((g,i)=>{const brand=document.createElement('details');brand.className='mega-model-brand';brand.dataset.expertV56='1';brand.open=!catalog.querySelector('details[open]')&&i===0;
const heading=document.createElement('summary');heading.textContent=g.brand;brand.appendChild(heading);
const list=document.createElement('div');list.className='mega-model-list';
g.items.forEach(([name,description])=>{const row=document.createElement('details');row.className='mega-model-item';
const title=document.createElement('summary');title.textContent=name;row.appendChild(title);
const info=document.createElement('p');info.textContent=description;row.appendChild(info);
const link=document.createElement('a');link.className='mega-model-quote';link.href='/contact.html?product='+encodeURIComponent(name);link.textContent='Request quotation →';row.appendChild(link);
list.appendChild(row)});
brand.appendChild(list);catalog.appendChild(brand)});
}));
})();