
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
    <title>Application Submitted</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
<div class="container">
    <h2>Thank you, <%=username%>!</h2>
    <p>Your job application has been submitted successfully.</p>
    <p><a href="home.jsp">Back to Home</a></p>
</div>
</body>
</html>