package Exception_handling;

//import org.apache.log4j.BasicConfigurator;
import org.apache.log4j.LogManager;
import org.apache.log4j.Logger;
import org.apache.log4j.xml.DOMConfigurator;

public class Task_1 {

	private static final Logger logger = LogManager.getLogger(Task_1.class);
	public static void main(String[] args) {
		DOMConfigurator.configure("log4j.xml");
		
		
//		  logger.trace("This is a TRACE message.");
//	        logger.debug("This is a DEBUG message.");
//	        logger.info("This is an INFO message.");
//	        logger.warn("This is a WARN message.");
//	        logger.error("This is an ERROR message.");
//	        logger.fatal("This is a FATAL message.");

	        System.out.println("Logging complete.");

		// simple exception
		try {
			int num1=10/2;
			System.out.println(num1);
		}
		catch(ArithmeticException e){
			
			logger.error("This is an ERROR message."+e);
		}
		//////
		try {
			int[] arr= {1,2,3};
			System.out.println(arr[5]);
		}catch(ArrayIndexOutOfBoundsException e){
			 logger.error("This is an ERROR message."+e);
			//System.out.println("Exception :" +e);
			
		}

	}

}
