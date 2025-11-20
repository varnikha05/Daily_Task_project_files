package com.job.servlet;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.*;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.logging.Level;
import java.util.logging.Logger;

/**
 * Simple servlet that returns session status as JSON.
 * Used by client JS to update navbar and check whether user is logged in.
 */
@WebServlet("/SessionCheckServlet")
public class SessionCheckServlet extends HttpServlet {
    private static final Logger LOGGER = Logger.getLogger(SessionCheckServlet.class.getName());

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        response.setHeader("Access-Control-Allow-Credentials", "true");
        response.setHeader("Access-Control-Allow-Orgin", "http://localhost:8080");
        PrintWriter out = response.getWriter();

        try {
            HttpSession session = request.getSession(false);
            if (session == null) {
                out.print("{\"loggedIn\":false}");
                return;
            }

          
            Object userObj = session.getAttribute("loggedinUser");

            // Get user name from the User object
            String userName = "";
            try {
                if (userObj instanceof com.job.BO.User) {
                    com.job.BO.User user = (com.job.BO.User) userObj;
                    userName = user.getFull_name();
                }
            } catch (Exception e) {
                userName = "User";
            }

            out.print("{\"loggedIn\":true,\"userName\":\"" + escapeJson(userName) + "\"}");
            LOGGER.info("SessionCheckServlet: loggedIn=true userName=" + userName);
        } catch (Exception ex) {
            LOGGER.log(Level.SEVERE, "Error in SessionCheckServlet", ex);
            response.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
            out.print("{\"loggedIn\":false}");
        }
    }

    private String escapeJson(String s) {
        if (s == null) return "";
        return s.replace("\\", "\\\\").replace("\"", "\\\"");
    }
}
