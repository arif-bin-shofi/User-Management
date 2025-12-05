# User Management API (Express + ES Modules)

This is a simple User Management REST API built with Node.js, Express, Multer, and In-Memory Data Storage.  
The API supports CRUD operations, authentication simulation, admin role management, blocking users, searching, filtering, profile picture upload, and more.

---

## Installation

git clone https://github.com/arif-bin-shofi/User-Management.git
cd User-Management
npm install

## Start Server

npm run dev


Server will start at:

http://localhost:5000

## API Base URL
http://localhost:5000/api/user

# API Endpoints (Postman Ready)

## Create User  
**POST** `/create-user`

**Body (JSON):**
```json
{
  "name": "Arif",
  "email": "arif@test.com",
  "password": "123456"
}
```

---

## Read Users  
**GET** `/read-user`

---

## Get All Users  
**GET** `/all-users`

---

## Get User By ID  
**GET** `/user/:id`

Example: `/user/1`

---

## Update User  
**PUT** `/update-user`

**Body:**
```json
{
  "id": 1,
  "name": "Arif Updated",
  "email": "new@test.com"
}
```

---

## Delete User  
**DELETE** `/delete-user`

**Body:**
```json
{
  "id": 1
}
```

---

## Login  
**POST** `/login`

**Body:**
```json
{
  "email": "arif@test.com",
  "password": "123456"
}
```

---

## Logout  
**POST** `/logout`

---

## Change Password  
**PUT** `/change-password`

**Body:**
```json
{
  "userId": 1,
  "oldPassword": "123456",
  "newPassword": "999999"
}
```

---

## Update Profile  
**PUT** `/update-profile`

**Body:**
```json
{
  "userId": 1,
  "name": "New Name",
  "email": "updated@test.com"
}
```

---

## Make Admin  
**PUT** `/make-admin/:id`

Example: `/make-admin/1`

---

## Remove Admin  
**PUT** `/remove-admin/:id`

Example: `/remove-admin/1`

---

## Search Users  
**GET** `/search?name=arif`

---

## Filter Users  
**GET** `/filter?role=admin`

---

## Block User  
**PATCH** `/block-user/:id`

---

## Unblock User  
**PATCH** `/unblock-user/:id`

---

## Verify Email  
**POST** `/verify-email`

---

## Resend Verification Email  
**POST** `/resend-verification`

---

# Upload Profile Picture (Multer)

**POST** `/upload-profile-picture`

### Body → form-data  
| Key      | Value        | Type |
|----------|--------------|------|
| profile  | Select file  | File |

---

## Delete Account  
**DELETE** `/delete-account`

**Body:**
```json
{
  "userId": 1
}
```

---

## Project Structure

```
User-Management/
│── controllers/
│   └── userController.js
│── routes/
│   └── userRoutes.js
│── middleware/
│   └── upload.js
│── uploads/
│── server.js
│── package.json
│── README.md
```

---

## Note

- Data is stored in an in-memory array, so it resets on server restart.
- Uploaded profile pictures are stored inside `/uploads` folder.

---

## Done!

You can now test all endpoints using Postman.
