document.addEventListener('DOMContentLoaded', ()=>{

  const weekGrid = document.getElementById('weekGrid');
  const upcomingList = document.getElementById('upcomingList');
  const newBtn = document.getElementById('btnNewClass');
  const classModal = document.getElementById('classModal');
  const classForm = document.getElementById('classForm');

  let schedules = JSON.parse(sessionStorage.getItem('schedules') || '[]');
  let editingId = null;

  function saveSchedules() {
    sessionStorage.setItem('schedules', JSON.stringify(schedules));
  }

  function renderWeek(){
    const days = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
    weekGrid.innerHTML = '';
    const map = {};
    days.forEach(d => map[d] = []);
    schedules.forEach(s => { if(map[s.day]) map[s.day].push(s); });

    days.forEach(day=>{
      const col = document.createElement('div'); col.className='day-card';
      col.innerHTML = `<div class="day-title">${day}</div>`;
      map[day].sort((a,b)=>a.time.localeCompare(b.time)).forEach(s=>{
        const item = document.createElement('div'); item.className='class-item';
        item.innerText = `${s.time} — ${s.course} (${s.instructor})`;

        const ctrl = document.createElement('div'); ctrl.style.float='right';
        const del = document.createElement('button'); del.className='btn'; del.style.marginLeft='6px'; del.innerText='Delete';
        del.addEventListener('click', ()=>{
          if(!confirm('Delete class?')) return;
          schedules = schedules.filter(sc => sc.id !== s.id);
          saveSchedules();
          renderWeek();
          renderUpcoming();
        });
        const edit = document.createElement('button'); edit.className='btn'; edit.innerText='Edit';
        edit.addEventListener('click', ()=> openEdit(s));
        ctrl.appendChild(edit); ctrl.appendChild(del);
        item.appendChild(ctrl);

        col.appendChild(item);
      });
      weekGrid.appendChild(col);
    });
  }

  function renderUpcoming(){
    upcomingList.innerHTML = '';
    const now = new Date();
    const upcoming = [];
    for(let d=0; d<7; d++){
      const dt = new Date(now); dt.setDate(now.getDate()+d);
      const wd = dt.toLocaleString('en-US',{weekday:'long'});
      schedules.filter(s=>s.day===wd && s.active).forEach(s=>{
        const [hour, min] = s.time.split(':').map(Number);
        const date = new Date(dt.getFullYear(), dt.getMonth(), dt.getDate(), hour, min);
        if(date >= now) upcoming.push({...s, date});
      });
    }
    upcoming.sort((a,b)=>a.date-b.date);
    upcoming.slice(0,6).forEach(u=>{
      const el = document.createElement('div'); el.className='small';
      el.innerText = `${u.date.toLocaleString([], {weekday:'short', hour:'2-digit', minute:'2-digit'})} — ${u.course}`;
      upcomingList.appendChild(el);
    });
    if(upcoming.length===0) upcomingList.innerHTML = '<div class="small">No upcoming classes</div>';
  }

  function openEdit(schedule){
    editingId = schedule.id;
    document.getElementById('classModalTitle').innerText = 'Edit Class';
    document.getElementById('fCourse').value = schedule.course;
    document.getElementById('fInstructor').value = schedule.instructor;
    document.getElementById('fDay').value = schedule.day;
    document.getElementById('fTime').value = schedule.time;
    if(schedule.active) document.getElementById('fActive').classList.add('on'); else document.getElementById('fActive').classList.remove('on');
    classModal.style.display='flex';
  }

  newBtn.addEventListener('click', ()=>{
    editingId = null;
    document.getElementById('classModalTitle').innerText = 'Add Class';
    classForm.reset();
    document.getElementById('fActive').classList.add('on');
    classModal.style.display='flex';
  });

  document.getElementById('btnClassCancel').addEventListener('click', ()=> classModal.style.display='none');
  document.getElementById('fActive').addEventListener('click', function(){ this.classList.toggle('on'); });

  classForm.addEventListener('submit', (ev)=>{
    ev.preventDefault();
    const payload = {
      id: editingId || Date.now(),
      course: document.getElementById('fCourse').value.trim(),
      instructor: document.getElementById('fInstructor').value.trim(),
      day: document.getElementById('fDay').value,
      time: document.getElementById('fTime').value,
      active: document.getElementById('fActive').classList.contains('on')
    };
    if(editingId){
      schedules = schedules.map(s => s.id === editingId ? payload : s);
    } else {
      schedules.push(payload);
    }
    saveSchedules();
    classModal.style.display='none';
    renderWeek();
    renderUpcoming();
  });

  renderWeek();
  renderUpcoming();

});