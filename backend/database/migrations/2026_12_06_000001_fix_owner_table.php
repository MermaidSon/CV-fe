<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // The original migration created a singular "owner" table, but the
        // seeder and code conventions expect "owners". Rename if needed.
        if (Schema::hasTable('owner') && !Schema::hasTable('owners')) {
            Schema::rename('owner', 'owners');
        }

        if (Schema::hasTable('owners') && !Schema::hasColumn('owners', 'summary')) {
            Schema::table('owners', function (Blueprint $table) {
                $table->text('summary')->nullable()->after('position');
            });
        }
    }

    public function down(): void
    {
        if (Schema::hasColumn('owners', 'summary')) {
            Schema::table('owners', function (Blueprint $table) {
                $table->dropColumn('summary');
            });
        }

        if (Schema::hasTable('owners') && !Schema::hasTable('owner')) {
            Schema::rename('owners', 'owner');
        }
    }
};
