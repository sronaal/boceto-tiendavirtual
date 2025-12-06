import { Routes, Route } from 'react-router-dom'
import ProductsPage from './pages/ProductsPage'

const AppRoutes = () => {
  return (
    <Routes>
      <Route path='/' element={<ProductsPage />} />
    </Routes>
  )
}

export default AppRoutes
