package Task_Threads;

//Add sleep

class Task6 extends Thread {
 public void run() {
     for (int i = 1; i <= 5; i++) {
         System.out.println(getName() + " - Count: " + i);
         try {
             Thread.sleep(500); // waits 0.5s
         } catch (InterruptedException e) {
             e.printStackTrace();
         }
     }
 }

 public static void main(String[] args) {
	 Task6 t1 = new Task6();
	 Task6 t2 = new Task6();

     t1.setName("Thread-A");
     t2.setName("Thread-B");

     t1.start();
     t2.start();
 }
}