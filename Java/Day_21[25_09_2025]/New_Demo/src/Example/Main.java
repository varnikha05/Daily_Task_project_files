package Example;

import org.apache.log4j.BasicConfigurator;
import org.apache.log4j.LogManager;
import org.apache.log4j.Logger;

public class Main {

	private static final Logger logger = LogManager.getLogger(Main.class);
	 
    public static void main(String[] args) {
    	BasicConfigurator.configure();
        logger.trace("This is a TRACE message.");
        logger.debug("This is a DEBUG message.");
        logger.info("This is an INFO message.");
        logger.warn("This is a WARN message.");
        logger.error("This is an ERROR message.");
        logger.fatal("This is a FATAL message.");

        System.out.println("Logging complete.");

    }

}
