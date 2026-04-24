import React, {JSX} from "react";

interface ErrorMessageProps {
    error: string;
}

export function ErrorMessage({error}: ErrorMessageProps): JSX.Element {
    return (
        <p className="text-center text-red-600">{error}</p>
    )
}