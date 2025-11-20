package com.jobportal.servlet.test;

import static org.junit.Assert.*;
import org.junit.Test;
import com.jobportal.servlet.LogoutServlet;
 
public class LogoutServletTest {
 
    @Test
    public void testSessionCheck() {
        LogoutServlet logout = new LogoutServlet();
 
        assertTrue(logout.isSessionValid(true));  // session exists
        assertFalse(logout.isSessionValid(false));// session does not exist
        assertFalse(logout.isSessionValid(null)); // session null
    }
}