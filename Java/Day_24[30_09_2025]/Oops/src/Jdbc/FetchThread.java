package Jdbc;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;

public class FetchThread implements Runnable {
    private int recordId; // which record to fetch
 
    // Constructor to pass record ID
    public FetchThread(int recordId) {
        this.recordId = recordId;
    }
 
    @Override
    public void run() {
        try (Connection con = JDBCConnection.getConnection()) {
            String sql = "SELECT * FROM JOB_SCHEMA.M_D_Jobs WHERE job_id = ?"; 
            
            PreparedStatement ps = con.prepareStatement(sql);
            ps.setInt(1, recordId);
 
            ResultSet rs = ps.executeQuery();
 
            if (rs.next()) {
                // change column names as per your table
                System.out.println(Thread.currentThread().getName() + 
                    " fetched: " + rs.getInt("job_id") + " | " + rs.getString("title") + " | " + rs.getString("location"));
            } else {
                System.out.println(Thread.currentThread().getName() + 
                    " No record found with ID " + recordId);
            }
 
            rs.close();
            ps.close();
 
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
 
