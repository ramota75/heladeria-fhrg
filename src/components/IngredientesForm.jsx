import { useState, useEffect } from "react"
import { supabase } from "../supabase"

export default function IngredientesForm({ initial, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    nombre: "",
    precio: 0,
    calorias: 0,
    inventario: 0,
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (initial) setForm(initial)
  }, [initial])

  const updateField = (key, value) => {
    setForm(prev => ({ ...prev, [key]: value }))
  }

  const handleSubmit = async e => {
    e.preventDefault()
    setLoading(true)

    try {
      if (initial?.id) {
        
        const { error } = await supabase
          .from("ingredientes")
          .update({
            nombre: form.nombre,
            precio: form.precio,
            calorias: form.calorias,
            inventario: form.inventario,
          })
          .eq("id", initial.id)

        if (error) throw error
        alert("Ingrediente actualizado correctamente.")
      } else {
        
        const { error } = await supabase.from("ingredientes").insert([form])
        if (error) throw error
        alert("Ingrediente agregado correctamente.")
      }

      onSubmit?.()
    } catch (err) {
      console.error(err)
      alert("Error al guardar el ingrediente: " + err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}className="card p-4 border rounded-lg shadow-md bg-white">
      <h2 className="text-lg font-semibold mb-3">
        {initial?.id ? "Editar Ingrediente" : "Nuevo Ingrediente"}
      </h2>

      <div className="grid gap-4">
        <label className="block">
          <span className="text-sm font-medium">Nombre</span>
          <input type="text" value={form.nombre} onChange={e => updateField("nombre", e.target.value)}
            className="input w-full mt-1 border-2 rounded-xl pl-2" required />
        </label>

        <label className="block">
          <span className="text-sm font-medium">Precio</span>
          <input type="number" value={form.precio} onChange={e => updateField("precio", parseFloat(e.target.value))}
             className="input w-full mt-1 border-2 rounded-xl pl-2" required/>
        </label>

        <label className="block">
          <span className="text-sm font-medium">Calorías</span>
          <input type="number" value={form.calorias} onChange={e => updateField("calorias", parseFloat(e.target.value))}
              className="input w-full mt-1 border-2 rounded-xl pl-2" required/>
        </label>

        <label className="block">
            <span className="text-sm font-medium">Inventario</span>
            <input type="number" value={form.inventario} onChange={e => updateField("inventario", parseFloat(e.target.value))}
                className="input w-full mt-1 border-2 rounded-xl pl-2" required/>
        </label>

        <label className="block">
            <span className="text-sm font-medium">Tipo</span>
            <select value={form.tipo} onChange={e => updateField("tipo", parseFloat(e.target.value))}
                className="input w-full mt-1 border-2 rounded-xl pl-2"required>
                <option value='base'>Base</option>
                <option value='complemento'>Complemento</option>
            </select>
        </label>

        <label className="flex">
            <span className="text-sm font-medium">Vegetariano</span>
            <input type="checkbox" onChange={e => updateField("es_vegetariano", parseFloat(e.target.value))}
                className="input w-full mt-1 border-2 rounded-xl pl-2" />
            <span className="text-sm font-medium">Sano</span>
            <input type="checkbox" onChange={e => updateField("es_sano", parseFloat(e.target.value))}
                className="input w-full mt-1 pl-2"/>
        </label>

      </div>

      <div className="flex justify-end gap-2 mt-4">
        <button type="button" onClick={onCancel} className="btn-secondary" disabled={loading}>
          Cancelar
        </button>
        <button type="submit" className="btn-primary" disabled={loading}>
          {loading? "Guardando...": initial?.id? "Guardar Cambios": "Crear Ingrediente"}
        </button>
      </div>
    </form>
  )
}