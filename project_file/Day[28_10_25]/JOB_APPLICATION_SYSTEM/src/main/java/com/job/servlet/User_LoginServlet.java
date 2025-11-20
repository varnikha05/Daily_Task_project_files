package com.job.servlet;

import java.io.IOException;

import java.io.PrintWriter;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;

import com.job.BO.User;
import com.job.DAO.UserDao;

@WebServlet("/User_LoginServlet")
public class User_LoginServlet extends HttpServlet {
private static final long serialVersionUID = 1L;
private final UserDao userDao = new UserDao();
		 
		@Override
		protected void doPost(HttpServletRequest request, HttpServletResponse response)
		throws ServletException, IOException {
		 
		response.setContentType("application/json");
		response.setCharacterEncoding("UTF-8");
		 
		String email = request.getParameter("email");
		String password = request.getParameter("password");
		System.out.println("Login attempt: " + email + "/" + password);
		 
		User user = userDao.LoginUser(email, password);
		 
		PrintWriter out = response.getWriter();
		if (user != null) {
		HttpSession session = request.getSession(true);
		session.setAttribute("loggedinUser", user);
		
		response.setHeader("Access-Control-Allow-Origin", "http://localhost:8080");
		response.setHeader("Access-Control-Allow-Credentials", "true");
		
//		System.out.println("User found db " + user.getEmail());
//		System.out.println("Session id: " + session.getId());
		out.print("{\"status\":\"success\",\"redirect\":\"UserDashboard.html\"}");
		} else {
		out.print("{\"status\":\"fail\",\"message\":\"Invalid email or password.\"}");
		}
		out.flush();
		}
}