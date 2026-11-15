import React from "react";
import {useForm} from "@inertiajs/react";
import {Car, CarsForm, Option} from "@/types/general";
import {create, update} from "@/routes/cars";
import CarForm from "@/pages/cars/components/CarForm";

type Props = {
    car: Car,
    sizes: Option[],
    colors: Option[],
    fuel: Option[],
    manufacturers: Option[],
    dealers: Option[]
};

export default function Edit({ car, sizes, colors, fuel, manufacturers, dealers }: Props) {

    const { data, setData, patch, errors, processing } = useForm<Required<CarsForm>>({
        model: car.model,
        size: car.size,
        color: car.color,
        fuel: car.fuel,
        manufacturer_id: car.manufacturer_id,
        dealer_id: car.dealer_id
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement|HTMLSelectElement>|React.ChangeEvent<HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setData(name as keyof CarsForm, value);
    };

    const submit = (e: React.SubmitEvent) => {
        e.preventDefault();

        patch(update({id: car.id}).url, {
            preserveScroll: true
        });
    }

    return (
        <div className="mx-6">
            <h1 className="mt-6">Edit car</h1>
            <CarForm
                data={data}
                errors={errors}
                handleChange={handleChange}
                submit={submit} sizes={sizes}
                colors={colors}
                fuel={fuel}
                manufacturers={manufacturers}
                dealers={dealers}
            />
        </div>
    );
}

Edit.layout = {
    breadcrumbs: [
        {
            title: 'Edit car',
            href: create(),
        },
    ],
};
