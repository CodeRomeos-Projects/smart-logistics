<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Repositories\VesselRepository;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class VesselController extends Controller
{
    public function __construct(
        private VesselRepository $vesselRepository
    ) {
    }

    public function index(Request $request)
    {
        $vessels = \App\Models\Vessel::with('createdBy')
            ->latest()
            ->paginate(15);

        return \Inertia\Inertia::render('Vessels/Index', [
            'vessels' => \App\Http\Resources\VesselResource::collection($vessels),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'arrival_date' => 'nullable|date',
            'port' => 'nullable|string|max:255',
            'total_capacity' => 'required|numeric|min:0.01',
        ]);

        $validated['status'] = 'active';
        $validated['created_by'] = \Illuminate\Support\Facades\Auth::id();

        \App\Models\Vessel::create($validated);

        return redirect()->back()->with('success', 'Vessel created successfully.');
    }

    public function search(Request $request): JsonResponse
    {
        $query = $request->input('q', '');

        if (strlen($query) < 2) {
            return response()->json(['data' => []]);
        }

        $vessels = $this->vesselRepository->search($query);

        return response()->json([
            'data' => $vessels->map(fn ($vessel) => [
                'uuid' => $vessel->uuid,
                'name' => $vessel->name,
            ]),
        ]);
    }
}
