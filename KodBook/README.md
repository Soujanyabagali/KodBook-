# KodBook - Social Media Web Application

A responsive social media application built with HTML, CSS, JavaScript for the frontend and Spring Boot with MySQL for the backend.

## Features

- User registration and authentication
- User profiles
- Posting content
- Liking posts
- Responsive design

## Tech Stack

- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Spring Boot, Spring Security, Spring Data JPA
- **Database:** MySQL
- **Build Tool:** Maven

## Project Structure

```
KodBook/
├── frontend/
│   ├── index.html
│   ├── styles.css
│   └── script.js
├── backend/
│   ├── pom.xml
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/example/kodbook/
│   │   │   │   ├── KodbookApplication.java
│   │   │   │   ├── config/
│   │   │   │   │   └── SecurityConfig.java
│   │   │   │   ├── controller/
│   │   │   │   │   ├── AuthController.java
│   │   │   │   │   └── PostController.java
│   │   │   │   ├── model/
│   │   │   │   │   ├── User.java
│   │   │   │   │   └── Post.java
│   │   │   │   ├── repository/
│   │   │   │   │   ├── UserRepository.java
│   │   │   │   │   └── PostRepository.java
│   │   │   │   ├── service/
│   │   │   │   │   ├── UserService.java
│   │   │   │   │   └── PostService.java
│   │   │   │   └── resources/
│   │   │   │       └── application.properties
│   │   └── test/
└── README.md
```

## Setup Instructions

### Prerequisites

- Java 11 or higher
- Maven
- MySQL
- Node.js (for serving frontend if needed)

### Backend Setup

1. Navigate to the backend directory:
   ```
   cd KodBook/backend
   ```

2. Update the database configuration in `src/main/resources/application.properties`:
   ```
   spring.datasource.username=your_mysql_username
   spring.datasource.password=your_mysql_password
   ```

3. Run the Spring Boot application:
   ```
   mvn spring-boot:run
   ```

The backend will start on `http://localhost:8080`.

### Frontend Setup

1. Navigate to the frontend directory:
   ```
   cd KodBook/frontend
   ```

2. Serve the frontend using a simple HTTP server. For example, using Python:
   ```
   python -m http.server 3000
   ```

The frontend will be available at `http://localhost:3000`.

### Database Setup

Make sure MySQL is running and create a database named `kodbook` or update the URL in `application.properties` to match your setup.

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

### Posts
- `GET /api/posts` - Get all posts
- `POST /api/posts` - Create a new post
- `POST /api/posts/{id}/like` - Like a post

## Usage

1. Open the frontend in your browser.
2. Register a new account or login with existing credentials.
3. Create posts and interact with other posts by liking them.
4. View your profile information.

## Contributing

Feel free to fork this project and submit pull requests with improvements or bug fixes.

## License

This project is open source and available under the [MIT License](LICENSE).
