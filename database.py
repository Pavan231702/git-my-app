from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.ext.declarative import declarative_base

# UPDATED: Password changed to 'admin12345'
# Format: postgresql://username:password@host/db_name
SQLALCHEMY_DATABASE_URL = "postgresql://postgres:admin12345@localhost/auth_db"

engine = create_engine(SQLALCHEMY_DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()