import React, { useState, useEffect } from "react";
import { Plus, Trash2, Settings2 } from "lucide-react";
import { Service } from "../data/services";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { getServices, saveService, deleteService } from "../utils/storage";

export function Admin() {
  const [servicesList, setServicesList] = useState<Service[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  
  const [formData, setFormData] = useState({
    title: "",
    shortDescription: "",
    fullDescription: "",
    image: "",
    benefits: ""
  });

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = () => {
    setServicesList(getServices());
  };

  const handleDelete = (id: string) => {
    if (confirm("¿Estás seguro de eliminar este servicio?")) {
      deleteService(id);
      loadServices();
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newService: Service = {
      id: formData.title.toLowerCase().replace(/\s+/g, '-'),
      title: formData.title,
      shortDescription: formData.shortDescription,
      fullDescription: formData.fullDescription,
      image: formData.image || "https://images.unsplash.com/photo-1451187580459-43490279c0fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5fGVufDF8fHx8MTY4MTM5MTA1OQ&ixlib=rb-4.0.3&q=80&w=1080",
      benefits: formData.benefits.split('\n').filter(b => b.trim() !== ''),
      technologies: ["React", "Node.js"] // Default tech for simplicity
    };

    saveService(newService);
    loadServices();
    setIsAdding(false);
    setFormData({
      title: "",
      shortDescription: "",
      fullDescription: "",
      image: "",
      benefits: ""
    });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Header */}
      <section className="bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 
              className="text-white mb-4 flex items-center justify-center gap-4" 
              style={{ 
                fontFamily: 'Space Grotesk, sans-serif', 
                fontSize: 'clamp(2rem, 5vw, 3rem)',
                fontWeight: 700,
                lineHeight: 1.2,
                margin: 0,
                marginBottom: '1rem'
              }}
            >
              <Settings2 className="w-10 h-10 text-[#06B6D4]" />
              Gestión de Servicios
            </h1>
            <p className="text-xl text-white/80">
              Administra el catálogo: crea y elimina servicios
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-[#0F172A]">Servicios Actuales ({servicesList.length})</h2>
            <Button 
              onClick={() => setIsAdding(!isAdding)}
              className="bg-gradient-to-r from-[#06B6D4] to-[#10B981] text-white"
            >
              {isAdding ? "Cancelar" : <><Plus className="w-5 h-5 mr-2" /> Nuevo Servicio</>}
            </Button>
          </div>

          {/* Add Form */}
          {isAdding && (
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 mb-8">
              <h3 className="text-xl font-semibold mb-6">Agregar Nuevo Servicio</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="title">Título del Servicio *</Label>
                    <Input id="title" name="title" required value={formData.title} onChange={handleChange} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="image">URL de Imagen (Opcional)</Label>
                    <Input id="image" name="image" value={formData.image} onChange={handleChange} placeholder="https://..." />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="shortDescription">Descripción Corta *</Label>
                  <Input id="shortDescription" name="shortDescription" required value={formData.shortDescription} onChange={handleChange} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="fullDescription">Descripción Completa *</Label>
                  <Textarea id="fullDescription" name="fullDescription" required rows={4} value={formData.fullDescription} onChange={handleChange} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="benefits">Beneficios (Uno por línea) *</Label>
                  <Textarea id="benefits" name="benefits" required rows={4} value={formData.benefits} onChange={handleChange} placeholder="Beneficio 1&#10;Beneficio 2" />
                </div>

                <Button type="submit" className="bg-[#0F172A] text-white">Guardar Servicio</Button>
              </form>
            </div>
          )}

          {/* List */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="p-4 font-semibold text-gray-600">Servicio</th>
                  <th className="p-4 font-semibold text-gray-600">Descripción</th>
                  <th className="p-4 font-semibold text-gray-600 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {servicesList.map((service) => (
                  <tr key={service.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                    <td className="p-4 font-medium text-[#0F172A]">{service.title}</td>
                    <td className="p-4 text-gray-600 truncate max-w-md">{service.shortDescription}</td>
                    <td className="p-4 text-right">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleDelete(service.id)}
                        className="text-red-500 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Eliminar
                      </Button>
                    </td>
                  </tr>
                ))}
                {servicesList.length === 0 && (
                  <tr>
                    <td colSpan={3} className="p-8 text-center text-gray-500">No hay servicios disponibles.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
