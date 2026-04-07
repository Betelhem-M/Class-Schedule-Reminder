document.addEventListener('DOMContentLoaded', ()=>{
  const nameEl = document.getElementById('profileName');
  const emailEl = document.getElementById('profileEmail');
  const deptEl = document.getElementById('profileDept');
  const saveBtn = document.getElementById('btnSaveProfile');
  const logoutBtn = document.getElementById('btnLogout');

  function loadProfile(){
    nameEl.value = sessionStorage.getItem('userName') || '';
    emailEl.value = sessionStorage.getItem('userEmail') || '';
    deptEl.value = sessionStorage.getItem('userExtra') || '';
  }

  saveBtn.addEventListener('click', ()=>{
    sessionStorage.setItem('userName', nameEl.value.trim());
    sessionStorage.setItem('userEmail', emailEl.value.trim());
    sessionStorage.setItem('userExtra', deptEl.value.trim());
    showToast('Profile updated');
  });

  logoutBtn.addEventListener('click', ()=>{
    if(!confirm('Logout?')) return;
    sessionStorage.clear();
    window.location.href = 'index.html';
  });

  loadProfile();
});