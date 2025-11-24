import React, { useState } from 'react';

export default function CreateRecipe({ API_URL }) {
    const [title, setTitle] = useState('');
    const [ingredients, setIngredients] = useState('');
    const [steps, setSteps] = useState('');
    const [cookTime, setCookTime] = useState('');

    async function handleSubmit(e) {
        e.preventDefault();

        const response = await fetch(`${API_URL}/recipe`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title, ingredients, steps, cookTime }),
        });

        if (response.ok) {
            setTitle('');
            setIngredients('');
            setSteps('');
            setCookTime('');
        }
    }

    return (
        <form className="form-container" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
            />
            <input
                type="text"
                placeholder="Ingredients"
                value={ingredients}
                onChange={(e) => setDescription(e.target.value)}
            />
            <input
                type="text"
                placeholder="Steps"
                value={steps}
                onChange={(e) => setDescription(e.target.value)}
            />
            <input
                type="number"
                placeholder="Cook Time"
                value={cookTime}
                onChange={(e) => setDescription(e.target.value)}
            />
            <button type="submit">Create Recipe</button>
        </form>
    );
}
