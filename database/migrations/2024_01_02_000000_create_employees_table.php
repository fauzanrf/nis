<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateEmployeesTable extends Migration
{
    public function up()
    {
        Schema::create('employees', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('employee_id')->unique();
            $table->enum('type', ['project', 'freelance']);
            $table->decimal('daily_salary', 10, 2)->nullable(); // untuk freelance
            $table->decimal('monthly_salary', 10, 2)->nullable(); // untuk project
            $table->date('start_date');
            $table->date('project_end_date')->nullable(); // untuk project worker
            $table->integer('work_days_completed')->default(0); // untuk tracking 70 hari kerja
            $table->date('last_break_start')->nullable(); // tracking libur 14 hari
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('employees');
    }
};