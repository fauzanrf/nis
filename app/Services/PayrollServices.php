<?php
namespace App\Services;

use App\Models\Employee;
use App\Models\Attendance;
use App\Models\Overtime;
use App\Models\Payroll;
use Carbon\Carbon;

class PayrollService
{
    public function calculateFreelanceWeeklyPay(Employee $employee, Carbon $weekStart)
    {
        $weekEnd = $weekStart->copy()->endOfWeek();
        
        $attendanceDays = Attendance::where('employee_id', $employee->id)
            ->whereBetween('date', [$weekStart, $weekEnd])
            ->count();

        $overtimeAmount = Overtime::where('employee_id', $employee->id)
            ->where('status', 'approved')
            ->whereBetween('date', [$weekStart, $weekEnd])
            ->sum('total_amount');

        $basePay = $attendanceDays * $employee->daily_salary;
        $totalPay = $basePay + $overtimeAmount;

        return [
            'attendance_days' => $attendanceDays,
            'base_pay' => $basePay,
            'overtime_amount' => $overtimeAmount,
            'total_pay' => $totalPay,
        ];
    }

    public function calculateProjectMonthlyPay(Employee $employee, Carbon $monthStart)
    {
        $monthEnd = $monthStart->copy()->endOfMonth();
        $workingDaysInMonth = $this->getWorkingDaysInMonth($monthStart);
        
        $attendanceDays = Attendance::where('employee_id', $employee->id)
            ->whereBetween('date', [$monthStart, $monthEnd])
            ->count();

        $overtimeAmount = Overtime::where('employee_id', $employee->id)
            ->where('status', 'approved')
            ->whereBetween('date', [$monthStart, $monthEnd])
            ->sum('total_amount');

        $baseSalary = $employee->monthly_salary;
        $dailyRate = $baseSalary / $workingDaysInMonth;
        $deduction = ($workingDaysInMonth - $attendanceDays) * $dailyRate;
        $totalPay = $baseSalary - $deduction + $overtimeAmount;

        return [
            'working_days_in_month' => $workingDaysInMonth,
            'attendance_days' => $attendanceDays,
            'base_salary' => $baseSalary,
            'deduction_amount' => $deduction,
            'overtime_amount' => $overtimeAmount,
            'total_pay' => $totalPay,
        ];
    }

    private function getWorkingDaysInMonth(Carbon $month)
    {
        $start = $month->copy()->startOfMonth();
        $end = $month->copy()->endOfMonth();
        $workingDays = 0;

        while ($start->lte($end)) {
            if (!$start->isSunday()) { // Assuming Sunday is off
                $workingDays++;
            }
            $start->addDay();
        }

        return $workingDays;
    }
}