<?php
namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Overtime;
use Illuminate\Http\Request;

class OvertimeController extends Controller
{
    public function index()
    {
        $overtimes = Overtime::with(['employee.user'])
            ->orderBy('created_at', 'desc')
            ->paginate(20);

        return response()->json($overtimes);
    }

    public function updateStatus(Request $request, Overtime $overtime)
    {
        $request->validate([
            'status' => 'required|in:approved,rejected',
        ]);

        $overtime->update([
            'status' => $request->status,
        ]);

        return response()->json([
            'message' => 'Overtime status updated successfully',
            'overtime' => $overtime->load('employee.user')
        ]);
    }
}