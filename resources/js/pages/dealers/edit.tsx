import React from "react";
import {useForm} from "@inertiajs/react";
import {Dealer, DealersForm, Option} from "@/types/general";
import {create, update} from "@/routes/dealers";
import DealerForm from "@/pages/dealers/components/DealerForm";

type Props = {
    dealer: Dealer;
    cities: Option[];
    countries: Option[];
};

export default function Edit({ dealer, cities, countries }: Props) {

    const { data, setData, patch, errors, processing } = useForm<Required<DealersForm>>({
        name: dealer.name,
        employees_amount: dealer.employees_amount,
        city: dealer.city,
        country: dealer.country,
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement|HTMLSelectElement>|React.ChangeEvent<HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setData(name as keyof DealersForm, value);
    };

    const submit = (e: React.SubmitEvent) => {
        e.preventDefault();

        patch(update({dealer: dealer.id}).url, {
            preserveScroll: true
        });
    }

    return (
        <div className="mx-6">
            <h1 className="mt-6">Update dealer</h1>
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

Edit.layout = {
    breadcrumbs: [
        {
            title: 'Dealers',
            href: create(),
        },
    ],
};
