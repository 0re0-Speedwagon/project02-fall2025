import React, { useState } from 'react';
import { Button, Form, Input, InputNumber } from 'antd';

export default function CreateRecipe({ API_URL, onRecipeCreated }) {
    const [title, setTitle] = useState('');
    const [ingredients, setIngredients] = useState('');
    const [steps, setSteps] = useState('');
    const [cookTime, setCookTime] = useState('');

    async function handleSubmit(e) {
        e.preventDefault();

        const response = await fetch(`${API_URL}/recipes`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title, ingredients, steps, cookTime }),
        });

        if (response.ok) {
            setTitle('');
            setIngredients('');
            setSteps('');
            setCookTime(0);
            onRecipeCreated();
        }
    }

    return (
        <Form
            className="form-container"
            labelCol={{ span: 8 }}
            wrapperCol={{ span: 16 }}
            style={{ maxwidth: 600 }}
            autoComplete="off"
        >
            <Form.Item
                label="Recipe Name"
                name="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                rules={[
                    { required: true, message: 'Please input recipe title!' },
                ]}
            >
                <Input />
            </Form.Item>
            <Form.Item
                label="Ingredients"
                name="ingredients"
                value={ingredients}
                onChange={(e) => setIngredients(e.target.value)}
                rules={[
                    {
                        required: true,
                        message: 'Please input recipe ingredients!',
                    },
                ]}
            >
                <Input />
            </Form.Item>
            <Form.Item
                label="Steps"
                name="steps"
                value={steps}
                onChange={(e) => setSteps(e.target.value)}
                rules={[
                    { required: true, message: 'Please input recipe steps!' },
                ]}
            >
                <Input />
            </Form.Item>
            <Form.Item
                label="Cook Time (hours)"
                name="cooktime"
                value={cookTime}
                onChange={(e) => setCookTime(e.target.value)}
                rules={[
                    {
                        required: true,
                        message: 'Please input recipe cook time!',
                    },
                ]}
            >
                <InputNumber initialvalues={0} />
            </Form.Item>

            <Button
                type="primary"
                htmlType="submit"
                onClick={handleSubmit}
                maxwidth="32px"
            >
                Create New Recipe
            </Button>
        </Form>
    );
}
