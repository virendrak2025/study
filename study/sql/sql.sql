Q1. what is with clause?
WITH regional_sales AS (
    SELECT region, SUM(amount) AS total_sales
    FROM orders
    GROUP BY region
)
SELECT region
FROM regional_sales
WHERE total_sales > 10000;
-> The WITH clause defines a temporary table (regional_sales).
-> The main query uses this temporary table for filtering.

Common table expression, its basicallu se for 
I. breaks complex queries into logical building blocks. 
II. makes query easier to understand. 
III. eliminte the need to repeat subqueries multiple times.
IV. help modularize code more learly 
More Example
WITH RECURSIVE subordinates AS (
    -- Anchor member: start with Alice
    SELECT id, name, manager_id
    FROM employees
    WHERE id = 1

    UNION ALL

    -- Recursive member: find employees who report to the previous level
    SELECT e.id, e.name, e.manager_id
    FROM employees e
    INNER JOIN subordinates s ON e.manager_id = s.id
)
SELECT * FROM subordinates;

*******************************************
Q2. What are the  window functions in SQL
Ans. window functions perform calculations across set of tables row that are related to the current row. 
common Window function, DENSE_RANK(), sum(),avg(), count(), row_number()
example -> select column1, ROW_NUMBER over(partition by column2 order by column column3) As row_num from table;

SELECT 
    employee,
    department,
    amount,
    RANK() OVER (PARTITION BY department ORDER BY amount DESC) AS dept_rank
FROM sales;
Result:

employee	department	amount	dept_rank
Bob			HR			2000	1
Eve			HR			1500	2
Alice		HR			1000	3
Dave		IT			3000	1
Carol		IT			2500	2


