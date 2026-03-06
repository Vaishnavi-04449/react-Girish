# Python Flask To-Do App

This is a simple to-do list web application built using Flask. Tasks are stored in memory for demonstration purposes.

## Setup

1. Create a virtual environment and activate it:

   ```bash
   python -m venv venv
   # Windows
   venv\Scripts\activate
   # macOS/Linux
   source venv/bin/activate
   ```

2. Install dependencies:

   ```bash
   pip install -r requirements.txt
   ```

3. Run the application:

   ```bash
   python app.py
   ```

4. Open your browser at `http://127.0.0.1:5000`.

## Features

- Add new tasks
- Delete existing tasks

## Notes

This implementation uses an in-memory list so data is lost each time the server restarts. For persistence, integrate a database or file storage.
