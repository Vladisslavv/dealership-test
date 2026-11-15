import React from "react";
import {useForm} from "@inertiajs/react";
import {DealersForm, Option} from "@/types/general";
import {create, store} from "@/routes/dealers";
import DealerForm from "@/pages/dealers/components/DealerForm";

type Props = {
    cities: Option[],
    countries: Option[],
};

export default function Create({ cities, countries }: Props) {

    const { data, setData, post, errors, processing } = useForm<Required<DealersForm>>({
        name: '',
        employees_amount: 0,
        city: '',
        country: '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement|HTMLSelectElement>|React.ChangeEvent<HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setData(name as keyof DealersForm, value);
    };

    const submit = (e: React.SubmitEvent) => {
        e.preventDefault();

        post(store().url, {
            preserveScroll: true
        });
    }

    return (
        <div className="mx-6">
            <h1 className="mt-6">Create new dealer</h1>
            <DealerForm
                data={data}
                errors={errors}
                handleChange={handleChange}
                submit={submit}
                cities={cities}
                countries={countries}
            />
        </div>
    );
}

Create.layout = {
    breadcrumbs: [
        {
            title: 'Dealers',
            href: create(),
        },
    ],
};
