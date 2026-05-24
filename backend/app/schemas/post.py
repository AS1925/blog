from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field

from app.schemas.comment import CommentRead
from app.schemas.user import UserRead


class PostBase(BaseModel):
    title: str = Field(min_length=3, max_length=180)
    content: str = Field(min_length=1)
    excerpt: str | None = Field(default=None, max_length=320)
    cover_image: str | None = Field(default=None, max_length=500)
    is_published: bool = True


class PostCreate(PostBase):
    pass


class PostUpdate(BaseModel):
    title: str | None = Field(default=None, min_length=3, max_length=180)
    content: str | None = Field(default=None, min_length=1)
    excerpt: str | None = Field(default=None, max_length=320)
    cover_image: str | None = Field(default=None, max_length=500)
    is_published: bool | None = None


class PostRead(PostBase):
    id: int
    author_id: int
    author: UserRead
    created_at: datetime
    updated_at: datetime
    comment_count: int = 0

    model_config = ConfigDict(from_attributes=True)


class PostDetail(PostRead):
    comments: list[CommentRead] = Field(default_factory=list)


class PostList(BaseModel):
    posts: list[PostRead]
    page: int
    per_page: int
    total: int
    total_pages: int
