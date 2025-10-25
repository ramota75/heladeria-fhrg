import React, {useEffect, useState} from "react";
import {supabase} from '../supabase'
import ProductCard from '../components/ProductCard'
import { useAuth } from '../context/AuthContext'
import RoleGuard from '../components/RoleGuard'

export default function Productos(){
    const [productos, setProductos] = useState([])
    const [loading, setLoading] = useState(true)
    const {role, user} = useAuth()

    const load = async () => {
        setLoading(true)
        // Trae información del producto de la base de datos
        const { data: prods, error} = await supabase.from('productos').select('*')
        if (error) console.error(error)
        //Trae las vistas de calorías, costo y rentabilidad
        const {data: cals} = await supabase.from('v_calorias_producto').select('*')
        const {data: costs} = await supabase.from('v_costo_producto').select('*')
        const {data: profits} = await supabase.from('v_rentabilidad_producto').select('*')

        const byId = (arr) => Object.fromEntries((arr||[]).map(r=>[r.producto_id, r]))
        const C = byId(cals), K = byId(costs), R = byId(profits)

        const merged = (prods||[]).map(p=>({
            ...p,
            calorias: C[p.id]?.total_calorias ?? null,
            costo: K[p.id]?.costo ?? null,
            rentabilidad: R[p.id]?.rentabilidad ?? null,
        }))
        setProductos(merged)

        setLoading(false)
    }

    useEffect(() => { load()}, [])

    const sell = async (p) => {
        // Búsqueda de ingredientes por producto
        const { data: links, error } = await supabase
            .from('producto_ingrediente')
            .select('ingrediente_id').eq('producto_id', p.id)
        if (error) return alert(error.message)
        // Verificación del inventario
        const ids = links.map(l=>l.ingrediente_id)
        const { data: ing } = await supabase.from('ingredientes').select('*').in('id', ids)
        if (ing.some(i => i.inventario <= 0)) {
            return alert('No hay inventario suficiente para este producto.')
        }
        // Restar el invetario e insertar una venta 
        for (const i of ing) {
            await supabase.from('ingredientes').update({ inventario: i.inventario - 1}).eq('id', i.id)
        }
        await supabase.from('ventas').insert({
            producto_id: p.id,
            cantidad: 1,
            total: p.precio_publico,
            user_id: user?.id || null
        })
        alert('Venta registrada')
        load()
    }

    return(
        <div className="max-w-6xl mx-auto p-4">
            <div className="mb-4">
                <h1 className="text-2xl font-bold">Menú</h1>
                <p className="opacity-70">Consulta nuestras Copas y Malteadas</p>
            </div>
            { loading ? <div>Cargando...</div> : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {productos.map(p => (
                        <ProductCard
                        key={p.id}
                        product={p}
                        onSell={(role==='admin' || role==='empleado'  | role==='cliente') ? sell : null}
                        />
                    ))}
                </div>
            )}

            <RoleGuard allow={['admin', 'empleado']}>
                <div className="mt-6 card">
                    <p className="text-sm">
                        Como <b>{role}</b> puedes ver costo y rentabilidad de cada producto.
                    </p>
                </div>
            </RoleGuard>
        </div>
    )
}