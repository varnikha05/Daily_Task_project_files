package com.jobportal.servlet;
 
import jobportal.db.DBConnection;
import java.io.IOException;
import java.sql.Connection;
import java.sql.PreparedStatement;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.*;

@WebServlet("/ApplyJobServlet")
public class ApplyJobServlet extends HttpServlet {
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
        throws ServletException, IOException {
 
        HttpSession session = request.getSession(false);
        if(session == null || session.getAttribute("userEmail") == null){
            response.sendRedirect("login.html");
            return;
        }
 
        String userEmail = (String) session.getAttribute("userEmail");
        String jobTitle = request.getParameter("jobTitle");
        String skills = request.getParameter("skills");
        String experience = request.getParameter("experience");
 
        if(jobTitle.isEmpty() || skills.isEmpty() || experience.isEmpty()){
            response.getWriter().println("All fields are required! <a href='apply.html'>Try Again</a>");
            return;
        }
 
        try(Connection con = DBConnection.getConnection()){
            String sql = "INSERT INTO JobPortalDB.Applications(userEmail, jobTitle, skills, experience) VALUES(?,?,?,?)";
            PreparedStatement ps = con.prepareStatement(sql);
            ps.setString(1, userEmail);
            ps.setString(2, jobTitle);
            ps.setString(3, skills);
            ps.setString(4, experience);
            ps.executeUpdate();
            response.sendRedirect("success.jsp");
            
            int rows = ps.executeUpdate();
            
            if (rows > 0) {
                request.setAttribute("message", "Job Applied Successfully!");
            } else {
                request.setAttribute("message", "Failed to Apply Job!");
            }
 
            request.getRequestDispatcher("applyjob.jsp").forward(request, response);
 
        } catch (Exception e) {
            e.printStackTrace();
            request.setAttribute("message", "Error: " + e.getMessage());
            request.getRequestDispatcher("applyjob.jsp").forward(request, response);
        }
    }

    public boolean isApplicationValid(String jobTitle, String skills, String experience) {
        return jobTitle != null && !jobTitle.isEmpty() &&
               skills != null && !skills.isEmpty() &&
               experience != null && !experience.isEmpty();
    }
}
