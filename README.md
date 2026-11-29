# ELEC 3 – Node.js
### Self-Paced Learning Assignment

**Name:** Noel Jake Bernal  
**Section:** IV-BSIT A  
**Course:** ELEC 3 – Node.js  
**Instructor:** Carl Gustaf Patrik B. Ferrer  

---

## 📌 About This Repository

This repository contains my laboratory outputs for the ELEC 3 – Node.js Self-Paced Learning Assignment. The activities demonstrate understanding of Node.js concepts, including npm and `package.json`, CommonJS modules, built-in utility modules (`fs`, `path`), HTTP servers, REST-style APIs, middleware, and API testing.

---

## 📋 Activities Summary

### SET 1 – Node.js Fundamentals (Deadline: Nov 29, 2026, 11:59 PM)

| Activity | Description | Main File(s) | Folder |
|---|---|---|---|
| **N1** | Project Setup & Package Management – `npm init`, dependencies, and `package.json` | `index.js`, `package.json`, `N1_answers` | [📂 N1](set1/n1-setup/) |
| **N2** | Modular Calculator – Custom CommonJS modules (`operations.js`, `formatter.js`) & `process.argv` | `index.js`, `operations.js`, `formatter.js` | [📂 N2](set1/n2-calculator/) |
| **N3** | File Manager – CRUD text file operations using `fs` and `path` | `index.js`, `files/` | [📂 N3](set1/n3-file-manager/) |

### SET 2 – HTTP Servers & REST APIs (Deadline: Dec 6, 2026, 11:59 PM)

| Activity | Description | Main File(s) | Folder |
|---|---|---|---|
| **N4** | Basic HTTP Server – Built-in `http` server with routing and 404 handling | `index.js` / `server.js` | [📂 N4](set2/n4-server/) |
| **N5** | REST-style API – CRUD JSON endpoints (`GET`, `POST`, `PUT`, `DELETE`) | `index.js` / `server.js`, `README.md` | [📂 N5](set2/n5-api/) |
| **N6** | Middleware & API Testing – Logger & JSON middleware, Postman/Thunder Client testing | `index.js` / `server.js`, `N6_answers` | [📂 N6](set2/n6-middleware/) |

---

## 🚀 How to Run & Sample Outputs

### Set 1 Activities

#### N1: Project Setup and Package Management
* **Directory:** `set1/n1-setup/`
* **Files:** `package.json`, `index.js`, `N1_answers`
* **Run command:**
  ```bash
  cd set1/n1-setup
  npm install
  npm start
  ```
* **Sample Output:**
  ![N1 Output](set1/n1-setup/screenshots/n1_output.png)

---

#### N2: Modular Calculator
* **Directory:** `set1/n2-calculator/`
* **Files:** `index.js`, `operations.js`, `formatter.js`
* **Run command:**
  ```bash
  cd set1/n2-calculator
  node index.js add 12 8
  ```
* **Sample Output:**
  ![N2 Output](set1/n2-calculator/screenshots/n2_output.png)

---

#### N3: File Manager with `fs` and `path`
* **Directory:** `set1/n3-file-manager/`
* **Files:** `index.js`, `files/`
* **Run command:**
  ```bash
  cd set1/n3-file-manager
  node index.js create notes.txt "Hello"
  node index.js read notes.txt
  node index.js update notes.txt " World"
  node index.js list
  node index.js delete notes.txt
  ```
* **Sample Output:**
  ![N3 Output](set1/n3-file-manager/screenshots/n3_output.png)

---

### Set 2 Activities

#### N4: Basic HTTP Server
* **Directory:** `set2/n4-server/`
* **File:** `index.js`
* **Run command:**
  ```bash
  cd set2/n4-server
  node index.js
  ```
* **Sample Output:**
  ![N4 Output](set2/n4-server/screenshots/n4_output.png)

---

#### N5: REST-style API
* **Directory:** `set2/n5-api/`
* **Files:** `index.js`, `README.md`
* **Run command:**
  ```bash
  cd set2/n5-api
  node index.js
  ```
* **Sample Output:**
  ![N5 Output](set2/n5-api/screenshots/n5_output.png)

---

#### N6: Middleware and API Testing
* **Directory:** `set2/n6-middleware/`
* **Files:** `index.js`, `N6_answers`
* **Run command:**
  ```bash
  cd set2/n6-middleware
  node index.js
  ```
* **Sample Output:**
  ![N6 Output](set2/n6-middleware/screenshots/n6_output.png)
