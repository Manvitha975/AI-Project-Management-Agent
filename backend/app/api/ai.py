from fastapi import APIRouter

router = APIRouter(
    prefix="/ai",
    tags=["AI"]
)

@router.get("/mitigation/{risk_type}")
def mitigation(risk_type: str):

    suggestions = {

        "API Integration Delay":
        "Assign a backup developer, monitor API delivery daily, and create fallback integration options.",

        "Login Bug":
        "Increase authentication testing, enable detailed logging, and prioritize bug fixing before release.",

        "Client Approval":
        "Schedule a follow-up meeting and define a fixed approval deadline.",

        "Infrastructure":
        "Provision cloud resources early and monitor capacity usage."

    }

    return {
        "suggestion": suggestions.get(
            risk_type,
            "Monitor the risk closely and prepare a mitigation plan."
        )
    }