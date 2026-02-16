import { useState } from "react";

const ErrorButton = () => {
    const [shouldThrow, setShouldThrow] = useState(false);

    if (shouldThrow) {
        throw new Error("An intentional error has occurred!");
    }

    return (
        <button onClick={() => setShouldThrow(true)}>
            Trigger Error
        </button>
    );
};

export default ErrorButton;
