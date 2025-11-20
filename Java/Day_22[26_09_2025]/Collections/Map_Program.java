package Collections;

import java.util.HashMap;
import java.util.*;

public class Map_Program {

	   
	    //Check if a key exists
	    public static void checkKey(Map<String, String> map, String key) {
	    	
	        if (map.containsKey(key)) {
	            System.out.println(key + "\" found with value: " + map.get(key));
	        } else {
	            System.out.println(key + "\" not found.");
	        }
	    }
	 
	    // 
	    public static void checkValue(Map<String, String> map, String value) {
	        if (map.containsValue(value)) {
	            System.out.println(value + "\" found in the map.");
	        } else {
	            System.out.println(value + "\" not found.");
	        }
	    }
	 
	    public static void main(String[] args) {
	 
	        
	        Map<String, String> hashMap = new HashMap<>();
	        hashMap.put("India", "New Delhi");
	        hashMap.put("USA", "Washington");
	        hashMap.put("Japan", "Tokyo");
	        hashMap.put("France", "Paris");
	        hashMap.put("USA", "Washington D.C."); // duplicate key → value updated
	 
	        System.out.println("HashMap Example:");
	        System.out.println("HashMap: " + hashMap);
	 
	        hashMap.remove("France");
	        System.out.println("After removing France: " + hashMap);
	        checkKey(hashMap, "India");
	        checkValue(hashMap, "Tokyo");
	 
	        System.out.println("Size: " + hashMap.size());
	        System.out.println("Is Empty" + hashMap.isEmpty());
	        
	 
	 
	        // LinkedHashMap
	        Map<String, String> linkedHashMap = new LinkedHashMap<>();
	        linkedHashMap.put("C", "Cat");
	        linkedHashMap.put("A", "Apple");
	        linkedHashMap.put("B", "Ball");
	        linkedHashMap.put("A", "Ant"); // updates value of existing key
	 
	        System.out.println("\nLinkedHashMap Example:");
	        System.out.println("LinkedHashMap: " + linkedHashMap);
	 
	        linkedHashMap.remove("B");
	        System.out.println("After removing B: " + linkedHashMap);
	        checkKey(linkedHashMap, "A");
	        checkValue(linkedHashMap, "Ant");
	       
	 
	        // TreeMap (sorted order by keys)
	        Map<String, String> treeMap = new TreeMap<>();
	        treeMap.put("Zebra", "Animal");
	        treeMap.put("Apple", "Fruit");
	        treeMap.put("Lion", "King");
	        treeMap.put("Elephant", "Giant");
	 
	        System.out.println("\nTreeMap Example:");
	        System.out.println("TreeMap (Sorted by keys): " + treeMap);
	 
	        treeMap.remove("Lion");
	        System.out.println("\nAfter removing Lion: " + treeMap);
	        checkKey(treeMap, "Zebra");
	        checkValue(treeMap, "Fruit");
	  
	    }
	}
	 
