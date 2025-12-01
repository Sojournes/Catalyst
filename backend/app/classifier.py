import os
import json
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

# Configure Google AI
# Expects GOOGLE_API_KEY in environment variables
if os.getenv("GOOGLE_API_KEY"):
    genai.configure(api_key=os.getenv("GOOGLE_API_KEY"))

class TransactionClassifier:
    def __init__(self, categories_path="backend/categories.json"):
        self.categories_path = categories_path
        self.categories = self._load_categories()
        self.model = genai.GenerativeModel('gemini-flash-latest')

    def _load_categories(self):
        try:
            with open(self.categories_path, 'r') as f:
                data = json.load(f)
                return data.get("categories", [])
        except FileNotFoundError:
            return []

    def classify(self, transaction_description):
        categories_str = ", ".join(self.categories)
        prompt = f"""
        You are an expert financial transaction classifier.
        Classify the following transaction description into one of these categories: {categories_str}.
        
        Transaction: "{transaction_description}"
        
        Return ONLY a JSON object with the following keys:
        - category: The best matching category from the list.
        - confidence: A score between 0.0 and 1.0.
        - reasoning: A brief explanation of why you chose this category.
        
        JSON:
        """
        
        try:
            response = self.model.generate_content(prompt)
            # Clean up potential markdown formatting in response
            text = response.text.replace('```json', '').replace('```', '').strip()
            return json.loads(text)
        except Exception as e:
            print(f"Error classifying transaction: {e}")
            return {
                "category": "Uncategorized",
                "confidence": 0.0,
                "reasoning": "Failed to classify due to an error."
            }

    def get_categories(self):
        return self.categories
