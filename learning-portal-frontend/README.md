# Learning Portal

## Project Overview

Learning Portal is a web application that allows students to watch learning videos and create multiple bookmarks for each video. Students can save bookmarks with a custom name and timestamp and continue learning easily.

---

## Technology Stack

### Backend

- Java 17
- Spring Boot
- Spring Data JPA
- MySQL

### Frontend

- React.js
- Vite
- Axios
- Bootstrap

---

## Features

- View learning videos
- Video player
- Create multiple bookmarks for a video
- Bookmark Name
- Timestamp-based bookmarks
- Display all bookmarks
- Persistent storage using MySQL
- Screenshot protection (right-click and common developer shortcuts disabled)

---

## Project Structure

```
Learning_portal
│
├── Portal
│
└── learning-portal-frontend
```

---

## Database

Database Name

```
learning_portal
```

Tables

- videos
- bookmarks

Relationship

One Video → Many Bookmarks

---

## Backend Setup

1. Open the `Portal` project in STS or IntelliJ.
2. Configure MySQL in `application.properties`.
3. Create the database:

```sql
CREATE DATABASE learning_portal;
```

4. Run the Spring Boot application.

Backend URL

```
http://localhost:8282
```

---

## Frontend Setup

Open the frontend folder.

Install dependencies

```bash
npm install
```

Run the application

```bash
npm run dev
```

Frontend URL

```
http://localhost:5173
```

---

## API Endpoints

### Video APIs

- GET `/api/videos`
- GET `/api/videos/{id}`
- POST `/api/videos`
- PUT `/api/videos/{id}`
- DELETE `/api/videos/{id}`

### Bookmark APIs

- POST `/api/bookmarks`
- GET `/api/bookmarks/video/{videoId}`

---

## Screenshot Protection

The application discourages content capture by:

- Disabling right-click
- Blocking F12
- Blocking Ctrl + Shift + I
- Blocking Ctrl + Shift + J
- Blocking Ctrl + U
- Blocking Ctrl + S

**Note:** Complete screenshot prevention is not possible in standard web browsers. This implementation represents the best protection available for browser-based applications.

---

## Screenshots

- Home Page
- Watch Video Page
- Bookmark List
- Database Tables

---

## Author

**Pullagura Anil**

GitHub: https://github.com/panil-spec
