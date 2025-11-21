from fastapi import FastAPI
from sqlmodel import SQLModel, Field, Session, create_engine, select
from typing import Optional, List
import datetime

app = FastAPI()

# ---------------------
# SQLite database setup
# ---------------------

engine = create_engine("sqlite:///astramind.db", echo=True)

class Message(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    role: str
    text: str
    agent: str
    timestamp: str

class Analytics(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    total_prompts: int = 0
    general: int = 0
    code: int = 0
    writer: int = 0
    math: int = 0
    planner: int = 0
    prompt: int = 0

def create_db():
    SQLModel.metadata.create_all(engine)

create_db()

# ---------------------
# API Endpoints
# ---------------------

@app.post("/api/message")
def save_message(role: str, text: str, agent: str):
    msg = Message(
        role=role,
        text=text,
        agent=agent,
        timestamp=str(datetime.datetime.now())
    )
    with Session(engine) as session:
        session.add(msg)
        session.commit()
        session.refresh(msg)
        return msg


@app.get("/api/history")
def get_history():
    with Session(engine) as session:
        msgs = session.exec(select(Message)).all()
        return msgs


@app.post("/api/analytics")
def save_analytics(data: dict):
    with Session(engine) as session:
        row = session.exec(select(Analytics)).first()
        if not row:
            row = Analytics(**data)
            session.add(row)
        else:
            for key, value in data.items():
                setattr(row, key, value)
        session.commit()
        return {"status": "updated"}


@app.get("/api/analytics")
def get_analytics():
    with Session(engine) as session:
        row = session.exec(select(Analytics)).first()
        return row if row else {}
