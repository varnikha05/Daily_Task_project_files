package Collections;
import java.util.*;


public class Set_program {
	    // Display elements of a Set
	     static void displaySet(Set<String> set, String setName) {
	        System.out.println(  setName + " Elements:");
	     Iterator<String> iterator =set.iterator();
	     while(iterator.hasNext()) {
	    	 String item=iterator.next();
	    	 System.out.println(item);
	     }
	     }
	    //  Check if element exists
	    public static void checkElement(Set<String> set, String element) {
	        if (set.contains(element)) {
	            System.out.println( element + " is present in the set.");
	        } else {
	            System.out.println(element + " not found in the set.");
	        }
	    }
	 
	    public static void main(String[] args) {
	 
	        // 1 HashSet (no order)
	        Set<String> hashSet = new HashSet<>();
	        hashSet.add("Apple");
	        hashSet.add("Banana");
	        hashSet.add("Mango");
	        hashSet.add("Orange");
	       hashSet.add("Banana"); // duplicate ignored
	 
	        System.out.println("------------HashSet-------------------------");
	        System.out.println("\nHashSet:" + hashSet);
	 
	        hashSet.remove("Orange");
	        System.out.println("\nAfter removing: " + hashSet);
	        checkElement(hashSet, "Mango");
	 
	        System.out.println("Size: " + hashSet.size());
	        System.out.println("Is Empty? " + hashSet.isEmpty());
	        displaySet(hashSet, "HashSet");
	 
	 
	        // 2 LinkedHashSet (insertion order maintained)
	        Set<String> linkedHashSet = new LinkedHashSet<>();
	        linkedHashSet.add("C");
	        linkedHashSet.add("A");
	        linkedHashSet.add("B");
	        linkedHashSet.add("A"); // duplicate ignored
	 
	        System.out.println("\nLinkedHashSet Eg:");
	        System.out.println("LinkedHashSet: " + linkedHashSet);
	 
	        linkedHashSet.remove("B");
	        System.out.println("\nAfter removing B: " + linkedHashSet);
	        checkElement(linkedHashSet, "A");
	        displaySet(linkedHashSet, "LinkedHashSet");
	 
	 
	        // 3 TreeSet (sorted order)
	        Set<String> treeSet = new TreeSet<String>();
	        treeSet.add("Zebra");
	        treeSet.add("Apple");
	        treeSet.add("Lion");
	        treeSet.add("Elephant");
	 
	        System.out.println("\nTreeSet Eg:");
	        System.out.println("TreeSet (Sorted): " + treeSet);
	 
	        treeSet.remove("Lion");
	        System.out.println("\nAfter removing Lion: " + treeSet);
	        checkElement(treeSet, "Zebra");
	        displaySet(treeSet, "TreeSet");
	    }
	}
	 


