<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('events', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->foreignId('venue_id')->nullable()->constrained()->nullOnDelete();
            $table->string('name');
            $table->enum('type', ['Wedding', 'Birthday', 'Conference', 'Graduation Party', 'Corporate Event', 'Concert']);
            $table->date('date');
            $table->string('city');
            $table->unsignedInteger('guest_count');
            $table->decimal('budget_ceiling', 10, 2);
            $table->text('notes')->nullable();
            $table->enum('status', ['Planning', 'Confirmed', 'Invitations sent', 'Completed', 'Cancelled'])->default('Planning');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('events');
    }
};
