package com.jobportal.servlet.test;

import static org.junit.Assert.*;
import org.junit.Test;
import com.jobportal.servlet.RegisterServlet;
 
public class RegisterServletTest {
 
    @Test
    public void testValidName() {
        RegisterServlet reg = new RegisterServlet();
 
        assertTrue(reg.isValidName("varni"));
        assertTrue(reg.isValidName("ravi"));
        assertFalse(reg.isValidName("varni123")); 
        assertFalse(reg.isValidName(""));        
        assertFalse(reg.isValidName(null));     
    }
}