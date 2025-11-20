package com.job.DAO;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import com.job.BO.Recruiter;
import com.job.db.DBConnection;

public class RecruiterDao {

    public boolean addRecruiter(Recruiter recruiter) {
        String sql = "INSERT INTO Job_Application.M_D_Recruiter "
                   + "(recruiter_name, company_name, email, password, phone, designation, is_active) "
                   + "VALUES (?, ?, ?, ?, ?, ?, 1)";

        try (Connection con = DBConnection.getConnection();
             PreparedStatement ps = con.prepareStatement(sql)) {

            ps.setString(1, recruiter.getRecruiter_name());
            ps.setString(2, recruiter.getCompanyName());
            ps.setString(3, recruiter.getEmail());
            ps.setString(4, recruiter.getPassword());
            ps.setString(5, recruiter.getPhone());
            ps.setString(6, recruiter.getDesignation());

            int rows = ps.executeUpdate();
            return rows > 0;

        } catch (SQLException e) {
            e.printStackTrace();
        }
        return false;
    }
    
    public int getTotalRecruitersCount() throws SQLException {
        String sql = "SELECT COUNT(*) FROM Job_Application.M_D_Recruiter WHERE is_active = 1";
        try (Connection conn = DBConnection.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql);
             ResultSet rs = ps.executeQuery()) {
            if (rs.next()) {
                return rs.getInt(1);
            }
        }
        return 0;
    }
}

