import { Label } from '@/components/ui/label';
import InputError from '@/components/input-error';
import React from 'react';

type InputBox = {
    id: string
    label: string
    errorMessage?: string|undefined
    children: React.ReactNode
    className?: string

};

export default function InputBox(props: InputBox) {
    const { id, label, errorMessage, children, className } = props;

    return (
        <div className={`grid gap-2 mb-3 ${className}`}>
            <Label htmlFor={id}>{label}</Label>
            { children }
            {
                errorMessage ? (
                    <InputError className="mt-2" message={errorMessage} />
                ) : ''
            }
        </div>
    );
}
