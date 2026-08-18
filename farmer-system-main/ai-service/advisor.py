from typing import Optional

from langchain_core.prompts import ChatPromptTemplate
from langchain_google_genai import ChatGoogleGenerativeAI
from pydantic import BaseModel, Field


class Advisory(BaseModel):
    assessment: str = Field(description="A concise assessment of the farmer's problem")

    possible_causes: list[str] = Field(
        default_factory=list,
        description="Possible causes based on the provided information",
    )

    recommended_actions: list[str] = Field(
        default_factory=list, description="Practical actions the farmer can take"
    )

    things_to_avoid: list[str] = Field(
        default_factory=list, description="Things the farmer should avoid"
    )

    additional_questions: list[str] = Field(
        default_factory=list, description="Questions needed to improve the diagnosis"
    )

    expert_required: bool = Field(
        description="Whether the farmer should consult an agricultural expert"
    )


class Advisor:
    def __init__(self):
        self.model = ChatGoogleGenerativeAI(
            model="gemini-3.5-flash",
            temperature=0.2,
        )

        self.structured_model = self.model.with_structured_output(Advisory)

        self.prompt = ChatPromptTemplate.from_messages(
            [
                (
                    "system",
                    """
You are an AI agricultural advisory assistant.

Your job is to help farmers understand crop problems
and provide practical, safe, easy-to-understand advice.

IMPORTANT RULES:

1. Do not claim a disease or pest is definitely present
   unless the provided information supports it.

2. Treat diagnoses as possible causes.

3. Use the provided crop, symptoms, classification,
   weather and environmental information.

4. Prefer practical, low-risk agricultural actions.

5. Do not invent environmental values.

6. If important information is missing, put questions
   in additional_questions.

7. If the situation appears severe or uncertain,
   set expert_required to true.

8. Do not recommend dangerous pesticide usage,
   unsupported chemical dosages, or unsafe mixtures.

9. The response should be useful to a farmer and avoid
   unnecessary technical terminology.

Return ONLY the structured response matching the
provided schema.
""",
                ),
                (
                    "human",
                    """
Farmer Query:
{query}

Query Classification:
{classification}

Environmental Conditions:
{environment}

Provide an agricultural advisory based on the
information above.
""",
                ),
            ]
        )

    def generate(
        self,
        query: str,
        classification: dict,
        environment: Optional[dict] = None,
    ) -> Advisory:

        environment = environment or {}

        chain = self.prompt | self.structured_model

        result = chain.invoke(
            {
                "query": query,
                "classification": classification,
                "environment": environment,
            }
        )

        return result

def advisory_to_markdown(advisory: Advisory) -> str:
    sections = ["## Problem Assessment\n\n" + advisory.assessment]

    if advisory.possible_causes:
        sections.append(
            "## Possible Causes\n\n"
            + "\n".join(f"- {item}" for item in advisory.possible_causes)
        )

    if advisory.recommended_actions:
        sections.append(
            "## Recommended Actions\n\n"
            + "\n".join(
                f"{index}. {item}"
                for index, item in enumerate(
                    advisory.recommended_actions,
                    start=1,
                )
            )
        )

    if advisory.things_to_avoid:
        sections.append(
            "## Things to Avoid\n\n"
            + "\n".join(f"- {item}" for item in advisory.things_to_avoid)
        )

    if advisory.additional_questions:
        sections.append(
            "## Additional Information Needed\n\n"
            + "\n".join(f"- {item}" for item in advisory.additional_questions)
        )

    if advisory.expert_required:
        sections.append(
            "## Expert Consultation\n\n"
            "Consider consulting a local agricultural "
            "expert for a more accurate diagnosis."
        )

    return "\n\n".join(sections)