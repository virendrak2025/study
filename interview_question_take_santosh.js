Interview question:

Java basics/core Java
Explain the difference between Checked and Unchecked exceptions.
What is the purpose of the final keyword in Java?
What is the difference between an abstract class and an interface?
How does Java handle memory management? What is the role of the Garbage Collector?
Could you explain the concept of Overloading and Overriding?
What is the difference between == and .equals() in Java?
Can you explain how a HashMap internally works in Java?
Spring Boot
What are the advantages of using Spring Boot for application development?
What are Spring Boot starters? Can you give a few examples?
How does Spring Boot handle database connectivity? What is Spring Data JPA?
Can you explain how @Autowired works?
What are the main features of Spring Security?

JPA/Hibernate
What is the Java Persistence API (JPA) and what problem does it solve?
How does @Entity annotation work in JPA? Give an example.
Can you explain the difference between @OneToOne, @OneToMany, @ManyToOne, and @ManyToMany annotations?
How does the Hibernate cache work? What's the difference between first level and second level cache?
REST
What are the principles of a RESTful API?
Could you explain to me the semantics of the HTTP methods (GET, POST, PUT, DELETE)?
What is HATEOAS? And why would we use it in our REST APIs?
What are the status codes in HTTP? Which one would we use in which situation?

Microservices
What is a microservices architecture and how does it compare to a monolithic architecture?
How do you handle data consistency across different services in a microservices architecture?
When would you use asynchronous communication between services and why?
How do you implement authentication and authorization across multiple services?
What challenges could arise during Microservices Deployment?
Problem Solving and Code writing
Can you describe a time when you had to troubleshoot a complex bug in your application? What process did you use to identify and resolve it?
Write a Java program to reverse a string, without using an existing library method.
Write a Java program to find all subsets of a given set of integers.
Describe a complex system you designed and implemented. What challenges did you face and how did you overcome them?
Write a RESTful endpoint in Spring Boot that returns a list of users sorted by their last login time.
Architectural
How do you decide between a microservices architecture and a monolithic architecture?
What are some strategies for ensuring graceful failover in case of an API failure?
What best practices do you follow when designing the security for a new application?
Describe a time when you had to make a trade-off between non-functional requirements (scalability, performance, etc.) and how you made that decision.
 
————————
Java 8 questions
 
Given an array of integers, return the indices of the two numbers that add up to a given target.
 
Example 1
Input: nums = [5, 2, 3], target = 8 Output: [0, 2]
Example 2
Input: nums = [3, 2, 4], target = 6 Output: [1, 2]
 
—————————
 
Given array element , shift all zeroes to left side.
Ex- input -> 1,0,1,0,1,0,1,0,0,1
 
Output   -> 0,0,0,0,0,1,1,1,1,1

Using Stream API: Given a list of integers, write a method that returns a list of all even numbers, sorted in descending order.
java
 
 
public List<Integer> getSortedEvens(List<Integer> numbers) {
    return numbers.stream()
            .filter(i -> i % 2 == 0)
            .sorted(Comparator.reverseOrder())
            .collect(Collectors.toList());
}
 
Rest question answer

@RestController
@RequestMapping("/api/users")
public class UserController {
 
    @Autowired
    private UserRepository userRepository;
 
    @GetMapping
    public List<User> getUsers() {
        return userRepository.findAll(Sort.by(Sort.Direction.DESC, "lastLogin"));
    }
}
 
Java basics/core Java
Checked exceptions are those that are checked at compile-time. If a method can throw a checked exception, it needs to handle it with a try-catch block or declare the exception with a throws keyword. Unchecked exceptions occur at runtime and do not need to be declared.
The final keyword has 3 purposes. When used with a class, that class cannot be subclassed. When used with a method, that method cannot be overridden in a subclass. When used with a variable, that variable becomes a constant, and can't be modified.
Abstract classes are classes that cannot be instantiated and can have concrete methods. Interfaces are contracts that can be implemented by any class and from Java 8 can have default methods and static methods.
Java handles memory management through a system called the Garbage Collector which automatically recycles memory that is no longer in use.
Overloading occurs when two or more methods in the same class have the same name but different parameters. Overriding happens when a subclass has a method with the same name, return type, and parameters as a method in its superclass.
== compares the objects' locations in memory, whereas .equals() can be overridden in your class to compare the contents of objects.
HashMap stores key-value pairs. It uses the hashCode method of the keys to decide where to put the value in the backing array. When retrieving it uses the hashCode again to find the value.
Spring Boot
Spring Boot allows developers to build stand-alone, production-grade applications with minimum configuration.
Spring Boot starters are a set of convenient dependency descriptors which simplify your build configuration.
Spring Data JPA simplifies database connectivity and operations in a Spring Boot application. It provides CRUD operations out of the box.
@Autowired annotation is used for automatic dependency injection.
Spring Security provides comprehensive security services for Java applications. It is widely used to secure standalone applications, Basic and Digest authentication, form-based logins, and many more.
JPA/Hibernate
JPA is a specification for object-relational mapping in Java. It allows us to map our domain objects to the relational database tables.
@Entity is used to declare a class as an entity. It represents a table in the database.
These annotations represent different types of relationships between tables in databases: @OneToOne, @OneToMany, @ManyToOne, and @ManyToMany.
Hibernate provides a first level cache (session) and a second level cache (optional, need external library). The first level cache is enabled by default and cannot be disabled, while the second one can be disabled.
REST
REST (Representational State Transfer) is a web standards-based architecture which uses HTTP Protocol. It is stateless and has methods like GET, POST, PUT, DELETE, etc.
Each HTTP method has semantics to adhere to CRUD operations. GET retrieves data, POST sends data, PUT updates data, and DELETE removes data.
HATEOAS (Hypermedia As The Engine Of Application State) is a REST architectural principle. It simplifies client/server interactions by allowing a client to navigate server responses.
HTTP status codes allow a server to tell the client the outcome of its request. 200-OK, 201-Created, 400-Bad Request, 404-Not Found, 500-Internal Server Error are some examples.
Microservices
Microservices architecture is a style of structuring large systems as collections of standalone, independently deployable services, each running as a separate process and communicating with lightweight mechanisms like HTTP APIs.
To achieve data consistency in a microservices architecture, patterns such as Saga Pattern can be used. It is a sequence of local transactions where each service in the transaction updates its own database and publishes an event to trigger the next local transaction.
Asynchronous communication is used to ensure that the services can operate and evolve independently, it is particularly useful when you want to call another service but is not dependent on the response, e.g sending email notifications.
Security can be implemented using authentication and authorization protocols like OAuth, OpenID Connect, JWT tokens, etc.
Some challenges while deploying microservices include service discovery, Distributed logging, network latency, data integrity, handling failures, etc.
Problem Solving and Code writing 1-4. These are often context-specific and are best answered by the candidate using their own experience.
Here's a simple example:
java
 
 
// in UserController.java file
@Autowired
UserService userService;
 
@GetMapping("/users")
public List<User> listUsersSortedByLastLogin() {
    return userService.getUsersSortedByLastLogin();
}
Architectural 1-4. These are also often context-specific and are best answered by the candidate using their own experience.
Remember, for some of these questions there are different correct answers, because they can sometimes be contextual or subjective.
Full responsib