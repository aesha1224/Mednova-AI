from pydantic import BaseModel, Field


class HealthPlanInput(BaseModel):
    age: int = Field(gt=0, lt=120)
    weight: float = Field(gt=0)
    height: float = Field(gt=0)
    lifestyle: str


def generate_health_plan(payload: HealthPlanInput) -> dict:
    bmi = payload.weight / ((payload.height / 100) ** 2)

    if bmi < 18.5:
        diet = "Increase calorie-dense whole foods and protein-rich snacks."
        exercise = "3 days/week light strength training and daily 20-minute walks."
    elif bmi < 25:
        diet = "Balanced plate method: vegetables, lean protein, and complex carbs."
        exercise = "150 minutes/week mixed cardio and 2 strength sessions."
    else:
        diet = "Prioritize high-fiber meals, reduce sugary drinks, and portion control."
        exercise = "Start with low-impact cardio 30 minutes/day and progressive strength work."

    sleep = "Maintain a fixed sleep schedule with 7-9 hours nightly and no screens 1 hour before bed."

    return {
        "diet": diet,
        "exercise": exercise,
        "sleep_plan": sleep,
    }
