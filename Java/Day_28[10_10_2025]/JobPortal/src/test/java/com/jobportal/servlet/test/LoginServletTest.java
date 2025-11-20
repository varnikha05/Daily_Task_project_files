package com.jobportal.servlet.test;

import static org.junit.Assert.*;
import org.junit.Test;
import com.jobportal.servlet.LoginServlet;
 
public class LoginServletTest {
 
    @Test
    public void testCheckLogin() {
        LoginServlet login = new LoginServlet();
 
       
        assertTrue(login.checkLogin("varni@123", "12345"));
        assertTrue(login.checkLogin("ravi@123", "12345"));
 
        // Wrong
        assertFalse(login.checkLogin("varni@123", "wrong"));
        assertFalse(login.checkLogin("ravi@123", "0000"));
        assertFalse(login.checkLogin("someone@123", "12345"));
    }
 
    @Test
    public void testInputNotEmpty() {
        String email = "varni@123";
        String password = "";
        assertFalse(!email.isEmpty() && !password.isEmpty()); //
    }
}
