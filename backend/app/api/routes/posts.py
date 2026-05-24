import math

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import func
from sqlalchemy.orm import Session, joinedload, selectinload

from app.core.security import get_current_user
from app.db.database import get_db
from app.models.comment import Comment
from app.models.post import Post
from app.models.user import User
from app.schemas.post import PostCreate, PostDetail, PostList, PostRead, PostUpdate

router = APIRouter(prefix="/posts", tags=["posts"])


def serialize_post(post: Post, comment_count: int | None = None) -> dict:
    data = PostRead.model_validate(post).model_dump()
    data["comment_count"] = len(post.comments) if comment_count is None else comment_count
    return data


@router.get("", response_model=PostList)
def list_posts(
    page: int = Query(default=1, ge=1),
    per_page: int = Query(default=10, ge=1, le=50),
    author_id: int | None = None,
    db: Session = Depends(get_db),
):
    query = db.query(Post).options(joinedload(Post.author)).filter(Post.is_published.is_(True))
    if author_id is not None:
        query = query.filter(Post.author_id == author_id)

    total = query.count()
    rows = (
        query.outerjoin(Comment)
        .group_by(Post.id)
        .order_by(Post.created_at.desc())
        .offset((page - 1) * per_page)
        .limit(per_page)
        .with_entities(Post, func.count(Comment.id).label("comment_count"))
        .all()
    )

    return {
        "posts": [serialize_post(post, count) for post, count in rows],
        "page": page,
        "per_page": per_page,
        "total": total,
        "total_pages": max(1, math.ceil(total / per_page)),
    }


@router.get("/mine", response_model=PostList)
def list_my_posts(
    page: int = Query(default=1, ge=1),
    per_page: int = Query(default=10, ge=1, le=50),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    query = db.query(Post).options(joinedload(Post.author)).filter(Post.author_id == current_user.id)
    total = query.count()
    rows = (
        query.outerjoin(Comment)
        .group_by(Post.id)
        .order_by(Post.created_at.desc())
        .offset((page - 1) * per_page)
        .limit(per_page)
        .with_entities(Post, func.count(Comment.id).label("comment_count"))
        .all()
    )

    return {
        "posts": [serialize_post(post, count) for post, count in rows],
        "page": page,
        "per_page": per_page,
        "total": total,
        "total_pages": max(1, math.ceil(total / per_page)),
    }


@router.get("/{post_id}", response_model=PostDetail)
def get_post(post_id: int, db: Session = Depends(get_db)):
    post = (
        db.query(Post)
        .options(joinedload(Post.author), selectinload(Post.comments).joinedload(Comment.author))
        .filter(Post.id == post_id)
        .first()
    )
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    data = serialize_post(post)
    data["comments"] = post.comments
    return data


@router.post("", response_model=PostRead, status_code=status.HTTP_201_CREATED)
def create_post(payload: PostCreate, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    excerpt = payload.excerpt or payload.content[:220].strip()
    post = Post(**payload.model_dump(exclude={"excerpt"}), excerpt=excerpt, author_id=current_user.id)
    db.add(post)
    db.commit()
    db.refresh(post)
    post.author = current_user
    return serialize_post(post, 0)


@router.put("/{post_id}", response_model=PostRead)
def update_post(
    post_id: int,
    payload: PostUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    post = db.query(Post).options(joinedload(Post.author)).filter(Post.id == post_id).first()
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    if post.author_id != current_user.id:
        raise HTTPException(status_code=403, detail="You can only edit your own posts")

    for field, value in payload.model_dump(exclude_unset=True).items():
        setattr(post, field, value)
    if not post.excerpt:
        post.excerpt = post.content[:220].strip()
    db.commit()
    db.refresh(post)
    return serialize_post(post)


@router.delete("/{post_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_post(post_id: int, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    post = db.get(Post, post_id)
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    if post.author_id != current_user.id:
        raise HTTPException(status_code=403, detail="You can only delete your own posts")
    db.delete(post)
    db.commit()
    return None
