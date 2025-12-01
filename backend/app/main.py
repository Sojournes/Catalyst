from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from app.classifier import TransactionClassifier
import os

app = FastAPI(title="Catalyst API")

# CORS Configuration
origins = [
    "http://localhost:5173", # Vite default
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

classifier = TransactionClassifier()

class TransactionRequest(BaseModel):
    description: str

class ClassificationResponse(BaseModel):
    category: str
    confidence: float
    reasoning: str

@app.get("/")
def read_root():
    return {"message": "Catalyst API is running"}

@app.get("/categories")
def get_categories():
    return {"categories": classifier.get_categories()}

@app.post("/predict", response_model=ClassificationResponse)
def predict_transaction(request: TransactionRequest):
    result = classifier.classify(request.description)
    return result
