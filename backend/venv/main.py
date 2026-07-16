from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlmodel import SQLModel, Field, Session, create_engine, select
from sqlalchemy import text
from typing import Optional
from pydantic import BaseModel
import datetime
import json

# -----------------------------------------------------
# FASTAPI APP + CORS
# -----------------------------------------------------
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],        # allow React frontend
    allow_credentials=True,
    allow_methods=["*"],  
    allow_headers=["*"],
)

# -----------------------------------------------------
# DATABASE
# -----------------------------------------------------
engine = create_engine("sqlite:///astramind.db")


# -----------------------------------------------------
# SQLModel TABLE DEFINITIONS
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
    agentUsage: str = "{}"       # stored as JSON string
    modeUsage: str = "{}"
    providerUsage: str = "{}"


class CustomAgent(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    name: str
    systemPrompt: str
    color: str
    icon: str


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
    providerUsage: dict


class CustomAgentPayload(BaseModel):
    name: str
    systemPrompt: str
    color: str
    icon: str


# -----------------------------------------------------
# BASE ROUTE
# -----------------------------------------------------
@app.get("/")
def home():
    return {"status": "AstraMind backend OK"}


# -----------------------------------------------------
# MESSAGE ROUTES
# -----------------------------------------------------
@app.post("/api/message")
def save_message(payload: MessagePayload):
    msg = Message(
        role=payload.role,
        text=payload.text,
        agent=payload.agent,
        timestamp=str(datetime.datetime.now()),
    )
    with Session(engine) as session:
        session.add(msg)
        session.commit()
    return {"saved": True}


@app.get("/api/history")
def get_history():
    with Session(engine) as session:
        msgs = session.exec(select(Message).order_by(Message.id)).all()
        return msgs


# -----------------------------------------------------
# ANALYTICS ROUTES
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
                providerUsage=json.dumps(payload.providerUsage),
            )
            session.add(row)
        else:
            row.totalPrompts = payload.totalPrompts
            row.agentUsage = json.dumps(payload.agentUsage)
            row.modeUsage = json.dumps(payload.modeUsage)
            row.providerUsage = json.dumps(payload.providerUsage)

        session.commit()

    return {"status": "analytics saved"}


@app.get("/api/analytics")
def get_analytics():
    with Session(engine) as session:
        row = session.exec(select(Analytics)).first()

        if not row:
            return {
                "totalPrompts": 0,
                "agentUsage": {},
                "modeUsage": {},
                "providerUsage": {}
            }

        return {
            "totalPrompts": row.totalPrompts,
            "agentUsage": json.loads(row.agentUsage),
            "modeUsage": json.loads(row.modeUsage),
            "providerUsage": json.loads(row.providerUsage) if row.providerUsage else {},
        }


# -----------------------------------------------------
# RESET ROUTE
# -----------------------------------------------------
@app.delete("/api/reset")
def reset_all():
    with Session(engine) as session:
        session.exec(text("DELETE FROM message"))
        session.exec(text("DELETE FROM analytics"))
        session.exec(text("DELETE FROM customagent"))
        session.commit()
    return {"status": "reset"}


# -----------------------------------------------------
# CUSTOM AGENTS ROUTES
# -----------------------------------------------------

# Create a new agent
@app.post("/api/agents")
def create_agent(agent: CustomAgentPayload):
    new_agent = CustomAgent(
        name=agent.name,
        systemPrompt=agent.systemPrompt,
        color=agent.color,
        icon=agent.icon,
    )
    with Session(engine) as session:
        session.add(new_agent)
        session.commit()
        session.refresh(new_agent)
        return new_agent


# Get all agents
@app.get("/api/agents")
def get_agents():
    with Session(engine) as session:
        return session.exec(select(CustomAgent)).all()


# Delete one agent
@app.delete("/api/agents/{agent_id}")
def delete_agent(agent_id: int):
    with Session(engine) as session:
        agent = session.exec(
            select(CustomAgent).where(CustomAgent.id == agent_id)
        ).first()

        if not agent:
            return {"error": "Agent not found"}

        session.delete(agent)
        session.commit()

        return {"status": "deleted"}
