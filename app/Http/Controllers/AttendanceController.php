<?php
namespace App\Http\Controllers;

use App\Models\Attendance;
use App\Models\Employee;
use Illuminate\Http\Request;
use Carbon\Carbon;

class AttendanceController extends Controller
{
    public function checkIn(Request $request)
    {
        $request->validate([
            'latitude' => 'required|numeric',
            'longitude' => 'required|numeric',
            'location_address' => 'nullable|string',
        ]);

        $employee = $request->user()->employee;
        $today = Carbon::today();

        // Check if already checked in today
        $existingAttendance = Attendance::where('employee_id', $employee->id)
            ->where('date', $today)
            ->first();

        if ($existingAttendance) {
            return response()->json([
                'message' => 'Already checked in today'
            ], 422);
        }

        // Check if employee is on break (for project employees)
        if ($employee->isProjectEmployee() && $employee->isOnBreak()) {
            return response()->json([
                'message' => 'You are currently on break period'
            ], 422);
        }

        $attendance = Attendance::create([
            'employee_id' => $employee->id,
            'date' => $today,
            'check_in' => Carbon::now()->format('H:i:s'),
            'latitude' => $request->latitude,
            'longitude' => $request->longitude,
            'location_address' => $request->location_address,
            'status' => Carbon::now()->format('H:i:s') > '09:00:00' ? 'late' : 'present',
        ]);

        // Update work days for project employees
        if ($employee->isProjectEmployee()) {
            $employee->increment('work_days_completed');
        }

        return response()->json([
            'message' => 'Check-in successful',
            'attendance' => $attendance
        ]);
    }

    public function checkOut(Request $request)
    {
        $employee = $request->user()->employee;
        $today = Carbon::today();

        $attendance = Attendance::where('employee_id', $employee->id)
            ->where('date', $today)
            ->first();

        if (!$attendance) {
            return response()->json([
                'message' => 'No check-in record found for today'
            ], 422);
        }

        if ($attendance->check_out) {
            return response()->json([
                'message' => 'Already checked out today'
            ], 422);
        }

        $attendance->update([
            'check_out' => Carbon::now()->format('H:i:s')
        ]);

        return response()->json([
            'message' => 'Check-out successful',
            'attendance' => $attendance
        ]);
    }

    public function getAttendances(Request $request)
    {
        $employee = $request->user()->employee;
        
        $attendances = Attendance::where('employee_id', $employee->id)
            ->orderBy('date', 'desc')
            ->paginate(20);

        return response()->json($attendances);
    }

    public function getTodayAttendance(Request $request)
    {
        $employee = $request->user()->employee;
        $today = Carbon::today();

        $attendance = Attendance::where('employee_id', $employee->id)
            ->where('date', $today)
            ->first();

        return response()->json([
            'attendance' => $attendance
        ]);
    }
}