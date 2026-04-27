from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "MedNova AI"
    app_env: str = "development"
    secret_key: str = "change-me"
    groq_api_key: str = ""
    openai_api_key: str = ""
    qdrant_url: str = ""
    qdrant_collection: str = "mednova_docs"
    database_url: str = "sqlite:///./mednova.db"
    upload_dir: str = "data/uploads"

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")


settings = Settings()
