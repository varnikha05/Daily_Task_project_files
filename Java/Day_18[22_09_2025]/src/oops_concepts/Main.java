package oops_concepts;

interface AnimalActions {
    void eat();
    void sleep();
}
 
// Abstract class
abstract class Animal implements AnimalActions {
    String name;
 
    Animal(String name) {
        this.name = name;
    }
 
    // Abstract method
    abstract void makeSound();
 
   
    void showName() {
        System.out.println("Animal name: " + name);
    }
 
    // Overloading
    void move() {
        System.out.println(name + " is moving");
    }
 
    void move(String type) {
        System.out.println(name + " is " + type);
    }
}
 

class Dog extends Animal {
    Dog(String name) {
        super(name);
    }
 
    // Imp_abstract 
    @Override
    void makeSound() {
        System.out.println(name + " says: Woof");
    }
 
    // Imp_interface 
    @Override
    public void eat() {
        System.out.println(name + " is eating dog food");
    }
 
    @Override
    public void sleep() {
        System.out.println(name + " is sleeping");
    }
 
    // Override normal method
    @Override
    void showName() {
        System.out.println("This is a dog named: " + name);
    }
}
 
//  subclass
class Bird extends Animal {
    Bird(String name) {
        super(name);
    }
 
    @Override
    void makeSound() {
        System.out.println(name + " says: kuku");
    }
 
    @Override
    public void eat() {
        System.out.println(name + " is eating seeds");
    }
 
    @Override
    public void sleep() {
        System.out.println(name + " is sleeping in nest");
    }
 
    @Override
    void showName() {
        System.out.println("bird named: " + name);
    }
}
 
// Main class
public class Main {
    public static void main(String[] args) {
    	System.out.println("\n---- Bird Example ----");
        Animal myBird = new Bird("parrot"); //poly par ref child
        myBird.showName();
        myBird.makeSound();
        myBird.eat();
        myBird.sleep();
        myBird.move();
        myBird.move("flying high");
    }
}
 

class Person {
    
    // Encapsulating the name and age
   
    private String name;
    private int age;

    public String getName() { 
    	return name; 
    	}

    public void setName(String name) { 
    	this.name = name; 
    }

    public int getAge() { 
    	return age; 
    	}

    public void setAge(int age) { 
    	this.age = age; 
    	}
}

// Driver Class
 class Geeks {
    
    // main function
    public static void main(String[] args)
    {
      
        Person p = new Person();
        p.setName("Sweety");
        p.setAge(25);
        
        System.out.println("Name: " + p.getName());
        System.out.println("Age: " + p.getAge());
    }
}
 