package com.jobportal.servlet;
 
import java.io.IOException;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;

import jobportal.db.DBConnection;
 
@WebServlet("/LoginServlet")
public class LoginServlet extends HttpServlet {
	
    public void doPost(HttpServletRequest request, HttpServletResponse response)
        throws ServletException, IOException {
 
        String email = request.getParameter("email");
        String password = request.getParameter("password");
 
        if(email.isEmpty() || password.isEmpty()){
            response.getWriter().println("Email or password cannot be empty!");
            return;
        }
 
        try(Connection con = DBConnection.getConnection()){
            String sql = "SELECT * FROM JobPortalDB.Users WHERE email=? AND password=?";
            PreparedStatement ps = con.prepareStatement(sql);
            ps.setString(1,email);
            ps.setString(2,password);
            ResultSet rs = ps.executeQuery();
 
            if(rs.next()){
                HttpSession session = request.getSession();
                session.setAttribute("username", rs.getString("name"));
                session.setAttribute("userEmail", email);
                response.sendRedirect("home.jsp");
            } else {
                response.getWriter().println("Invalid Credentials! <a href='login.html'>Try Again</a>");
            }
        } catch(Exception e){ e.printStackTrace(); }
    }


    public boolean checkLogin(String email, String password) {
        
        return ("varni@123".equals(email) && "12345".equals(password)) ||
               ("ravi@123".equals(email) && "12345".equals(password));
    }

	
	
}