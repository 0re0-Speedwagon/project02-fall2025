import React, { useState } from 'react';
import './globals.css';
import Recipes from './Recipes';
import Ingredients from './Ingredients';
import CreateIngredient from './CreateIngredient';
import CreateRecipe from './CreateRecipe';
import { Flex, Layout } from 'antd';
const { Header, Footer, Sider, Content } = Layout;

//Header
const headerStyle = {
    textAlign: 'center',
    fontSize: 52,
    color: '#fff',
    height: 86,
    paddingInline: 48,
    lineHeight: '64px',
    backgroundColor: '#0d4a16ff',
};

//Content
const contentStyle = {
    textAlign: 'center',
    fontSize: 24,
    minHeight: 120,
    lineHeight: '60px',
    color: '#ffffffff',
    backgroundColor: '#7b0e0eff',
};

//Sider
const siderStyle = {
    textAlign: 'center',
    fontSize: 24,
    lineHeight: '60px',
    color: '#fff',
    backgroundColor: '#a58700ff',
};

//Footer
const footerStyle = {
    textAlign: 'center',
    color: '#fff',
    backgroundColor: '#4096ff',
};

//Total Layout
const layoutStyle = {
    borderRadius: 8,
    overflow: 'hidden',
    width: 'calc(50% - 8px)',
};

// Use environment variable for API URL, default to localhost for development
// In production (Railway), this will be empty string since frontend and backend are same origin
// Check if VITE_API_URL is explicitly set (even if empty string), otherwise use localhost
const API_URL =
    import.meta.env.VITE_API_URL !== undefined
        ? import.meta.env.VITE_API_URL // address for production architecture
        : 'http://localhost:8000'; // address for local architecture

export default function App() {
    const [refreshTrigger, setRefreshTrigger] = useState(0);

    function refreshRecipes() {
        // Add this function
        setRefreshTrigger((prev) => prev + 1);
    }

    function refreshIngredients() {
        setRefreshTrigger((prev) => prev + 1);
    }
    return (
        <Flex gap="middle" wrap>
            <Layout style={layoutStyle}>
                <Header style={headerStyle}>
                    <b>Recipe Holder</b>
                </Header>
                <Layout>
                    <Sider width="30%" style={siderStyle}>
                        <b>
                            <u>Ingredient Inventory</u>
                        </b>
                        <CreateIngredient
                            API_URL={API_URL}
                            onIngredientCreated={refreshIngredients}
                        />{' '}
                        {/* Add prop */}
                        <Ingredients
                            API_URL={API_URL}
                            refreshTrigger={refreshTrigger}
                        />{' '}
                        {/* Add prop */}
                    </Sider>
                    <Content style={contentStyle}>
                        <u>
                            <b>List of Recipes</b>
                        </u>
                        <CreateRecipe
                            API_URL={API_URL}
                            onRecipeCreated={refreshRecipes}
                        />{' '}
                        {/* Add prop */}
                        <Recipes
                            API_URL={API_URL}
                            refreshTrigger={refreshTrigger}
                        />{' '}
                        {/* Add prop */}
                    </Content>
                </Layout>
            </Layout>
        </Flex>
    );
}
