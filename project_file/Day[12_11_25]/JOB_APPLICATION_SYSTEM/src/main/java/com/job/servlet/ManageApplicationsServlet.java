package com.job.servlet;

import com.job.DAO.JobApplicationDao;
import com.job.BO.JobApplication;
import com.google.gson.Gson;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.annotation.MultipartConfig;
import javax.servlet.http.*;
import java.io.IOException;
import java.util.List;

@WebServlet("/ManageApplicationsServlet")
@MultipartConfig
public class ManageApplicationsServlet extends HttpServlet {
    private JobApplicationDao jobApplicationDao = new JobApplicationDao();

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        // Return all applications as JSON for DataTable
       
    	HttpSession session = request.getSession(false);
    	if (session == null || !"admin".equals(session.getAttribute("role"))) {
    	    response.sendError(HttpServletResponse.SC_FORBIDDEN, "Unauthorized access");
    	    return;
    	}

    	
    	
    	try {
            List<JobApplication> applications = jobApplicationDao.getApplicationsForRecruiter(0); // Use 0 or adminId for all
            response.setContentType("application/json");
            response.getWriter().write(new Gson().toJson(applications));
        } catch (Exception e) {
            response.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
        }
    }

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
    	HttpSession session = request.getSession(false);
    	if (session == null || !"admin".equals(session.getAttribute("role"))) {
    	    response.sendError(HttpServletResponse.SC_FORBIDDEN, "Unauthorized access");
    	    return;
    	}

    	
    	
    	String method = request.getParameter("_method");
        try {
            if ("PUT".equalsIgnoreCase(method)) {
                // Edit application status
                int applicationId = Integer.parseInt(request.getParameter("applicationId"));
                String status = request.getParameter("status");
                jobApplicationDao.updateApplicationStatus(applicationId, 0, status, null); // recruiterId=0 for admin
                response.setStatus(HttpServletResponse.SC_OK);
            } else if ("DELETE".equalsIgnoreCase(method)) {
                // Delete application (set is_active=0)
                int applicationId = Integer.parseInt(request.getParameter("applicationId"));
                // You need to implement a method in DAO to set is_active=0 for this application
                // Example: jobApplicationDao.deactivateApplication(applicationId);
                response.setStatus(HttpServletResponse.SC_OK);
            } else {
                // Add new application (for admin, you may not need this, but included for completeness)
                // You can implement this if needed, or leave blank
                response.setStatus(HttpServletResponse.SC_OK);
            }
        } catch (Exception e) {
            response.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
        }
    }
}