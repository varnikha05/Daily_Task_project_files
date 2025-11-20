package com.job.servlet;

import com.google.gson.Gson;
import com.job.BO.Job;
import com.job.DAO.JobDAO;
 
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.*;
import java.io.IOException;
import java.io.PrintWriter;
import java.time.LocalDate;
import java.util.logging.Logger;
/**
 * Servlet implementation class EditJobServlet
 */
@WebServlet("/EditJobServlet")
public class EditJobServlet extends HttpServlet {
 
    private static final long serialVersionUID = 1L;
    private static final Logger logger = Logger.getLogger(EditJobServlet.class.getName());
    private final JobDAO jobDAO = new JobDAO();
    
    public EditJobServlet() {
        super();
        // TODO Auto-generated constructor stub
    }

	/**
	 * @see HttpServlet#doGet(HttpServletRequest request, HttpServletResponse response)
	 */
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        response.setContentType("application/json; charset=UTF-8");
        PrintWriter out = response.getWriter();
     
        String jobIdParam = request.getParameter("jobId");
        System.out.println("EditJobServlet GET: queryString=" + request.getQueryString() + ", jobId=" + jobIdParam);
        if (jobIdParam == null || !jobIdParam.matches("\\d+")) {
            response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
            out.print("{\"error\":\"Missing or invalid jobId\"}");
            return;
        }
     
        try {
            int jobId = Integer.parseInt(jobIdParam);
            Job job = jobDAO.getJobById(jobId);
            if (job != null) {
                out.print(new Gson().toJson(job));
            } else {
                response.setStatus(HttpServletResponse.SC_NOT_FOUND);
                out.print("{\"error\":\"Job not found\"}");
            }
        } catch (Exception e) {
            e.printStackTrace();
            response.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
            out.print("{\"error\":\"Unable to fetch job details\"}");
        } finally {
            out.close();
        }
    }
     

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        try {
            int jobId = Integer.parseInt(request.getParameter("jobId"));
            String title = request.getParameter("title");
            String description = request.getParameter("description");
            String location = request.getParameter("location");
            String experience = request.getParameter("experience");
            String salary = request.getParameter("salary");
            String skills = request.getParameter("skills");
            String status = request.getParameter("status");
            String jobType = request.getParameter("jobType");
            String companyName = request.getParameter("company_name");
            String companyWebsite = request.getParameter("company_website");
            String companyDescription = request.getParameter("company_description");
            String closingDate = request.getParameter("closing_date");

            if (description != null && !description.trim().isEmpty()) {
                description = "<p>" + description.trim() + "</p>";
            } else {
                description = "<p>No description provided</p>";
            }

            if (companyDescription != null && !companyDescription.trim().isEmpty()) {
                companyDescription = "<p>" + companyDescription.trim() + "</p>";
            } else {
                companyDescription = "<p>No company description provided</p>";
            }

            Job job = new Job();
            job.setJobId(jobId);
            job.setTitle(title);
            job.setDescription(description);
            job.setLocation(location);
            job.setExperience(experience);
            job.setSalary(salary);
            job.setSkills(skills);
            job.setStatus(status);
            job.setJobType(jobType);
            job.setCompanyName(companyName);
            job.setCompanyWebsite(companyWebsite);
            job.setCompanyDescription(companyDescription);

            if (closingDate != null && !closingDate.trim().isEmpty()) {
                job.setClosingDate(LocalDate.parse(closingDate));
            } else {
                job.setClosingDate(null);
            }

            boolean updated = jobDAO.updateJob(job);

            if (updated) {
                response.sendRedirect("post-job.html?msg=Job updated successfully");
            } else {
                response.getWriter().println("Error updating job. Please try again.");
            }

        } catch (Exception e) {
            e.printStackTrace();
            response.getWriter().println("Invalid data or server error.");
        }
    }}