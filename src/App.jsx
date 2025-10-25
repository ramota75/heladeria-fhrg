import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Navbar from './components/Navbar'
import Productos from './pages/Productos'
import Login from './pages/Login'
import Ingredientes from './pages/Ingredientes'
import Ventas from './pages/Ventas'
import NotFound from './pages/NotFound'
import ProtectedRoute from './components/ProtectedRoute'

export default function App() {
    return (
        <AuthProvider>
            <div className='grid w-full place-items-center gap-4'>
            <Navbar />
            <Routes>
                <Route path="/" element={<Productos />} />
                <Route path="/login" element={<Login />} />

                <Route  path="/ingredientes"  element={
                    <ProtectedRoute allowedRoles={['admin', 'empleado']}>
                    <Ingredientes />
                    </ProtectedRoute>
                }/>

                <Route path="/ventas" element={
                    <ProtectedRoute allowedRoles={['admin', 'empleado', 'cliente']}>
                    <Ventas />
                    </ProtectedRoute>
                }/>

                <Route path="*" element={<NotFound />} />
            </Routes>
            </div>
        </AuthProvider>
    )
}