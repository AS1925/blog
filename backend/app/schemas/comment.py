from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field

from app.schemas.user import UserRead


class CommentCreate(BaseModel):
    content: str = Field(min_length=1, max_length=2000)


class CommentRead(BaseModel):
    id: int
    content: str
    post_id: int
    author_id: int
    author: UserRead
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
