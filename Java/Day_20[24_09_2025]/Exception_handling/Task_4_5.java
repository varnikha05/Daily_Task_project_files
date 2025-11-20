package Exception_handling;
import java.io.File;
import java.io.FileNotFoundException;
import java.util.Scanner;
 
public class Task_4_5 {
 
   
    static void readNumbers(String fileName) throws Exception {
        File file = new File(fileName);
 
      
        Scanner fileScanner = new Scanner(file);
 
        // Check if file is empty
        if (!fileScanner.hasNextLine()) {
            fileScanner.close();
            throw new Exception("File is empty!");
        }
 
        System.out.println("Numbers in file:");
        
        while (fileScanner.hasNextLine()) {
            String line = fileScanner.nextLine().trim();
            
            if (line.isEmpty()) 
            	continue; // skip empty lines
            
            int num = Integer.parseInt(line); // convert string to int
 
            if (num > 0) {
                fileScanner.close();
                throw new Exception("Positive number found: " + num);
            }
 
            System.out.println(num);
        }
 
        fileScanner.close();
        System.out.println("All numbers are negative or zero.");
    }
 
    public static void main(String[] args) {
    	
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter file name (or full path): ");
        String fileName = sc.nextLine();
        sc.close();
 
        try {
            readNumbers(fileName); 
        } catch (FileNotFoundException e) {
            System.out.println("Exception caught: File not found!");
        } catch (Exception e) {
            System.out.println("Exception caught: " + e);
        }
    }
}

 