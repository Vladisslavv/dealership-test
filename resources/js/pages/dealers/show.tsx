import {Car, Dealer, Manufacturer} from "@/types/general";
import {Card, CardContent, CardFooter, CardHeader} from "@/components/ui/card";
import {Button} from "@/components/ui/button";
import {destroy, edit} from "@/routes/dealers";
import {router} from "@inertiajs/react";

type Props = {
    dealer: Dealer;
};

export default function show({ dealer }: Props) {

    const handleRemove = (dealer: Dealer) => {
        router.delete(destroy({dealer: dealer.id}), {preserveScroll: true});
    };

    return (
        <Card className="m-10">
            <CardHeader>
                {dealer.name}
            </CardHeader>
            <CardContent>
                <ul>
                    <li>Country: {dealer.country}</li>
                    <li>City: {dealer.city}</li>
                    <li>Employees number: {dealer.employees_amount}</li>
                    <li>Cars amount: {dealer.cars_count}</li>
                    <li>Manufacturers: {
                        dealer.manufacturers?.map((
                            manufacturer: Manufacturer) => manufacturer.name
                        ).join(', ')
                    }</li>
                </ul>
            </CardContent>
            <CardFooter>
                <div className="mr-2">
                    <Button asChild>
                        <a href={edit({dealer: dealer.id}).url}>
                            Edit
                        </a>
                    </Button>
                </div>
                <Button className="bg-red-800 text-white hover:bg-red-600 cursor-pointer"
                        onClick={() => handleRemove(dealer)}>Remove</Button>
            </CardFooter>
        </Card>
    );
}
