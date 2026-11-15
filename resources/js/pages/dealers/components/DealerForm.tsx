import InputBox from "@/components/ui/input-box";
import {Input} from "@/components/ui/input";
import {Button} from "@/components/ui/button";
import React from "react";
import {DealersForm, Option} from "@/types/general";
import type { Errors } from '@inertiajs/core';

type DealerFormProps = {
    data: DealersForm,
    errors: Errors,
    handleChange: (e: React.ChangeEvent<HTMLInputElement|HTMLSelectElement>|React.ChangeEvent<HTMLTextAreaElement>) => void,
    submit: (e: React.SubmitEvent) => void,
    cities: Option[],
    countries: Option[],
};

export default function DealerForm({ data, errors, handleChange, submit, cities, countries }: DealerFormProps) {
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
                        placeholder="Dealer name"
                    />
                </InputBox>

                <InputBox id="employees_amount" label="Employees amount" errorMessage={errors.name}>
                    <Input
                        id="employees_amount"
                        name="employees_amount"
                        type="number"
                        value={data.employees_amount}
                        onChange={handleChange}
                        required
                        autoComplete="employees_amount"
                        placeholder="DEmployees amount"
                    />
                </InputBox>

                <InputBox id="city" label="City">
                    <select className="p-4 border-1 rounded-lg" name="city" value={data.city} onChange={handleChange}>
                        <option value="">Select city</option>
                        {
                            cities.map(city => (
                                <option key={city.id} value={city.id}>{city.name}</option>
                            ))
                        }
                    </select>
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
