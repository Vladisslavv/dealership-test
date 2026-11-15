export type CarsForm = {
    model: string;
    size: string;
    color: string;
    fuel: string;
    manufacturer_id: string;
    dealer_id: string;
}

export type DealersForm = {
    name: string;
    employees_amount: number;
    city: string;
    country: string;
}

export type ManufacturersForm = {
    name: string;
    country: string;
};

export type ManufacturerAttachForm = {
    dealer_id?: string;
};

export type Option = {
    id: string;
    name: string;
}

export type Manufacturer = {
    id: number;
    country: string;
    name: string;
    dealers?: Dealer[];
    created_at: string;
    updated_at: string;
};

export type Dealer = {
    id: number;
    name: string;
    city: string;
    country: string;
    employees_amount: number;
    created_at: string;
    updated_at: string;
    manufacturers?: Manufacturer[];
    cars_count: number;
};


export type Car = {
    id: number;
    model: string;
    color: string;
    created_at: string;
    fuel: string;
    dealer?: Dealer;
    manufacturer?: Manufacturer;
    manufacturer_id: string;
    dealer_id: string;
    size: string;
    updated_at: string;
}

export type PaginationLink = {
    active: boolean;
    label: string;
    page?: number;
    url?: string;
};
