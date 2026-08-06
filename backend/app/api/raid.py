from fastapi import APIRouter

router = APIRouter(
    prefix="/raid",
    tags=["RAID"]
)

raid_items = [
    {
        "id": 1,
        "type": "Risk",
        "title": "API Integration Delay",
        "owner": "Alice",
        "status": "Open",
        "priority": "High",
        "score": 9,
    },
    {
        "id": 2,
        "type": "Issue",
        "title": "Login Bug",
        "owner": "Bob",
        "status": "In Progress",
        "priority": "Medium",
        "score": 6,
    },
]

@router.get("/")
def get_raid():
    return raid_items


@router.post("/escalate/{risk_id}")
def escalate_risk(risk_id: int):

    for item in raid_items:

        if item["id"] == risk_id:

            item["priority"] = "High"

            item["status"] = "Escalated"

            return item

    return {"message": "Risk not found"}