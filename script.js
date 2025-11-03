// ====== Admin and Employee Data ======
let adminCode = "2513";
let employees = {}; // {name: code}

let schedule = [];
let events = [];
let reports = [];

// ====== Login Function ======
function login() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const errorMsg = document.getElementById("error-msg");

  if(username === "admin" && password === adminCode) {
    document.getElementById("login-container").style.display = "none";
    document.getElementById("dashboard").style.display = "block";
    document.getElementById("welcome").innerText = "Welcome, Admin!";
    document.getElementById("admin-panel").style.display = "block";
    errorMsg.innerText = "";
  } else if(employees[username] && employees[username] === password) {
    document.getElementById("login-container").style.display = "none";
    document.getElementById("dashboard").style.display = "block";
    document.getElementById("welcome").innerText = `Welcome, ${username}!`;
    document.getElementById("admin-panel").style.display = "none";
    errorMsg.innerText = "";
  } else {
    errorMsg.innerText = "Incorrect name or code!";
  }
}

// ====== Show/Close Windows ======
function showWindow(id) {
  document.getElementById(id).style.display = "block";
  updateWindowContent(id);
}

function closeWindow(id) {
  document.getElementById(id).style.display = "none";
}

// ====== Add Employee ======
function addEmployee() {
  const name = document.getElementById("newEmpName").value.trim();
  const code = document.getElementById("newEmpCode").value.trim();
  if(name && code) {
    employees[name] = code;
    alert(`Employee ${name} added! Give them their code: ${code}`);
    document.getElementById("newEmpName").value = "";
    document.getElementById("newEmpCode").value = "";
  } else {
    alert("Enter name and code!");
  }
}

// ====== Update Window Content ======
function updateWindowContent(id) {
  if(id === "schedule") {
    const list = document.getElementById("schedule-list");
    list.innerHTML = schedule.length ? schedule.map(e=>`<li>${e}</li>`).join('') : "<li>No schedule yet</li>";
  }
  if(id === "events") {
    const list = document.getElementById("events-list");
    list.innerHTML = events.length ? events.map(e=>`<li>${e}</li>`).join('') : "<li>No events yet</li>";
  }
  if(id === "reports") {
    const list = document.getElementById("reports-list");
    list.innerHTML = reports.length ? reports.map(e=>`<li>${e}</li>`).join('') : "<li>No reports yet</li>";
  }
}
