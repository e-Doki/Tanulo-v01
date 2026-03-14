from flask import Flask, render_template, request, jsonify
import firebase_admin
from firebase_admin import credentials, firestore
import os
from datetime import datetime

app = Flask(__name__)

def init_firebase():
    try:
        firebase_admin.get_app()
    except ValueError:
        cred_path = os.path.join(os.path.dirname(__file__), 'config', 'firebase-credentials.json')
        if os.path.exists(cred_path):
            cred = credentials.Certificate(cred_path)
            firebase_admin.initialize_app(cred)
            print("Firebase sikeresen inicializalva!")
        else:
            print("Firebase credentials fajl nem talalhato!")
            print(f"Keresett utvonal: {cred_path}")
            return None
    return firestore.client()

db = init_firebase()

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/todos', methods=['GET'])
def get_todos():
    if not db:
        return jsonify({'error': 'Firebase nincs konfigurálva'}), 500
    try:
        todos_ref = db.collection('todos')
        todos = []
        for doc in todos_ref.stream():
            todo = doc.to_dict()
            todo['id'] = doc.id
            todos.append(todo)
        todos.sort(key=lambda x: x.get('created_at', ''), reverse=True)
        return jsonify(todos)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/todos', methods=['POST'])
def create_todo():
    if not db:
        return jsonify({'error': 'Firebase nincs konfigurálva'}), 500
    try:
        data = request.get_json()
        todo = {
            'title': data.get('title', ''),
            'completed': False,
            'created_at': datetime.now().isoformat(),
            'updated_at': datetime.now().isoformat()
        }
        doc_ref = db.collection('todos').add(todo)
        todo['id'] = doc_ref[1].id
        return jsonify(todo), 201
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/todos/<todo_id>', methods=['PUT'])
def update_todo(todo_id):
    if not db:
        return jsonify({'error': 'Firebase nincs konfigurálva'}), 500
    try:
        data = request.get_json()
        update_data = {'updated_at': datetime.now().isoformat()}
        if 'title' in data:
            update_data['title'] = data['title']
        if 'completed' in data:
            update_data['completed'] = data['completed']
        db.collection('todos').document(todo_id).update(update_data)
        return jsonify({'message': 'TODO frissítve', 'id': todo_id})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/todos/<todo_id>', methods=['DELETE'])
def delete_todo(todo_id):
    if not db:
        return jsonify({'error': 'Firebase nincs konfigurálva'}), 500
    try:
        db.collection('todos').document(todo_id).delete()
        return jsonify({'message': 'TODO törölve', 'id': todo_id})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/health')
def health():
    return jsonify({'status': 'healthy', 'firebase_configured': db is not None})

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 8080))
    app.run(host='0.0.0.0', port=port, debug=True)