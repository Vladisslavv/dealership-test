import {index as cars, create, destroy, edit, show} from '@/routes/cars';
import Filters from "@/components/ui/filters";
import {useState} from "react";
import {router} from "@inertiajs/react";
import {Card, CardContent, CardFooter, CardHeader} from "@/components/ui/card";
import Pagination from "@/components/pagination";
import {Button} from "@/components/ui/button";
import {Car, PaginationLink} from "@/types/general";

type Cars = {
    current_page: number;
    data: Car[];
    first_page_url: string;
    from: number;
    last_page: number;
    next_page_url: string;
    path: string;
    per_page: number;
    prev_page_url?: number;
    to: number;
    total: number;
    links: PaginationLink[];
};

type props = {
    cars: Cars,
    manufacturers: [],
    dealers: [],
    initialFilters: {
        manufacturer_id?: string | number;
        dealer_id?: string | number;
        size?: string;
        color?: string;
        fuel?: string;
    }
};

export default function Index({ cars, manufacturers, dealers, initialFilters }: props) {
    const [filters, setFilters] = useState({
        manufacturer_id: initialFilters.manufacturer_id ?? '',
        dealer_id: initialFilters.dealer_id ?? '',
        size: initialFilters.size ?? '',
        color: initialFilters.color ?? '',
        fuel: initialFilters.fuel ?? '',
    });

    const handleFilterChange = (key: string, value: string): void => {
        const updatedFilters = {
            ...filters,
            [key]: value,
        };

        setFilters(updatedFilters);

        router.get('/cars', updatedFilters, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    };

    const handleReset = () => {
        const emptyFilters = {
            manufacturer_id: '',
            dealer_id: '',
            size: '',
            color: '',
            fuel: '',
        };

        setFilters(emptyFilters);

        router.get('/cars', {}, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    };


    const handleRemove = (car: Car) => {
        router.delete(destroy({car: car.id}), {preserveScroll: true});
    };

    if (!cars.data.length && Object.values(filters).every(value => value === "")) {
        return (
            <>
                <div>
                    <Card className="p-4 mt-2 justify-self-center w-4xl p-6 text-center">
                        <CardContent>There are no cars. Please create new car.</CardContent>
                        <Button asChild>
                            <a href={create().url}>
                                Create new car
                            </a>
                        </Button>
                    </Card>
                </div>
            </>
        );
    }

    return (
        <>
            <div className="flex justify-end pt-5 pb-5">
                <Button asChild>
                    <a href={create().url}>Create new car +</a>
                </Button>
            </div>

            <Filters
                fields={[
                    {
                        id: 'manufacturer_id',
                        label: 'Manufacturers',
                        options: manufacturers
                    },
                    {
                        id: 'dealer_id',
                        label: 'Dealers',
                        options: dealers
                    },
                    {
                        id: 'fuel',
                        label: 'Fuel',
                        options: [
                            {id: 'petrol', name: 'Petrol'},
                            {id: 'diesel', name: 'Diesel'},
                            {id: 'electric', name: 'Electric'},
                            {id: 'hybrid', name: 'Hybrid'},
                        ]
                    },
                    {
                        id: 'color',
                        label: 'Color',
                        options: [
                            {id: 'black', name: 'Black'},
                            {id: 'white', name: 'White'},
                            {id: 'red', name: 'Red'},
                            {id: 'blue', name: 'Blue'},
                            {id: 'silver', name: 'Silver'},
                        ]
                    },
                    {
                        id: 'size',
                        label: 'Size',
                        options: [
                            {id: 'small', name: 'Small'},
                            {id: 'medium', name: 'Medium'},
                            {id: 'large', name: 'Large'},
                        ]
                    },
                ]}
                onFilterChange={handleFilterChange}
                onReset={handleReset}
                filters={filters}
            />

            <h3 className="text-center mt-5">Cars:</h3>
            <div className='grid gap-4 grid-cols-3 mx-auto my-0 mt-10 mb-6'>
                {
                    cars.data.map(car => (
                        <Card className="min-w-[400px]">
                            <CardHeader>
                                {car.manufacturer?.name} {car.model}
                            </CardHeader>
                            <CardContent>
                                <ul>
                                    <li>Dealer: {car.dealer?.name}</li>
                                    <li>Manufacturer: {car.manufacturer?.name}</li>
                                    <li>Fuel: {car.fuel}</li>
                                    <li>Color: {car.color}</li>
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
                                <div className="mr-2">
                                    <Button asChild>
                                        <a href={show({car: car.id}).url}>
                                            View
                                        </a>
                                    </Button>
                                </div>
                                <Button className="bg-red-800 text-white hover:bg-red-600 cursor-pointer"
                                        onClick={() => handleRemove(car)}>Remove</Button>
                            </CardFooter>
                        </Card>
                    ))
                }
            </div>

            <Pagination
                links={cars.links}
            />
        </>
    );
}

Index.layout = {
    breadcrumbs: [
        {
            title: 'Cars',
            href: cars(),
        },
    ],
};
