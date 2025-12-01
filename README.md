# Catalyst

Catalyst is an automated AI transaction categorization application. It leverages Google's Gemini AI to accurately categorize financial transactions, providing a robust backend API and a modern React frontend.

## Features

- **AI-Powered Categorization**: Uses Google's Gemini models to intelligently categorize transactions.
- **FastAPI Backend**: High-performance, easy-to-use API.
- **React Frontend**: Modern, responsive user interface.
- **Secure**: Environment variable configuration for sensitive keys.

## Tech Stack

- **Backend**: Python, FastAPI, Google Generative AI SDK
- **Frontend**: React, Vite, TailwindCSS (implied)
- **AI**: Google Gemini

## Setup

### Prerequisites

- Python 3.8+
- Node.js 16+
- Google AI API Key

### Backend Setup

1.  Navigate to the `backend` directory:
    ```bash
    cd backend
    ```
2.  Install dependencies:
    ```bash
    pip install -r requirements.txt
    ```
3.  Set up environment variables:
    - Create a `.env` file in the root or `backend` directory.
    - Add your Google AI API key: `GOOGLE_API_KEY=your_key_here`
4.  Run the server:
    ```bash
    uvicorn app.main:app --reload
    ```

### Frontend Setup

1.  Navigate to the `frontend` directory:
    ```bash
    cd frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Run the development server:
    ```bash
    npm run dev
    ```

## Usage

1.  Start both the backend and frontend servers.
2.  Open your browser and navigate to the frontend URL (usually `http://localhost:5173`).
3.  Upload your transaction data or enter it manually to see the AI categorization in action.

## Screenshot

![Catalyst App Screenshot](screenshot.png)
