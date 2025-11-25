import React, { useState, useEffect } from 'react';

export default function Recipes({ API_URL, refreshTrigger }) {
    const [recipeList, setRecipeList] = useState([]);

    async function fetchRecipes() {
        const response = await fetch(`${API_URL}/recipes`);
        const data = await response.json();
        setRecipeList(data);
    }

    useEffect(() => {
        fetchRecipes();
    }, [refreshTrigger]);

    // Add this function
    async function deleteRecipe(recipeId) {
        await fetch(`${API_URL}/recipes/${recipeId}`, {
            method: 'DELETE',
        });
        // Refresh the list to show the recipe is gone
        fetchRecipes();
    }

    return (
        <div className="recipes-container">
            <ul>
                {recipeList.map((recipe) => (
                    <li key={recipe.id}>
                        <div>
                            {recipe.completed ? (
                                <span>Completed</span>
                            ) : (
                                <span>In Progress</span>
                            )}{' '}
                            {recipe.title}
                            <br />
                            {'Ingredients'}
                            <br />
                            {recipe.ingredients}
                            <br />
                            {'Steps'}
                            <br />
                            {recipe.steps}
                            <br />
                            {'Total Cook Time'}
                            <br />
                            {recipe.cookTime}
                            {' hours'}
                        </div>
                        {/* Add delete button */}
                        <button onClick={() => deleteRecipe(recipe.id)}>
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
