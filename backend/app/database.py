from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from pydantic_settings import BaseSettings, SettingsConfigDict
import os
from dotenv import load_dotenv

load_dotenv()

class Settings(BaseSettings):
    database_url: str | None = None
    
    model_config = SettingsConfigDict(
        env_file=".env",
        extra="ignore"
    )

settings = Settings()

# Get database URL from environment or settings
env_db_url = os.getenv("DATABASE_URL", "").strip()
settings_db_url = (settings.database_url or "").strip()

# Use environment variable if set and not empty, otherwise use settings, otherwise use SQLite
if env_db_url:
    database_url = env_db_url
elif settings_db_url:
    database_url = settings_db_url
else:
    # Use SQLite for local development
    database_url = "sqlite:///./hrms.db"
    print("⚠️  No DATABASE_URL found. Using SQLite database: hrms.db")

# Validate and process the database URL
if not database_url or database_url.strip() == "":
    database_url = "sqlite:///./hrms.db"
    print("⚠️  Empty DATABASE_URL. Using SQLite database: hrms.db")
elif database_url.startswith("postgresql://") and "+psycopg" not in database_url:
    # Convert postgresql:// to postgresql+psycopg:// for psycopg v3
    database_url = database_url.replace("postgresql://", "postgresql+psycopg://", 1)

# Create engine with appropriate settings
try:
    if database_url.startswith("sqlite"):
        engine = create_engine(database_url, connect_args={"check_same_thread": False})
    else:
        engine = create_engine(database_url)
except Exception as e:
    # If there's an error creating the engine, fall back to SQLite
    print(f"⚠️  Error creating database engine: {e}")
    print("⚠️  Falling back to SQLite database: hrms.db")
    database_url = "sqlite:///./hrms.db"
    engine = create_engine(database_url, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
