<?php
namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Attendance;
use App\Models\Employee;
use Illuminate\Http\Request;
use Carbon\Carbon;

class AttendanceController extends Controller
{
    public function index(Request $request)
    {
        $query = Attendance::with(['employee.user']);

        if ($request->employee_id) {
            $query->where('employee_id', $request->employee_id);
        }

        if ($request->date) {
            $query->where('date', $request->date);
        }

        if ($request->status) {
            $query->where('status', $request->status);
        }

        $attendances = $query->orderBy('date', 'desc')
            ->orderBy('check_in', 'desc')
            ->paginate(20);

        return response()->json($attendances);
    }

    public function getDashboardStats()
    {
        $today = Carbon::today();
        $thisMonth = Carbon::now()->startOfMonth();

        $stats = [
            'today_present' => Attendance::whereDate('date', $today)->count(),
            'today_late' => Attendance::whereDate('date', $today)
                ->where('status', 'late')->count(),
            'month_total_attendance' => Attendance::where('date', '>=', $thisMonth)->count(),
            'active_employees' => Employee::where('is_active', true)->count(),
            'project_employees' => Employee::where('type', 'project')
                ->where('is_active', true)->count(),
            'freelance_employees' => Employee::where('type', 'freelance')
                ->where('is_active', true)->count(),
        ];

        return response()->json($stats);
    }
}
