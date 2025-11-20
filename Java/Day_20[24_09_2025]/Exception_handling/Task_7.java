package Exception_handling;

import java.util.Scanner;

public class Task_7 {
	
	static void checkVowels(String str)throws Exception{
		str=str.toLowerCase();
		
		/*
		 
		 if(! str.matches(".*[aeiou].*")){
		 	throw new Exception("no vowel :"+str);.-any single char,*- zero or more times
		 }
		 */
		 boolean hasVowel=false;
		 
		 for(int i=0;i<str.length();i++) {
			 char ch=str.charAt(i);
			 
			 if(ch=='a' || ch=='e'|| ch=='i' ||ch=='o'||ch== 'u') {
				 hasVowel=true;
				 break;
			 }
		 }
		 if(hasVowel == false) {
			 throw new Exception("no vowel :"+str);
		 }
		 System.out.println("has vowel :" +str);
	}
	public static void main(String[] args) {
		Scanner sc=new Scanner(System.in);
		
		System.out.println("Enter a string :");
		String input=sc.nextLine();
		sc.close();
		
		try {
			checkVowels(input);
		}catch(Exception e) {
			System.out.println(e);
		}
		

	}

}
