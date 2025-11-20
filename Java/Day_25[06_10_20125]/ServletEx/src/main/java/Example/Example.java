package Example;

import java.io.IOException;
import java.io.PrintWriter;

import javax.servlet.ServletException;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

/**
 * Servlet implementation class Example
 */
public class Example extends HttpServlet {

    public Example() {
        super();
        // TODO Auto-generated constructor stub
    }

	protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		PrintWriter out = response.getWriter();
		out.println("<h1>Hello All </h1>");
		String n=request.getParameter("fname");
		String n1=request.getParameter("lname");
		out.println(n +" "+n1);
		
		System.out.println(n);
	}


}
