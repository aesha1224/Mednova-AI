from fastapi import APIRouter

from backend.services.health_service import HealthPlanInput, generate_health_plan

router = APIRouter(prefix="/health", tags=["health"])


@router.post("/plan")
async def generate_plan(payload: HealthPlanInput):
    plan = generate_health_plan(payload)
    return {"input": payload.model_dump(), "plan": plan}
