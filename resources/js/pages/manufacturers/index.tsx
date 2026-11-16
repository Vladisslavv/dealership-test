import {index as manufacturersIndex, create, edit, destroy, attach, show} from '@/routes/manufacturers';
import Filters from "@/components/ui/filters";
import {useState} from "react";
import {router} from "@inertiajs/react";
import {Card, CardContent, CardFooter, CardHeader} from "@/components/ui/card";
import Pagination from "@/components/pagination";
import {Button} from "@/components/ui/button";
import {Dealer, Manufacturer, Option, PaginationLink} from "@/types/general";

type Manufacturers = {
    current_page: number;
    data: Manufacturer[];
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
    manufacturers: Manufacturers,
    initialFilters: {
        country?: string | number;
    },
    countries: Option[]
};


export default function Index({manufacturers, initialFilters, countries }: props) {
    const [filters, setFilters] = useState({
        country: initialFilters.country ?? '',
    });

    const handleFilterChange = (key: string, value: string): void => {
        const updatedFilters = {
            ...filters,
            [key]: value,
        };

        setFilters(updatedFilters);

        router.get('/manufacturers', updatedFilters, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    };

    const handleReset = () => {
        const emptyFilters = {
            country: '',
        };

        setFilters(emptyFilters);

        router.get('/manufacturers', {}, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    };

    const handleRemove = (manufacturer: Manufacturer) => {
        router.delete(destroy({manufacturer: manufacturer.id}), {preserveScroll: true});
    };

    if (!manufacturers.data.length && Object.values(filters).every(value => value === "")) {
        return (
            <>
                <div>
                    <Card className="p-4 mt-2 justify-self-center w-4xl p-6 text-center">
                        <CardContent>There are no manufacturers. Please create new manufacturer.</CardContent>
                        <Button asChild>
                            <a href={create().url}>
                                Create new manufacturer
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
                    <a href={create().url}>Create new manufacturer +</a>
                </Button>
            </div>

            <Filters
                fields={[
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

            <h3 className="text-center mt-5">Manufacturers:</h3>
            <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-3 px-2 mx-auto my-0 mt-10 mb-6'>
                {
                    manufacturers.data.map(manufacturer => (
                        <Card className="xxl:min-w-[400px]" key={manufacturer.id}>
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
                                <div className="mr-2">
                                    <Button asChild>
                                        <a href={show({manufacturer: manufacturer.id}).url}>
                                            View
                                        </a>
                                    </Button>
                                </div>
                                <div className="mr-2">
                                    <Button asChild>
                                        <a href={attach({manufacturer: manufacturer.id}).url}>
                                            Add dealer
                                        </a>
                                    </Button>
                                </div>
                                <Button className="bg-red-800 text-white hover:bg-red-600 cursor-pointer"
                                        onClick={() => handleRemove(manufacturer)}>Remove</Button>
                            </CardFooter>
                        </Card>
                    ))
                }
            </div>

            <Pagination
                links={manufacturers.links}
            />
        </>
    );
}

Index.layout = {
    breadcrumbs: [
        {
            title: 'Manufacturers',
            href: manufacturersIndex(),
        },
    ],
};
