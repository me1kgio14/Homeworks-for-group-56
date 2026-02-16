const FallbackUI = ({ error, resetErrorBoundary }) => {
    return (
        <div>
            <h1>Something went wrong.</h1>
            <p>{error.message}</p>
            <button onClick={resetErrorBoundary}>Try Again</button>
        </div>
    )
}
export default FallbackUI;