package Jdbc;

import java.sql.Connection;

public class TestConnection {
    public static void main(String[] args) {
        try {
            Connection con = JDBCConnection.getConnection();
            System.out.println("Connection successful!");
            con.close();
        } catch(Exception e) {
            e.printStackTrace();
        }
    }
}