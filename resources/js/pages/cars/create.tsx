import React from "react";
import {useForm} from "@inertiajs/react";
import {CarsForm, Option} from "@/types/general";
import {create, store} from "@/routes/cars";
import CarForm from "@/pages/cars/components/CarForm";

type Props = {
    sizes: Option[],
    colors: Option[],
    fuel: Option[],
    manufacturers: Option[],
    dealers: Option[]
};

export default function Create({ sizes, colors, fuel, manufacturers, dealers }: Props) {

    const { data, setData, post, errors, processing } = useForm<Required<CarsForm>>({
        model: '',
        size: '',
        color: '',
        fuel: '',
        manufacturer_id: '',
        dealer_id: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement|HTMLSelectElement>|React.ChangeEvent<HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setData(name as keyof CarsForm, value);
    };

    const submit = (e: React.SubmitEvent) => {
        e.preventDefault();

        post(store().url, {
            preserveScroll: true
        });
    }

    return (
        <div className="mx-6">
            <h1 className="mt-6">Create new car</h1>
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

Create.layout = {
    breadcrumbs: [
        {
            title: 'Cars',
            href: create(),
        },
    ],
};
