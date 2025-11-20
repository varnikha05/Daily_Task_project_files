package com.job.servlet;

 
import com.job.db.DBConnection;
 
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.*;
import java.io.*;
import java.sql.*;
/**
 * Servlet implementation class ApplicationResueDownloadServlet
 */
@WebServlet("/DownloadResume")
public class ApplicationResumeDownloadServlet extends HttpServlet {
	private static final long serialVersionUID = 1L;
       
  

	/**
	 * @see HttpServlet#doGet(HttpServletRequest request, HttpServletResponse response)
	 */
	 @Override
	    protected void doGet(HttpServletRequest request, HttpServletResponse response)
	            throws ServletException, IOException {
	 
	        String appIdStr = request.getParameter("applicationId");
	 
	        if (appIdStr == null || appIdStr.isEmpty()) {
	            response.getWriter().write("Invalid Application ID");
	            return;
	        }
	 
	        int applicationId = Integer.parseInt(appIdStr);
	 
	        try (Connection conn = DBConnection.getConnection()) {
	 
	            String sql = "SELECT resume, applicant_name FROM Job_Application.M_S_Job_Application WHERE application_id = ?";
	            PreparedStatement ps = conn.prepareStatement(sql);
	            ps.setInt(1, applicationId);
	            ResultSet rs = ps.executeQuery();
	 
	            if (rs.next()) {
	 
	                byte[] resumeBytes = rs.getBytes("resume");
	                String applicantName = rs.getString("applicant_name");
	 
	                if (resumeBytes == null) {
	                    response.getWriter().write("No resume uploaded.");
	                    return;
	                }
	 
	                // Set file name
	                String fileName = applicantName.replaceAll("\\s+", "_") + "_Resume.pdf";
	 
	                // **Set Response Headers**
	                response.setContentType("application/pdf");
	                response.setHeader("Content-Disposition", "attachment; filename=\"" + fileName + "\"");
	                response.setContentLength(resumeBytes.length);
	 
	                // **Write the file to output**
	                OutputStream os = response.getOutputStream();
	                os.write(resumeBytes);
	                os.flush();
	                os.close();
	 
	            } else {
	                response.getWriter().write("Application not found.");
	            }
	 
	        } catch (Exception e) {
	            e.printStackTrace();
	            response.getWriter().write("Error retrieving resume.");
	        }
	    }
	

	/**
	 * @see HttpServlet#doPost(HttpServletRequest request, HttpServletResponse response)
	 */
	protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		// TODO Auto-generated method stub
		doGet(request, response);
	}

}
