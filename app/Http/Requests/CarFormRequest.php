<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class CarFormRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array|string>
     */
    public function rules(): array
    {
        return [
            'model' => 'required|string',
            'size' => 'required|string',
            'color' => 'required|string',
            'fuel' => 'required|string',
            'manufacturer_id' => 'integer|exists:manufacturers,id|nullable',
            'dealer_id' => 'integer|exists:dealers,id|nullable',
        ];
    }
}
