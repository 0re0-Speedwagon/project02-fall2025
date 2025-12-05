import React, { useState } from 'react';
import { Button, Form, Input, InputNumber } from 'antd';

export default function CreateIngredient({ API_URL, onIngredientCreated }) {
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
            onIngredientCreated();
        }
    }

    return (
        <Form className="form-container" style={{ maxWidth: 600 }}>
            <Form.Item>
                <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ingredient"
                    style={{ width: 300 }}
                />
            </Form.Item>
            <Form.Item>
                <Input
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Amount"
                    style={{ width: 300 }}
                />
            </Form.Item>
            <Button type="submit" onClick={handleSubmit}>
                Add Ingredient
            </Button>
        </Form>
    );
}
