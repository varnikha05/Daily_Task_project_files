package Task_Threads;


class Task3 extends Thread {
 public void run() {
     System.out.println("Running thread: " + Thread.currentThread().getName());
 }

 public static void main(String[] args) throws InterruptedException {
     Task3 t1 = new Task3 ();
     System.out.println("Thread Name: " + t1.getName());
     System.out.println("Thread Priority: " + t1.getPriority());
     System.out.println("before start: " + t1.isAlive());
     t1.start();
     System.out.println("after start: " + t1.isAlive());
    // t1.join();
     System.out.println("Alive after join: " + t1.isAlive());
     System.out.println("Main Thread: " + Thread.currentThread().getName());
 }
}