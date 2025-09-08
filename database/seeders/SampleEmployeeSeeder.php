<?php
namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Employee;
use Illuminate\Support\Facades\Hash;

class SampleEmployeeSeeder extends Seeder
{
    public function run()
    {
        // Sample Project Employee
        $projectUser = User::create([
            'name' => 'Agfan Renaldi',
            'email' => 'agfan@nis.co.id',
            'password' => Hash::make('Nusa2025'),
            'role' => 'employee',
        ]);

        Employee::create([
            'user_id' => $projectUser->id,
            'employee_id' => 'EMP001',
            'type' => 'project',
            'monthly_salary' => 5000000.00,
            'start_date' => now()->subDays(30),
            'project_end_date' => now()->addDays(100),
        ]);

        // Sample Freelance Employee
        $freelanceUser = User::create([
            'name' => 'Alfi Hamda Anfas',
            'email' => 'alfihamda@nis.co.id',
            'password' => Hash::make('Nusa2025'),
            'role' => 'employee',
        ]);

        Employee::create([
            'user_id' => $freelanceUser->id,
            'employee_id' => 'EMP002',
            'type' => 'freelance',
            'daily_salary' => 200000.00,
            'start_date' => now()->subDays(15),
        ]);
    }
}
