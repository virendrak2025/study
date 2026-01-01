ETL
extract transform and load

two type of validation 
1.. syntax validation
2. data validation

comparing source and target

Extract, transform and load

BTQ to RSQL
==================== btq EXAMPLE
 SELECT * FROM  
   Employee 
   Sample 1; 
   .IF ACTIVITYCOUNT <> 0 THEN .GOTO InsertEmployee;  

   DROP TABLE employee_bkup;
  
   .IF ERRORCODE <> 0 THEN .EXIT ERRORCODE; 
 
   .LABEL InsertEmployee 
   INSERT INTO employee_bkup 
   SELECT a.EmployeeNo, 
      a.FirstName, 
      a.LastName, 
      a.DepartmentNo, 
      b.NetPay 
   FROM  
   Employee a INNER JOIN Salary b 
   ON (a.EmployeeNo = b.EmployeeNo);  
==========================
GOTO 
like ACTIVITYCOUNT , number of record selected/impacted by previous query.

