package Task_Threads;



//Class 1: Extends Thread
class MyThread extends Thread {

void method1() {
   for (int i = 1; i <= 5; i++) {
       System.out.println(i+ " - " + Thread.currentThread().getName());
   }
}

void method2() {
   for (int i = 1; i <= 5; i++) {
       System.out.println( i + Thread.currentThread().getName());
   }
}

void method3() {
   for (int i = 1; i <= 5; i++) {
       System.out.println( i + Thread.currentThread().getName());
   }
}
}


class ValueTask implements Runnable {

void methodA() {
   for (int i = 1; i <= 5; i++) {
       System.out.println(i +  Thread.currentThread().getName());
   }
}

void methodB() {
   for (int i = 1; i <= 5; i++) {
       System.out.println( + i + Thread.currentThread().getName());
   }
}

void methodC() {
   for (int i = 1; i <= 5; i++) {
       System.out.println( i +  Thread.currentThread().getName());
   }
}

@Override
public void run() {
 
}
}

//Main class
public class Task2 {
public static void main(String[] args) {
   MyThread myThreadObj = new MyThread();
   ValueTask valueTaskObj = new ValueTask();

  
   Thread t1 = new Thread(() -> myThreadObj.method1(), "MyThread-Method1");
   Thread t2 = new Thread(() -> myThreadObj.method2(), "MyThread-Method2");
   Thread t3 = new Thread(() -> myThreadObj.method3(), "MyThread-Method3");

   
   Thread tA = new Thread(() -> valueTaskObj.methodA(), "ValueTask-MethodA");
   Thread tB = new Thread(() -> valueTaskObj.methodB(), "ValueTask-MethodB");
   Thread tC = new Thread(() -> valueTaskObj.methodC(), "ValueTask-MethodC");

   // 
   t1.start();
   t2.start();
   tA.start();
   tB.start();

   // Optional: Wait for the above threads to finish before running others
   try {
       t1.join();
       t2.join();
       tA.join();
       tB.join();
   } catch (InterruptedException e) {
       e.printStackTrace();
   }

   // Start remaining threads sequentially
   t3.start();
   tC.start();
}
}

