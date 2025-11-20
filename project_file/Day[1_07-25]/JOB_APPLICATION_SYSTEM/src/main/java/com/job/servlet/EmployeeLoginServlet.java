package com.job.servlet;

import java.io.IOException;
import java.io.PrintWriter;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.*;

import com.job.BO.Employee;
import com.job.DAO.EmployeeDao;

@WebServlet("/EmployeeLoginServlet")
public class EmployeeLoginServlet extends HttpServlet {
    private static final long serialVersionUID = 1L;

    private EmployeeDao employeeDao = new EmployeeDao();

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");

        // Declare this first
        PrintWriter out = response.getWriter();

        HttpSession session = request.getSession(false);
        if (session == null || session.getAttribute("recruiterId") == null) {
            response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
            out.print("{\"error\":\"Unauthorized access\"}");
            out.flush(); // optional, ensures output is sent
            return;
        }

        int recruiterId = (Integer) session.getAttribute("recruiterId");
        System.out.println("Recruiter session ID: " + recruiterId);
    }
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        request.setCharacterEncoding("UTF-8");
        response.setContentType("text/plain; charset=UTF-8");

        String email = request.getParameter("email");
        String password = request.getParameter("password");
        String role = request.getParameter("role");

        if(email == null || password == null || role == null || email.isEmpty() || password.isEmpty() || role.isEmpty()){
            response.getWriter().println("Please fill all fields and select a role.");
            return;
        }

        Employee employee = employeeDao.loginEmployee(email, password, role);

        if (employee != null) {
            HttpSession session = request.getSession();
            session.setAttribute("loggedInEmployee", employee);
            session.setAttribute("role", role);

            if ("admin".equalsIgnoreCase(employee.getRole())) {
            	  session.setAttribute("admin_id", employee.getId());
                response.getWriter().println("success-admin");
            }else if ("recruiter".equalsIgnoreCase(employee.getRole())) {
            	 
                session.setAttribute("recruiterId", employee.getId());
                session.setAttribute("loggedinRecruiter", employee);  
             
                response.getWriter().println("success-recruiter");
            } else {
                response.getWriter().println("Invalid role selected!");
            }
        } else {
            response.getWriter().println("Login failed! Check email, password, or role.");
        }
    }
}
