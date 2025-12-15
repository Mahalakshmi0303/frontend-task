import mysql.connector

db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="",
    database="users"
)

cursor = db.cursor(dictionary=True)
