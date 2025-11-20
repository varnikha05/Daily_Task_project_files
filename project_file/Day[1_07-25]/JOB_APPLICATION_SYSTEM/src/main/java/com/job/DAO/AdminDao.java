package com.job.DAO;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.SQLException;
import com.job.BO.Admin;
import com.job.db.DBConnection;

public class AdminDao {

    public boolean addAdmin(Admin admin) {
        String sql = "INSERT INTO Job_Application.M_D_Admin "
                   + "(admin_name, email, password, phone, is_active) "
                   + "VALUES (?, ?, ?, ?, 1)";

        try (Connection con = DBConnection.getConnection();
             PreparedStatement ps = con.prepareStatement(sql)) {

            ps.setString(1, admin.getAdmin_name());
            ps.setString(2, admin.getEmail());
            ps.setString(3, admin.getPassword());
            ps.setString(4, admin.getPhone());

            int rows = ps.executeUpdate();
            return rows > 0;

        } catch (SQLException e) {
            e.printStackTrace();
        }
        return false;
    }
}
