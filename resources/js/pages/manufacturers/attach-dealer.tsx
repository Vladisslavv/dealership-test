import React from "react";
import {useForm} from "@inertiajs/react";
import {Manufacturer, ManufacturerAttachForm, Option} from "@/types/general";
import {attachDealer} from "@/routes/manufacturers";
import InputBox from "@/components/ui/input-box";
import {Button} from "@/components/ui/button";

type Props = {
    manufacturer: Manufacturer,
    dealers: Option[];
};

export default function Edit({ manufacturer, dealers }: Props) {

    const { data, setData, post, errors, processing } = useForm<Required<ManufacturerAttachForm>>({
        dealer_id: '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement|HTMLSelectElement>|React.ChangeEvent<HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setData(name as keyof ManufacturerAttachForm, value);
    };

    const submit = (e: React.SubmitEvent) => {
        e.preventDefault();

        post(attachDealer({manufacturer: manufacturer.id}).url, {
            preserveScroll: true
        });
    }

    return (
        <div className="mx-6">
            <h1 className="mt-6">Attach dealer to manufacturer</h1>
            <form className="mt-6" onSubmit={submit}>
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

                <Button className="w-full cursor-pointer" type="submit">Submit</Button>
            </form>
        </div>
    );
}

Edit.layout = {
    breadcrumbs: [
        {
            title: 'Create new manufacturer',
        },
    ],
};
