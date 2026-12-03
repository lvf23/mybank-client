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

export function createCustomInputChangeHandler<T, U = string>(
    formDataSetter: Dispatch<SetStateAction<T>>
) {
    return function handleCustomInputChange(name: string) {
        return (value: U | null) => {
            formDataSetter((prevData) => ({
                ...prevData,
                [name]: value,
            }));
        };
    };
}
