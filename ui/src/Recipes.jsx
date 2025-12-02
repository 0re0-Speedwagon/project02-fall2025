import React, { useState, useEffect } from 'react';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { Avatar, Card, Flex, Switch } from 'antd';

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

    const actions = [
    <EditOutlined key="edit" />,
    <DeleteOutlined key="delete" onClick={deleteRecipe}/>
];

    return (
         <Flex gap="middle" align="center" vertical>

            <Card actions={actions} style={{ minWidth: 300 }} title="Recipe goes here">
        <Card.Meta className="recipes-container">
                {recipeList.map((recipe) => (
                    <li key={recipe.id}>
                            <b>{'Recipe'}</b>
                            <br />
                            {recipe.title}
                            <br />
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
                    </li>
                ))}
        </Card.Meta>
      </Card>
            
         </Flex>  
    );
}
