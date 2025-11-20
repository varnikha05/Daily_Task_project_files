-------------- create schema 
USE SQLTraining;

CREATE SCHEMA JOB_SCHEMA;


--------------------------------
select * from JOB_SCHEMA.M_D_Applicants;
select * from JOB_SCHEMA.M_D_Companies;
select * from JOB_SCHEMA.M_D_Recruiters;
select * from JOB_SCHEMA.M_D_Jobs;
select * from JOB_SCHEMA.M_S_Applications;
select * from JOB_SCHEMA.M_S_Interviews;

---------------------------
-- APPLICANTS (student

IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='M_D_Applicants' AND xtype='U')
BEGIN
    CREATE TABLE JOB_SCHEMA.M_D_Applicants (
        applicant_id INT IDENTITY(1,1) PRIMARY KEY,
        full_name NVARCHAR(100) NOT NULL,
        email NVARCHAR(100) NOT NULL,
        phone_number NVARCHAR(15),
        gender CHAR(1) CHECK (gender IN ('M','F','O')),  -- M=Male, F=Female, O=Other
        skills NVARCHAR(500),                             
        location NVARCHAR(100),
		resume_path NVARCHAR(100)
    );
END
GO
 
---------------------------------------------------
-- COMPANIES

IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='M_D_Companies' AND xtype='U')
BEGIN
    CREATE TABLE JOB_SCHEMA.M_D_Companies (
        company_id INT IDENTITY(1,1) PRIMARY KEY,
        company_name NVARCHAR(100) NOT NULL,
        location NVARCHAR(100),
        industry NVARCHAR(50)
    );
END
go
 
---------------------------------------------------
-- RECRUITERS

IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='M_D_Recruiters' AND xtype='U')
BEGIN
    CREATE TABLE JOB_SCHEMA.M_D_Recruiters (
        recruiter_id INT IDENTITY(1,1) PRIMARY KEY,
        company_id INT NOT NULL,              
		name VARCHAR(30) NOT NULL,
        designation NVARCHAR(50)
    );
END
go
 
---------------------------------------------------
-- JOBS

IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='M_D_Jobs' AND xtype='U')
BEGIN
    CREATE TABLE JOB_SCHEMA.M_D_Jobs (
        job_id INT IDENTITY(1,1) PRIMARY KEY,
        company_id INT NOT NULL,              
        recruiter_id INT NOT NULL,            
        title NVARCHAR(100) NOT NULL,
        description NVARCHAR(100),
        location NVARCHAR(100),
        salary_range NVARCHAR(50),
		POSTED_DATE DATE DEFAULT GETDATE(),
		closing_date DATE 
    );
END;
go
 
---------------------------------------------------
-- APPLICATIONS

IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='M_S_Applications' AND xtype='U')
BEGIN
    CREATE TABLE JOB_SCHEMA.M_S_Applications (
        application_id INT IDENTITY(1,1) PRIMARY KEY,
        applicant_id INT NOT NULL,           -- link to M_D_Applicants logically
        job_id INT NOT NULL,                 -- link to M_D_Jobs logically
        status NVARCHAR(20) CHECK (status IN ('Applied','Shortlisted','Rejected','Selected')) DEFAULT 'Applied',
		APPLIED_DATE DATE DEFAULT GETDATE(),
		interview_date DATE
    );
END;
go
 
---------------------------------------------------
-- INTERVIEWS

IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='M_S_Interviews' AND xtype='U')
BEGIN
    CREATE TABLE JOB_SCHEMA.M_S_Interviews (
        interview_id INT IDENTITY(1,1) PRIMARY KEY,
        application_id INT NOT NULL,         -- link to M_S_Applications logically
        interview_date DATETIME NOT NULL,
        status NVARCHAR(20) CHECK (status IN ('Scheduled','Completed','Cancelled')),
        remarks NVARCHAR(255)
    );
END;
GO


--------------------------------------- CHANGE THE INDENTITY FOR EACH TABLE

-- Applicants start from 101
DBCC CHECKIDENT ('JOB_SCHEMA.M_D_Applicants', RESEED, 100);
 
-- Companies start from 201
DBCC CHECKIDENT ('JOB_SCHEMA.M_D_Companies', RESEED, 200);
 
-- Recruiters start from 301
DBCC CHECKIDENT ('JOB_SCHEMA.M_D_Recruiters', RESEED, 300);
 
-- Jobs start from 401
DBCC CHECKIDENT ('JOB_SCHEMA.M_D_Jobs', RESEED, 400);
 
-- Applications start from 501
DBCC CHECKIDENT ('JOB_SCHEMA.M_S_Applications', RESEED, 500);
 
-- Interviews start from 601
DBCC CHECKIDENT ('JOB_SCHEMA.M_S_Interviews', RESEED, 600);




-------------------------------------------------INSERT


INSERT INTO JOB_SCHEMA.M_D_Applicants (full_name, email, phone_number, gender, skills, location, resume_path) VALUES
('Arun', 'Arun@example.com', '9876543210', 'M', 'Java, SQL, HTML', 'Chennai', '/resumes/arun.pdf'),
('murugan', 'murugan@example.com', '9876501234', 'M', 'Python, ML, Data Science', 'Bangalore', '/resumes/murugan.pdf'),
('Catherine', 'catherine@example.com', '9876505678', 'F', 'React, Node.js, CSS', 'Hyderabad', '/resumes/catherine.pdf'),
('juli', 'juli@example.com', '9876509876', 'F', 'Finance, Excel, SQL', 'Mumbai', '/resumes/juli.pdf'),
('ravi', 'ravi@example.com', '9876512345', 'M', 'Cloud, DevOps, Linux', 'Chennai', '/resumes/ravi.pdf'),
('sudha', 'sudha@example.com', '9876515678', 'F', 'Marketing, SEO, Content Writing', 'Coimbatore', '/resumes/sudha.pdf');
GO


INSERT INTO JOB_SCHEMA.M_D_Companies (company_name, location, industry) VALUES
('TechSoft Solutions', 'Chennai', 'IT Services'),
('DataZoic', 'Bangalore', 'IT product'),
('HealthPlus Inc', 'Hyderabad', 'Healthcare'),
('Byjus', 'Coimbatore', 'Education'),
('Zoho', 'Chennai', 'Product based IT '),
('Google','Delhi', 'IT product');
GO
 
INSERT INTO JOB_SCHEMA.M_D_Recruiters (company_id, name, designation) VALUES
(200, 'John Recruiter', 'HR Manager'),
(201, 'Shilpa HR', 'Recruitment Lead'),
(202, 'Michael HR', 'Talent Acquisition'),
(203, 'Priya', 'HR Executive'),
(204, 'Rajesh Kumar', 'Hiring Manager'),
(205, 'Anita', 'HR Specialist');
GO


INSERT INTO JOB_SCHEMA.M_D_Jobs (company_id, recruiter_id, title, description, location, salary_range) VALUES
(200, 300, 'Java Developer', 'Develop enterprise applications', 'Chennai', '6-8 LPA'),
(201, 301, 'Financial Analyst', 'Analyze financial data', 'Bangalore', '5-7 LPA'),
(202, 302, 'Data Scientist', 'Build ML models for healthcare', 'Hyderabad', '8-12 LPA'),
(203, 303, 'Web Developer Intern', 'Assist in building educational platforms', 'Coimbatore', '4-6 LPA'),
(204, 304, 'Cloud Engineer', 'Manage cloud infrastructure', 'Mumbai', '10-14 LPA'),
(205, 305, 'Marketing Associate', 'Promote e-commerce products', 'Delhi', '3-5 LPA');
GO
 
 INSERT INTO JOB_SCHEMA.M_S_Applications (applicant_id, job_id, status) VALUES
(100, 400, 'Applied'),
(101, 401, 'Applied'),
(102, 402, 'Shortlisted'),
(103, 403, 'Applied'),
(104, 404, 'Applied'),
(105, 405, 'Rejected');
GO
 

 INSERT INTO JOB_SCHEMA.M_S_Interviews (application_id, interview_date, status, remarks) VALUES
(500, '2025-09-25 10:00:00', 'Scheduled', 'Technical Round 1'),
(501, '2025-09-26 14:00:00', 'Scheduled', 'Data Science Interview'),
(502, '2025-09-27 11:00:00', 'Scheduled', 'Finance Panel Discussion'),
(503, '2025-09-28 15:00:00', 'Scheduled', 'Web Development Skills'),
(504, '2025-09-29 09:30:00', 'Scheduled', 'Cloud Infrastructure Design'),
(505, '2025-09-30 16:00:00', 'Cancelled', 'Candidate not available');
GO
 