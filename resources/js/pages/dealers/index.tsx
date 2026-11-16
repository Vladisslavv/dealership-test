import {index as dealers, create, edit, destroy, show} from '@/routes/dealers';
import Filters from "@/components/ui/filters";
import {useState} from "react";
import {router} from "@inertiajs/react";
import {Card, CardContent, CardFooter, CardHeader} from "@/components/ui/card";
import Pagination from "@/components/pagination";
import {Button} from "@/components/ui/button";
import {Dealer, Manufacturer, PaginationLink} from "@/types/general";

type Dealers = {
    current_page: number;
    data: Dealer[];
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
    dealers: Dealers,
    manufacturers: [],
    initialFilters: {
        country?: string | number;
        city?: string | number;
        manufacturer_id?: string;
    },
    cities: [],
    countries: []
};


export default function Index({ dealers, manufacturers, initialFilters, cities, countries }: props) {
    const [filters, setFilters] = useState({
        country: initialFilters.country ?? '',
        city: initialFilters.city ?? '',
        manufacturer_id: initialFilters.manufacturer_id ?? '',
    });

    const handleFilterChange = (key: string, value: string): void => {
        const updatedFilters = {
            ...filters,
            [key]: value,
        };

        setFilters(updatedFilters);

        router.get('/dealers', updatedFilters, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    };

    const handleReset = () => {
        const emptyFilters = {
            country: '',
            city: '',
            manufacturer_id: '',
        };

        setFilters(emptyFilters);

        router.get('/dealers', {}, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    };

    const handleRemove = (dealer: Dealer) => {
        router.delete(destroy({dealer: dealer.id}), {preserveScroll: true});
    };

    if (!dealers.data.length && Object.values(filters).every(value => value === "")) {
        return (
            <>
                <div>
                    <Card className="p-4 mt-2 justify-self-center w-4xl p-6 text-center">
                        <CardContent>There are no dealers. Please create new dealer.</CardContent>
                        <Button asChild>
                            <a href={create().url}>
                                Create new dealer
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
                    <a href={create().url}>Create new dealer +</a>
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
                        id: 'city',
                        label: 'Cities',
                        options: cities
                    },
                    {
                        id: 'country',
                        label: 'Countries',
                        options: countries
                    },
                ]}
                onFilterChange={handleFilterChange}
                onReset={handleReset}
                filters={filters}
            />

            <h3 className="text-center mt-5">Dealers:</h3>
            <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-3 px-2 mx-auto my-0 mt-10 mb-6'>
                {
                    dealers.data.map(dealer => (
                        <Card className="xxl:min-w-[400px]" key={dealer.id}>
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
                                <div className="mr-2">
                                    <Button asChild>
                                        <a href={show({dealer: dealer.id}).url}>
                                            View
                                        </a>
                                    </Button>
                                </div>
                                <Button className="bg-red-800 text-white hover:bg-red-600 cursor-pointer"
                                        onClick={() => handleRemove(dealer)}>Remove</Button>
                            </CardFooter>
                        </Card>
                    ))
                }
            </div>

            <Pagination
                links={dealers.links}
            />
        </>
    );
}

Index.layout = {
    breadcrumbs: [
        {
            title: 'Dealers',
            href: dealers(),
        },
    ],
};
