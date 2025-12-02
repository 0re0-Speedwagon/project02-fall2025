from datetime import datetime

from sqlalchemy import Boolean, Column, DateTime, Integer, String

from .base import Base


# Your model inherits from Base
class Ingredient(Base):
    __tablename__ = "ingredients"  # This becomes the table name

    id = Column(Integer, primary_key=True, index=True)  # This becomes a column
    name = Column(String, nullable=False)
    amount = Column(Integer, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
