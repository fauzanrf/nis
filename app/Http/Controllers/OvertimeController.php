<?php

namespace App\Http\Controllers;

use App\Models\Overtime;
use Illuminate\Http\Request;
use Carbon\Carbon;

class OvertimeController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'date' => 'required|date',
            'start_time' => 'required|date_format:H:i',
            'end_time' => 'required|date_format:H:i|after:start_time',
            'description' => 'nullable|string',
        ]);

        $employee = $request->user()->employee;
        
        $startTime = Carbon::createFromFormat('H:i', $request->start_time);
        $endTime = Carbon::createFromFormat('H:i', $request->end_time);
        $durationMinutes = $endTime->diffInMinutes($startTime);
        
        // Calculate overtime rate (example: 1.5x daily rate for hourly)
        $hourlyRate = $employee->isFreelance() 
            ? ($employee->daily_salary / 8) * 1.5 
            : ($employee->monthly_salary / 30 / 8) * 1.5;
            
        $totalAmount = ($durationMinutes / 60) * $hourlyRate;

        $overtime = Overtime::create([
            'employee_id' => $employee->id,
            'date' => $request->date,
            'start_time' => $request->start_time,
            'end_time' => $request->end_time,
            'duration_minutes' => $durationMinutes,
            'overtime_rate' => $hourlyRate,
            'total_amount' => $totalAmount,
            'description' => $request->description,
        ]);

        return response()->json([
            'message' => 'Overtime request submitted',
            'overtime' => $overtime
        ]);
    }

    public function index(Request $request)
    {
        $employee = $request->user()->employee;
        
        $overtimes = Overtime::where('employee_id', $employee->id)
            ->orderBy('date', 'desc')
            ->paginate(20);

        return response()->json($overtimes);
    }
}