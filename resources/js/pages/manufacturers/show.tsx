import {Dealer, Manufacturer} from "@/types/general";
import {Card, CardContent, CardFooter, CardHeader} from "@/components/ui/card";
import {Button} from "@/components/ui/button";
import {destroy, edit} from "@/routes/manufacturers";
import {router} from "@inertiajs/react";

type Props = {
    manufacturer: Manufacturer;
};

export default function show({ manufacturer }: Props) {

    const handleRemove = (manufacturer: Manufacturer) => {
        router.delete(destroy({manufacturer: manufacturer.id}), {preserveScroll: true});
    };

    return (
        <Card className="m-10">
            <CardHeader>
                {manufacturer.name}
            </CardHeader>
            <CardContent>
                <ul>
                    <li>Country: {manufacturer.country}</li>
                    <li>Dealers: {
                        manufacturer.dealers?.map((
                            dealer: Dealer) => dealer.name
                        ).join(', ')
                    }</li>
                </ul>
            </CardContent>
            <CardFooter>
                <div className="mr-2">
                    <Button asChild>
                        <a href={edit({manufacturer: manufacturer.id}).url}>
                            Edit
                        </a>
                    </Button>
                </div>
                <Button className="bg-red-800 text-white hover:bg-red-600 cursor-pointer"
                        onClick={() => handleRemove(manufacturer)}>Remove</Button>
            </CardFooter>
        </Card>
    );
}
