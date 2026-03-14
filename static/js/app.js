// Globális változók
let todos = [];

// Oldal betöltődésekor
document.addEventListener('DOMContentLoaded', function() {
    loadTodos();
});

// TODO-k betöltése
async function loadTodos() {
    try {
        const response = await fetch('/api/todos');
        
        if (!response.ok) {
            throw new Error('Hiba a TODO-k betöltésekor');
        }
        
        todos = await response.json();
        renderTodos();
    } catch (error) {
        console.error('Hiba:', error);
        showError('Nem sikerült betölteni a TODO-kat. Ellenőrizd a Firebase beállításokat!');
    }
}

// TODO-k megjelenítése
function renderTodos() {
    const todoList = document.getElementById('todoList');
    
    if (todos.length === 0) {
        todoList.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📋</div>
                <p>Nincs még feladatod!</p>
                <p>Adj hozzá egyet a fenti mezőben.</p>
            </div>
        `;
        return;
    }
    
    todoList.innerHTML = todos.map(todo => `
        <div class="todo-item ${todo.completed ? 'completed' : ''}" data-id="${todo.id}">
            <input 
                type="checkbox" 
                class="todo-checkbox" 
                ${todo.completed ? 'checked' : ''}
                onchange="toggleTodo('${todo.id}')"
            >
            <span class="todo-text">${escapeHtml(todo.title)}</span>
            <div class="todo-actions">
                <button class="btn-delete" onclick="deleteTodo('${todo.id}')">Törlés</button>
            </div>
        </div>
    `).join('');
}

// Új TODO hozzáadása
async function addTodo() {
    const input = document.getElementById('newTodoInput');
    const title = input.value.trim();
    
    if (!title) {
        alert('Kérlek, írj be egy feladatot!');
        return;
    }
    
    try {
        const response = await fetch('/api/todos', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ title })
        });
        
        if (!response.ok) {
            throw new Error('Hiba a TODO létrehozásakor');
        }
        
        const newTodo = await response.json();
        todos.unshift(newTodo); // Hozzáadás a lista elejére
        renderTodos();
        
        // Input mező törlése
        input.value = '';
        input.focus();
        
        showSuccess('Feladat hozzáadva! ✅');
    } catch (error) {
        console.error('Hiba:', error);
        showError('Nem sikerült hozzáadni a feladatot!');
    }
}

// TODO állapotának váltása (kész/nem kész)
async function toggleTodo(todoId) {
    const todo = todos.find(t => t.id === todoId);
    if (!todo) return;
    
    const newCompleted = !todo.completed;
    
    try {
        const response = await fetch(`/api/todos/${todoId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ completed: newCompleted })
        });
        
        if (!response.ok) {
            throw new Error('Hiba a TODO frissítésekor');
        }
        
        // Lokális állapot frissítése
        todo.completed = newCompleted;
        renderTodos();
        
        if (newCompleted) {
            showSuccess('Feladat teljesítve! 🎉');
        }
    } catch (error) {
        console.error('Hiba:', error);
        showError('Nem sikerült frissíteni a feladatot!');
        // Visszaállítjuk az eredeti állapotot
        renderTodos();
    }
}

// TODO törlése
async function deleteTodo(todoId) {
    if (!confirm('Biztosan törlöd ezt a feladatot?')) {
        return;
    }
    
    try {
        const response = await fetch(`/api/todos/${todoId}`, {
            method: 'DELETE'
        });
        
        if (!response.ok) {
            throw new Error('Hiba a TODO törlésekor');
        }
        
        // Törlés a lokális listából
        todos = todos.filter(t => t.id !== todoId);
        renderTodos();
        
        showSuccess('Feladat törölve! 🗑️');
    } catch (error) {
        console.error('Hiba:', error);
        showError('Nem sikerült törölni a feladatot!');
    }
}

// Segédfüggvények
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function showSuccess(message) {
    console.log('✅', message);
    // Később alert helyett szebb értesítést használhatunk
}

function showError(message) {
    console.error('❌', message);
    alert(message);
}
