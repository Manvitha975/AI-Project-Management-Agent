from sqlalchemy import Column, Integer, String, DateTime
from datetime import datetime

from app.database.base import Base


class Raid(Base):

    __tablename__ = "raid_items"

    id = Column(Integer, primary_key=True, index=True)

    type = Column(String(50), nullable=False)

    title = Column(String(255), nullable=False)

    description = Column(String(1000))

    owner = Column(String(100))

    status = Column(String(50), default="Open")

    created_at = Column(DateTime, default=datetime.utcnow)