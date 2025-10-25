import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
    const navigate = useNavigate()
    const { user, role } = useAuth()

    const logout = async () => {
        await supabase.auth.signOut()
        navigate('/login', { replace: true })
    }

    return (
        <nav className="sticky top-0 z-10 bg-white/70 backdrop-blur-md border-b border-pastelBlue/50 ">
            <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-3 justify-between">
                    <Link to="/" className="flex items-center gap-4">
                        <span className="inline-block w-8 h-8 rounded-full bg-linear-to-br from-pastelGreen to-pastelGreen/50">
                            <img className='mx-auto w-6 h-6 p-1' src='./img/heladeria.png' />
                        </span>
                        <span className="font-bold text-lg gap-10">Heladería Mi Pasión Dulcera</span>
                    </Link>
                </div>
                <div className="flex items-center gap-10">
                    <Link to="/" className="btn-secondary">Productos</Link>
                    
                    {(role === 'admin' || role === 'empleado') && (
                      <Link to="/ingredientes" className="btn-primary">Ingredientes</Link>
                    )}

                    {user && (
                      <Link to="/ventas" className="btn-secondary">Ventas</Link>
                    )}

                    {!user ? (
                      <Link to="/login" className="btn-primary">Iniciar Sesión</Link>
                    ) : (
                      <button onClick={logout} className="btn-primary">Cerrar Sesión</button>
                    )}
                </div>
            </div>
        </nav>
    )
}