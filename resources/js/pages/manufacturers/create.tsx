import React from "react";
import {useForm} from "@inertiajs/react";
import {ManufacturersForm, Option} from "@/types/general";
import {create, store} from "@/routes/manufacturers";
import ManufacturerForm from "@/pages/manufacturers/components/ManufacturerForm";

type Props = {
    countries: Option[],
};

export default function Create({ countries }: Props) {

    const { data, setData, post, errors, processing } = useForm<Required<ManufacturersForm>>({
        name: '',
        country: '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement|HTMLSelectElement>|React.ChangeEvent<HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setData(name as keyof ManufacturersForm, value);
    };

    const submit = (e: React.SubmitEvent) => {
        e.preventDefault();

        post(store().url, {
            preserveScroll: true
        });
    }

    return (
        <div className="mx-6">
            <h1 className="mt-6">Create new manufacturer</h1>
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

Create.layout = {
    breadcrumbs: [
        {
            title: 'Create new manufacturer',
            href: create(),
        },
    ],
};
