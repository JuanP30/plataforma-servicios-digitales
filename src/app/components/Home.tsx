import { Link } from "react-router";
import { ArrowRight, Code2, ShoppingCart, Database } from "lucide-react";
import { getServices } from "../utils/storage";
import type { Service } from "../data/services";
import { Button } from "./ui/button";
import { useState, useEffect } from "react";

export function Home() {
  const [featuredServices, setFeaturedServices] = useState<Service[]>([]);

  useEffect(() => {
    setFeaturedServices(getServices().slice(0, 3));
  }, []);

  return (
    <div className="bg-[#F8FAFC]">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iIzA2QjZENCIgc3Ryb2tlLW9wYWNpdHk9Ii4xIi8+PC9nPjwvc3ZnPg==')] opacity-30"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#06B6D4]/10 border border-[#06B6D4]/30 rounded-full mb-8">
              <div className="w-2 h-2 bg-[#06B6D4] rounded-full animate-pulse"></div>
              <span className="text-[#06B6D4] text-sm">Innovación y Precisión Tecnológica</span>
            </div>
            
            <h1 
              className="text-white mb-6" 
              style={{ 
                fontFamily: 'Space Grotesk, sans-serif', 
                fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                fontWeight: 700,
                lineHeight: 1.2,
                margin: 0,
                marginBottom: '1.5rem'
              }}
            >
              Arquitectura digital y precisión para tu negocio
            </h1>
            
            <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
              Transformamos desafíos tecnológicos en soluciones inteligentes. Desarrollo de software, automatización y visualización 3D con la calidad que tu empresa merece.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/catalogo">
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-[#06B6D4] to-[#10B981] hover:from-[#0891B2] hover:to-[#059669] text-white border-0 shadow-lg shadow-[#06B6D4]/30"
                >
                  Ver Servicios
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/contacto">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
                >
                  Contáctanos
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="#F8FAFC"/>
          </svg>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 
              className="text-[#0F172A] mb-4" 
              style={{ 
                fontFamily: 'Space Grotesk, sans-serif', 
                fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
                fontWeight: 700,
                margin: 0,
                marginBottom: '1rem'
              }}
            >
              Servicios Destacados
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Soluciones tecnológicas diseñadas para impulsar la eficiencia y el crecimiento de tu negocio
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredServices.map((service, index) => {
              const icons = [Code2, ShoppingCart, Database];
              const Icon = icons[index];
              
              return (
                <Link 
                  key={service.id} 
                  to={`/servicio/${service.id}`}
                  className="group"
                >
                  <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden h-full border border-gray-100 group-hover:-translate-y-2">
                    <div className="aspect-video w-full overflow-hidden bg-gradient-to-br from-[#0F172A] to-[#1E293B]">
                      <img 
                        src={service.image} 
                        alt={service.title}
                        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"
                      />
                    </div>
                    
                    <div className="p-6">
                      <div className="w-12 h-12 bg-gradient-to-br from-[#06B6D4] to-[#10B981] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      
                      <h3 
                        className="text-[#0F172A] mb-3"
                        style={{ 
                          fontFamily: 'Space Grotesk, sans-serif',
                          fontSize: '1.25rem',
                          fontWeight: 600,
                          margin: 0,
                          marginBottom: '0.75rem'
                        }}
                      >
                        {service.title}
                      </h3>
                      
                      <p className="text-gray-600 mb-4 line-clamp-2">
                        {service.shortDescription}
                      </p>
                      
                      <div className="flex items-center text-[#06B6D4] group-hover:gap-2 transition-all">
                        <span>Ver más</span>
                        <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link to="/catalogo">
              <Button 
                size="lg"
                className="bg-gradient-to-r from-[#06B6D4] to-[#10B981] hover:from-[#0891B2] hover:to-[#059669] text-white border-0 shadow-lg"
              >
                Ver Todos los Servicios
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#0F172A] to-[#1E293B]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 
            className="text-white mb-6" 
            style={{ 
              fontFamily: 'Space Grotesk, sans-serif', 
              fontSize: 'clamp(1.75rem, 4vw, 2.25rem)',
              fontWeight: 700,
              margin: 0,
              marginBottom: '1.5rem'
            }}
          >
            ¿Listo para transformar tu negocio?
          </h2>
          <p className="text-xl text-white/80 mb-8">
            Conversemos sobre cómo nuestras soluciones pueden impulsar tu empresa al siguiente nivel
          </p>
          <Link to="/contacto">
            <Button 
              size="lg"
              className="bg-gradient-to-r from-[#06B6D4] to-[#10B981] hover:from-[#0891B2] hover:to-[#059669] text-white border-0 shadow-lg shadow-[#06B6D4]/30"
            >
              Solicitar Cotización
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
