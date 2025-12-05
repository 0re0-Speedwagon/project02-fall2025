"""
Simple FastAPI Starter - Recipe API
==================================

A minimal FastAPI example for beginners.
Demonstrates the basic structure of a REST API with database access.

HOW IT WORKS:
1. Client (e.g., React app) requests a URL (e.g., /recipes)
2. FastAPI routes the request to the decorated function
3. The function queries the database
4. FastAPI converts the result to JSON
5. JSON is returned to the client
"""

# ==============================
# Imports
# ==============================
import os
from datetime import datetime
from typing import List, Optional

from dotenv import load_dotenv
from fastapi import Depends, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession, create_async_engine
from sqlalchemy.future import select
from sqlalchemy.orm import sessionmaker

from models import Base, Ingredient, Recipe

# ==============================
# Environment & Database
# ==============================
load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL")
engine = create_async_engine(DATABASE_URL, echo=False)
AsyncSessionLocal = sessionmaker(engine, class_=AsyncSession, expire_on_commit=False)


async def get_db() -> AsyncSession:
    """Yield a database session and ensure it's closed after use."""
    async with AsyncSessionLocal() as session:
        yield session


# ==============================
# Schemas
# ==============================
class RecipeBase(BaseModel):
    title: str
    description: Optional[str] = None
    completed: bool = False
    ingredients: Optional[str] = None
    steps: Optional[str] = None
    cookTime: Optional[int] = None


class RecipeCreate(RecipeBase):
    pass


class RecipeUpdate(BaseModel):
    title: Optional[str] = None
    ingredients: Optional[str] = None
    steps: Optional[str] = None
    cookTime: Optional[int] = None


class RecipeResponse(RecipeBase):
    id: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class IngredientBase(BaseModel):
    name: str
    amount: int


class IngredientCreate(IngredientBase):
    pass


class IngredientUpdate(BaseModel):
    name: Optional[str] = None
    amount: Optional[int] = None


class IngredientResponse(IngredientBase):
    id: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


# ==============================
# FastAPI App
# ==============================
app = FastAPI(
    title="Recipe API",
    description="A simple CRUD API for managing recipes",
)


@app.on_event("startup")
async def create_tables():
    """Create database tables on startup."""
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    print("✅ Database tables created successfully")


# ==============================
# Middleware
# ==============================
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Dev-friendly, harmless in prod
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ==============================
# Recipe Endpoints
# ==============================
@app.get("/recipes", response_model=List[RecipeResponse])
async def get_all_recipes(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Recipe))
    return result.scalars().all()


@app.get("/recipes/{recipe_id}", response_model=RecipeResponse)
async def get_recipe(recipe_id: int, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Recipe).where(Recipe.id == recipe_id))
    recipe = result.scalar_one_or_none()
    if not recipe:
        raise HTTPException(status_code=404, detail=f"Recipe {recipe_id} not found")
    return recipe


@app.post("/recipes", response_model=RecipeResponse, status_code=201)
async def create_recipe(recipe: RecipeCreate, db: AsyncSession = Depends(get_db)):
    db_recipe = Recipe(**recipe.dict())
    db.add(db_recipe)
    await db.commit()
    await db.refresh(db_recipe)
    return db_recipe


@app.patch("/recipes/{recipe_id}", response_model=RecipeResponse)
async def patch_recipe(recipe_id: int, recipe_update: RecipeUpdate, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Recipe).where(Recipe.id == recipe_id))
    db_recipe = result.scalar_one_or_none()
    if not db_recipe:
        raise HTTPException(status_code=404, detail=f"Recipe {recipe_id} not found")

    update_data = recipe_update.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_recipe, key, value)
    db_recipe.updated_at = datetime.utcnow()

    await db.commit()
    await db.refresh(db_recipe)
    return db_recipe


@app.delete("/recipes/{recipe_id}", status_code=204)
async def delete_recipe(recipe_id: int, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Recipe).where(Recipe.id == recipe_id))
    db_recipe = result.scalar_one_or_none()
    if not db_recipe:
        raise HTTPException(status_code=404, detail=f"Recipe {recipe_id} not found")
    await db.delete(db_recipe)
    await db.commit()
    return None


# ==============================
# Ingredient Endpoints
# ==============================
@app.get("/ingredients", response_model=List[IngredientResponse])
async def get_all_ingredients(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Ingredient))
    return result.scalars().all()


@app.get("/ingredients/{ingredient_id}", response_model=IngredientResponse)
async def get_ingredient(ingredient_id: int, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Ingredient).where(Ingredient.id == ingredient_id))
    ingredient = result.scalar_one_or_none()
    if not ingredient:
        raise HTTPException(status_code=404, detail=f"Ingredient {ingredient_id} not found")
    return ingredient


@app.post("/ingredients", response_model=IngredientResponse, status_code=201)
async def create_ingredient(ingredient: IngredientCreate, db: AsyncSession = Depends(get_db)):
    db_ingredient = Ingredient(**ingredient.dict())
    db.add(db_ingredient)
    await db.commit()
    await db.refresh(db_ingredient)
    return db_ingredient


@app.patch("/ingredients/{ingredient_id}", response_model=IngredientResponse)
async def patch_ingredient(ingredient_id: int, ingredient_update: IngredientUpdate, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Ingredient).where(Ingredient.id == ingredient_id))
    db_ingredient = result.scalar_one_or_none()
    if not db_ingredient:
        raise HTTPException(status_code=404, detail=f"Ingredient {ingredient_id} not found")

    update_data = ingredient_update.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_ingredient, key, value)
    db_ingredient.updated_at = datetime.utcnow()

    await db.commit()
    await db.refresh(db_ingredient)
    return db_ingredient


@app.delete("/ingredients/{ingredient_id}", status_code=204)
async def delete_ingredient(ingredient_id: int, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Ingredient).where(Ingredient.id == ingredient_id))
    db_ingredient = result.scalar_one_or_none()
    if not db_ingredient:
        raise HTTPException(status_code=404, detail=f"Ingredient {ingredient_id} not found")
    await db.delete(db_ingredient)
    await db.commit()
    return None


# ==============================
# Serve React Frontend (Production)
# ==============================
static_dir = os.path.join(os.path.dirname(__file__), "..", "static")

if os.path.exists(static_dir):
    # Serve CSS/JS/assets
    app.mount("/assets", StaticFiles(directory=os.path.join(static_dir, "assets")), name="assets")

    # Catch-all for React Router
    @app.get("/{full_path:path}")
    async def serve_spa(full_path: str):
        index_path = os.path.join(static_dir, "index.html")
        if os.path.exists(index_path):
            return FileResponse(index_path)
        raise HTTPException(status_code=404, detail="Frontend not found")


# ==============================
# Run Server (Local Dev Only)
# ==============================
if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, host="0.0.0.0", port=8000, reload=True)
