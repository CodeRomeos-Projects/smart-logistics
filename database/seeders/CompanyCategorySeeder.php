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

		CompanyCategory::firstOrCreate(['name' => 'Trader'], [
			'description' => 'Trader',
		]);

		CompanyCategory::firstOrCreate(['name' => 'End User'], [
			'description' => 'End User',
		]);

		CompanyCategory::firstOrCreate(['name' => 'Transporter'], [
			'description' => 'Transporter',
		]);

		CompanyCategory::firstOrCreate(['name' => 'Portal'], [
			'description' => 'Portal',
		]);
	}
}
