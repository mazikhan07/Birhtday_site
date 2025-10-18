// script.js
// ==== CHANGE THESE VALUES IF NEEDED ====
const CORRECT_NAME = "bahlo";            // stored lower-case for case-insensitive compare
const CORRECT_PASSWORD = "17.October";   // exact password (case-sensitive)

// =======================================
const loginForm = document.getElementById('loginForm');
const errorMessage = document.getElementById('errorMessage');
const loginContainer = document.getElementById('loginContainer');
const mainContent = document.getElementById('mainContent');
const birthdayNameEl = document.getElementById('birthdayName');

loginForm.addEventListener('submit', function(e){
  e.preventDefault();
  const nameInput = document.getElementById('name').value.trim();
  const passwordInput = document.getElementById('password').value;

  // compare name case-insensitive, password exact
  if(nameInput.toLowerCase() === CORRECT_NAME && passwordInput === CORRECT_PASSWORD){
    // success: hide login and show main content
    loginContainer.style.display = 'none';
    // set displayed birthday name (use the fixed name BAHLO as requested)
    birthdayNameEl.textContent = `Happy Birthday — ${nameInput.toUpperCase()}!`;
    mainContent.style.display = 'block';
    // optional: smooth scroll to top
    window.scrollTo({top:0, behavior:'smooth'});
  } else {
    // show error briefly
    errorMessage.style.display = 'block';
    setTimeout(()=> errorMessage.style.display = 'none', 3000);
  }
});
