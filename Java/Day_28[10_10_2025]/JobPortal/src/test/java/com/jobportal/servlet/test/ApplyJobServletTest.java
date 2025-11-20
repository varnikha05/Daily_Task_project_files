package com.jobportal.servlet.test;

import static org.junit.Assert.*;
import org.junit.Test;
import com.jobportal.servlet.ApplyJobServlet;
 
public class ApplyJobServletTest {
 
    @Test
    public void testApplicationFields() {
        ApplyJobServlet job = new ApplyJobServlet();
 
        // Valid 
        assertTrue(job.isApplicationValid("Java Developer", "Java,SQL", "2 years"));
 
        // Invalid 
        assertFalse(job.isApplicationValid("", "Java,SQL", "2 years")); 
        assertFalse(job.isApplicationValid("Java Developer", "", "2 years")); 
        assertFalse(job.isApplicationValid("Java Developer", "Java,SQL", "")); 
    }
}