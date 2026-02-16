const Error=() => {
    const handleClick = () => {
        throw new Error("An intentional error has occurred!");
    }
    return (
        <button onClick={handleClick}>
            Trigger Error
        </button>
    )
}

export default Error;