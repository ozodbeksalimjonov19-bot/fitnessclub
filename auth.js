// auth.js - Foydalanuvchi autentifikatsiyasi
document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;

  // Admin login
  if (user === "admin" && pass === "12345") {
    localStorage.setItem('userRole', 'admin');
    localStorage.setItem('currentUser', 'Admin');
    window.location.href = "admin.html";
  } 
  // Oddiy foydalanuvchi login (misol uchun)
  else if (user === "user" && pass === "12345") {
    localStorage.setItem('userRole', 'user');
    localStorage.setItem('currentUser', 'Hasan Ilxomov');
    localStorage.setItem('userBalance', '490000');
    localStorage.setItem('userSubscription', 'Oddiy');
    window.location.href = "user-dashboard.html";
  }
  else {
    document.getElementById("error").style.display = "block";
  }
});

// Foydalanuvchi ma'lumotlarini tekshirish
function checkUserAuth() {
  const userRole = localStorage.getItem('userRole');
  const currentPage = window.location.pathname;
  
  if (currentPage.includes('admin.html') && userRole !== 'admin') {
    window.location.href = 'login.html';
    return false;
  }
  
  if (currentPage.includes('user-dashboard.html') && userRole !== 'user') {
    window.location.href = 'login.html';
    return false;
  }
  
  return true;
}

// Chiqish funksiyasi
function logout() {
  localStorage.removeItem('userRole');
  localStorage.removeItem('currentUser');
  localStorage.removeItem('userBalance');
  localStorage.removeItem('userSubscription');
  window.location.href = 'login.html';
}