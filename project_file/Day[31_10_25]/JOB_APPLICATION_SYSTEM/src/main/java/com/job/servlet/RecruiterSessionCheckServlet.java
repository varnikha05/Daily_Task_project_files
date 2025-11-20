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

      HttpSession session = request.getSession(false);
      boolean loggedIn = false;

      if (session != null) {
        Object rid = session.getAttribute("recruiterId"); // <-- this matches EmployeeLoginServlet
        Integer recruiterId = null;
        if (rid instanceof Integer) {
          recruiterId = (Integer) rid;
        } else if (rid != null) {
          try { recruiterId = Integer.parseInt(rid.toString()); } catch (Exception ignore) {}
        }
        loggedIn = (recruiterId != null && recruiterId > 0);
      }

      response.getWriter().print("{\"loggedIn\":" + (loggedIn ? "true" : "false") + "}");
    }
  



	/**
	 * @see HttpServlet#doPost(HttpServletRequest request, HttpServletResponse response)
	 */
	protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		// TODO Auto-generated method stub
		doGet(request, response);
	}

}
