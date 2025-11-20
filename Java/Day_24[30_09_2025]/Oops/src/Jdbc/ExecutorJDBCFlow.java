package Jdbc;
 
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
 
public class ExecutorJDBCFlow {
 
    // Data model to hold job rows
    static class JobRow {
        int jobId;
        String title;
        String location;
 
        JobRow(int jobId, String title, String location) {
            this.jobId = jobId;
            this.title = title;
            this.location = location;
        }
    }
 
    public static void main(String[] args) {
        List<JobRow> jobsData = new ArrayList<>();
 
        // Create executor service with 2 threads
        ExecutorService executor = Executors.newFixedThreadPool(2);
 
        // Thread 1: Fetch data from M_D_Jobs
        Runnable fetchJobsThread = () -> {
            try (Connection con = JDBCConnection.getConnection()) {
                String sql = "SELECT * FROM JOB_SCHEMA.M_D_Jobs";
                PreparedStatement ps = con.prepareStatement(sql);
                ResultSet rs = ps.executeQuery();
                while (rs.next()) {
                    int id = rs.getInt("job_id");
                    String title = rs.getString("title");
                    String loc = rs.getString("location");
                    jobsData.add(new JobRow(id, title, loc));
                }
                System.out.println("Thread 1: Fetched data from M_D_Jobs.");
            } catch (Exception e) {
                e.printStackTrace();
            }
        };
 
        // Thread 2: Insert data into JOBAPP.Table1 and print
        Runnable insertJobsThread = () -> {
            try (Connection con = JDBCConnection.getConnection()) {
                // Insert fetched data into JOBAPP.Table1
                String insertSQL = "INSERT INTO JOB_APP_SCHEMA.table1 (Job_ID, Title, Location) VALUES (?, ?, ?)";
                PreparedStatement psInsert = con.prepareStatement(insertSQL);
                for (JobRow row : jobsData) {
                    psInsert.setInt(1, row.jobId);
                    psInsert.setString(2, row.title);
                    psInsert.setString(3, row.location);
                    psInsert.executeUpdate();
                }
                System.out.println("Thread 2: Inserted data into JOB_APP_SCHEMA.table1");
 
                // Fetch and print inserted data
                ResultSet rs = con.createStatement().executeQuery("SELECT * FROM JOB_APP_SCHEMA.table1");
                System.out.println("Thread 2: JOB_APP_SCHEMA.table1 Records:");
                while (rs.next()) {
                    System.out.println(rs.getInt("Job_ID") + " | " + rs.getString("Title") + " | " + rs.getString("Location"));
                }
 
            } catch (Exception e) {
                e.printStackTrace();
            }
        };
 
        try {
            // Submit Thread 1 and wait for it to finish
            executor.submit(fetchJobsThread).get();
 
            // Submit Thread 2 and wait for it to finish
            executor.submit(insertJobsThread).get();
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            executor.shutdown();
        }
 
        System.out.println("Job data transfer completed successfully.");
    }
}
 