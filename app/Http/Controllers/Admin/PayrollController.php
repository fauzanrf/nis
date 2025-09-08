<?php
namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Payroll;
use App\Models\Employee;
use App\Models\Attendance;
use App\Models\Overtime;
use Illuminate\Http\Request;
use Carbon\Carbon;

class PayrollController extends Controller
{
    public function generateMonthlyPayroll(Request $request)
    {
        $request->validate([
            'month' => 'required|integer|between:1,12',
            'year' => 'required|integer',
            'employee_id' => 'nullable|exists:employees,id',
        ]);

        $month = $request->month;
        $year = $request->year;
        $startDate = Carbon::create($year, $month, 1);
        $endDate = $startDate->copy()->endOfMonth();

        $query = Employee::where('type', 'project')->where('is_active', true);
        
        if ($request->employee_id) {
            $query->where('id', $request->employee_id);
        }

        $employees = $query->get();
        $payrolls = [];

        foreach ($employees as $employee) {
            // Check if payroll already exists
            $existingPayroll = Payroll::where('employee_id', $employee->id)
                ->where('period_start', $startDate)
                ->first();

            if ($existingPayroll) {
                continue;
            }

            $attendances = Attendance::where('employee_id', $employee->id)
                ->whereBetween('date', [$startDate, $endDate])
                ->count();

            $approvedOvertimes = Overtime::where('employee_id', $employee->id)
                ->where('status', 'approved')
                ->whereBetween('date', [$startDate, $endDate])
                ->sum('total_amount');

            $totalWorkingDays = $startDate->daysInMonth - 8; // Assuming 8 Sundays
            $baseSalary = $employee->monthly_salary;
            
            // Calculate deduction for missed days
            $missedDays = $totalWorkingDays - $attendances;
            $deductionAmount = ($baseSalary / $totalWorkingDays) * $missedDays;
            
            $totalSalary = $baseSalary + $approvedOvertimes - $deductionAmount;

            $payroll = Payroll::create([
                'employee_id' => $employee->id,
                'period_start' => $startDate,
                'period_end' => $endDate,
                'total_working_days' => $totalWorkingDays,
                'total_present_days' => $attendances,
                'base_salary' => $baseSalary,
                'overtime_amount' => $approvedOvertimes,
                'deduction_amount' => $deductionAmount,
                'total_salary' => $totalSalary,
            ]);

            $payrolls[] = $payroll;
        }

        return response()->json([
            'message' => 'Payroll generated successfully',
            'payrolls' => $payrolls
        ]);
    }

    public function generateWeeklyPayroll(Request $request)
    {
        $request->validate([
            'week_start' => 'required|date',
            'employee_id' => 'nullable|exists:employees,id',
        ]);

        $weekStart = Carbon::parse($request->week_start)->startOfWeek();
        $weekEnd = $weekStart->copy()->endOfWeek();

        $query = Employee::where('type', 'freelance')->where('is_active', true);
        
        if ($request->employee_id) {
            $query->where('id', $request->employee_id);
        }

        $employees = $query->get();
        $payrolls = [];

        foreach ($employees as $employee) {
            // Check if payroll already exists
            $existingPayroll = Payroll::where('employee_id', $employee->id)
                ->where('period_start', $weekStart)
                ->first();

            if ($existingPayroll) {
                continue;
            }

            $attendances = Attendance::where('employee_id', $employee->id)
                ->whereBetween('date', [$weekStart, $weekEnd])
                ->count();

            $approvedOvertimes = Overtime::where('employee_id', $employee->id)
                ->where('status', 'approved')
                ->whereBetween('date', [$weekStart, $weekEnd])
                ->sum('total_amount');

            $baseSalary = $attendances * $employee->daily_salary;
            $totalSalary = $baseSalary + $approvedOvertimes;

            $payroll = Payroll::create([
                'employee_id' => $employee->id,
                'period_start' => $weekStart,
                'period_end' => $weekEnd,
                'total_working_days' => 7, // Week has 7 days
                'total_present_days' => $attendances,
                'base_salary' => $baseSalary,
                'overtime_amount' => $approvedOvertimes,
                'deduction_amount' => 0,
                'total_salary' => $totalSalary,
            ]);

            $payrolls[] = $payroll;
        }

        return response()->json([
            'message' => 'Weekly payroll generated successfully',
            'payrolls' => $payrolls
        ]);
    }

    public function index()
    {
        $payrolls = Payroll::with(['employee.user'])
            ->orderBy('period_start', 'desc')
            ->paginate(20);

        return response()->json($payrolls);
    }

    public function updateStatus(Request $request, Payroll $payroll)
    {
        $request->validate([
            'status' => 'required|in:processed,paid',
        ]);

        $updateData = ['status' => $request->status];
        
        if ($request->status === 'paid') {
            $updateData['paid_at'] = now();
        }

        $payroll->update($updateData);

        return response()->json([
            'message' => 'Payroll status updated successfully',
            'payroll' => $payroll->load('employee.user')
        ]);
    }
}