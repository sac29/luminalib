from app.domain.interfaces.storage import IStorageProvider
import os
import aiofiles
import uuid

class LocalStorageProvider(IStorageProvider):
    def __init__(self, base_dir: str = "/storage"):
        self.base_dir = base_dir
        if not os.path.exists(self.base_dir):
            os.makedirs(self.base_dir, exist_ok=True)

    async def upload_file(self, filename: str, content: bytes) -> str:
        unique_filename = f"{uuid.uuid4()}_{filename}"
        file_path = os.path.join(self.base_dir, unique_filename)
        
        async with aiofiles.open(file_path, 'wb') as out_file:
            await out_file.write(content)
            
        return file_path

    async def delete_file(self, file_path: str) -> bool:
        if os.path.exists(file_path):
            os.remove(file_path)
            return True
        return False
