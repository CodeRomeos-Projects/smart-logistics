<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Http\Resources\UserResource;
use App\Models\Company;
use App\Repositories\UserRepository;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class UserController extends Controller
{
    public function __construct(
        private UserRepository $userRepository
    ) {
    }

    public function search(Request $request): JsonResponse
    {
        $query = $request->input('q', '');

        if (strlen($query) < 2) {
            return response()->json(['data' => []]);
        }

        $users = $this->userRepository->search($query, 10);

        return response()->json([
            'data' => UserResource::collection($users),
        ]);
    }

    public function searchByCompany(Request $request, Company $company): JsonResponse
    {
        $query = $request->input('q', '');

        if (strlen($query) < 2) {
            return response()->json(['data' => []]);
        }

        $users = $this->userRepository->searchByCompany($company->id, $query, 10);

        return response()->json([
            'data' => UserResource::collection($users),
        ]);
    }
}
