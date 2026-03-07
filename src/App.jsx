import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import Home from './pages/Home'
import Resume from './pages/Resume'
import Tools from './pages/Tools'
import Store from './pages/Store'
import WatchMe from './pages/WatchMe'

function App() {
    return (
        <Layout>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/resume" element={<Resume />} />
                <Route path="/tools" element={<Tools />} />
                <Route path="/store" element={<Store />} />
                <Route path="/watch-me" element={<WatchMe />} />
            </Routes>
        </Layout>
    )
}

export default App
