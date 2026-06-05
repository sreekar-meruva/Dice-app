from dice import dice_roller
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title = "Dice Roller",
    description = "Mimic the actual dice to get random numbers from 1 to 6"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=['*'],
    allow_credentials=True,
    allow_methods=['*'],
    allow_headers=['*'],
)

dice_roller = dice_roller()

@app.get("/")
def home():
    return {
        "message": "Wanna play dice roller? :) Use this API to generate random numbers from 1 to 6",
        "docs": "/docs"
    }

@app.get("/generate")
def generate_number():
    return {
        "rolled_number": dice_roller.roll_dice()
    }