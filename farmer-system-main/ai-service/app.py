from advisor import Advisor, advisory_to_markdown
from classifier import QueryClassifier
from dotenv import load_dotenv
from flask import Flask, jsonify, request
from flask_cors import CORS

load_dotenv()

app = Flask(__name__)

CORS(
    app,
    origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
)

classifier = QueryClassifier()
advisor = Advisor()

@app.get("/api/v1/health")
def health():
    return jsonify(
        {
            "success": True,
            "message": "Farmer AI service is running",
        }
    )


@app.post("/api/v1/classify")
def classify():

    data = request.get_json() or {}

    query = data.get("query", "").strip()

    if not query:
        return jsonify(
            {
                "success": False,
                "message": "Query is required",
            }
        ), 400

    result = classifier.classify(query)

    return jsonify(
        {
            "success": True,
            "data": result.model_dump(),
        }
    )


@app.post("/api/v1/advisory")
def advisory():

    data = request.get_json() or {}

    query = data.get("query", "").strip()

    if not query:
        return jsonify(
            {
                "success": False,
                "message": "Query is required",
            }
        ), 400

    # Classify farmer query
    classification = classifier.classify(query)

    # Environmental information from frontend
    environment = data.get("environment", {})

    # Generate AI advisory
    result = advisor.generate(
        query=query,
        classification=classification.model_dump(),
        environment=environment,
    )

    return jsonify(
        {
            "success": True,
            "data": {
                "query": query,
                "category": classification.category,
                "confidence": classification.confidence,
                "processed_query": query,
                "advisory": advisory_to_markdown(result),
            },
        }
    )

if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=5000,
        debug=True,
    )
