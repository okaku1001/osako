import { Route, Routes } from 'react-router-dom'
import { SiteShell } from '@/components/SiteShell'
import { HomePage } from '@/pages/HomePage'
import { NotFoundPage } from '@/pages/NotFoundPage'

export default function App() {
  return (
    <Routes>
      <Route element={<SiteShell />}>
        <Route index element={<HomePage />} />
        <Route path="articles" element={<NotFoundPage />} />
        <Route path="articles/*" element={<NotFoundPage />} />
        <Route path="shorts" element={<NotFoundPage />} />
        <Route path="shorts/*" element={<NotFoundPage />} />
        <Route path="about" element={<NotFoundPage />} />
        <Route path="sites" element={<NotFoundPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
