from abc import ABC, abstractmethod

class IStorageProvider(ABC):
    @abstractmethod
    async def upload_file(self, filename: str, content: bytes) -> str:
        """Uploads a file and returns the URI/path string."""
        pass
        
    @abstractmethod
    async def delete_file(self, file_path: str) -> bool:
        """Deletes a file by its URI/path string."""
        pass
