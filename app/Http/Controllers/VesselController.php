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
