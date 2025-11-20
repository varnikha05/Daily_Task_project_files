package com.job.servlet;

import java.io.IOException;
import java.io.PrintWriter;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;

/**
 * Servlet implementation class RecruiterSessionCheckServlet
 */
@WebServlet("/RecruiterSessionCheckServlet")
public class RecruiterSessionCheckServlet extends HttpServlet {
	private static final long serialVersionUID = 1L;
       
    /**
     * @see HttpServlet#HttpServlet()
     */
    public RecruiterSessionCheckServlet() {
        super();
        // TODO Auto-generated constructor stub
    }

	/**
	 * @see HttpServlet#doGet(HttpServletRequest request, HttpServletResponse response)
	 */
    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
 
        response.setContentType("application/json; charset=UTF-8");
        response.setHeader("Access-Control-Allow-Credentials", "true");
 
        HttpSession session = request.getSession(false);
 
        
        Integer recruiterId = (session == null)
                ? null
                : (Integer) session.getAttribute("recruiterId");
 
        if (recruiterId == null || recruiterId <= 0) {
            response.getWriter().print("{\"loggedIn\":false}");
        } else {
            System.out.println("Recruiter session ID: " + recruiterId);
            response.getWriter().print("{\"loggedIn\":true}");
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
