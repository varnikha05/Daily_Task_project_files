package Collections;

import java.util.ArrayList;
import java.util.Collections;
import java.util.LinkedList;
import java.util.List;

	


public class List_program {
	
	  public static void main(String[] args) {
	LinkedList<String> flowers = new LinkedList<String>();  
	  
	List<Integer> Numbers = new ArrayList<Integer>(); //Integer
	
    ArrayList<String> colors = new ArrayList<String>(); //String
	

	    //add
	    colors.add("blue");
	    colors.add("Black");
	    colors.add("pink");
	    colors.add("red");
	    colors.add("brown");
	    colors.add("white");
	    colors.add("yellow");
	    Numbers.add(12);
	    Numbers.add(null);
	    
	    System.out.println(colors);
	    System.out.println(Numbers);
	    
	    //Insert element at the index of the list
	    colors.add(5, "gray");
	    System.out.println(colors);
	   
	    colors.get(3);
	    colors.size(); // print size of list 
	    colors.set(0, null);
	    
	    System.out.println("After setting value at particular index :" +colors);
	    colors.remove(0);
	    System.out.println("After remove:" +colors);
	    System.out.println(colors.contains("pink"));
	 
	    System.out.println();
	    for(int i=0;i<colors.size();i++) {
	    	System.out.println("value :" +colors.get(i));
	    	
	    }
	    
	    colors.clear();
	    System.out.println(colors);
	    
	    
	    System.out.println("Linkedlist");
	    
	    flowers.add("rose");
	    flowers.add("jasmin");
	    flowers.add("sunflower");
	    flowers.add("lotas");
	    flowers.add("lilly");
	    flowers.add("daisy");
	    
	    System.out.println(flowers);
	    
	    flowers.addFirst(null);
	    flowers.addLast(null);
	    
	    System.out.println(flowers);
	    
	    flowers.getFirst();
	    flowers.getLast();
	     System.out.println(flowers);
	     
	     flowers.removeFirst();
	     flowers.removeLast();
	     System.out.println(flowers);
	     
	    
	      Collections.sort(flowers, Collections.reverseOrder());
	      System.out.println(flowers);
	     System.out.println("getting first : "+flowers.getFirst());
	     System.out.println("getting last : "+flowers.getLast());
	    
	    
	    
	    
	    
	    
	  }
	}


