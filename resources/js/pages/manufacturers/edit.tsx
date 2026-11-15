import React from "react";
import {useForm} from "@inertiajs/react";
import {Manufacturer, ManufacturersForm, Option} from "@/types/general";
import {update} from "@/routes/manufacturers";
import ManufacturerForm from "@/pages/manufacturers/components/ManufacturerForm";

type Props = {
    manufacturer: Manufacturer;
    countries: Option[];
};

export default function Edit({ manufacturer, countries }: Props) {

    const { data, setData, patch, errors, processing } = useForm<Required<ManufacturersForm>>({
        name: manufacturer.name,
        country: manufacturer.country,
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement|HTMLSelectElement>|React.ChangeEvent<HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setData(name as keyof ManufacturersForm, value);
    };

    const submit = (e: React.SubmitEvent) => {
        e.preventDefault();

        patch(update({manufacturer: manufacturer.id}).url, {
            preserveScroll: true
        });
    }

    return (
        <div className="mx-6">
            <h1 className="mt-6">Edit manufacturer</h1>
            <ManufacturerForm
                data={data}
                errors={errors}
                handleChange={handleChange}
                submit={submit}
                countries={countries}
            />
        </div>
    );
}

Edit.layout = {
    breadcrumbs: [
        {
            title: 'Edit manufacturer',
        },
    ],
};
