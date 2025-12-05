import React, { useState, useEffect } from 'react';
import { InputNumber, Table } from 'antd';

export default function Ingredients({ API_URL, refreshTrigger }) {
    const [ingredientlist, setIngredientList] = useState([]);

    // The Ingredient to poison Kuzko
    async function fetchIngredients() {
        const response = await fetch(`${API_URL}/ingredients`);
        const data = await response.json();
        setIngredientList(data);
    }

    useEffect(() => {
        fetchIngredients();
    }, [refreshTrigger]);

    // Delete Ingredient
    async function deleteIngredient(ingredientId) {
        await fetch(`${API_URL}/ingredients/${ingredientId}`, {
            method: 'DELETE',
        });
        // Refresh the list to show the recipe is gone
        fetchIngredients();
    }

    // Change Ingredient
    async function updateIngredient(ingredientId) {
        await fetch(`${API_URL}/ingredients/${ingredientId}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ amount: 'uamount' }),
        });
        // Refresh the list to show the recipe is gone
        fetchIngredients();
    }

    return (
        <div className="recipes-container">
            <ul>
                <Table
                    dataSource={ingredientlist}
                    rowKey="id"
                    columns={[
                        { title: 'Name', dataIndex: 'name', key: 'name' },
                        { title: 'Amount', dataIndex: 'amount', key: 'amount' },
                        {
                            title: 'Delete',
                            dataIndex: '',
                            key: 'x',
                            render: (_, ingredient) => (
                                <a
                                    onClick={() =>
                                        deleteIngredient(ingredient.id)
                                    }
                                >
                                    Delete
                                </a>
                            ),
                        },
                    ]}
                />
            </ul>
        </div>
    );
}
