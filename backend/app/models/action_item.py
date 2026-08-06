from sqlalchemy import Column, Integer, String, DateTime
from sqlalchemy.sql import func

from app.database.base import Base

class ActionItem(Base):
    __tablename__ = "action_items"

    id = Column(Integer, primary_key=True, index=True)

    title = Column(String, nullable=False)

    owner = Column(String, nullable=False)

    due_date = Column(String, nullable=False)

    status = Column(String, default="Pending")

    created_at = Column(DateTime(timezone=True), server_default=func.now())