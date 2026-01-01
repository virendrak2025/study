SELECT customer_id, COUNT(order_id) AS total_orders,
 SUM(order_amount) AS total_spent
FROM customers
JOIN orders
ON customers.id = orders.customer_id
WHERE order_date >= '2023-01-01'
GROUP BY customer_id
HAVING total_spent >= 1000
ORDER BY total_spent DESC
LIMIT 10;

optimization query , minimize resource.

execution plan provide information like  estimation the cost
case:
	index type btree and bitmap index // impact performance data distribution and query type
	

	Sargeable Query optimize the performance
Write Sargable Queries:
- Avoid using functions or calculation on indexed colum in Where clause
- Use direct comparision when possible, instead of wrapping in the column in a function
- If we need to use a function on a column, consider creating a computed column o a function-
based index, if the database system supports it

*****************************************	
Bad: select ... where year(mydate) = 2008
Fixed select ... where mydate >= '01-01-2008' and mydate <'01-01-2009'

Bad: Select ... where substring(dealerName,4) = 'Ford'
Fixed select ... where DealerName like 'Ford%'

Bad: Select ... where DateDiff(mm,orderdate,getDate()) >= 30 
Fixed: Select ... Where order Date < DateAdd(mm,-30,GetDate())
*****************************************
	

