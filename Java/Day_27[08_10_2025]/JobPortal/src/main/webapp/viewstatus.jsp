<%@ page language="java" contentType="text/html; charset=ISO-8859-1"
    pageEncoding="ISO-8859-1"%>
<%@ page import="java.sql.*" %>
<%
  ResultSet rs = (ResultSet) request.getAttribute("resultSet");
%>
<h2>Applied Jobs Status</h2>
<table border="1">
<tr><th>jobTitle<th><th>skills</th></tr>
<%
  while (rs.next()) {
%>
<tr>
<td><%= rs.getString("jobTitle") %></td>
<td><%= rs.getString("skills") %></td>

</tr>
<%
  }
%>
</table>