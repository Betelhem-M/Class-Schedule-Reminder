document.addEventListener('DOMContentLoaded', ()=>{

  const btn = document.getElementById('btnGetStarted');
  const overlay = document.getElementById('loginOverlay');
  const btnCancel = document.getElementById('btnLoginCancel');
  const btnStudent = document.getElementById('btnRoleStudent');
  const btnTeacher = document.getElementById('btnRoleTeacher');

  let selectedRole = 'student';

  btn.addEventListener('click', ()=> overlay.style.display='flex' );
  btnCancel.addEventListener('click', ()=> overlay.style.display='none' );

  btnStudent.addEventListener('click', ()=>{
    selectedRole='student';
    btnStudent.setAttribute('aria-pressed','true');
    btnTeacher.setAttribute('aria-pressed','false');
    document.getElementById('extraLabel').innerText = 'Department';
  });

  btnTeacher.addEventListener('click', ()=>{
    selectedRole='teacher';
    btnTeacher.setAttribute('aria-pressed','true');
    btnStudent.setAttribute('aria-pressed','false');
    document.getElementById('extraLabel').innerText = 'Course name';
  });

  // FRONTEND LOGIN (no backend)
  document.getElementById('loginForm').addEventListener('submit', (ev)=>{
    ev.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const pass = document.getElementById('loginPass').value;
    const extra = document.getElementById('loginExtra').value.trim();

    sessionStorage.setItem('userEmail', email);
    sessionStorage.setItem('userRole', selectedRole);
    sessionStorage.setItem('userExtra', extra);

    overlay.style.display='none';
    window.location.href = 'home.html';
  });

  // logout
  const logoutLink = document.getElementById('logout-link');
  if(logoutLink){
    logoutLink.addEventListener('click', (e)=>{
      e.preventDefault();
      sessionStorage.clear();
      window.location.href = 'index.html';
    });
  }

});