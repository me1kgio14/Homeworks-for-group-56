import NavBar from './components/NavBar'
import MainBar from './components/MainBar'
import InfoBar from './components/InfoBar'

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <NavBar />
      <main className="px-4 pb-16 pt-8 sm:px-6 lg:px-10">
        <MainBar />
        <InfoBar />
      </main>
    </div>
  )
}

export default App
