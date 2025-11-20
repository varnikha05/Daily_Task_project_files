package Task_Threads;

class Task4 extends Thread {
    public void run() {
        System.out.println(getName() + "Priority: " + getPriority() + "Daemon: " + isDaemon());
    }
 
    public static void main(String[] args) {
    	Task4 t1 = new Task4();
    	Task4 t2 = new Task4();
    	Task4 t3 = new Task4();
 
        t1.setName("Thread1");
        t2.setName("NormalThread");
        t3.setName("Thread2");
 
        t1.setPriority(MIN_PRIORITY);
        t2.setPriority(NORM_PRIORITY);
        t3.setPriority(MAX_PRIORITY);
 
        t3.setDaemon(true);
 
        t1.start();
        t2.start();
        t3.start();
    }
}
