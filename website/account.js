'use strict';
(() => {
  const host=document.getElementById('website-account');
  if(!host)return;
  const title=document.createElement('h3');title.textContent='Quantum sign-in is coming soon.';
  const text=document.createElement('p');text.textContent='We are preparing the secure Quantum account service. Website browsing is open. Premium and Owner access will become available after service verification is connected.';
  const button=document.createElement('button');button.className='button button-secondary';button.type='button';button.disabled=true;button.textContent='QUANTUM SIGN-IN · COMING SOON';
  host.replaceChildren(title,text,button);
  if(location.pathname==='/account'||location.pathname==='/owner'){
    document.getElementById('account').scrollIntoView({behavior:'instant'});
  }
  if(location.pathname==='/owner'){
    const dashboard=document.getElementById('owner-release-dashboard');dashboard.hidden=false;
    const h=document.createElement('h3');h.textContent='Owner release management';
    const p=document.createElement('p');p.textContent='Connect the production Quantum service and verify the OWNER role to manage private drafts. Production publishing remains locked.';
    dashboard.append(h,p);
    const grid=document.createElement('div');grid.className='release-status-grid';
    for(const [label,value]of [['Website Status','Published'],['Official Launcher Status','Coming Soon'],['Release Publishing','Disabled'],['GitHub Connection','Configurable'],['Draft Release','Available after Owner verification'],['Production Release','Locked']]){
      const card=document.createElement('article'),small=document.createElement('small'),strong=document.createElement('strong');small.textContent=label;strong.textContent=value;card.append(small,strong);grid.append(card);
    }
    dashboard.append(grid);
    const action=document.createElement('button');action.className='button button-secondary';action.type='button';action.disabled=true;action.textContent='PRODUCTION RELEASE LOCKED';dashboard.append(action);
    fetch('/api/site-status',{cache:'no-store'}).then(r=>r.ok?r.json():Promise.reject()).then(s=>{grid.querySelector('strong').textContent=s.websiteStatus;}).catch(()=>{grid.querySelector('strong').textContent='Preview';});
  }
})();
