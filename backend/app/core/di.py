from app.domain.interfaces.storage import IStorageProvider
from app.infrastructure.local_storage import LocalStorageProvider
from app.core.config import settings

def get_storage_provider() -> IStorageProvider:
    if settings.STORAGE_TYPE == "S3":
        # We would return S3StorageProvider() here
        pass
    
    return LocalStorageProvider(base_dir=settings.STORAGE_DIR)
