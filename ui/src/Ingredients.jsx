import React, { useState, useEffect } from 'react';
import { Table } from 'antd';

const columns = [
  { title: 'Name', dataIndex: 'name', key: 'name' },
  { title: 'Amount', dataIndex: 'amount', key: 'amount' },
  {
    title: 'Action',
    dataIndex: '',
    key: 'x',
    render: () => <a>Delete</a>,
    onClick: {deleteIngredient}
  },
];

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
        fetchRecipes();
    }

    return (
         <Flex gap="middle" align="start" vertical>

            <Table
                columns={columns}
                dataSource={ingredientlist}
            />
            
         </Flex>  
    );
}
