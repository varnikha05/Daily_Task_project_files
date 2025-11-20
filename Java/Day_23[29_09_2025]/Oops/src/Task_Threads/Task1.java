package Task_Threads;




public class Task1  extends Thread{
	
	void color() {
		System.out.println("1");
	}
	static void method2() {
		System.out.println("m1");
	}
@Override
public void run() {
	System.out.println("hi");
}

	public static void main(String[] args) {
		Task1 m1 = new Task1();
		Thread t1 =new Thread();
		Thread t2 =new Thread(()-> method2());
		
		m1.start();
		t1.start();
		t2.start();
	}

}
