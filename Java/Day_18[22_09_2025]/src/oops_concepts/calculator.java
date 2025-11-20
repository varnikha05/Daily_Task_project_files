package oops_concepts;
import java.util.Scanner;


 class calculator1 {
	 double num1,num2;
	 Scanner sc=new Scanner(System.in);
	 
	 double[] getInputs() {
		 System.out.println("how many numbers u want to enter ");
		 int n= sc.nextInt();
		  
		 double[] nums =new double[n];
		 
		 for(int i=0;i<n;i++) {
			 System.out.println("Enter number" + (i+1)+":");
			 nums[i]= sc.nextDouble();
		 }
		 return nums; 
	 }
	 
	 void calculate() {
		System.out.println("no operation choisen");
	 }}
	 
	 
		class Addition extends calculator1{
			void calculate() {
			double [] nums=getInputs();
			double sum=0;
			for(int i=0;i<nums.length;i++) {
				sum+=nums[i];
			}
			System.out.println("result :" + sum);
		}
		}
		
		class Subtraction extends calculator1{
			void calculate() {
				double [] nums=getInputs();
				double sub=0;
				for(int i=0;i<nums.length;i++) {
					sub-=nums[i];
				}
				System.out.println("result :" + sub);
			}
			}
			
		class Multiplication extends calculator1{
			void calculate() {
				double [] nums=getInputs();
				double multiple=1;
				for(int i=0;i<nums.length;i++) {
					multiple*=nums[i];
				}
				System.out.println("result :" + multiple);
			}
			}
			
		class Division extends calculator1{
			void calculate() {
				double [] nums=getInputs();
				double div= nums[0];
				
				 if(div!=0) {
			      for(int i=1;i<nums.length;i++) {
						div/=nums[i];}
					    System.out.println("result :" +div);
				 }else {
					System.out.println("cannot divide by zero!");
				}
		    }
			
		}		
	public class calculator{
		public static void main(String[] args) {
			// TODO Auto-generated method stub
	
			Scanner src=new Scanner(System.in);
			calculator1 calc= new calculator1();
			
			while(true) {
			
			System.out.println("choose an option");
			System.out.println("1.Add");
			System.out.println("2.Sub");
			System.out.println("3.Multiple");
			System.out.println("4.Divide");
			 System.out.println("5.exit");
			
			int choice=src.nextInt();
			
			
			
			switch(choice) {
			case 1: calc= new Addition();
				break;
			case 2: calc=new Subtraction();
				break;
			case 3: calc=new Multiplication();
				break;
			case 4: calc=new Division();
				break;
			case 5: 
				 System.out.println("exit");
				 return;
				 
			default:
				System.out.println("invalid input");
				continue;
			}
	
			 calc.calculate();
	
		}
		}
	}
	
	

