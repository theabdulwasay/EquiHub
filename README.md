# 🐎 Sarpanah — Horse Buying, Selling & Community Marketplace

<p align="center">

![React](https://img.shields.io/badge/Frontend-React%20(Vite)-61DAFB?style=for-the-badge&logo=react)
![Django](https://img.shields.io/badge/Backend-Django-092E20?style=for-the-badge&logo=django)
![DRF](https://img.shields.io/badge/API-Django%20REST%20Framework-red?style=for-the-badge)
![SQLite](https://img.shields.io/badge/Database-SQLite-003B57?style=for-the-badge&logo=sqlite)
![JWT](https://img.shields.io/badge/Auth-JWT-orange?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

</p>

---

## 📖 Overview

**Sarpanah** is a modern full-stack horse marketplace designed for buyers, sellers, breeders, and horse enthusiasts.

The platform enables users to:

- 🐎 Buy and sell horses
- 🏇 Browse horses by breed
- ❤️ Save favorite listings
- 💬 Contact sellers
- 🌍 Search by location
- 📚 Participate in community discussions
- 🏆 Share knowledge about Tent Pegging, breeding, training, health, and horse care

Built using **React (Vite)** for the frontend and **Django REST Framework** for the backend with secure **JWT Authentication**.

---

# ✨ Features

## 🛒 Marketplace

- Horse Listings
- Advanced Search & Filters
- Breed Categories
- Price Filtering
- Seller Profiles
- Horse Gallery
- Favorite Listings
- Horse Details Page
- Seller Inquiry System

---

## 👤 Authentication

- JWT Login
- User Registration
- Seller Registration
- Protected Routes
- Auto Token Refresh
- User Profile

---

## 💬 Community Forum

Discuss everything related to horses.

Categories include:

- 🏇 Tent Pegging
- ❤️ Health & Care
- 🎯 Training
- 🧬 Breeding
- 💡 General Discussion

Users can:

- Create Topics
- Reply to Topics
- Browse Categories
- Read Discussions

---

## 🔍 Horse Filters

Search horses by:

- Breed
- Gender
- Purpose
- Location
- Minimum Price
- Maximum Price

---

# 🛠 Tech Stack

## Frontend

- React
- Vite
- React Router
- Axios
- Context API
- CSS

---

## Backend

- Django
- Django REST Framework
- SQLite
- JWT Authentication
- Django ORM

---

## Authentication

- Simple JWT
- Access Tokens
- Refresh Tokens
- Auto Login
- Protected APIs

---

# 📂 Project Structure

```text
horse_platform/

├── backend/
│   ├── accounts/
│   ├── horses/
│   ├── forum/
│   ├── horseproject/
│   ├── media/
│   ├── requirements.txt
│   └── manage.py
│
└── frontend/
    ├── src/
    │   ├── api/
    │   ├── components/
    │   ├── context/
    │   ├── pages/
    │   ├── assets/
    │   └── App.jsx
    │
    ├── package.json
    └── vite.config.js
```

---

# 🚀 Backend Installation

```bash
cd backend
```

Create virtual environment

```bash
python -m venv venv
```

Activate

### Windows

```bash
venv\Scripts\activate
```

### Linux / macOS

```bash
source venv/bin/activate
```

Install dependencies

```bash
pip install -r requirements.txt
```

Run migrations

```bash
python manage.py migrate
```

Load starter data

```bash
python manage.py seed_data
```

(Optional)

Create admin account

```bash
python manage.py createsuperuser
```

Start server

```bash
python manage.py runserver
```

Backend URL

```
http://127.0.0.1:8000
```

Admin Panel

```
http://127.0.0.1:8000/admin/
```

---

# 💻 Frontend Installation

```bash
cd frontend
```

Install packages

```bash
npm install
```

Run development server

```bash
npm run dev
```

Frontend URL

```
http://localhost:5173
```

---

# 🔗 API Endpoints

## Authentication

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/auth/register/` | Register User |
| POST | `/api/auth/login/` | Login |
| POST | `/api/auth/login/refresh/` | Refresh Token |
| GET | `/api/auth/me/` | Current User |
| PATCH | `/api/auth/me/` | Update Profile |

---

## Horse Marketplace

| Method | Endpoint |
|---------|----------|
| GET | `/api/breeds/` |
| GET | `/api/horses/` |
| POST | `/api/horses/` |
| GET | `/api/horses/{id}/` |
| PATCH | `/api/horses/{id}/` |
| DELETE | `/api/horses/{id}/` |
| GET | `/api/horses/mine/` |
| POST | `/api/horses/{id}/toggle_favorite/` |
| POST | `/api/inquiries/` |

---

## Community Forum

| Method | Endpoint |
|---------|----------|
| GET | `/api/forum/categories/` |
| GET | `/api/forum/topics/` |
| POST | `/api/forum/topics/` |
| GET | `/api/forum/comments/` |
| POST | `/api/forum/comments/` |

---

# 🌱 Seed Data

The project comes with preloaded horse breeds including:

- Arabian
- Marwari
- Kathiawari
- Baluchi
- Thoroughbred
- Friesian
- Andalusian
- Akhal-Teke
- Quarter Horse
- Mustang
- Clydesdale
- Shire
- Appaloosa
- Morgan
- Paint Horse

Additional breeds can be added in:

```
backend/horses/management/commands/seed_data.py
```

---

# 📱 User Workflow

### 👤 Register

Create a buyer or seller account.

↓

### 🐎 Sell

Publish a horse listing with:

- Breed
- Gender
- Age
- Price
- Pedigree
- Photos
- Location

↓

### 🔎 Browse

Search horses using advanced filters.

↓

### ❤️ Save Favorites

Bookmark horses for later viewing.

↓

### 💬 Contact Seller

Send inquiries directly through the platform.

↓

### 🏇 Join Community

Discuss:

- Training
- Horse Care
- Tent Pegging
- Breeding
- General Topics

---

# 🔒 Production Checklist

Before deploying:

- Change `SECRET_KEY`
- Set `DEBUG = False`
- Configure `ALLOWED_HOSTS`
- Use PostgreSQL instead of SQLite
- Configure CORS properly
- Store media on AWS S3 or Cloudinary
- Enable HTTPS
- Add Email Verification
- Configure Rate Limiting
- Secure JWT settings
- Use environment variables

---

# 📸 Screenshots

<img width="1602" height="876" alt="image" src="https://github.com/user-attachments/assets/40caf780-4177-4e70-9e42-30806617ddda" />
<img width="685" height="871" alt="image" src="https://github.com/user-attachments/assets/2edf0d76-0169-4924-8a38-9504602e7dcf" />
<img width="1288" height="874" alt="image" src="https://github.com/user-attachments/assets/865df3a8-91ca-42c0-8972-68d92b998694" />
<img width="1896" height="875" alt="image" src="https://github.com/user-attachments/assets/044661a2-b35c-487a-bb72-7c96fd87bfb4" />
<img width="1895" height="878" alt="image" src="https://github.com/user-attachments/assets/05c65aa1-4a47-4eb7-a78d-2f0b7f193245" />





---

# 🌟 Future Improvements

- Live Chat
- Online Payments
- Horse Auctions
- AI Horse Price Prediction
- AI Horse Health Assistant
- Notifications
- Google Maps Integration
- Email Notifications
- Mobile App
- Admin Analytics Dashboard
- Recommendation System
- Horse Verification Badge

---

# 👨‍💻 Author

**Abdul Wasay**

BS Computer Science

Data Science Specialization

---

# ⭐ Support

If you like this project,

⭐ Star the repository

🍴 Fork it

🐛 Open an Issue

🚀 Submit a Pull Request

---

<p align="center">

**🐎 Sarpanah — Connecting Horse Lovers, Buyers & Sellers Across the Community.**

Made with ❤️ using React + Django REST Framework.

</p>
