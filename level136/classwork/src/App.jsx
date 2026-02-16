import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { ErrorBoundary } from 'react-error-boundary';
import FallbackUI from './Error Boundry/FallbackUI';


function App() {
  return (
    <ErrorBoundary FallbackComponent={FallbackUI}>
      <Error />
    </ErrorBoundary>
  )
}

export default App
