from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from sqlalchemy import func
from typing import List, Optional
from datetime import date
from ..database import get_db
from ..models import Attendance, Employee, AttendanceStatus
from ..schemas import AttendanceCreate, AttendanceResponse

router = APIRouter(prefix="/api/attendance", tags=["attendance"])

@router.post("", response_model=AttendanceResponse, status_code=status.HTTP_201_CREATED)
def mark_attendance(attendance: AttendanceCreate, db: Session = Depends(get_db)):
    """Mark attendance for an employee"""
    # Check if employee exists
    employee = db.query(Employee).filter(Employee.employee_id == attendance.employee_id).first()
    if not employee:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Employee with ID '{attendance.employee_id}' not found"
        )
    
    try:
        # Convert string status to enum
        status_enum = AttendanceStatus.PRESENT if attendance.status.value == "Present" else AttendanceStatus.ABSENT
        
        db_attendance = Attendance(
            employee_id=attendance.employee_id,
            date=attendance.date,
            status=status_enum
        )
        db.add(db_attendance)
        db.commit()
        db.refresh(db_attendance)
        return db_attendance
    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Attendance for employee '{attendance.employee_id}' on date '{attendance.date}' already exists"
        )
    except Exception as e:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error marking attendance: {str(e)}"
        )

@router.get("/{employee_id}", response_model=List[AttendanceResponse])
def get_attendance_by_employee(
    employee_id: str, 
    start_date: Optional[date] = Query(None, description="Filter records from this date"),
    end_date: Optional[date] = Query(None, description="Filter records until this date"),
    db: Session = Depends(get_db)
):
    """Get attendance records for a specific employee with optional date filtering"""
    # Check if employee exists
    employee = db.query(Employee).filter(Employee.employee_id == employee_id).first()
    if not employee:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Employee with ID '{employee_id}' not found"
        )
    
    try:
        query = db.query(Attendance).filter(Attendance.employee_id == employee_id)
        
        # Apply date filters if provided
        if start_date:
            query = query.filter(Attendance.date >= start_date)
        if end_date:
            query = query.filter(Attendance.date <= end_date)
        
        attendance_records = query.order_by(Attendance.date.desc()).all()
        return attendance_records
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error fetching attendance records: {str(e)}"
        )

@router.get("", response_model=List[AttendanceResponse])
def get_all_attendance(
    start_date: Optional[date] = Query(None, description="Filter records from this date"),
    end_date: Optional[date] = Query(None, description="Filter records until this date"),
    db: Session = Depends(get_db)
):
    """Get all attendance records with optional date filtering"""
    try:
        query = db.query(Attendance)
        
        # Apply date filters if provided
        if start_date:
            query = query.filter(Attendance.date >= start_date)
        if end_date:
            query = query.filter(Attendance.date <= end_date)
        
        attendance_records = query.order_by(Attendance.date.desc(), Attendance.employee_id).all()
        return attendance_records
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error fetching attendance records: {str(e)}"
        )

@router.get("/stats/summary", response_model=dict)
def get_attendance_summary(
    start_date: Optional[date] = Query(None, description="Filter records from this date"),
    end_date: Optional[date] = Query(None, description="Filter records until this date"),
    db: Session = Depends(get_db)
):
    """Get attendance summary statistics"""
    try:
        query = db.query(Attendance)
        
        # Apply date filters if provided
        if start_date:
            query = query.filter(Attendance.date >= start_date)
        if end_date:
            query = query.filter(Attendance.date <= end_date)
        
        # Get total records
        total_records = query.count()
        
        # Get present and absent counts
        present_count = query.filter(Attendance.status == AttendanceStatus.PRESENT).count()
        absent_count = query.filter(Attendance.status == AttendanceStatus.ABSENT).count()
        
        # Get total employees
        total_employees = db.query(Employee).count()
        
        # Get present days per employee
        present_days_query = db.query(
            Attendance.employee_id,
            Employee.full_name,
            func.count(Attendance.id).label('present_days')
        ).join(Employee).filter(Attendance.status == AttendanceStatus.PRESENT)
        
        if start_date:
            present_days_query = present_days_query.filter(Attendance.date >= start_date)
        if end_date:
            present_days_query = present_days_query.filter(Attendance.date <= end_date)
        
        present_days_per_employee = present_days_query.group_by(
            Attendance.employee_id, Employee.full_name
        ).all()
        
        return {
            "total_records": total_records,
            "present_count": present_count,
            "absent_count": absent_count,
            "total_employees": total_employees,
            "present_days_per_employee": [
                {
                    "employee_id": row.employee_id,
                    "full_name": row.full_name,
                    "present_days": row.present_days
                }
                for row in present_days_per_employee
            ]
        }
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error fetching attendance summary: {str(e)}"
        )
