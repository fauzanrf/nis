<?php

namespace App\Http\Controllers;

use App\Models\Payroll;
use App\Models\Attendance;
use App\Models\Overtime;
use Illuminate\Http\Request;
use Carbon\Carbon;

class PayrollController extends Controller
{
    public function getEarnings(Request $request)
    {
        $employee = $request->user()->employee;
        $month = $request->get('month', Carbon::now()->month);
        $year = $request->get('year', Carbon::now()->year);

        if ($employee->isFreelance()) {
            return $this->getFreelanceWeeklyEarnings($employee, $month, $year);
        } else {
            return $this->getProjectMonthlyEarnings($employee, $month, $year);
        }
    }

    private function getFreelanceWeeklyEarnings($employee, $month, $year)
    {
        $startOfMonth = Carbon::create($year, $month, 1);
        $endOfMonth = $startOfMonth->copy()->endOfMonth();

        $attendances = Attendance::where('employee_id', $employee->id)
            ->whereBetween('date', [$startOfMonth, $endOfMonth])
            ->get();

        $overtimes = Overtime::where('employee_id', $employee->id)
            ->where('status', 'approved')
            ->whereBetween('date', [$startOfMonth, $endOfMonth])
            ->get();

        $totalWorkingDays = $attendances->count();
        $baseSalary = $totalWorkingDays * $employee->daily_salary;
        $overtimeAmount = $overtimes->sum('total_amount');
        $totalEarnings = $baseSalary + $overtimeAmount;

        return response()->json([
            'period' => $startOfMonth->format('F Y'),
            'total_working_days' => $totalWorkingDays,
            'daily_rate' => $employee->daily_salary,
            'base_salary' => $baseSalary,
            'overtime_amount' => $overtimeAmount,
            'total_earnings' => $totalEarnings,
            'attendances' => $attendances,
            'overtimes' => $overtimes
        ]);
    }

    private function getProjectMonthlyEarnings($employee, $month, $year)
    {
        $payroll = Payroll::where('employee_id', $employee->id)
            ->whereMonth('period_start', $month)
            ->whereYear('period_start', $year)
            ->first();

        if (!$payroll) {
            return response()->json([
                'message' => 'Payroll not generated yet for this period',
                'monthly_salary' => $employee->monthly_salary
            ]);
        }

        return response()->json([
            'payroll' => $payroll
        ]);
    }
}