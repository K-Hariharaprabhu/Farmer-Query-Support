import os

import spacy
from langchain_core.prompts import ChatPromptTemplate
from langchain_google_genai import ChatGoogleGenerativeAI
from pydantic import BaseModel, Field


class QueryClassification(BaseModel):
    category: str = Field(
        description=(
            "The category of the farmer query. "
            "Must be one of: CROP_DISEASE, PEST_CONTROL, "
            "IRRIGATION, FERTILIZER, SOIL, WEATHER, "
            "CROP_SELECTION, MARKET_PRICE, GENERAL."
        )
    )

    confidence: float = Field(
        ge=0.0, le=1.0, description="Classification confidence between 0 and 1."
    )

    intent: str = Field(description="Short description of what the farmer wants.")

    crop: str | None = Field(
        default=None, description="Crop mentioned by the farmer, if any."
    )

    symptoms: list[str] = Field(
        default_factory=list,
        description="Observed crop symptoms mentioned by the farmer.",
    )

    pests: list[str] = Field(
        default_factory=list, description="Pests or insects mentioned by the farmer."
    )

    location: str | None = Field(
        default=None, description="Location mentioned by the farmer, if any."
    )


class QueryClassifier:
    def __init__(self):
        self.nlp = spacy.load("en_core_web_sm")

        model = ChatGoogleGenerativeAI(
            model=os.getenv("GEMINI_MODEL", "gemini-3.5-flash"),
            temperature=0,
            max_retries=2,
        )

        self.model = model.with_structured_output(QueryClassification)

        self.prompt = ChatPromptTemplate.from_messages(
            [
                (
                    "system",
                    """
You are an agricultural query classification system.

Analyze the farmer's query and classify it.

Allowed categories:

CROP_DISEASE
PEST_CONTROL
IRRIGATION
FERTILIZER
SOIL
WEATHER
CROP_SELECTION
MARKET_PRICE
GENERAL

Extract useful agricultural information such as:

- crop
- symptoms
- pests
- location
- farmer's intent

Do not invent information that is not present
in the farmer's query.

If something is unknown, return null or an empty list.
""",
                ),
                (
                    "human",
                    """
Farmer query:

{query}

Additional NLP information extracted using spaCy:

{nlp_information}
""",
                ),
            ]
        )

    def extract_nlp_information(self, query: str):

        doc = self.nlp(query)

        tokens = [
            token.lemma_
            for token in doc
            if not token.is_stop and not token.is_punct and not token.is_space
        ]

        entities = [
            {
                "text": entity.text,
                "label": entity.label_,
            }
            for entity in doc.ents
        ]

        return {
            "tokens": tokens,
            "entities": entities,
        }

    def classify(self, query: str) -> QueryClassification:

        nlp_information = self.extract_nlp_information(query)

        chain = self.prompt | self.model

        result = chain.invoke(
            {
                "query": query,
                "nlp_information": nlp_information,
            }
        )

        return result
