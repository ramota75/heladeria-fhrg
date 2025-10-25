import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFount() {
    return (
        <div className='max-w-xl mx-auto mt-16 card text-center space-y-3'>
            <h1 className='text-2x1 font-bold'>404</h1>
            <p>Página no encontrada</p>
            <Link to="/" className='btn-primary'>Volver al inicio</Link>
        </div>
    )
}