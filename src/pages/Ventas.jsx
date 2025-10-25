import React, { useEffect, useState } from 'react'
import { supabase } from '../supabase'

export default function Ventas() {
  const [ventas, setVentas] = useState([])

  const load = async () => {
    const { data, error } = await supabase
      .from('ventas')
      .select('*')
      .order('fecha', { ascending: false })
    if (!error) setVentas(data)
    else console.error(error)
  }

  useEffect(() => { load() }, [])

  const totalDia = ventas.reduce((acc, v) => acc + Number(v.total || 0), 0)

  return (
    <div className='max-w-6xl mx-auto p-4 space-y-4'>
      <div className='card'>
        <h2 className='font-semibold text-lg'>Resumen del día</h2>
        <p className='text-sm opacity-80'>
          Ingresos: <b>${totalDia.toLocaleString()}</b>
        </p>
      </div>

      <div className='grid gap-3'>
        {ventas.map(v => (
          <div key={v.id} className='card flex items-center justify-between'>
            <div>
              <div className='font-semibold'>#{v.id} * Producto {v.producto_id}</div>
              <div className='text-sm opacity-80'>{new Date(v.fecha).toLocaleString()} * Cantidad: {v.cantidad}
              </div>
            </div>
            <div className='font-bold'>${Number(v.total || 0).toLocaleString()}</div>
          </div>
        ))}
      </div>
    </div>
  )
}