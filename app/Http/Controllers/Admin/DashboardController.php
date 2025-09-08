<?php
namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Attendance;
use App\Models\Employee;
use App\Models\Leave;
use App\Models\Overtime;
use Illuminate\Http\Request;
use Carbon\Carbon;

class DashboardController extends Controller
{
    public function index()
    {
        $today = Carbon::today();
        $thisMonth = Carbon::now()->startOfMonth();
        $thisWeek = Carbon::now()->startOfWeek();

        $stats = [
            'total_employees' => Employee::where('is_active', true)->count(),
            'project_employees' => Employee::where('type', 'project')
                ->where('is_active', true)->count(),
            'freelance_employees' => Employee::where('type', 'freelance')
                ->where('is_active', true)->count(),
            
            'today_attendance' => [
                'present' => Attendance::whereDate('date', $today)->count(),
                'late' => Attendance::whereDate('date', $today)
                    ->where('status', 'late')->count(),
                'absent' => Employee::where('is_active', true)->count() - 
                           Attendance::whereDate('date', $today)->count(),
            ],
            
            'pending_approvals' => [
                'leaves' => Leave::where('status', 'pending')->count(),
                'overtimes' => Overtime::where('status', 'pending')->count(),
            ],
            
            'this_month_stats' => [
                'total_attendance' => Attendance::where('date', '>=', $thisMonth)->count(),
                'total_overtime_hours' => Overtime::where('status', 'approved')
                    ->where('date', '>=', $thisMonth)
                    ->sum('duration_minutes') / 60,
                'approved_leaves' => Leave::where('status', 'approved')
                    ->where('start_date', '>=', $thisMonth)->count(),
            ]
        ];

        return response()->json($stats);
    }
}