
type Option = {
    id: string,
    name: string
}

type Field = {
    id: string,
    label: string,
    options: Option[]
};

type Props = {
    fields: Field[];
    filters: {},
    onFilterChange: (key: string, value: string) => void;
    onReset: () => void;
}

export default function Filters({ fields, onFilterChange, onReset, filters }: Props) {
    return (
        <div className="grid grid-cols-3 border rounded-xl m-5 gap-2 p-5 min-w-[1000px] max-w-[1200px] my-0 mx-auto mt-5">
            {fields.map(field => (
                <select
                    key={field.id}
                    value={filters[field.id]}
                    onChange={(e) => onFilterChange(field.id, e.target.value)}
                    className="rounded-xl border p-4 cursor-pointer"
                >
                    <option value="">All {field.label}</option>
                    {
                        field.options.map(option => (
                            <option key={option.id} value={option.id}>{option.name}</option>
                        ))
                    }
                </select>
            ))}

            <button
                type="button"
                onClick={() => {
                    onReset();
                }}
                className="rounded-xl bg-gray-200 text-black cursor-pointer px-4 py-2"
            >
                Reset filters
            </button>
        </div>
    );
}
