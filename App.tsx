import { HashRouter, Route, Routes } from 'react-router-dom'
import { LangProvider } from './i18n'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { About } from './pages/About'
import { Research } from './pages/Research'
import { Projects } from './pages/Projects'
import { Stories } from './pages/Stories'
import { Beyond } from './pages/Beyond'
import { ResearchDetail, ProjectDetail, StoryDetail, NotFound } from './pages/Details'

export default function App() {
  return (
    <LangProvider>
      <HashRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/research" element={<Research />} />
            <Route path="/research/:id" element={<ResearchDetail />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:id" element={<ProjectDetail />} />
            <Route path="/stories" element={<Stories />} />
            <Route path="/stories/:id" element={<StoryDetail />} />
            <Route path="/beyond" element={<Beyond />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </HashRouter>
    </LangProvider>
  )
}
