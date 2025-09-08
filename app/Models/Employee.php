<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Carbon\Carbon;

class Employee extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'employee_id',
        'type',
        'daily_salary',
        'monthly_salary',
        'start_date',
        'project_end_date',
        'work_days_completed',
        'last_break_start',
        'is_active',
    ];

    protected $casts = [
        'start_date' => 'date',
        'project_end_date' => 'date',
        'last_break_start' => 'date',
        'daily_salary' => 'decimal:2',
        'monthly_salary' => 'decimal:2',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function attendances()
    {
        return $this->hasMany(Attendance::class);
    }

    public function overtimes()
    {
        return $this->hasMany(Overtime::class);
    }

    public function leaves()
    {
        return $this->hasMany(Leave::class);
    }

    public function payrolls()
    {
        return $this->hasMany(Payroll::class);
    }

    public function isProjectEmployee()
    {
        return $this->type === 'project';
    }

    public function isFreelance()
    {
        return $this->type === 'freelance';
    }

    public function needsBreak()
    {
        return $this->isProjectEmployee() && $this->work_days_completed >= 40;
    }

    public function isOnBreak()
    {
        if (!$this->last_break_start) {
            return false;
        }
        
        $breakEnd = $this->last_break_start->addDays(14);
        return Carbon::now()->lessThan($breakEnd);
    }
}
