package Task_Threads;

//Thread States
class Task5 extends Thread {
	
 public void run() {
     System.out.println("Thread is running... " + getState());
     try {
         Thread.sleep(500);
     } catch (InterruptedException e) {
         e.printStackTrace();
     }
 }

 public static void main(String[] args) throws InterruptedException {
	 Task5 t = new  Task5();
     System.out.println("State creation: " + t.getState());
     t.start();
     System.out.println("State start: " + t.getState()); // runnable
     Thread.sleep(100);
     System.out.println("State execution: " + t.getState());
     t.join();
     System.out.println("State finish: " + t.getState());
 }
}
