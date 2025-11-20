<<<<<<< HEAD
// cookie
function setCookie(name, value, maxAgeSeconds) {
    //cookie with (Max-Age)
    document.cookie = name + "=" + encodeURIComponent(value) +
        "; Max-Age=" + maxAgeSeconds +
        "; path=/; SameSite=Strict";
}
 
function getCookie(name) {
    const cname = name + "=";
    const cookies = document.cookie.split(';');
    for (let c of cookies) {
        c = c.trim();
        if (c.indexOf(cname) === 0) {
            return decodeURIComponent(c.substring(cname.length));
        }
    }
    return "";
}
 

 
// 
$(document).ready(function () {
 
    // login
    if (window.location.pathname.includes("index.html")) {
        $("#loginForm").on("submit", function (e) {
            e.preventDefault();
 
            const username = $("#username").val().trim();
            const password = $("#password").val().trim();
 
            if ((username == null&& username =='')|| (password == null && password =='')) {
                alert("Please enter username and password");
                return;
            }
            const existingUser=getCookie("loginUser");
            if(!existingUser){
                   //  cookie for 5 minutes (300 seconds)
            setCookie("loginUser", username,  30);
            }
         
 
            // Redirect to form page
            window.location.href = "form.html";
        });
    }
 
    // 
    if (window.location.pathname.includes("form.html")) {
        // Auto-logout 
        function checkSession() {
            const user = getCookie("loginUser");
            if (!user) {
                localStorage.clear();
                alert("Session expired! Redirecting to login...");
                window.location.href = "index.html";
            }
        }
 
        checkSession(); // check immediately
        setInterval(checkSession, 300); // and then every 5 seconds
 
        // Logout button
        $("#logoutBtn").on("click", function () {
           
            window.location.href = "index.html";
        });
 
        // 
        let editIndex = -1;
 
        function loadTable() {
            const users = JSON.parse(localStorage.getItem("users") || "[]");
            const tbody = $("#userTable tbody");
            tbody.empty();
            users.forEach((u, i) => {
                tbody.append(`
                    <tr>
                        <td>${u.name}</td>
                        <td>${u.email}</td>
                        <td>${u.mobile}</td>
                        <td>${u.address}</td>
                        <td>${u.dob || ""}</td>
                        <td><button class="editBtn bg-blue-500 text-white p-1 rounded" data-index="${i}">Edit</button></td>
                        <td><button class="deleteBtn bg-red-500 text-white p-1 rounded" data-index="${i}">Delete</button></td>
                    </tr>
                `);
            });
            $('#userTable').DataTable();
        }
 
        loadTable();
 
        $("#userForm").on("submit", function (e) {
            e.preventDefault();
            const name = $("#name").val().trim();
            const email = $("#email").val().trim();
            const mobile = $("#mobile").val().trim();
            const address = $("#address").val().trim();
            const dob = $("#dob").val().trim();
 
            // VALIDATIONS
            if (!/^[a-zA-Z\s]+$/.test(name)) { alert("Name must be alphabets only!"); return; }
            if (email.length < 8 || !email.endsWith(".com")) { alert("Email must be at least 8 chars and end with .com"); return; }
            if (!/^\d{10}$/.test(mobile)) { alert("Mobile must be exactly 10 digits"); return; }
 
            const users = JSON.parse(localStorage.getItem("users") || "[]");
            const userData = { name, email, mobile, address, dob };
 
            if (editIndex >= 0) { users[editIndex] = userData; editIndex = -1; }
            else { users.push(userData); }
 
            localStorage.setItem("users", JSON.stringify(users));
            alert("Saved successfully!");
            this.reset();
            $('#userTable').DataTable().destroy();
            loadTable();
        });
 
        // EDIT BUTTON
        $(document).on("click", ".editBtn", function () {
            editIndex = $(this).data("index");
            const users = JSON.parse(localStorage.getItem("users") || "[]");
            const u = users[editIndex];
            $("#name").val(u.name);
            $("#email").val(u.email);
            $("#mobile").val(u.mobile);
            $("#address").val(u.address);
            $("#dob").val(u.dob);
        });
 
        // DELETE BUTTON
        $(document).on("click", ".deleteBtn", function () {
            const index = $(this).data("index");
            const users = JSON.parse(localStorage.getItem("users") || "[]");
            users.splice(index, 1);
            localStorage.setItem("users", JSON.stringify(users));
            $('#userTable').DataTable().destroy();
            loadTable();
        });
    }
});
=======
// cookie
function setCookie(name, value, maxAgeSeconds) {
    //cookie with (Max-Age)
    document.cookie = name + "=" + encodeURIComponent(value) +
        "; Max-Age=" + maxAgeSeconds +
        "; path=/; SameSite=Strict";
}
 
function getCookie(name) {
    const cname = name + "=";
    const cookies = document.cookie.split(';');
    for (let c of cookies) {
        c = c.trim();
        if (c.indexOf(cname) === 0) {
            return decodeURIComponent(c.substring(cname.length));
        }
    }
    return "";
}
 

 
// 
$(document).ready(function () {
 
    // login
    if (window.location.pathname.includes("index.html")) {
        $("#loginForm").on("submit", function (e) {
            e.preventDefault();
 
            const username = $("#username").val().trim();
            const password = $("#password").val().trim();
 
            if ((username == null&& username =='')|| (password == null && password =='')) {
                alert("Please enter username and password");
                return;
            }
            const existingUser=getCookie("loginUser");
            if(!existingUser){
                   //  cookie for 5 minutes (300 seconds)
            setCookie("loginUser", username,  30);
            }
         
 
            // Redirect to form page
            window.location.href = "form.html";
        });
    }
 
    // 
    if (window.location.pathname.includes("form.html")) {
        // Auto-logout 
        function checkSession() {
            const user = getCookie("loginUser");
            if (!user) {
                localStorage.clear();
                alert("Session expired! Redirecting to login...");
                window.location.href = "index.html";
            }
        }
 
        checkSession(); // check immediately
        setInterval(checkSession, 300); // and then every 5 seconds
 
        // Logout button
        $("#logoutBtn").on("click", function () {
           
            window.location.href = "index.html";
        });
 
        // 
        let editIndex = -1;
 
        function loadTable() {
            const users = JSON.parse(localStorage.getItem("users") || "[]");
            const tbody = $("#userTable tbody");
            tbody.empty();
            users.forEach((u, i) => {
                tbody.append(`
                    <tr>
                        <td>${u.name}</td>
                        <td>${u.email}</td>
                        <td>${u.mobile}</td>
                        <td>${u.address}</td>
                        <td>${u.dob || ""}</td>
                        <td><button class="editBtn bg-blue-500 text-white p-1 rounded" data-index="${i}">Edit</button></td>
                        <td><button class="deleteBtn bg-red-500 text-white p-1 rounded" data-index="${i}">Delete</button></td>
                    </tr>
                `);
            });
            $('#userTable').DataTable();
        }
 
        loadTable();
 
        $("#userForm").on("submit", function (e) {
            e.preventDefault();
            const name = $("#name").val().trim();
            const email = $("#email").val().trim();
            const mobile = $("#mobile").val().trim();
            const address = $("#address").val().trim();
            const dob = $("#dob").val().trim();
 
            // VALIDATIONS
            if (!/^[a-zA-Z\s]+$/.test(name)) { alert("Name must be alphabets only!"); return; }
            if (email.length < 8 || !email.endsWith(".com")) { alert("Email must be at least 8 chars and end with .com"); return; }
            if (!/^\d{10}$/.test(mobile)) { alert("Mobile must be exactly 10 digits"); return; }
 
            const users = JSON.parse(localStorage.getItem("users") || "[]");
            const userData = { name, email, mobile, address, dob };
 
            if (editIndex >= 0) { users[editIndex] = userData; editIndex = -1; }
            else { users.push(userData); }
 
            localStorage.setItem("users", JSON.stringify(users));
            alert("Saved successfully!");
            this.reset();
            $('#userTable').DataTable().destroy();
            loadTable();
        });
 
        // EDIT BUTTON
        $(document).on("click", ".editBtn", function () {
            editIndex = $(this).data("index");
            const users = JSON.parse(localStorage.getItem("users") || "[]");
            const u = users[editIndex];
            $("#name").val(u.name);
            $("#email").val(u.email);
            $("#mobile").val(u.mobile);
            $("#address").val(u.address);
            $("#dob").val(u.dob);
        });
 
        // DELETE BUTTON
        $(document).on("click", ".deleteBtn", function () {
            const index = $(this).data("index");
            const users = JSON.parse(localStorage.getItem("users") || "[]");
            users.splice(index, 1);
            localStorage.setItem("users", JSON.stringify(users));
            $('#userTable').DataTable().destroy();
            loadTable();
        });
    }
});
>>>>>>> 71afc4a7bce60976c58f5c8cf10a24c36c2cb572
 