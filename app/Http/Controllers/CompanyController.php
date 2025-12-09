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
}
