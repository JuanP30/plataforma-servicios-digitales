import { useState, useEffect } from "react";
import { Link } from "react-router";
import { ArrowRight, Code2, ShoppingCart, Database, Box, Heart } from "lucide-react";
import type { Service } from "../data/services";
import { Button } from "./ui/button";
import { getServices, getFavorites, toggleFavorite } from "../utils/storage";

export function Favorites() {
  const [favoriteServices, setFavoriteServices] = useState<Service[]>([]);
  const icons = [Code2, ShoppingCart, Database, Box];

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = () => {
    const allServices = getServices();
    const favIds = getFavorites();
    setFavoriteServices(allServices.filter(s => favIds.includes(s.id)));
  };

  const handleToggleFavorite = (id: string) => {
    toggleFavorite(id);
    loadFavorites();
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
              <Heart className="w-10 h-10 text-red-500 fill-red-500" />
              Tus Favoritos
            </h1>
            <p className="text-xl text-white/80">
              Servicios que has guardado para consultar más tarde
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {favoriteServices.length === 0 ? (
            <div className="text-center py-20">
              <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h2 className="text-2xl font-semibold text-gray-600 mb-4">No tienes servicios favoritos aún</h2>
              <p className="text-gray-500 mb-8">Explora nuestro catálogo y guarda los servicios que más te interesen.</p>
              <Link to="/catalogo">
                <Button className="bg-gradient-to-r from-[#06B6D4] to-[#10B981] hover:from-[#0891B2] hover:to-[#059669] text-white">
                  Ir al Catálogo
                </Button>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {favoriteServices.map((service, index) => {
                const Icon = icons[index % icons.length] || Code2;
                
                return (
                  <div 
                    key={service.id}
                    className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 group relative"
                  >
                    {/* Favorite Button */}
                    <button 
                      onClick={() => handleToggleFavorite(service.id)}
                      className="absolute top-4 right-4 z-10 p-3 bg-white/90 backdrop-blur rounded-full shadow-lg hover:bg-red-50 transition-colors"
                      title="Quitar de favoritos"
                    >
                      <Heart className="w-6 h-6 text-red-500 fill-red-500" />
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
          )}
        </div>
      </section>
    </div>
  );
}
