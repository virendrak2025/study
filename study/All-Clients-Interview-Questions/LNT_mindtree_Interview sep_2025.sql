Customer -> id(primary), name, email, city
Orders ->order_id(primary), customerid(foreign_key(customer), date, amount, status(success/cancel)
OrderItem -> itemid(primary), orderid(foreignkey(order)), product_name, quantity, price_per_unit
 
----> we need to find out the average, order value
cityname and average order value(amount)
pune -> average amount(1000), 10000, 5000, 
customer -> city 
orderItem -> price 50 * 100 -> 5000, 


select c.city,	avg(select oi.quantity * oi.price_per_unit from orderitem oii oid join oii on oi.id = oii.orderid) from customer c 
	join orders o on c.id = o.customer_id
	join orderitem oi on o.id = oi.orderid
	where o.status = "success" 
	group by c.city
	
	========================
select c.city from customer c join orders o on c.id = o.customerid
where order_id IN (select avg(oi.quanity*oi.price_per_unit) from order_item );
group by c.city;



