from fastapi import APIRouter

router = APIRouter(
    prefix="/action-items",
    tags=["Action Items"]
)

action_items = []

@router.get("/")
def get_action_items():
    return action_items


@router.post("/")
def create_action_item(item: dict):

    item["id"] = len(action_items) + 1

    action_items.append(item)

    return item