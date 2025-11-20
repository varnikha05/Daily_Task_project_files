package com.job.servlet;

import com.job.DAO.UserDao;
import com.job.BO.User;
import com.google.gson.Gson;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.annotation.MultipartConfig;
import javax.servlet.http.*;
import java.io.IOException;
import java.util.List;

@WebServlet("/ManageUsersServlet")
@MultipartConfig
public class ManageUsersServlet extends HttpServlet {
    private UserDao userDao = new UserDao();

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
    	HttpSession session = request.getSession(false);
    	if (session == null || !"admin".equals(session.getAttribute("role"))) {
    	    response.sendError(HttpServletResponse.SC_FORBIDDEN, "Unauthorized access");
    	    return;
    	}

    	List<User> users = userDao.getAllUsers();
        response.setContentType("application/json");
        response.getWriter().write(new Gson().toJson(users));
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
                int userId = Integer.parseInt(request.getParameter("userId"));
                String name = request.getParameter("name");
                String email = request.getParameter("email");
                String phone = request.getParameter("phone");
                String skills = request.getParameter("skills");
                User user = new User();
                user.setUserId(userId);
                user.setFull_name(name);
                user.setEmail(email);
                user.setPhone(phone);
                user.setSkills(skills);
                userDao.updateUser(user);
                response.setStatus(HttpServletResponse.SC_OK);
            } else if ("DELETE".equalsIgnoreCase(method)) {
                int userId = Integer.parseInt(request.getParameter("userId"));
                userDao.deleteUser(userId);
                response.setStatus(HttpServletResponse.SC_OK);
            } else {
                String name = request.getParameter("name");
                String email = request.getParameter("email");
                String phone = request.getParameter("phone");
                String skills = request.getParameter("skills");
                User user = new User();
                user.setFull_name(name);
                user.setEmail(email);
                user.setPhone(phone);
                user.setSkills(skills);
                userDao.addUser(user);
                response.setStatus(HttpServletResponse.SC_OK);
            }
        } catch (Exception e) {
            response.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
        }
    }
}