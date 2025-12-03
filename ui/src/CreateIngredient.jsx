import React, { useState } from 'react';

export default function CreateRecipe({ API_URL }) {
    const [name, setName] = useState('');
    const [amount, setAmount] = useState('');

    async function handleSubmit(e) {
        e.preventDefault();

        const response = await fetch(`${API_URL}/ingredients`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, amount }),
        });

        if (response.ok) {
            setName('');
            setAmount(0);
        }
    }

    return (
        <form className="form-container"
              onSubmit={handleSubmit}
              style={{ maxwidth: 600 }}>
            <input
                type="text"
                placeholder="Ingredient"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
            />
            <input
                type="number"
                placeholder="Amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
            />
            <button type="submit">Add Ingredient</button>
        </form>
    );
}
