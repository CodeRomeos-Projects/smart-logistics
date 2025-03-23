<?php

namespace Database\Seeders;

use App\Models\CompanyCategory;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class CompanyCategorySeeder extends Seeder
{
	use WithoutModelEvents;

	/**
	 * Run the database seeds.
	 */
	public function run(): void
	{

		CompanyCategory::create([
			'name' => 'Trader',
			'description' => 'Trader',
		]);

		CompanyCategory::create([
			'name' => 'End User',
			'description' => 'End User',
		]);

		CompanyCategory::create([
			'name' => 'Transporter',
			'description' => 'Transporter',
		]);

		CompanyCategory::create([
			'name' => 'Portal',
			'description' => 'Portal',
		]);
	}
}
