import { useState, useEffect } from "react";
import { Link } from "react-router";
import { ArrowRight, Code2, ShoppingCart, Database, Box, Heart } from "lucide-react";
import { getServices, getFavorites, toggleFavorite } from "../utils/storage";
import type { Service } from "../data/services";
import { Button } from "./ui/button";

export function Catalog() {
  const [servicesList, setServicesList] = useState<Service[]>([]);
  const [favoritesList, setFavoritesList] = useState<string[]>([]);
  const icons = [Code2, ShoppingCart, Database, Box];

  useEffect(() => {
    setServicesList(getServices());
    setFavoritesList(getFavorites());
  }, []);

  const handleToggleFavorite = (id: string) => {
    toggleFavorite(id);
    setFavoritesList(getFavorites());
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Header */}
      <section className="bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 
              className="text-white mb-4" 
              style={{ 
                fontFamily: 'Space Grotesk, sans-serif', 
                fontSize: 'clamp(2rem, 5vw, 3rem)',
                fontWeight: 700,
                lineHeight: 1.2,
                margin: 0,
                marginBottom: '1rem'
              }}
            >
              Catálogo de Servicios
            </h1>
            <p className="text-xl text-white/80">
              Soluciones tecnológicas integrales diseñadas para las necesidades específicas de tu empresa
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {servicesList.map((service, index) => {
              const Icon = icons[index % icons.length] || Code2;
              const isFav = favoritesList.includes(service.id);
              
              return (
                <div 
                  key={service.id}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 group relative"
                >
                  {/* Favorite Button */}
                  <button 
                    onClick={() => handleToggleFavorite(service.id)}
                    className="absolute top-4 right-4 z-10 p-3 bg-white/90 backdrop-blur rounded-full shadow-lg hover:bg-gray-50 transition-colors"
                    title={isFav ? "Quitar de favoritos" : "Añadir a favoritos"}
                  >
                    <Heart className={`w-6 h-6 ${isFav ? "text-red-500 fill-red-500" : "text-gray-400 hover:text-red-500"}`} />
                  </button>

                  {/* Image */}
                  <div className="aspect-video w-full overflow-hidden bg-gradient-to-br from-[#0F172A] to-[#1E293B]">
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-8">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-14 h-14 bg-gradient-to-br from-[#06B6D4] to-[#10B981] rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      
                      <div>
                        <h3 
                          className="text-[#0F172A] mb-2"
                          style={{ 
                            fontFamily: 'Space Grotesk, sans-serif',
                            fontSize: '1.5rem',
                            fontWeight: 600,
                            margin: 0,
                            marginBottom: '0.5rem'
                          }}
                        >
                          {service.title}
                        </h3>
                      </div>
                    </div>

                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {service.shortDescription}
                    </p>

                    <Link to={`/servicio/${service.id}`}>
                      <Button 
                        className="w-full bg-gradient-to-r from-[#06B6D4] to-[#10B981] hover:from-[#0891B2] hover:to-[#059669] text-white border-0 shadow-md"
                      >
                        Ver más detalles
                        <ArrowRight className="ml-2 w-5 h-5" />
                      </Button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-br from-[#0F172A] to-[#1E293B] rounded-3xl p-12 shadow-2xl">
            <h2 
              className="text-white mb-4" 
              style={{ 
                fontFamily: 'Space Grotesk, sans-serif', 
                fontSize: 'clamp(1.5rem, 4vw, 2rem)',
                fontWeight: 700,
                margin: 0,
                marginBottom: '1rem'
              }}
            >
              ¿No encuentras lo que buscas?
            </h2>
            <p className="text-white/80 mb-8 text-lg">
              Contáctanos para desarrollar una solución personalizada que se adapte perfectamente a tus necesidades
            </p>
            <Link to="/contacto">
              <Button 
                size="lg"
                className="bg-gradient-to-r from-[#06B6D4] to-[#10B981] hover:from-[#0891B2] hover:to-[#059669] text-white border-0 shadow-lg shadow-[#06B6D4]/30"
              >
                Solicitar Consultoría
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
