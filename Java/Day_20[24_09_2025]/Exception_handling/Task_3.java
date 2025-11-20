package Exception_handling;

import java.io.File;
import java.io.FileNotFoundException;
import java.util.*;

public class Task_3 {
	
	static void readFile(String fileName) throws FileNotFoundException{
		File file=new File(fileName);
		Scanner fileScanner=new Scanner(file);
		System.out.println("file contents");
		
		while(fileScanner.hasNextLine()) {
			System.out.println(fileScanner.nextLine());
		}
		fileScanner.close();
	}

	public static void main(String[] args) {
		// TODO Auto-generated method stub
		Scanner sc =new Scanner(System.in);
		System.out.println("enter file name :");
																																																															
		String fileName =sc.nextLine();
		sc.close();
		
		try {
			readFile(fileName);
		}catch(FileNotFoundException e) {
			System.out.println("file not found");
		}
	}

}
