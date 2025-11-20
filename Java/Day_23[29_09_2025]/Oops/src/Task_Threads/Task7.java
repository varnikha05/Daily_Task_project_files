package Task_Threads;


class Task7 implements Runnable {
	
 private String name;
 Task7(String name) {
     this.name = name;
 }

 public void run() {
     Thread t = Thread.currentThread();
     for (int i = 1; i <= 3; i++) {
         System.out.println(name + "exe_Priority: " + t.getPriority());
         try {
             Thread.sleep(300);
         } catch (InterruptedException e) {
             e.printStackTrace();
         }
     }
 }

 public static void main(String[] args) throws InterruptedException {
     Thread max = new Thread(new Task7("Priority1"));
     Thread mid = new Thread(new Task7("NormalPriority"));
     Thread low = new Thread(new Task7("Priority2"));

     max.setPriority(Thread.MAX_PRIORITY);
     mid.setPriority(Thread.NORM_PRIORITY);
     low.setPriority(Thread.MIN_PRIORITY);

     max.start();
     Thread.sleep(100);
     mid.start();
     Thread.sleep(100);
     low.start();

     max.join();
     mid.join();
     low.join();

     System.out.println("All completed.");
 }
}