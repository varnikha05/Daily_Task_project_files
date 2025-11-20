package com.jobportal.servlet;

import java.io.IOException;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.ArrayList;
import java.util.List;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;

import jobportal.db.DBConnection;

/**
 * Servlet implementation class ViewStatusServlet
 */
@WebServlet("/ViewStatusServlet")
public class ViewStatusServlet extends HttpServlet {
	 protected void doGet(HttpServletRequest request, HttpServletResponse response)
	            throws ServletException, IOException {
	 
        HttpSession session = request.getSession(false);
	        if (session == null || session.getAttribute("userEmail") == null) {
	            response.sendRedirect("login.html");
	            return;
	        }
	 
	        String email = (String) session.getAttribute("userEmail");
	        List<String> jobs = new ArrayList<>();
	 
	        try (Connection con = DBConnection.getConnection()) {
	            String sql = "SELECT jobTitle, skills FROM JobPortalDB.Applications WHERE userEmail=?";
	            PreparedStatement ps = con.prepareStatement(sql);
	            ps.setString(1, email);
	            ResultSet rs = ps.executeQuery();
	 
	            request.setAttribute("resultSet", rs);
	            request.getRequestDispatcher("viewstatus.jsp").forward(request, response);
	 
	        } catch (Exception e) {
	            e.printStackTrace();
	        }
	    }
}
