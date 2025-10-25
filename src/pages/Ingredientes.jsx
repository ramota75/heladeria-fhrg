import { useEffect, useState } from "react"
import { supabase } from "../supabase"
import IngredientesForm from "../components/IngredientesForm"
import { useAuth } from "../context/AuthContext"
import RoleGuard from "../components/RoleGuard"

export default function Ingredientes() {
  const [ingredientes, setIngredientes] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const { role } = useAuth()

  const load = async () => {
    setLoading(true)
    const { data, error } = await supabase.from("ingredientes").select("*")
    if (error) console.error(error)
    setIngredientes(data || [])
    setLoading(false)
  }

  useEffect(() => {
    load()
  }, [])

  const remove = async id => {
    if (!confirm("¿Seguro de eliminar el ingrediente seleccionado?")) return
    const { error } = await supabase.from("ingredientes").delete().eq("id", id)
    if (error) return alert(error.message)
    alert("Ingrediente eliminado.")
    load()
  }

  const reabastecer = async id => {
    const { error } = await supabase
      .from("ingredientes")
      .update({ inventario: 10 })
      .eq("id", id)
    if (error) return alert(error.message)
    alert("Ingrediente reabastecido.")
    load()
  }

  const renovar = async id => {
    const { error } = await supabase
      .from("ingredientes")
      .update({ inventario: 0 })
      .eq("id", id)
    if (error) return alert(error.message)
    alert("Ingrediente renovado (inventario a 0).")
    load()
  }

  if (loading) return <p>Cargando ingredientes...</p>

  return (
    <div className="max-w-6xl mx-auto p-4">
        <div className="mb-4 flex justify-between items-center">
            <div>
                <h1 className="text-2xl font-bold">Ingredientes</h1>
                <p className="opacity-70">CRUD de Ingredientes</p>
            </div>
            <button className="btn-primary" onClick={() => {setEditing(null); setShowForm(true)}}>+ Nuevo Ingrediente</button>
        </div>

        <div className="grid gap-3">
            {ingredientes.map(it => (
            <div key={it.id} className="card flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                <div>
                    <div className="font-semibold">{it.nombre}<span className="text-xs opacity-60">#{it.id}</span></div>
                    <div className="text-sm opacity-80">Precio: ${it.precio} • Calorías: {it.calorias} • Inventario:{it.inventario} • Tipo: {it.tipo} • Sabor: {it.sabor}</div>
                </div>
                <div className="flex flex-wrap gap-2">
                    <button className="btn-secondary" onClick={() => {setEditing(it); setShowForm(true)}}>Editar</button>
                    <button className="btn-secondary" onClick={() => reabastecer(it.id)}>Reabastecer</button>
                    <button className="btn-secondary" onClick={() => renovar(it.id)}>Renovar (0)</button>
                    <button className="btn-primary" onClick={() => remove(it.id)}>Eliminar</button>
                </div>
            </div>
            ))}
        </div>

        
        {showForm && (
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-lg w-full max-w-md mx-4 relative">
                <button onClick={() => {setShowForm(false); setEditing(null)}} className="absolute top-2 right-2 text-gray-500 hover:text-gray-800 text-xl">×</button>

                <IngredientesForm
                    initial={editing}
                    onSubmit={() => {
                        setShowForm(false)
                        setEditing(null)
                        load()
                    }}
                    onCancel={() => {
                        setShowForm(false)
                        setEditing(null)
                    }}
                />
            </div>
            </div>
        )}

        <RoleGuard allow={["admin", "empleado"]}>
            <div className="mt-6 card">
            <p className="text-sm">
                Como <b>{role}</b>, puedes gestionar los ingredientes y modificar sus datos.
            </p>
            </div>
        </RoleGuard>
    </div>
  )
}