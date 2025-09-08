<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\AttendanceController;
use App\Http\Controllers\OvertimeController;
use App\Http\Controllers\LeaveController;
use App\Http\Controllers\PayrollController;
use App\Http\Controllers\Admin\EmployeeController;

Route::post('login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('logout', [AuthController::class, 'logout']);
    Route::get('me', [AuthController::class, 'me']);
    
    // Attendance routes
    Route::post('attendance/check-in', [AttendanceController::class, 'checkIn']);
    Route::post('attendance/check-out', [AttendanceController::class, 'checkOut']);
    Route::get('attendance', [AttendanceController::class, 'getAttendances']);
    Route::get('attendance/today', [AttendanceController::class, 'getTodayAttendance']);
    
    // Overtime routes
    Route::post('overtime', [OvertimeController::class, 'store']);
    Route::get('overtime', [OvertimeController::class, 'index']);
    
    // Leave routes
    Route::post('leave', [LeaveController::class, 'store']);
    Route::get('leave', [LeaveController::class, 'index']);
    
    // Payroll routes
    Route::get('earnings', [PayrollController::class, 'getEarnings']);
    
    // Admin routes
    Route::middleware('admin')->prefix('admin')->group(function () {
        Route::resource('employees', EmployeeController::class);
        Route::put('employees/{employee}/salary', [EmployeeController::class, 'updateSalary']);
    });
});

Route::middleware('auth:sanctum')->group(function () {
    // ... existing routes ...
    
    // Admin routes
    Route::middleware('admin')->prefix('admin')->group(function () {
        Route::get('dashboard', [App\Http\Controllers\Admin\DashboardController::class, 'index']);
        
        // Employee management
        Route::resource('employees', App\Http\Controllers\Admin\EmployeeController::class);
        Route::put('employees/{employee}/salary', [App\Http\Controllers\Admin\EmployeeController::class, 'updateSalary']);
        
        // Attendance management
        Route::get('attendances', [App\Http\Controllers\Admin\AttendanceController::class, 'index']);
        Route::get('attendance-stats', [App\Http\Controllers\Admin\AttendanceController::class, 'getDashboardStats']);
        
        // Leave management
        Route::get('leaves', [App\Http\Controllers\Admin\LeaveController::class, 'index']);
        Route::put('leaves/{leave}/status', [App\Http\Controllers\Admin\LeaveController::class, 'updateStatus']);
        
        // Overtime management
        Route::get('overtimes', [App\Http\Controllers\Admin\OvertimeController::class, 'index']);
        Route::put('overtimes/{overtime}/status', [App\Http\Controllers\Admin\OvertimeController::class, 'updateStatus']);
        
        // Payroll management
        Route::get('payrolls', [App\Http\Controllers\Admin\PayrollController::class, 'index']);
        Route::post('payrolls/generate-monthly', [App\Http\Controllers\Admin\PayrollController::class, 'generateMonthlyPayroll']);
        Route::post('payrolls/generate-weekly', [App\Http\Controllers\Admin\PayrollController::class, 'generateWeeklyPayroll']);
        Route::put('payrolls/{payroll}/status', [App\Http\Controllers\Admin\PayrollController::class, 'updateStatus']);
    });
});
