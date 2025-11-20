package Jdbc;






public class MultiThreadJDBC {
    public static void main(String[] args) {
 
        int startId = 400; 
 
        for (int i = 0; i < 5; i++) {
            int recordId = startId + i; 
            Thread thread = new Thread(new FetchThread(recordId));
            thread.setName("Thread-" + recordId);
            thread.start();
        }
    }
}