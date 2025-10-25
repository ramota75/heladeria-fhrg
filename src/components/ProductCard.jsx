import React from 'react'

export default function ProductCard({ product, onSell}) {

    const { nombre, tipo, precio_publico, calorias, costo, rentabilidad} = product

    return (

        <div className='card'>
            <div className='flex items-center justify-between'>
                <div>
                    <h3 className='font-semibold text-lg'>{nombre}</h3>
                    <p className='text-sm opacity-80 capitalize'>Tipo: {tipo}</p>
                </div>
                <span className='font-bold'>${Number(precio_publico).toLocaleString()}</span>
            </div>
            <div className='mt-3 grid grid-cols-3 gap-2 text-sm'>
                <div className='p-2 rounded-xl bg-sky-300'>Calorías: <b> {calorias} </b></div>
                <div className='p-2 rounded-xl bg-amber-300'>Costo: <b> {costo} </b></div>
                <div className='p-2 rounded-xl bg-blue-300'>Rentab: <b> {rentabilidad} </b></div>
            </div>
            <div className='mt-3 flex justify-end'>
                {onSell && 
                    <button className='btn-primary bg-emerald-400' onClick={() => onSell(product)}>Vender</button>
                }
            </div>
        </div>
    )
}