<%@ page session="true" %>
<%
    String username = (String) session.getAttribute("username");
    if(username == null){
        response.sendRedirect("login.html");
    }
%>
<!DOCTYPE html>
<html>
<head>
    <title>Home</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
<div class="container">
    <h2>Welcome, <%=username%></h2>
    <p><a href="apply.html">Apply for Job</a></p>
    <form action="LogoutServlet" method="post">
        <button type="submit">Logout</button>
    </form>
</div>
</body>
</html>