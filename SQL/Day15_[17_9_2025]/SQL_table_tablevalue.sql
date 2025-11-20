USE SQLTraining;

--------temp Table ---LOCAL TEMP TABLE 
CREATE TABLE JOB_APP_SCHEMA.#TEMP1(
   ID INT,
   NAME VARCHAR(13))

INSERT INTO #TEMP1(ID,NAME) VALUES(1,'A'),(2,'B');

ALTER TABLE #TEMP1 ADD LOCATION VARCHAR(20);

DELETE FROM  #TEMP1 WHERE LOCATION IN ('CHENNAI','MUMBAI');

UPDATE #TEMP1 SET LOCATION='MUMAI' WHERE ID =2;

SELECT * FROM #TEMP1;
GO

----------------GLOBAL TEMP TABLE

CREATE TABLE JOB_APP_SCHEMA.##TEMP(
   ID INT,
   NAME VARCHAR(13)
   )

INSERT INTO ##TEMP(ID,NAME) VALUES(11,'A'),(12,'B');

SELECT * FROM ##TEMP;
GO

----------------TABLE VARIABLE 

DECLARE @MYTABLE TABLE (ID INT PRIMARY KEY, 
						NAME VARCHAR(12) NOT NULL 
						)--- CONSTRAINTS CAN BE DEFINED A SPART OF TABLE CREATION

INSERT INTO @MYTABLE (ID,NAME) VALUES (21,'RAM'),(22,'JANU');

SELECT * FROM @MYTABLE;

----TRUNCATE TABLE @MYTABLE;--DDL STATEMENTS  DOES NOT WORK IN TABLE VARIBLE
---DROP TABLE @MYTABLE 

----------------------------------------------------------------
CREATE TABLE JobApplication (
    app_id INT PRIMARY KEY,
    applicant_name NVARCHAR(100),
    job_role NVARCHAR(100),
    status NVARCHAR(20),       -- 
    salary_expected DECIMAL(10,2),
    applied_date DATE DEFAULT GETDATE()
);
 
-- A log table for auditing
CREATE TABLE JobApplicationLog (
    log_id INT IDENTITY(1,1) PRIMARY KEY,
    app_id INT,
    action NVARCHAR(50),
    action_time DATETIME DEFAULT GETDATE()
);
 drop table JobApplication;
  drop table JobApplicationLog ;


  ---------------------------------------------
 

-------------------------------------------------------------cursor &while
declare @job_id nvarchar(20), @Role nvarchar(30);
declare jobCursor cursor for
select job_id, title from JOB_APP_SCHEMA.JOB;
open jobCursor;
fetch next from jobCursor into @job_id, @Role;
-- Loop through all rows
while @@FETCH_STATUS = 0
begin
    print 'job_id: ' + @job_id + ', Role: ' + @Role;
	fetch next from jobCursor into @job_id, @Role;
end
 
close jobCursor;
deallocate jobCursor;

-------------------------------------------
 

 
DECLARE @counter INT = (SELECT MIN(APPLICATION_ID) FROM JOB_APP_SCHEMA.APPLICATIONS);
DECLARE @max INT = (SELECT MAX(APPLICATION_ID) FROM JOB_APP_SCHEMA.APPLICATIONS);
 
WHILE @counter <= @max
BEGIN
    UPDATE JOB_APP_SCHEMA.APPLICATIONS
    SET STATUS = 'SHORTLISTED'
    WHERE APPLICATION_ID = @counter AND STATUS = 'APPLIED';
 
    SET @counter = @counter + 1;
END