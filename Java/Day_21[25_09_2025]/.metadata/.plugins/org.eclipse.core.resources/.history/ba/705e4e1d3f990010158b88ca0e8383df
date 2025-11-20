package Exception_handling;

import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Task_6 {
	
	static void checkDuplicates(List<Integer>numbers)throws Exception{
		for(int i=0;i<numbers.size();i++) {
			for(int j=i+1;j<numbers.size();j++) {
				if(numbers.get(i).equals(numbers.get(j))) {
					throw new Exception("Duplicate value :" +numbers.get(i));
				}
			}
		}
		System.out.println("No duplicate found");
	}

	public static void main(String[] args) {
		Scanner sc=new Scanner(System.in);
		List<Integer> list=new ArrayList<>();
		
		System.out.println("Enter number [enter -1 to stop] :");
		
		while (true) {
			int n=sc.nextInt();
			if(n==-1) {
				break;
			}
			list.add(n);
		}
		System.out.println(list);
		sc.close();
		
		
		try {
			checkDuplicates(list);
		} catch(Exception e){
			System.out.println(e);
		}

	}

}
