// STUDENT SIGN IN
function signIn() {
    let name = document.getElementById("name").value;
    let id = document.getElementById("studentId").value;
  
    if (!name || !id) {
      alert("Please enter name and ID");
      return;
    }
  
    let records = JSON.parse(localStorage.getItem("attendance")) || [];
  
    let time = new Date().toLocaleTimeString();
  
    records.push({
      name: name,
      id: id,
      signIn: time,
      signOut: "-"
    });
  
    localStorage.setItem("attendance", JSON.stringify(records));
    document.getElementById("message").innerText = "Signed in at " + time;
  }
  
  // STUDENT SIGN OUT
  function signOut() {
    let id = document.getElementById("studentId").value;
    let records = JSON.parse(localStorage.getItem("attendance")) || [];
  
    for (let i = records.length - 1; i >= 0; i--) {
      if (records[i].id === id && records[i].signOut === "-") {
        records[i].signOut = new Date().toLocaleTimeString();
        break;
      }
    }
  
    localStorage.setItem("attendance", JSON.stringify(records));
    document.getElementById("message").innerText = "Signed out successfully";
  }
  
  // ADMIN LOGIN
  function adminLogin() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
  
    if (email === "admin@school.com" && password === "1234") {
      localStorage.setItem("adminAccess", "true");
      window.location.href = "admin.html";
    } else {
      document.getElementById("error").innerText = "Wrong login details";
    }
  }
  
  // LOAD ADMIN TABLE
  if (document.getElementById("records")) {
    let records = JSON.parse(localStorage.getItem("attendance")) || [];
    let table = document.getElementById("records");
    let count = 0;
  
    records.forEach(r => {
      table.innerHTML += `
        <tr>
          <td>${r.name}</td>
          <td>${r.id}</td>
          <td>${r.signIn}</td>
          <td>${r.signOut}</td>
        </tr>
      `;
      if (r.signOut === "-") count++;
    });
  
    document.getElementById("count").innerText = count;
  }
  
  // EXPORT TO EXCEL (CSV)
  function exportExcel() {
    let records = JSON.parse(localStorage.getItem("attendance")) || [];
  
    if (records.length === 0) {
      alert("No data to export");
      return;
    }
  
    let csv = "Name,Student ID,Sign In Time,Sign Out Time\n";
  
    records.forEach(r => {
      csv += `${r.name},${r.id},${r.signIn},${r.signOut}\n`;
    });
  
    let blob = new Blob([csv], { type: "text/csv" });
    let url = URL.createObjectURL(blob);
  
    let a = document.createElement("a");
    a.href = url;
    a.download = "attendance.xlsx";
    a.click();
  
    URL.revokeObjectURL(url);
  }
  
  // ADMIN LOGOUT
  function logout() {
    localStorage.removeItem("adminAccess");
    window.location.href = "admin-login.html";
  }