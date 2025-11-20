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

    private EmployeeDao employeeDao = new EmployeeDao();

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        String email = request.getParameter("email");
        String password = request.getParameter("password");
        String role = request.getParameter("role");  // admin OR recruiter

        response.setContentType("text/plain");
        PrintWriter out = response.getWriter();

        Employee emp = employeeDao.loginEmployee(email, password, role);

        if (emp != null) {

            HttpSession session = request.getSession();
            session.setAttribute("role", role);
            session.setMaxInactiveInterval(1800);

            if (role.equals("admin")) {
                session.setAttribute("loggedInEmployee", emp);  
                out.print("success-admin");
            } else {
                session.setAttribute("loggedinRecruiter", emp);
                
                session.setAttribute("recruiterId", emp.getId());
                out.print("success-recruiter");
                
            }

        } else {
            out.print("Login failed. Check credentials.");
        }
    }
}
