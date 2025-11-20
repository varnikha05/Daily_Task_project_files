package com.job.servlet;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import com.job.db.DBConnection;

/**
 * AdminApplicationsServlet - Handles application management operations with comprehensive JOINs
 * Uses SQL Server schema with multiple JOINs to show complete application data
 */
@WebServlet("/AdminApplicationsServlet")
public class AdminApplicationsServlet extends HttpServlet {
    private static final long serialVersionUID = 1L;

    protected void doGet(HttpServletRequest request, HttpServletResponse response) 
            throws ServletException, IOException {
        
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        PrintWriter out = response.getWriter();
        
        Connection conn = null;
        PreparedStatement ps = null;
        ResultSet rs = null;
        
        try {
            conn = DBConnection.getConnection();
            
            // Complex JOIN query to get applications with all related data
            StringBuilder query = new StringBuilder();
            query.append("SELECT a.application_id, a.status, a.applied_date, a.interview_date, ");
            query.append("a.remarks, a.last_updated, ");
            query.append("u.user_id, u.full_name as user_name, u.email as user_email, u.phone as user_phone, ");
            query.append("u.qualification, u.skills as user_skills, u.resume, ");
            query.append("j.job_id, j.title as job_title, j.location, j.experience, j.salary, ");
            query.append("r.recruiter_id, r.recruiter_name, r.company_name, r.email as recruiter_email ");
            query.append("FROM Job_Application.M_S_Job_Application a ");
            query.append("LEFT JOIN Job_Application.M_D_User u ON a.user_id = u.user_id ");
            query.append("LEFT JOIN Job_Application.M_D_Job j ON a.job_id = j.job_id ");
            query.append("LEFT JOIN Job_Application.M_D_Recruiter r ON j.recruiter_id = r.recruiter_id ");
            query.append("WHERE a.is_active = 1 ");
            
            // Add filters
            String search = request.getParameter("search");
            String status = request.getParameter("status");
            String company = request.getParameter("company");
            String dateFrom = request.getParameter("date_from");
            String dateTo = request.getParameter("date_to");
            
            List<Object> parameters = new ArrayList<>();
            
            if (search != null && !search.trim().isEmpty()) {
                query.append("AND (u.full_name LIKE ? OR u.email LIKE ? OR j.title LIKE ?) ");
                String searchPattern = "%" + search + "%";
                parameters.add(searchPattern);
                parameters.add(searchPattern);
                parameters.add(searchPattern);
            }
            
            if (status != null && !status.trim().isEmpty()) {
                query.append("AND a.status = ? ");
                parameters.add(status);
            }
            
            if (company != null && !company.trim().isEmpty()) {
                query.append("AND r.company_name LIKE ? ");
                parameters.add("%" + company + "%");
            }
            
            if (dateFrom != null && !dateFrom.trim().isEmpty()) {
                query.append("AND a.applied_date >= ? ");
                parameters.add(dateFrom);
            }
            
            if (dateTo != null && !dateTo.trim().isEmpty()) {
                query.append("AND a.applied_date <= ? ");
                parameters.add(dateTo);
            }
            
            query.append("ORDER BY a.applied_date DESC");
            
            ps = conn.prepareStatement(query.toString());
            
            // Set parameters
            for (int i = 0; i < parameters.size(); i++) {
                ps.setObject(i + 1, parameters.get(i));
            }
            
            rs = ps.executeQuery();
            
            StringBuilder applicationsJson = new StringBuilder();
            applicationsJson.append("[");
            boolean first = true;
            int count = 0;
            
            while (rs.next()) {
                if (!first) {
                    applicationsJson.append(",");
                }
                first = false;
                count++;
                
                applicationsJson.append("{");
                applicationsJson.append("\"application_id\":").append(rs.getInt("application_id")).append(",");
                applicationsJson.append("\"status\":\"").append(escapeJson(rs.getString("status"))).append("\",");
                applicationsJson.append("\"applied_date\":\"").append(rs.getTimestamp("applied_date").toString()).append("\",");
                
                // Handle interview_date which might be null
                String interviewDate = rs.getTimestamp("interview_date") != null ? 
                    rs.getTimestamp("interview_date").toString() : "";
                applicationsJson.append("\"interview_date\":\"").append(interviewDate).append("\",");
                
                applicationsJson.append("\"remarks\":\"").append(escapeJson(rs.getString("remarks"))).append("\",");
                applicationsJson.append("\"last_updated\":\"").append(rs.getTimestamp("last_updated").toString()).append("\",");
                
                // User data
                applicationsJson.append("\"user_id\":").append(rs.getInt("user_id")).append(",");
                applicationsJson.append("\"user_name\":\"").append(escapeJson(rs.getString("user_name"))).append("\",");
                applicationsJson.append("\"user_email\":\"").append(escapeJson(rs.getString("user_email"))).append("\",");
                applicationsJson.append("\"user_phone\":\"").append(escapeJson(rs.getString("user_phone"))).append("\",");
                applicationsJson.append("\"qualification\":\"").append(escapeJson(rs.getString("qualification"))).append("\",");
                applicationsJson.append("\"user_skills\":\"").append(escapeJson(rs.getString("user_skills"))).append("\",");
                applicationsJson.append("\"resume\":\"").append(escapeJson(rs.getString("resume"))).append("\",");
                
                // Job data
                applicationsJson.append("\"job_id\":").append(rs.getInt("job_id")).append(",");
                applicationsJson.append("\"job_title\":\"").append(escapeJson(rs.getString("job_title"))).append("\",");
                applicationsJson.append("\"location\":\"").append(escapeJson(rs.getString("location"))).append("\",");
                applicationsJson.append("\"experience\":\"").append(escapeJson(rs.getString("experience"))).append("\",");
                applicationsJson.append("\"salary\":\"").append(escapeJson(rs.getString("salary"))).append("\",");
                
                // Recruiter data
                applicationsJson.append("\"recruiter_id\":").append(rs.getInt("recruiter_id")).append(",");
                applicationsJson.append("\"recruiter_name\":\"").append(escapeJson(rs.getString("recruiter_name"))).append("\",");
                applicationsJson.append("\"company_name\":\"").append(escapeJson(rs.getString("company_name"))).append("\",");
                applicationsJson.append("\"recruiter_email\":\"").append(escapeJson(rs.getString("recruiter_email"))).append("\"");
                
                applicationsJson.append("}");
            }
            applicationsJson.append("]");
            
            StringBuilder result = new StringBuilder();
            result.append("{");
            result.append("\"status\":\"success\",");
            result.append("\"data\":").append(applicationsJson.toString()).append(",");
            result.append("\"recordsTotal\":").append(count).append(",");
            result.append("\"recordsFiltered\":").append(count);
            result.append("}");
            
            out.print(result.toString());
            
        } catch (SQLException e) {
            e.printStackTrace();
            StringBuilder error = new StringBuilder();
            error.append("{");
            error.append("\"status\":\"error\",");
            error.append("\"message\":\"Database error: ").append(escapeJson(e.getMessage())).append("\"");
            error.append("}");
            out.print(error.toString());
        } finally {
            try {
                if (rs != null) rs.close();
                if (ps != null) ps.close();
                if (conn != null) conn.close();
            } catch (SQLException e) {
                e.printStackTrace();
            }
        }
    }
    
    protected void doPost(HttpServletRequest request, HttpServletResponse response) 
            throws ServletException, IOException {
        
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        PrintWriter out = response.getWriter();
        
        String action = request.getParameter("action");
        
        if ("update_status".equals(action)) {
            updateApplicationStatus(request, response, out);
        } else if ("schedule_interview".equals(action)) {
            scheduleInterview(request, response, out);
        } else if ("add_remarks".equals(action)) {
            addRemarks(request, response, out);
        } else if ("delete".equals(action)) {
            deleteApplication(request, response, out);
        } else {
            StringBuilder error = new StringBuilder();
            error.append("{");
            error.append("\"status\":\"error\",");
            error.append("\"message\":\"Invalid action\"");
            error.append("}");
            out.print(error.toString());
        }
    }
    
    private void updateApplicationStatus(HttpServletRequest request, HttpServletResponse response, PrintWriter out) {
        Connection conn = null;
        PreparedStatement ps = null;
        
        try {
            conn = DBConnection.getConnection();
            
            String sql = "UPDATE Job_Application.M_S_Job_Application SET " +
                        "status = ?, remarks = ?, last_updated = GETDATE() " +
                        "WHERE application_id = ? AND is_active = 1";
            
            ps = conn.prepareStatement(sql);
            ps.setString(1, request.getParameter("status"));
            ps.setString(2, request.getParameter("remarks"));
            ps.setInt(3, Integer.parseInt(request.getParameter("application_id")));
            
            int result = ps.executeUpdate();
            
            StringBuilder response_json = new StringBuilder();
            response_json.append("{");
            if (result > 0) {
                response_json.append("\"status\":\"success\",");
                response_json.append("\"message\":\"Application status updated successfully\"");
            } else {
                response_json.append("\"status\":\"error\",");
                response_json.append("\"message\":\"Failed to update application status or application not found\"");
            }
            response_json.append("}");
            
            out.print(response_json.toString());
            
        } catch (SQLException e) {
            e.printStackTrace();
            StringBuilder error = new StringBuilder();
            error.append("{");
            error.append("\"status\":\"error\",");
            error.append("\"message\":\"Database error: ").append(escapeJson(e.getMessage())).append("\"");
            error.append("}");
            out.print(error.toString());
        } finally {
            try {
                if (ps != null) ps.close();
                if (conn != null) conn.close();
            } catch (SQLException e) {
                e.printStackTrace();
            }
        }
    }
    
    private void scheduleInterview(HttpServletRequest request, HttpServletResponse response, PrintWriter out) {
        Connection conn = null;
        PreparedStatement ps = null;
        
        try {
            conn = DBConnection.getConnection();
            
            String sql = "UPDATE Job_Application.M_S_Job_Application SET " +
                        "interview_date = ?, status = 'Interview Scheduled', " +
                        "remarks = ?, last_updated = GETDATE() " +
                        "WHERE application_id = ? AND is_active = 1";
            
            ps = conn.prepareStatement(sql);
            ps.setString(1, request.getParameter("interview_date"));
            ps.setString(2, request.getParameter("remarks"));
            ps.setInt(3, Integer.parseInt(request.getParameter("application_id")));
            
            int result = ps.executeUpdate();
            
            StringBuilder response_json = new StringBuilder();
            response_json.append("{");
            if (result > 0) {
                response_json.append("\"status\":\"success\",");
                response_json.append("\"message\":\"Interview scheduled successfully\"");
            } else {
                response_json.append("\"status\":\"error\",");
                response_json.append("\"message\":\"Failed to schedule interview or application not found\"");
            }
            response_json.append("}");
            
            out.print(response_json.toString());
            
        } catch (SQLException e) {
            e.printStackTrace();
            StringBuilder error = new StringBuilder();
            error.append("{");
            error.append("\"status\":\"error\",");
            error.append("\"message\":\"Database error: ").append(escapeJson(e.getMessage())).append("\"");
            error.append("}");
            out.print(error.toString());
        } finally {
            try {
                if (ps != null) ps.close();
                if (conn != null) conn.close();
            } catch (SQLException e) {
                e.printStackTrace();
            }
        }
    }
    
    private void addRemarks(HttpServletRequest request, HttpServletResponse response, PrintWriter out) {
        Connection conn = null;
        PreparedStatement ps = null;
        
        try {
            conn = DBConnection.getConnection();
            
            String sql = "UPDATE Job_Application.M_S_Job_Application SET " +
                        "remarks = ?, last_updated = GETDATE() " +
                        "WHERE application_id = ? AND is_active = 1";
            
            ps = conn.prepareStatement(sql);
            ps.setString(1, request.getParameter("remarks"));
            ps.setInt(2, Integer.parseInt(request.getParameter("application_id")));
            
            int result = ps.executeUpdate();
            
            StringBuilder response_json = new StringBuilder();
            response_json.append("{");
            if (result > 0) {
                response_json.append("\"status\":\"success\",");
                response_json.append("\"message\":\"Remarks added successfully\"");
            } else {
                response_json.append("\"status\":\"error\",");
                response_json.append("\"message\":\"Failed to add remarks or application not found\"");
            }
            response_json.append("}");
            
            out.print(response_json.toString());
            
        } catch (SQLException e) {
            e.printStackTrace();
            StringBuilder error = new StringBuilder();
            error.append("{");
            error.append("\"status\":\"error\",");
            error.append("\"message\":\"Database error: ").append(escapeJson(e.getMessage())).append("\"");
            error.append("}");
            out.print(error.toString());
        } finally {
            try {
                if (ps != null) ps.close();
                if (conn != null) conn.close();
            } catch (SQLException e) {
                e.printStackTrace();
            }
        }
    }
    
    private void deleteApplication(HttpServletRequest request, HttpServletResponse response, PrintWriter out) {
        Connection conn = null;
        PreparedStatement ps = null;
        
        try {
            conn = DBConnection.getConnection();
            
            // Soft delete - set is_active to 0
            String sql = "UPDATE Job_Application.M_S_Job_Application SET is_active = 0, last_updated = GETDATE() " +
                        "WHERE application_id = ? AND is_active = 1";
            
            ps = conn.prepareStatement(sql);
            ps.setInt(1, Integer.parseInt(request.getParameter("application_id")));
            
            int result = ps.executeUpdate();
            
            StringBuilder response_json = new StringBuilder();
            response_json.append("{");
            if (result > 0) {
                response_json.append("\"status\":\"success\",");
                response_json.append("\"message\":\"Application deleted successfully\"");
            } else {
                response_json.append("\"status\":\"error\",");
                response_json.append("\"message\":\"Failed to delete application or application not found\"");
            }
            response_json.append("}");
            
            out.print(response_json.toString());
            
        } catch (SQLException e) {
            e.printStackTrace();
            StringBuilder error = new StringBuilder();
            error.append("{");
            error.append("\"status\":\"error\",");
            error.append("\"message\":\"Database error: ").append(escapeJson(e.getMessage())).append("\"");
            error.append("}");
            out.print(error.toString());
        } finally {
            try {
                if (ps != null) ps.close();
                if (conn != null) conn.close();
            } catch (SQLException e) {
                e.printStackTrace();
            }
        }
    }
    
    // Helper method to escape JSON strings
    private String escapeJson(String str) {
        if (str == null) return "";
        return str.replace("\\", "\\\\")
                 .replace("\"", "\\\"")
                 .replace("\b", "\\b")
                 .replace("\f", "\\f")
                 .replace("\n", "\\n")
                 .replace("\r", "\\r")
                 .replace("\t", "\\t");
    }
}