# I'm making a web app using Next.js and FastAPI. This is the main.py file for the FastAPI backend.
# I want to make an AI agent that takes natural language calendar requests
# and converts them to Google Calendar API calls.
# I plan to use Composio and (maybe) LangChain for this

from fastapi import FastAPI

app = FastAPI(title="AI Calendar Assistant API")

@app.get("/")
def read_root():
    return {"message": "AI Calendar Assistant API is running"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}

