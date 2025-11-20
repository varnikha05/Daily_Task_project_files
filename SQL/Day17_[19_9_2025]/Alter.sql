USE SQLTraining;


------------------------------------------date functios
UPDATE JOB_SCHEMA.M_D_Jobs
SET closing_date = DATEADD(DAY,30,POSTED_DATE);


UPDATE JOB_SCHEMA.M_S_Applications
SET interview_date = DATEADD(DAY,5,APPLIED_DATE);




-- Add Application

CREATE PROCEDURE JOB_SCHEMA.sp_AddApplication
    @applicant_id INT,
    @job_id INT
AS
BEGIN
    -- Check duplicate
    IF EXISTS (SELECT 1 FROM JOB_SCHEMA.M_S_Applications
               WHERE applicant_id = @applicant_id AND job_id = @job_id)
    BEGIN
        PRINT 'Applicant has already applied for this job.';
        RETURN;
    END
 
    -- Use variable for applied date
    DECLARE @applied_date DATE = GETDATE();  -- applied date now
    DECLARE @interview_date DATE = DATEADD(DAY, 3, @applied_date);  -- 3 days later
 
    INSERT INTO JOB_SCHEMA.M_S_Applications (applicant_id, job_id, APPLIED_DATE, interview_date)
    VALUES (@applicant_id, @job_id, @applied_date, @interview_date);
 
    PRINT 'Application added successfully.';
END;
GO


EXEC JOB_SCHEMA.sp_AddApplication @APPLICANT_ID=100,@JOB_ID=401;

---------------------------------
-- Schedule Interview

CREATE PROCEDURE JOB_SCHEMA.sp_ScheduleInterview
    @application_id INT,
    @interview_date DATETIME,
    @remarks NVARCHAR(255)
AS
BEGIN
    INSERT INTO JOB_SCHEMA.M_S_Interviews (application_id, interview_date, status, remarks)
    VALUES (@application_id, @interview_date, 'Scheduled', @remarks);
    PRINT 'Interview scheduled successfully.';
END;
GO
 
 EXEC JOB_SCHEMA.sp_ScheduleInterview 
   @application_id =500,
    @interview_date ='2025-09-25',
    @remarks ='Technical round1';




--Applications with all details
SELECT a.application_id, ap.full_name AS applicant_name, j.title AS job_title,
       c.company_name, r.name AS recruiter_name, a.status, a.APPLIED_DATE
FROM JOB_SCHEMA.M_S_Applications a
JOIN JOB_SCHEMA.M_D_Applicants ap 
		ON a.applicant_id = ap.applicant_id
JOIN JOB_SCHEMA.M_D_Jobs j 
		ON a.job_id = j.job_id
JOIN JOB_SCHEMA.M_D_Companies c 
		ON j.company_id = c.company_id
JOIN JOB_SCHEMA.M_D_Recruiters r 
		ON j.recruiter_id = r.recruiter_id;
GO
 
 
 --Count applications per job
SELECT j.title AS job_title, COUNT(a.application_id) AS total_applications
FROM JOB_SCHEMA.M_D_Jobs j
LEFT JOIN JOB_SCHEMA.M_S_Applications a 
	ON j.job_id = a.job_id
GROUP BY j.title;
GO


-- Shortlisted&rejected applicants
SELECT j.title AS job_title, ap.full_name AS applicant_name, a.status AS application_status
FROM JOB_SCHEMA.M_S_Applications a
JOIN JOB_SCHEMA.M_D_Applicants ap 
	ON a.applicant_id = ap.applicant_id
JOIN JOB_SCHEMA.M_D_Jobs j 
	ON a.job_id = j.job_id
WHERE a.status IN ('Shortlisted','Rejected');
GO
 

 --ALL INTERVIEW FOR NEXT 7 DAYS

 SELECT A.full_name AS APPLICANT_NAME,
		J.TITLE AS JOB_TITLE,
		C.COMPANY_NAME,
		I.INTERVIEW_DATE ,
		I.STATUS AS INTERVIEW_STATUS 
FROM  JOB_SCHEMA.M_D_Applicants A 
JOIN JOB_SCHEMA.M_S_APPLICATIONS AP 
	ON A.APPLICANT_ID=AP.APPLICANT_ID
JOIN JOB_SCHEMA.M_D_JOBS J 
	ON J.JOB_ID=AP.JOB_ID 
JOIN JOB_SCHEMA.M_D_COMPANIES C 
	ON C.COMPANY_ID=J.COMPANY_ID 
JOIN JOB_SCHEMA.M_S_INTERVIEWs I 
	ON I.application_id=AP.application_id

WHERE I.INTERVIEW_DATE BETWEEN GETDATE() AND DATEADD(DAY,7,GETDATE());
GO

-- Jobs without Applications
SELECT j.title, 
	j.location
FROM JOB_SCHEMA.M_D_Jobs j
LEFT JOIN JOB_SCHEMA.M_S_Applications a 
	ON j.job_id = a.job_id

WHERE a.application_id IS NULL;
GO
 
 ---Jobs closing in next 7 days
SELECT title,closing_date

FROM JOB_SCHEMA.M_D_Jobs

WHERE closing_date BETWEEN GETDATE() AND DATEADD(day, 7, GETDATE());
GO

