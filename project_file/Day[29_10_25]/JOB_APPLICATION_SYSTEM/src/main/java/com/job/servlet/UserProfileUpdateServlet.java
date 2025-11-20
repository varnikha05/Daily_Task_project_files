package com.job.servlet;

import java.io.IOException;
import java.io.InputStream;
import java.sql.Connection;
import java.sql.PreparedStatement;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;
import javax.servlet.http.Part;

import com.google.gson.JsonObject;
import com.job.BO.User;
import com.job.db.DBConnection;

/**
 * Servlet implementation class UpdateUserProfileServlet
 */
@WebServlet("/UserProfileUpdateServlet")
public class UserProfileUpdateServlet extends HttpServlet {
	private static final long serialVersionUID = 1L;
       
    /**
     * @see HttpServlet#HttpServlet()
     */
   

	/**
	 * @see HttpServlet#doGet(HttpServletRequest request, HttpServletResponse response)
	 */
	 @Override
	    protected void doPost(HttpServletRequest request, HttpServletResponse response)
	            throws IOException {
	 
	        HttpSession session = request.getSession(false);
	        User loggedUser = (session != null) ? (User) session.getAttribute("loggedinUser") : null;
	 
	        if (loggedUser == null) {
	            response.getWriter().write("{\"ok\":false, \"msg\":\"Not logged in\"}");
	            return;
	        }
	 
	        int userId = loggedUser.getUserId();
	        String phone = request.getParameter("phone");
	        String skills = request.getParameter("skills");
	 
	        Part resumePart = null;
	        try {
	            resumePart = request.getPart("resume");
	        } catch (Exception ignore) {}
	 
	        try (Connection conn = DBConnection.getConnection()) {
	 
	            String sql;
	 
	            
	            if (resumePart != null && resumePart.getSize() > 0) {
	                sql = "UPDATE Job_Application.M_D_User SET phone = ?, skills = ?, resume = ? WHERE user_id = ?";
	                PreparedStatement ps = conn.prepareStatement(sql);
	                ps.setString(1, phone);
	                ps.setString(2, skills);
	                ps.setBinaryStream(3, resumePart.getInputStream());
	                ps.setInt(4, userId);
	                ps.executeUpdate();
	            } else {
	              
	                sql = "UPDATE Job_Application.M_D_User SET phone = ?, skills = ? WHERE user_id = ?";
	                PreparedStatement ps = conn.prepareStatement(sql);
	                ps.setString(1, phone);
	                ps.setString(2, skills);
	                ps.setInt(3, userId);
	                ps.executeUpdate();
	            }
	 
	            response.getWriter().write("{\"ok\":true}");
	 
	        } catch (Exception e) {
	            e.printStackTrace();
	            response.getWriter().write("{\"ok\":false}");
	        }
	    }

	/**
	 * @see HttpServlet#doPost(HttpServletRequest request, HttpServletResponse response)
	 */
	

}
