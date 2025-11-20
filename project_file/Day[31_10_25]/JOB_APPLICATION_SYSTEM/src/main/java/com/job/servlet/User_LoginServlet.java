package com.job.servlet;

import java.io.IOException;
import java.io.PrintWriter;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.*;

import com.job.BO.User;
import com.job.DAO.UserDao;

@WebServlet("/User_LoginServlet")
public class User_LoginServlet extends HttpServlet {

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        String email = request.getParameter("email");
        String password = request.getParameter("password");

        UserDao userDao = new UserDao();
        User user = userDao.LoginUser(email, password);

        response.setContentType("application/json");
        PrintWriter out = response.getWriter();

        if (user != null) {

            HttpSession session = request.getSession();
            session.setAttribute("loggedinUser", user);   // ✅ FIXED
            session.setAttribute("role", "user");
            session.setMaxInactiveInterval(1800);

            out.print("{\"status\":\"success\",\"redirect\":\"UserDashboard.html\"}");
        } else {
            out.print("{\"status\":\"fail\",\"message\":\"Invalid email or password.\"}");
        }
    }
}
