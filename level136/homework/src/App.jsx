import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { ErrorBoundary } from "react-error-boundary";
import ErrorButton from './components/ErrorButton';
import FallbackUI from './ErrorBoundry/FallbackUI';

function App() {
  return (
    <div className="App">
      <ErrorBoundary FallbackComponent={FallbackUI} >
        <ErrorButton />
      </ErrorBoundary>
    </div>
  )
}

export default App
