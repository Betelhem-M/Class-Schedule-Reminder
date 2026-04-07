document.addEventListener('DOMContentLoaded', ()=>{
  const listEl = document.getElementById('todayReminders');
  const requestBtn = document.getElementById('btnRequestPermission');
  const bell = document.getElementById('bellAudio');

  let schedules = JSON.parse(sessionStorage.getItem('schedules') || '[]');
  let firedKeys = new Set();

  function renderToday(){
    listEl.innerHTML = '';
    const now = new Date();
    const todayName = now.toLocaleString('en-US',{weekday:'long'});
    const items = schedules.filter(s => s.day === todayName && s.active).sort((a,b)=>a.time.localeCompare(b.time));
    if(items.length===0) { listEl.innerHTML = '<div class="small">No classes today</div>'; return; }
    items.forEach(it=>{
      const el = document.createElement('div'); el.className='small'; el.style.display='flex'; el.style.justifyContent='space-between';
      const left = document.createElement('div'); left.innerHTML = `<strong>${it.course}</strong><div class="small" style="opacity:.8">${it.instructor}</div>`;
      const right = document.createElement('div'); right.innerText = `${it.time}`;
      el.appendChild(left); el.appendChild(right);
      listEl.appendChild(el);
    });
  }

  function checkLoop(){
    const now = new Date();
    const todayName = now.toLocaleString('en-US',{weekday:'long'});
    schedules.filter(s => s.day === todayName && s.active).forEach(s=>{
      const [hh,mm] = s.time.split(':').map(Number);
      const target = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hh, mm, 0);
      const mins = Math.round((target - now) / 60000);
      if(mins === 30){
        const key = `${s.id}_${now.getFullYear()}_${now.getMonth()}_${now.getDate()}`;
        if(!firedKeys.has(key)){
          firedKeys.add(key);
          triggerReminder(s, target);
        }
      }
    });
  }

  function triggerReminder(item, target){
    try{ bell.currentTime = 0; bell.play(); }catch(e){}
    showToast(`Upcoming: ${item.course} starts in 30 minutes`);
  }

  requestBtn.addEventListener('click', ()=> showToast('Notifications only simulated in frontend'));

  renderToday();
  checkLoop();
  setInterval(checkLoop, 60000);
});