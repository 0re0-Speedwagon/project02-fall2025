import React, { useState } from 'react';
import './globals.css';
import Recipes from './Recipes';
import CreateRecipe from './CreateRecipe';

const API_URL = 'http://localhost:8000';

export default function App() {
    const [refreshTrigger, setRefreshTrigger] = useState(0);

    function refreshRecipes() {
        // Add this function
        setRefreshTrigger((prev) => prev + 1);
    }
    return (
        <>
            <header>
                <h1>Recipe List</h1>
            </header>
            <main>
                <Recipes API_URL={API_URL} refreshTrigger={refreshTrigger} />{' '}
                {/* Add prop */}
                <CreateRecipe
                    API_URL={API_URL}
                    onRecipeCreated={refreshRecipes}
                />{' '}
                {/* Add prop */}
            </main>
        </>
    );
}
