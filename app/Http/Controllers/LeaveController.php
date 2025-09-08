<?php
namespace App\Http\Controllers;

use App\Models\Leave;
use Illuminate\Http\Request;
use Carbon\Carbon;

class LeaveController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'start_date' => 'required|date|after_or_equal:today',
            'end_date' => 'required|date|after_or_equal:start_date',
            'type' => 'required|in:sick,annual,personal,weekly_off',
            'reason' => 'required|string|max:500',
        ]);

        $employee = $request->user()->employee;

        // Only project employees can apply for leaves
        if (!$employee->isProjectEmployee()) {
            return response()->json([
                'message' => 'Leave applications are only available for project employees'
            ], 422);
        }

        $startDate = Carbon::parse($request->start_date);
        $endDate = Carbon::parse($request->end_date);
        $totalDays = $startDate->diffInDays($endDate) + 1;

        // Check for weekly off limit (1 day per week)
        if ($request->type === 'weekly_off') {
            $weeklyOffsThisWeek = Leave::where('employee_id', $employee->id)
                ->where('type', 'weekly_off')
                ->where('status', '!=', 'rejected')
                ->whereBetween('start_date', [
                    $startDate->startOfWeek(),
                    $startDate->endOfWeek()
                ])
                ->count();

            if ($weeklyOffsThisWeek >= 1 || $totalDays > 1) {
                return response()->json([
                    'message' => 'You can only apply for 1 day weekly off per week'
                ], 422);
            }
        }

        $leave = Leave::create([
            'employee_id' => $employee->id,
            'start_date' => $request->start_date,
            'end_date' => $request->end_date,
            'total_days' => $totalDays,
            'type' => $request->type,
            'reason' => $request->reason,
        ]);

        return response()->json([
            'message' => 'Leave application submitted',
            'leave' => $leave
        ]);
    }

    public function index(Request $request)
    {
        $employee = $request->user()->employee;
        
        $leaves = Leave::where('employee_id', $employee->id)
            ->orderBy('created_at', 'desc')
            ->paginate(20);

        return response()->json($leaves);
    }
}