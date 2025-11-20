package com.jobportal.servlet;
 
import jobportal.db.DBConnection;
import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.PreparedStatement;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.*;
 
@WebServlet("/register")
public class RegisterServlet extends HttpServlet {
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
        throws ServletException, IOException {
    	PrintWriter out = response.getWriter();
    	out.println("workinh");
        
 
//        if(name.isEmpty() || email.isEmpty() || password.isEmpty() || !name.matches("[A-Za-z\\s]+")){
//            response.getWriter().println("Invalid input! Name should contain only alphabets.");
//            return;
//        }
 
        try(Connection con = DBConnection.getConnection()){
        	String name = request.getParameter("name");
            String email = request.getParameter("email");
            String password = request.getParameter("password");
            
            String sql = "INSERT INTO JobPortalDB.Users(name,email,password) VALUES(?,?,?)";
            PreparedStatement ps = con.prepareStatement(sql);
            ps.setString(1, name);
            ps.setString(2, email);
            ps.setString(3, password);
            ps.executeUpdate();
            response.sendRedirect("login.html");
        } catch(Exception e){
        	e.printStackTrace();
            response.getWriter().println("Error: "+e.getMessage());
            
        }
    }
}