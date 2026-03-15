<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Http\Resources\CompanyResource;
use App\Repositories\CompanyRepository;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CompanyController extends Controller
{
    public function __construct(
        private CompanyRepository $companyRepository
    ) {
    }

    public function search(Request $request): JsonResponse
    {
        $query = $request->input('q', '');

        if (strlen($query) < 2) {
            return response()->json(['data' => []]);
        }

        $companies = $this->companyRepository->searchByName($query, 10);

        return response()->json([
            'data' => CompanyResource::collection($companies),
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:companies,name',
        ]);

        $company = $this->companyRepository->create($validated);

        return response()->json([
            'data' => new CompanyResource($company),
            'message' => 'Company created successfully',
        ], 201);
    }
}
