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
  minHeight: 120,
  lineHeight: '120px',
  color: '#000000ff',
  backgroundColor: '#7b0e0eff',
};

//Sider
const siderStyle = {
  textAlign: 'center',
  fontSize: 18,
  lineHeight: '120px',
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
  width: 'calc(50% - 8px)'
};

const API_URL = 'http://localhost:8000';

export default function App() {
    const [refreshTrigger, setRefreshTrigger] = useState(0);

    function refreshRecipes() {
        // Add this function
        setRefreshTrigger((prev) => prev + 1);
    }

    function refreshIngredients(){
        setRefreshTrigger((prev) => prev + 1);
    }
    return (
        <Flex gap="middle" wrap>
            <Layout style={layoutStyle}>
      <Header style={headerStyle}><b>List of Recipes</b></Header>
      <Layout>
        <Sider width="30%" style={siderStyle}>
          <u>Ingredient Inventory</u>
          <CreateIngredient
          API_URL={API_URL}
                    onIngredientCreated={refreshIngredients}
                />{' '}
                {/* Add prop */}
            <Ingredients API_URL={API_URL} refreshTrigger={refreshTrigger} />{' '}
                {/* Add prop */}
        </Sider>
        <Content style={contentStyle}>
            <CreateRecipe
                    API_URL={API_URL}
                    onRecipeCreated={refreshRecipes}
                />{' '}
                {/* Add prop */}
            <Recipes API_URL={API_URL} refreshTrigger={refreshTrigger} />{' '}
                {/* Add prop */}
                
        </Content>
      </Layout>
    </Layout>
        </Flex>
        
    );
}
