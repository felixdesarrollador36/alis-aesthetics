<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ScheduleClosure extends Model
{
    protected $fillable = ['starts_on', 'ends_on', 'reason'];
}