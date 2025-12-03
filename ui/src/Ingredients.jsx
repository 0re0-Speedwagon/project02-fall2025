import React, { useState, useEffect } from 'react';
import { InputNumber, Table } from 'antd';

export default function Ingredients({ API_URL, refreshTrigger }) {
    const [ingredientlist, setIngredientList] = useState([]);
    

    async function fetchIngredients() {
        const response = await fetch(`${API_URL}/ingredients`);
        const data = await response.json();
        setIngredientList(data);
    }

    useEffect(() => {
        fetchIngredients();
    }, [refreshTrigger]);

    // Add this function
    async function deleteIngredient(ingredientId) {
        await fetch(`${API_URL}/ingredients/${ingredientId}`, {
            method: 'DELETE',
        });
        // Refresh the list to show the recipe is gone
        fetchIngredients();
    }

    async function updateIngredient(ingredientId) {
        await fetch(`${API_URL}/ingredients/${ingredientId}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ amount: "uamount" }),
        });
        // Refresh the list to show the recipe is gone
        fetchIngredients();
    }

    const columns = [
  { title: 'Id', dataIndex: 'id', key: 'id' },
  { title: 'Name', dataIndex: 'name', key: 'name' },
  { title: 'Amount', dataIndex: 'amount', key: 'amount' },
  {
    title: 'Update amount',
    dataIndex: '',
    key: 'x',
    render: () => <InputNumber key="uamount" defaultValue={0}/>,
    onClick: {updateIngredient}
  },
  {
    title: 'Delete',
    dataIndex: '',
    key: 'x',
    render: () => <a>Delete</a>,
    onClick: {deleteIngredient}
  },
];

    return (
            <Table
                columns={columns}
                dataSource={ingredientlist}
            />
    );
}
