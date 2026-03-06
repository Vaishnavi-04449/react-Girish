from flask import Flask, render_template, request, redirect, url_for

app = Flask(__name__)

tasks = []

def add_task(description: str):
    tasks.append({'id': len(tasks) + 1, 'description': description})

@app.route('/', methods=('GET', 'POST'))
def index():
    if request.method == 'POST':
        desc = request.form.get('description', '').strip()
        if desc:
            add_task(desc)
        return redirect(url_for('index'))
    return render_template('index.html', tasks=tasks)

if __name__ == '__main__':
    app.run(debug=True)
