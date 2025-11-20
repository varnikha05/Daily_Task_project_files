package library;

import java.util.*;
import java.text.*;
 
// Book Class 
class Book {
	
    private int id;
    private String title;
    private String author;
    private double price;
    private int availableCount;
 
    Book(int id, String title, String author, double price, int availableCount) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.price = price;
        this.availableCount = availableCount;
    }
 
    public int getId() { 
    	return id; 
    	}
    public String getTitle() { 
    	return title; 
    	}
    public int getAvailableCount() { 
    	return availableCount; 
    	}
 
    public void decreaseCount() { 
    	availableCount--; 
    	}
    public void increaseCount() { 
    	availableCount++; 
    	}

	@Override
	public String toString() {
		return "Book [id=" + id + ", title=" + title + ", author=" + author + ", price=" + price + ", availableCount="
				+ availableCount + "]";
	}
 
    
}
 
//Interface 
interface Borrowable {
    void borrowBook(Book book);   // take book
    void returnBook(Book book, Date borrowDate, Date returnDate);  // give book
}
 
// Abstract 
abstract class Member implements Borrowable {
    protected String name;
    protected Book[] borrowedBooks;
 
   Member(String name, int maxBooks) {
        this.name = name;
        this.borrowedBooks = new Book[maxBooks];
    }
 
    public abstract int getMaxBooks();
    public abstract int getFinePerDay();
 
    
    public void borrowBook(Book book) {
        if (book == null) {
            System.out.println("Book not found!");
            return;
        }
        if (book.getAvailableCount() <= 0) {
            System.out.println("Book not available!");
            return;
        }
 
        for (int i = 0; i < borrowedBooks.length; i++) {
            if (borrowedBooks[i] == null) {
                borrowedBooks[i] = book;
                book.decreaseCount();
                System.out.println(name + " borrowed: " + book.getTitle());
                return;
            }
        }
        System.out.println(name + " already borrowed maximum " + getMaxBooks() + " books.");
    }
 


    public void returnBook(Book book, Date borrowDate, Date returnDate) {
        if (book == null) {
            System.out.println("Book not found!");
            return;
        }
        
        
        for (int i = 0; i < borrowedBooks.length; i++) {
            if (borrowedBooks[i] != null && borrowedBooks[i].getId() == book.getId()) {
                long diff = returnDate.getTime() - borrowDate.getTime();
                long days = diff / (1000 * 60 * 60 * 24);
 
                SimpleDateFormat s= new SimpleDateFormat("dd-MM-yyyy");
                System.out.println("Borrow Date: " + s.format(borrowDate));
                System.out.println("Return Date: " + s.format(returnDate));
 
                if (days > 14) {
                    long delay = days - 14;
                    int fine = (int) (delay * getFinePerDay());
                    System.out.println("Late return! " + fine);
                } else {
                    System.out.println("Book returned!");
                }
 
                borrowedBooks[i] = null; // remove from borrow
                book.increaseCount();
                return;
            }
        }
        System.out.println("This book was not borrowed by " + name);
    }
}
 
// Student 
class Student extends Member {
	

	Student(String name) { 
		super(name, 5); 
		}
	
    public int getMaxBooks() { 
    	return 5; 
    	}
    public int getFinePerDay() { 
    	return 15; 
    	}
}
 
// Faculty
class Faculty extends Member {
    
	Faculty(String name) { 
		super(name, 10); 
		}
    public int getMaxBooks() { 
    	return 10;
    	}
    public int getFinePerDay() { 
    	return 10; 
    	}
}
 
// Library 
class Library {
    private Book[] books;
    private int bookCount = 0;
 
     Library(int capable) {
        books = new Book[capable];
    }
 
    public void addBook(Book b) {
        books[bookCount++] = b;
    }
 
    public Book findBookById(int id) {
        for (int i = 0; i < bookCount; i++) {
            if (books[i].getId() == id) 
            	
            	return books[i];
        }
        return null;
    }
 
    public void showBooks() {
        System.out.println("\n Available Books ");
        for (int i = 0; i <= bookCount; i++) {
            System.out.println(books[i]);
        }
    }
}
 
// main
public class LibraryMain {
	
    public static void main(String[] args)  {
        Scanner sc = new Scanner(System.in);
        SimpleDateFormat s = new SimpleDateFormat("dd-MM-yyyy");
 
        Library library = new Library(10);
        library.addBook(new Book(1, "Java Basics", "James Gosling", 500, 3));
        library.addBook(new Book(2, "Python Programming", "Guido", 400, 2));
        library.addBook(new Book(3, "Data Structures", "Cormen", 600, 1));
 
        System.out.print("Enter your name: ");
        String name = sc.nextLine();
        System.out.print("Student S or Faculty F");
        String type = sc.nextLine();
 
        Member  member;
        if (type.equalsIgnoreCase("S")) {
        	 member = new Student(name);
        } else {
        	 member = new Faculty(name);
        }
 
        while (true) {
            System.out.println("\n select one");
            System.out.println("1. Show Books");
            System.out.println("2. Borrow Book");
            System.out.println("3. Return Book");
            System.out.println("4. Exit");
            System.out.print("Enter choice: ");
            int choice = sc.nextInt();
            sc.nextLine();
 
            switch (choice) {
                case 1:
                    library.showBooks();
                    break;
                case 2:
                    System.out.print("Enter Book ID to borrow: ");
                    int bid = sc.nextInt();
                    Book bookToBorrow = library.findBookById(bid);
                    member.borrowBook(bookToBorrow);
                    break;
                case 3:
                    System.out.print("Enter Book ID to return: ");
                    int rid = sc.nextInt();
                    sc.nextLine();
                    Book bookToReturn = library.findBookById(rid);
 
                    System.out.print("Enter Borrow Date (dd-MM-yyyy): ");
                    String borrowStr = sc.nextLine();
				Date borrowDate = null;
				try {
					borrowDate = s.parse(borrowStr);
				} catch (ParseException e) {
					// TODO Auto-generated catch block
					e.printStackTrace();
				}
 
                    Date returnDate = new Date(); // system date
                    member.returnBook(bookToReturn, borrowDate, returnDate);
                    break;
                case 4:
                    System.out.println("Thank you for using Library System!");
                    sc.close();
                    break;
                default:
                    System.out.println("Invalid choice!");
            }
        }
    }
}