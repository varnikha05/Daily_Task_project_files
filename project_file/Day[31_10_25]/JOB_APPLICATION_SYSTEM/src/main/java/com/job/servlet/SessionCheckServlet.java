package com.job.servlet;

import java.io.IOException;
import java.io.PrintWriter;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.*;

@WebServlet("/SessionCheckServlet")
public class SessionCheckServlet extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        response.setContentType("application/json; charset=UTF-8");
        PrintWriter out = response.getWriter();

        HttpSession session = request.getSession(false);

        if (session == null) {
            out.print("{\"loggedIn\":false}");
            return;
        }

        String role = (String) session.getAttribute("role");
        String name = "";

        // ✅ USER SESSION CHECK
        Object userObj = session.getAttribute("loggedinUser");
        if ("user".equals(role) && userObj instanceof com.job.BO.User) {
            name = ((com.job.BO.User) userObj).getFull_name();
        }

        // ✅ RECRUITER SESSION CHECK
        Object recruiterObj = session.getAttribute("loggedinRecruiter");
        if ("recruiter".equals(role) && recruiterObj instanceof com.job.BO.Employee) {
            name = ((com.job.BO.Employee) recruiterObj).getName();
        }

        // ✅ ADMIN SESSION CHECK
        Object adminObj = session.getAttribute("loggedInEmployee");
        if ("admin".equals(role) && adminObj instanceof com.job.BO.Employee) {
            name = ((com.job.BO.Employee) adminObj).getName();
        }

        // ✅ If still no role → session invalid
        if (role == null || name == null) {
            out.print("{\"loggedIn\":false}");
            return;
        }

        out.print("{"
                + "\"loggedIn\":true,"
                + "\"role\":\"" + role + "\","
                + "\"userName\":\"" + name + "\""
                + "}");
    }
}
