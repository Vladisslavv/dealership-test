import {Car} from "@/types/general";
import {Card, CardContent, CardFooter, CardHeader} from "@/components/ui/card";
import {Button} from "@/components/ui/button";
import {destroy, edit} from "@/routes/cars";
import {router} from "@inertiajs/react";

type Props = {
    car: Car;
};

export default function show({ car }: Props) {

    const handleRemove = (car: Car) => {
        router.delete(destroy({car: car.id}), {preserveScroll: true});
    };

    return (
        <Card className="m-10">
            <CardHeader>
                {car.manufacturer?.name} {car.model}
            </CardHeader>
            <CardContent>
                <ul>
                    <li>Color: {car.color}</li>
                    <li>Size: {car.size}</li>
                    <li>Fuel: {car.fuel}</li>
                    <li>Manufacturer: {car.manufacturer?.name}</li>
                    <li>Dealer: {car.dealer?.name}</li>
                </ul>
            </CardContent>
            <CardFooter>
                <div className="mr-2">
                    <Button asChild>
                        <a href={edit({car: car.id}).url}>
                            Edit
                        </a>
                    </Button>
                </div>
                <Button className="bg-red-800 text-white hover:bg-red-600 cursor-pointer"
                        onClick={() => handleRemove(car)}>Remove</Button>
            </CardFooter>
        </Card>
    );
}
