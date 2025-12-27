# 🏡 Wanderlust

Wanderlust is a **full-stack web application inspired by Airbnb**, where users can explore, search, and manage property listings.  
It allows users to create accounts, list properties with images, leave reviews, and securely manage their own listings.

---

## 🚀 Live Demo
🔗 https://wanderlust-cxo1.onrender.com/listings

---

## 🛠️ Tech Stack

### Frontend
- **EJS Templates**
- **HTML5**
- **CSS3**

### Backend
- **Node.js**
- **Express.js**

### Database
- **MongoDB Atlas (Cloud Database)**

### Authentication & Security
- **Passport.js**
- **Express Sessions**
- **Authorization & Protected Routes**

### Other Tools & Services
- **Cloudinary** – Image upload & storage
- **Multer** – File handling
- **MVC Architecture**

---

## ✨ Features

- User authentication (Sign up / Login / Logout)
- Browse and search property listings
- Create, edit, and delete property listings
- Upload and manage listing images using Cloudinary
- Review and rating system for listings
- Authorization: only listing owners can edit or delete their listings
- Secure routes and protected actions
- Clean MVC-based folder structure

---

## 📂 Project Structure (MVC)

```bash
Wanderlust/
│
├── models/        # MongoDB schemas
├── routes/        # Express routes
├── controllers/   # Business logic
├── views/         # EJS templates
├── public/        # CSS, JS, images
├── utils/         # Helper functions
├── app.js         # Main app file
└── package.json

```

## ⚙️ Environment Variables

Create a `.env` file in the root directory and add the following:

```env
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_KEY=your_cloudinary_key
CLOUDINARY_SECRET=your_cloudinary_secret

MONGO_URI=your_mongodb_atlas_connection_string
SESSION_SECRET=your_session_secret
```

## ⚠️ Important Notes

- Do not commit `.env` to GitHub
- Add `.env` to `.gitignore`


## 🧑‍💻 Installation & Setup

1. Clone the repository
```bash
git clone https://github.com/bhartidhotre/Wanderlust.git
```
2. Navigate to the project directory
```bash
cd Wanderlust
```
3. Install dependencies
```bash
npm install
```
4. Start the server
```bash
npm start
```
5. Open the application in browser
```text
http://localhost:8080
```

---

## 🌍 Deployment
- Application can be deployed on platforms like Render / Railway / Cyclic
- MongoDB hosted on MongoDB Atlas
- Images stored securely on Cloudinary

---

## 🧠 What I Learned

- Building a full-stack application using Node.js and Express
- Implementing authentication and authorization with Passport.js
- Handling file uploads with Cloudinary
- Designing RESTful APIs
- Structuring large applications using MVC architecture
- Working with MongoDB Atlas for cloud-based data storage

---


## 👩‍💻 Author
**Bharti Dhotre**  
GitHub: https://github.com/bhartidhotre
