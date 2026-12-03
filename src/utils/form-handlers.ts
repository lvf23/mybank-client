import { type SetStateAction, type Dispatch, type ChangeEvent } from "react";

export function createInputChangeHandler<T>(
    formDataSetter: Dispatch<SetStateAction<T>>
) {
    return function handleInputChange(event: ChangeEvent<HTMLInputElement>) {
        const { name, value } = event.target;

        formDataSetter((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };
}

export function createCustomChangeHandler<T>(
    formDataSetter: Dispatch<SetStateAction<T>>
) {
    return function handleCustomChange(name: string) {
        return (value: string | null) => {
            formDataSetter((prevData) => ({
                ...prevData,
                [name]: value,
            }));
        };
    };
}
