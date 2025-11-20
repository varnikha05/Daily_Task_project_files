<!DOCTYPE html>
<html>
<head>
<meta charset="ISO-8859-1">
     <title>Register</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
<div class="container">
    <h2>Register</h2>
    <form action="register"  method="post" onsubmit="return validateForm()">
        <input type="text" name="name" placeholder="Name" required><br>
        <input type="email" name="email" placeholder="Email" required><br>
        <input type="password" name="password" placeholder="Password" required><br>
        <button type="submit">Register</button>
    </form>
    <p>Already have an account? <a href="login.html">Login</a></p>
</div>
 
<script>
function validateForm(){
    let name = document.forms[0]["name"].value;
    let regex = /^[A-Za-z\s]+$/;
    if(!regex.test(name)){
        alert("Name should contain only alphabets.");
        return false;
    }
    return true;
}
</script>
</body>
</html>