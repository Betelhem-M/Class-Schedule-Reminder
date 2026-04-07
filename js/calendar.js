// calendar.js - simple month grid mapping weekly schedules to dates
document.addEventListener('DOMContentLoaded', ()=>{
  const grid = document.getElementById('calendarGrid');
  const monthLabel = document.getElementById('monthLabel');
  const subtitle = document.getElementById('monthSubtitle');
  const prev = document.getElementById('prevMonth');
  const next = document.getElementById('nextMonth');
  const dayEventList = document.getElementById('dayEventList');

  let current = new Date(); current.setDate(1);
  let schedules = [];

  async function load(){
    try{ schedules = await fetchSchedules(); build(); } catch(e){ showToast('Failed load: '+e.message,true); }
  }

  function build(){
    grid.innerHTML = '';
    const month = current.getMonth(), year = current.getFullYear();
    const monthNames = ["January","February","March","April","May","June","July","August","September","October","November","December"];
    monthLabel.innerText = `${monthNames[month]} ${year}`;
    subtitle.innerText = 'Click a date to see weekly repeated classes';
    const firstWeekday = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month+1, 0).getDate();
    // create grid with blanks
    const total = Math.ceil((firstWeekday + daysInMonth)/7)*7;
    for(let i=0;i<total;i++){
      const cell = document.createElement('div'); cell.className='calendar-cell';
      if(i < firstWeekday || (i-firstWeekday+1) > daysInMonth){ cell.style.visibility='hidden'; grid.appendChild(cell); continue; }
      const dateNum = (i - firstWeekday + 1);
      const date = new Date(year, month, dateNum);
      const weekday = date.toLocaleString('en-US',{weekday:'long'});
      const items = schedules.filter(s => s.day === weekday && s.active);
      const title = document.createElement('div'); title.className='small'; title.innerText = dateNum; title.style.opacity=0.7;
      cell.appendChild(title);
      items.slice(0,3).forEach(it=>{
        const b = document.createElement('div'); b.className='class-item'; b.innerText = `${it.time} • ${it.course}`; cell.appendChild(b);
      });
      cell.addEventListener('click', ()=> {
        // show events for date
        dayEventList.innerHTML = '';
        if(items.length===0) dayEventList.innerHTML = '<div class="small">No classes</div>';
        items.forEach(it=>{
          const e = document.createElement('div'); e.className='small'; e.innerText = `${it.time} — ${it.course} (${it.instructor})`; dayEventList.appendChild(e);
        });
      });
      grid.appendChild(cell);
    }
  }

  prev.addEventListener('click', ()=> { current.setMonth(current.getMonth()-1); build(); });
  next.addEventListener('click', ()=> { current.setMonth(current.getMonth()+1); build(); });

  load();
});
