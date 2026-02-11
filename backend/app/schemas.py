from pydantic import BaseModel, EmailStr, Field, field_serializer
from datetime import date, datetime
from typing import Optional
from enum import Enum

class AttendanceStatusEnum(str, Enum):
    PRESENT = "Present"
    ABSENT = "Absent"

class EmployeeBase(BaseModel):
    employee_id: str = Field(..., min_length=1, description="Unique employee identifier")
    full_name: str = Field(..., min_length=1, description="Employee full name")
    email: EmailStr
    department: str = Field(..., min_length=1, description="Employee department")

class EmployeeCreate(EmployeeBase):
    pass

class EmployeeResponse(EmployeeBase):
    id: int
    created_at: Optional[datetime] = None
    
    @field_serializer('created_at')
    def serialize_created_at(self, value: Optional[datetime], _info) -> Optional[str]:
        if value is None:
            return None
        return value.isoformat()
    
    class Config:
        from_attributes = True

class AttendanceBase(BaseModel):
    employee_id: str = Field(..., min_length=1, description="Employee ID")
    date: date
    status: AttendanceStatusEnum

class AttendanceCreate(AttendanceBase):
    pass

class AttendanceResponse(AttendanceBase):
    id: int
    created_at: Optional[datetime] = None
    
    @field_serializer('created_at')
    def serialize_created_at(self, value: Optional[datetime], _info) -> Optional[str]:
        if value is None:
            return None
        return value.isoformat()
    
    class Config:
        from_attributes = True
