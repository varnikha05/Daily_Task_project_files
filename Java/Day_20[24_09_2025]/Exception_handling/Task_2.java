package Exception_handling;

import java.io.IOException;

public class Task_2 {
	
	static void checkEven(int num) throws IOException,Exception{
		if(num%2 !=0) {
			throw new IOException("Number is odd " +num);
		}
		System.out.println("Number is even :" +num);
		//throw new IOException("Number is odd " +num);
	}
	
	public static void main(String[] args) {
			try {
				checkEven(67);
			}catch(IOException e) {
				System.out.println(e);
			}catch(Exception e) {
				System.out.println(e);
			}
	}

}
