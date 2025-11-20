package jobportal.db;
 
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;
 
public class DBConnection {
    private static final String URL = "jdbc:sqlserver:// 192.168.3.125 : 1433;database= SQLTraining";
    private static final String USER = "DzTrainee";       // MSSQL username
    private static final String PASSWORD = "Sql!2025"; // MSSQL password
 
    public static Connection getConnection() {
        try {
           Class.forName("com.microsoft.sqlserver.jdbc.SQLServerDriver");
            return DriverManager.getConnection(URL, USER, PASSWORD);
        } catch (Exception e) {
            e.printStackTrace();
            return null;
        }
    }
}