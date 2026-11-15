import InputBox from "@/components/ui/input-box";
import {Input} from "@/components/ui/input";
import {Button} from "@/components/ui/button";
import React from "react";
import {CarsForm, Option} from "@/types/general";
import type { Errors } from '@inertiajs/core';

type CarFormProps = {
    data: CarsForm,
    errors: Errors,
    handleChange: (e: React.ChangeEvent<HTMLInputElement|HTMLSelectElement>|React.ChangeEvent<HTMLTextAreaElement>) => void,
    submit: (e: React.SubmitEvent) => void,
    sizes: Option[],
    colors: Option[],
    fuel: Option[],
    manufacturers: Option[],
    dealers: Option[]
};

export default function CarForm({ data, errors, handleChange, submit, manufacturers, dealers, sizes, colors, fuel }: CarFormProps) {
    return (
        <>
            <form className="mt-6" onSubmit={submit}>
                <InputBox id="model" label="Model" errorMessage={errors.model}>
                    <Input
                        id="model"
                        name="model"
                        value={data.model}
                        onChange={handleChange}
                        required
                        autoComplete="model"
                        placeholder="Car model"
                    />
                </InputBox>

                {
                    manufacturers ? (
                        <InputBox id="manufacturer_id" label="Manufacturer">
                            <select className="p-4 border-1 rounded-lg" name="manufacturer_id"
                                    value={data.manufacturer_id}
                                    onChange={handleChange}>
                                <option value="">Select manufacturer</option>
                                {
                                    manufacturers.map(manufacturer => (
                                        <option key={manufacturer.id}
                                                value={manufacturer.id}>{manufacturer.name}</option>
                                    ))
                                }
                            </select>
                        </InputBox>
                    ) : ''
                }

                {
                    dealers ? (
                        <InputBox id="dealer_id" label="Dealer">
                            <select className="p-4 border-1 rounded-lg" name="dealer_id" value={data.dealer_id}
                                    onChange={handleChange}>
                                <option value="">Select dealer</option>
                                {
                                    dealers.map(dealer => (
                                        <option key={dealer.id} value={dealer.id}>{dealer.name}</option>
                                    ))
                                }
                            </select>
                        </InputBox>
                    ) : ''
                }

                <InputBox id="size" label="Size">
                    <select className="p-4 border-1 rounded-lg" name="size" value={data.size} onChange={handleChange}>
                        <option value="">Select size</option>
                        {
                            sizes.map(size => (
                                <option key={size.id} value={size.id}>{size.name}</option>
                            ))
                        }
                    </select>
                </InputBox>

                <InputBox id="color" label="Color">
                    <select className="p-4 border-1 rounded-lg" name="color" value={data.color} onChange={handleChange}>
                        <option value="">Select color</option>
                        {
                            colors.map(color => (
                                <option key={color.id} value={color.id}>{color.name}</option>
                            ))
                        }
                    </select>
                </InputBox>

                <InputBox id="fuel" label="Fuel type">
                    <select className="p-4 border-1 rounded-lg" name="fuel" value={data.fuel} onChange={handleChange}>
                        <option value="">Select fuel type</option>
                        {
                            fuel.map(fuelItem => (
                                <option key={fuelItem.id} value={fuelItem.id}>{fuelItem.name}</option>
                            ))
                        }
                    </select>
                </InputBox>

                <Button className="w-full cursor-pointer" type="submit">Submit</Button>
            </form>
        </>
    );
}
