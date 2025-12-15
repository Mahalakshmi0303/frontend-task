# Full Stack Authentication App (React + FastAPI)

## 📌 Project Description
This is a simple full-stack web application built as part of an internship assignment.
The project includes user authentication pages (Login & Signup) and a Dashboard.

Frontend is developed using React, and backend is developed using Python FastAPI.
The backend is intended to connect with MySQL database.

---

## 🛠️ Technologies Used

### Frontend
- React JS
- JavaScript
- HTML & CSS
- Bootstrap

### Backend
- Python
- FastAPI
- MySQL (planned)

---

## 📂 Project Structure

mydemo-maha/ │ ├── src/ │   ├── backend/ │   │   ├── main.py │   │   ├── auth.py │   │   ├── database.py │   │   └── requirements.txt │   │ │   ├── login/ │   ├── signup/ │   ├── dashboard/ │   ├── services/ │   │ │   ├── App.js │   └── index.js │ ├── package.json └── README.md

---

## ✨ Features Implemented
- Signup page UI
- Login page UI
- Dashboard page UI
- Frontend routing between pages
- Backend setup using FastAPI
- API structure for authentication



## 🚀 How to Run the Project

### Frontend
```bash
npm install
npm start

Frontend runs on:

http://localhost:3000

Backend

cd src/backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload

Backend runs on:

http://127.0.0.1:8000




📝 Notes

Backend CRUD operations are under development.

This project is created for learning and internship evaluation purposes.





👩‍💻 Author

Arul MahaLakshmi M