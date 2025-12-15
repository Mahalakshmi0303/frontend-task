from fastapi import FastAPI, HTTPException, Body
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import jwt, datetime

from database import db, cursor
from auth import hash_password, verify_password

SECRET_KEY = "secret123"

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)



class User(BaseModel):
    name: str | None = None
    email: str
    password: str


@app.post("/signup")
def signup(user: User):
    cursor.execute("SELECT * FROM users WHERE Email=%s", (user.email,))
    if cursor.fetchone():
        raise HTTPException(status_code=400, detail="Email already exists")

    hashed_password = hash_password(user.password)

    cursor.execute(
        "INSERT INTO users (Name, Email, Password) VALUES (%s, %s, %s)",
        (user.name, user.email, hashed_password)
    )
    db.commit()

    return {"message": "Signup successful"}


@app.post("/login")
def login(user: User):
    cursor.execute("SELECT * FROM users WHERE Email=%s", (user.email,))
    db_user = cursor.fetchone()

    if not db_user:
        raise HTTPException(status_code=401, detail="Invalid credentials")

    if not verify_password(user.password, db_user["Password"]):
        raise HTTPException(status_code=401, detail="Invalid credentials")

    token = jwt.encode(
        {
            "id": db_user["Id"],
            "exp": datetime.datetime.utcnow() + datetime.timedelta(hours=2)
        },
        SECRET_KEY,
        algorithm="HS256"
    )

    return {
        "token": token,
        "name": db_user["Name"]
    }


@app.post("/tasks")
def add_task(data: dict = Body(...)):
    cursor.execute(
        "INSERT INTO tasks (title) VALUES (%s)",
        (data["title"],)
    )
    db.commit()
    return {"message": "Task added"}


@app.get("/tasks")
def get_tasks():
    cursor.execute("SELECT * FROM tasks")
    return cursor.fetchall()


@app.delete("/tasks/{task_id}")
def delete_task(task_id: int):
    cursor.execute("DELETE FROM tasks WHERE id=%s", (task_id,))
    db.commit()
    return {"message": "Task deleted"}
