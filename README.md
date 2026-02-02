
# Playto Community Feed – Engineering Challenge

A community discussion platform built as part of the Playto Developer Intern engineering challenge.

The application allows users to create posts, engage in threaded discussions, like content, and view an activity leaderboard.

---

## 🚀 Live Demo

Frontend: https://playto-challenge.vercel.app  
Backend API: https://playto-challenge-gmbt.onrender.com

---

## 🛠 Tech Stack

### Frontend
- React (Vite)
- Tailwind CSS
- Context API for state management
- Fetch API for backend communication

### Backend
- Django
- Django REST Framework
- SQLite database
- Gunicorn for deployment

### Deployment
- Frontend hosted on **Vercel**
- Backend hosted on **Render**

---

## ✨ Features

### Core Features
- Create posts
- Like posts
- Threaded comments
- Reply to comments
- Auto-refresh feed after actions
- Leaderboard based on likes
- REST API powered backend

### UI/UX Enhancements
- Loading states
- Disabled actions for empty inputs
- Clean feed layout
- Nested comment display

---

## 📂 Project Structure



playto-challenge/
│
├── backend/ # Django backend
│
├── frontend/ # React frontend
│
└── README.md


---

## ⚙️ Local Setup

### Backend Setup

```bash
cd backend
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver


Backend runs on:

http://127.0.0.1:8000

Frontend Setup
cd frontend
npm install
npm run dev


Frontend runs on:

http://localhost:5173

📌 API Endpoints
Method	Endpoint	Description
GET	/api/posts/	Fetch all posts
POST	/api/posts/	Create post
PATCH	/api/posts/{id}/	Like post
POST	/api/comments/	Add comment
📈 Possible Improvements

Authentication system

Infinite scroll

Notifications

Post editing/deletion

Pagination

Real-time updates

Production database

👤 Author

Built by Amrita Nirbheek as part of Playto hiring challenge.

