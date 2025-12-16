# Expense Tracker Application

A full-stack web application to track and manage personal expenses.

## Features
- User Registration & Login
- Add Expenses
- View All Expenses
- Update Expenses
- MySQL Database Integration

## Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript 

### Backend
- Java 17
- Spring Boot 4.0.0
- Spring Data JPA
- MySQL 8.0
- Maven


## Setup Instructions

### Prerequisites
- Java 17 or higher
- MySQL 8.0 or higher
- Maven
- Git

### Database Setup
1. Install MySQL
2. Create a database:
```sql
CREATE DATABASE expenseTrack;
```

### Backend Setup
1. Navigate to backend folder:
```bash
cd backend
```

2. Create `application.properties` file in `src/main/resources/`:
```properties
server.port=8080
spring.datasource.url=jdbc:mysql://localhost:3306/expenseTrack
spring.datasource.name=expenseTrack
spring.datasource.username=root
spring.datasource.password=Enter_Ur_MYSQL_PASSWORD
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
```

3. Run the application:
```bash
mvn spring-boot:run
```

Backend will start on `http://localhost:8080`

### Frontend Setup
1. Navigate to frontend folder
2. Open `login.html` in your browser
3. Make sure backend is running before using the application

## Usage
1. Register a new account
2. Login with your credentials
3. Add expenses using the dashboard
4. View and update your expenses

## API Endpoints

### User Endpoints
- `POST /register` - Register new user
- `POST /login` - Login user

### Expense Endpoints
- `POST /expense/add` - Add new expense
- `GET /expense/all` - Get all expenses
- `GET /expense/get/{id}` - Get single expense
- `PUT /expense/update` - Update expense

## Build by
Shaikh Bilal

## License
This project is open source.
