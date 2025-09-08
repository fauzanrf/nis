<?php
namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Employee;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class EmployeeController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users',
            'password' => 'required|string|min:6',
            'employee_id' => 'required|string|unique:employees',
            'type' => 'required|in:project,freelance',
            'daily_salary' => 'required_if:type,freelance|nullable|numeric',
            'monthly_salary' => 'required_if:type,project|nullable|numeric',
            'start_date' => 'required|date',
            'project_end_date' => 'required_if:type,project|nullable|date|after:start_date',
        ]);

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'role' => 'employee',
        ]);

        $employee = Employee::create([
            'user_id' => $user->id,
            'employee_id' => $request->employee_id,
            'type' => $request->type,
            'daily_salary' => $request->daily_salary,
            'monthly_salary' => $request->monthly_salary,
            'start_date' => $request->start_date,
            'project_end_date' => $request->project_end_date,
        ]);

        return response()->json([
            'message' => 'Employee created successfully',
            'employee' => $employee->load('user')
        ]);
    }

    public function index()
    {
        $employees = Employee::with('user')->paginate(20);
        return response()->json($employees);
    }

    public function show(Employee $employee)
    {
        return response()->json([
            'employee' => $employee->load('user', 'attendances', 'leaves', 'overtimes')
        ]);
    }

    public function updateSalary(Request $request, Employee $employee)
    {
        $request->validate([
            'daily_salary' => 'required_if:type,freelance|nullable|numeric',
            'monthly_salary' => 'required_if:type,project|nullable|numeric',
        ]);

        $employee->update([
            'daily_salary' => $request->daily_salary,
            'monthly_salary' => $request->monthly_salary,
        ]);

        return response()->json([
            'message' => 'Salary updated successfully',
            'employee' => $employee
        ]);
    }
}