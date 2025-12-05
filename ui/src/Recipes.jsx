import React, { useState, useEffect } from 'react';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { Card } from 'antd';

export default function Recipes({ API_URL, refreshTrigger }) {
    const [recipeList, setRecipeList] = useState([]);

    async function fetchRecipes() {
        try {
            const response = await fetch(`${API_URL}/recipes`);
            const data = await response.json();
            setRecipeList(data);
        } catch (err) {
            console.error(err);
        }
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

    async function modifyRecipe(recipeId) {
        await fetch(`${API_URL}/recipes/${recipeId}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ cookTime: 99 }),
        });

        // Refresh the list to show the recipe is gone
        fetchRecipes();
    }

    return (
        <div className="recipes-container">
            <ul>
                {recipeList.map((recipe) => (
                    <li key={recipe.id}>
                        <Card
                            style={{ width: 400 }}
                            actions={[
                                <EditOutlined
                                    key="edit"
                                    onClick={() => modifyRecipe(recipe.id)}
                                />,
                                <DeleteOutlined
                                    key="delete"
                                    onClick={() => deleteRecipe(recipe.id)}
                                />,
                            ]}
                            title={recipe.title}
                        >
                            <b>{'Ingredients'}</b>
                            <br />
                            {recipe.ingredients}
                            <br />
                            <b>{'Steps'}</b>
                            <br />
                            {recipe.steps}
                            <br />
                            <b>{'Total Cook Time'}</b>
                            <br />
                            {recipe.cookTime}
                            {' hours'}
                        </Card>
                    </li>
                ))}
            </ul>
        </div>
    );
}
