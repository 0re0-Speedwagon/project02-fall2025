import React, { useState } from 'react';
import './globals.css';
import Todos from './Todos';
import CreateTodo from './CreateTodo';
import Recipes from './Recipes';
import CreateRecipe from './CreateRecipe';

const API_URL = 'http://localhost:8000';

export default function App() {
    const [refreshTrigger, setRefreshTrigger] = useState(0);

    function refreshTodos() {
        // Add this function
        setRefreshTrigger((prev) => prev + 1);
    }
    return (
        <>
            <header>
                <h1>Recipe List</h1>
            </header>
            <main>
                <Todos API_URL={API_URL} refreshTrigger={refreshTrigger} />{' '}
                {/* Add prop */}
                <CreateTodo
                    API_URL={API_URL}
                    onTodoCreated={refreshTodos}
                />{' '}
                {/* Add prop */}
            </main>
        </>
    );
}
