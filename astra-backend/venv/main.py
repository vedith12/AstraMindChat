from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlmodel import SQLModel, Field, Session, create_engine, select
from typing import Optional
from pydantic import BaseModel
from sqlalchemy import text
import datetime
import json

# -----------------------------------------------------
# FASTAPI APP + CORS  (MUST BE FIRST)
# -----------------------------------------------------
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],       # allow React localhost
    allow_credentials=True,
    allow_methods=["*"],       # allows GET/POST/DELETE/PATCH
    allow_headers=["*"],
)

# -----------------------------------------------------
# DATABASE
# -----------------------------------------------------
engine = create_engine("sqlite:///astramind.db")


# -----------------------------------------------------
# SQLModel TABLES
# -----------------------------------------------------
class Message(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    role: str
    text: str
    agent: str
    timestamp: str


class Analytics(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    totalPrompts: int = 0
    agentUsage: str = "{}"     # stored as JSON string
    modeUsage: str = "{}"


# -----------------------------------------------------
# CREATE TABLES
# -----------------------------------------------------
def init_db():
    SQLModel.metadata.create_all(engine)

init_db()


# -----------------------------------------------------
# Pydantic Schemas
# -----------------------------------------------------
class MessagePayload(BaseModel):
    role: str
    text: str
    agent: str


class AnalyticsPayload(BaseModel):
    totalPrompts: int
    agentUsage: dict
    modeUsage: dict


# -----------------------------------------------------
# ROUTES
# -----------------------------------------------------

@app.get("/")
def home():
    return {"status": "AstraMind backend OK"}


# -----------------------------------------------------
# SAVE MESSAGE
# -----------------------------------------------------
@app.post("/api/message")
def save_message(payload: MessagePayload):
    msg = Message(
        role=payload.role,
        text=payload.text,
        agent=payload.agent,
        timestamp=str(datetime.datetime.now())
    )
    with Session(engine) as session:
        session.add(msg)
        session.commit()
    return {"saved": True}


# -----------------------------------------------------
# LOAD CHAT HISTORY
# -----------------------------------------------------
@app.get("/api/history")
def get_history():
    with Session(engine) as session:
        msgs = session.exec(select(Message).order_by(Message.id)).all()
        return msgs


# -----------------------------------------------------
# SAVE ANALYTICS
# -----------------------------------------------------
@app.post("/api/analytics")
def save_analytics(payload: AnalyticsPayload):
    with Session(engine) as session:
        row = session.exec(select(Analytics)).first()

        if not row:
            row = Analytics(
                totalPrompts=payload.totalPrompts,
                agentUsage=json.dumps(payload.agentUsage),
                modeUsage=json.dumps(payload.modeUsage),
            )
            session.add(row)
        else:
            row.totalPrompts = payload.totalPrompts
            row.agentUsage = json.dumps(payload.agentUsage)
            row.modeUsage = json.dumps(payload.modeUsage)

        session.commit()
    return {"status": "analytics saved"}


# -----------------------------------------------------
# GET ANALYTICS
# -----------------------------------------------------
@app.get("/api/analytics")
def get_analytics():
    with Session(engine) as session:
        row = session.exec(select(Analytics)).first()

        if not row:
            return {
                "totalPrompts": 0,
                "agentUsage": {},
                "modeUsage": {}
            }

        return {
            "totalPrompts": row.totalPrompts,
            "agentUsage": json.loads(row.agentUsage),
            "modeUsage": json.loads(row.modeUsage),
        }


# -----------------------------------------------------
# RESET BOTH TABLES
# -----------------------------------------------------
@app.delete("/api/reset")
def reset_all():
    with Session(engine) as session:
        session.exec(text("DELETE FROM message"))
        session.exec(text("DELETE FROM analytics"))
        session.commit()
    return {"status": "reset"}
