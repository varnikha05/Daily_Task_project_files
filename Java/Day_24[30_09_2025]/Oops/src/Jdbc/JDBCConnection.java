package Jdbc;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;
 
public class JDBCConnection {
    public static Connection getConnection() throws SQLException, ClassNotFoundException {
        // Load SQL Server JDBC driver
        Class.forName("com.microsoft.sqlserver.jdbc.SQLServerDriver");
 
        // Connection URL
        String url ="jdbc:sqlserver:// 192.168.3.125 : 1433;database= SQLTraining"; 
        String user = "DzTrainee";     
        String password = "Sql!2025"; 
 
        // Return connection
        return DriverManager.getConnection(url, user, password);
    }
}