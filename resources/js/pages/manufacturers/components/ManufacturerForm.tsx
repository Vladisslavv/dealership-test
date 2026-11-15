import InputBox from "@/components/ui/input-box";
import {Input} from "@/components/ui/input";
import {Button} from "@/components/ui/button";
import React from "react";
import {ManufacturersForm, Option} from "@/types/general";
import type { Errors } from '@inertiajs/core';

type DealerFormProps = {
    data: ManufacturersForm,
    errors: Errors,
    handleChange: (e: React.ChangeEvent<HTMLInputElement|HTMLSelectElement>|React.ChangeEvent<HTMLTextAreaElement>) => void,
    submit: (e: React.SubmitEvent) => void,
    countries: Option[],
};

export default function ManufacturerForm({ data, errors, handleChange, submit, countries }: DealerFormProps) {
    console.log(countries);
    return (
        <>
            <form className="mt-6" onSubmit={submit}>
                <InputBox id="name" label="Name" errorMessage={errors.name}>
                    <Input
                        id="name"
                        name="name"
                        value={data.name}
                        onChange={handleChange}
                        required
                        autoComplete="name"
                        placeholder="Manufacturer name"
                    />
                </InputBox>

                <InputBox id="country" label="Country">
                    <select className="p-4 border-1 rounded-lg" name="country" value={data.country} onChange={handleChange}>
                        <option value="">Select country</option>
                        {
                            countries.map(country => (
                                <option key={country.id} value={country.id}>{country.name}</option>
                            ))
                        }
                    </select>
                </InputBox>

                <Button className="w-full cursor-pointer" type="submit">Submit</Button>
            </form>
        </>
    );
}
