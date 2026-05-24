import os

from dotenv import load_dotenv

load_dotenv()


class Settings:
    app_name = "Ani Blog API"
    database_url = os.getenv("DATABASE_URL", "sqlite:///./ani_blog.db")
    jwt_secret_key = os.getenv("JWT_SECRET_KEY", "change-me-in-production")
    jwt_algorithm = "HS256"
    access_token_expire_minutes = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", str(60 * 24 * 7)))
    frontend_origin = os.getenv("FRONTEND_ORIGIN", "http://localhost:5173")


settings = Settings()
