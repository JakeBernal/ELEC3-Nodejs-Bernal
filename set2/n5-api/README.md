# N5 – REST-style API (`students`)

**Name:** Noel Jake Bernal  
**Section:** IV-BSIT A  
**Course:** ELEC 3 – Node.js  

## Endpoints

Base URL: `http://localhost:8000`

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/students` | Returns all student items as JSON (`200 OK`). |
| `GET` | `/api/students/:id` | Returns a single student by ID (`200 OK`), or a `404 Not Found` JSON message if the ID does not exist. |
| `POST` | `/api/students` | Adds a new student from the JSON request body and returns the created item (`201 Created`). |
| `PUT` | `/api/students/:id` | Updates an existing student by ID (`200 OK`), or returns `404 Not Found` if the ID does not exist. |
| `DELETE` | `/api/students/:id` | Removes a student by ID (`200 OK`), or returns `404 Not Found` if the ID does not exist. |

## How to Run

```bash
node index.js
```
