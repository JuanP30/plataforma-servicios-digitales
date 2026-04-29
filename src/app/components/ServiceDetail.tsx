import { useParams, Link, useNavigate } from "react-router";
import { ArrowLeft, Heart, Send, Check, Code2 } from "lucide-react";
import { getServices, isFavorite, toggleFavorite } from "../utils/storage";
import { Button } from "./ui/button";
import { useState, useEffect } from "react";

export function ServiceDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isFav, setIsFav] = useState(false);
  
  const services = getServices();
  const service = services.find(s => s.id === id);

  useEffect(() => {
    if (id) {
      setIsFav(isFavorite(id));
    }
  }, [id]);

  if (!service) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-[#0F172A] mb-4">Servicio no encontrado</h2>
          <Link to="/catalogo">
            <Button>Volver al Catálogo</Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToFavorites = () => {
    if (id) {
      toggleFavorite(id);
      setIsFav(isFavorite(id));
    }
  };

  const handleRequestQuote = () => {
    navigate('/contacto', { state: { service: service.title } });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Back Button */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link to="/catalogo">
            <Button variant="ghost" className="text-[#0F172A] hover:text-[#06B6D4]">
              <ArrowLeft className="mr-2 w-4 h-4" />
              Volver al Catálogo
            </Button>
          </Link>
        </div>
      </div>

      {/* Service Detail */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left Column - Image */}
            <div className="space-y-6">
              <div className="rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-[#0F172A] to-[#1E293B]">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-auto object-cover opacity-90"
                />
              </div>
              
              {/* Technologies */}
              {service.technologies && service.technologies.length > 0 && (
                <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
                  <h3 
                    className="text-[#0F172A] mb-4 flex items-center gap-2"
                    style={{ 
                      fontFamily: 'Space Grotesk, sans-serif',
                      fontSize: '1.25rem',
                      fontWeight: 600,
                      margin: 0,
                      marginBottom: '1rem'
                    }}
                  >
                    <Code2 className="w-5 h-5 text-[#06B6D4]" />
                    Tecnologías Utilizadas
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {service.technologies.map((tech, index) => (
                      <span 
                        key={index}
                        className="px-4 py-2 bg-gradient-to-r from-[#06B6D4]/10 to-[#10B981]/10 border border-[#06B6D4]/30 rounded-lg text-[#0F172A] font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column - Content */}
            <div className="space-y-8">
              <div>
                <h1 
                  className="text-[#0F172A] mb-6" 
                  style={{ 
                    fontFamily: 'Space Grotesk, sans-serif', 
                    fontSize: 'clamp(2rem, 4vw, 2.5rem)',
                    fontWeight: 700,
                    lineHeight: 1.2,
                    margin: 0,
                    marginBottom: '1.5rem'
                  }}
                >
                  {service.title}
                </h1>
                
                <p className="text-gray-700 leading-relaxed text-lg">
                  {service.fullDescription}
                </p>
              </div>

              {/* Benefits */}
              <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
                <h3 
                  className="text-[#0F172A] mb-6"
                  style={{ 
                    fontFamily: 'Space Grotesk, sans-serif',
                    fontSize: '1.5rem',
                    fontWeight: 600,
                    margin: 0,
                    marginBottom: '1.5rem'
                  }}
                >
                  Beneficios Clave
                </h3>
                <ul className="space-y-4">
                  {service.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-gradient-to-br from-[#06B6D4] to-[#10B981] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-gray-700 leading-relaxed">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  onClick={handleAddToFavorites}
                  variant="outline"
                  className={`flex-1 ${isFav ? 'bg-red-50 border-red-300 text-red-700' : 'border-gray-300 text-[#0F172A]'} hover:border-red-400 transition-colors`}
                >
                  <Heart className={`mr-2 w-5 h-5 ${isFav ? 'fill-red-500 text-red-500' : ''}`} />
                  {isFav ? 'Quitar de Favoritos' : 'Agregar a Favoritos'}
                </Button>
                
                <Button 
                  onClick={handleRequestQuote}
                  className="flex-1 bg-gradient-to-r from-[#06B6D4] to-[#10B981] hover:from-[#0891B2] hover:to-[#059669] text-white border-0 shadow-lg"
                >
                  <Send className="mr-2 w-5 h-5" />
                  Solicitar Cotización
                </Button>
              </div>

              {/* Info Box */}
              <div className="bg-gradient-to-br from-[#06B6D4]/10 to-[#10B981]/10 border border-[#06B6D4]/30 rounded-xl p-6">
                <p className="text-[#0F172A] font-medium">
                  💡 <strong>¿Tienes dudas?</strong> Nuestro equipo está listo para asesorarte y crear una solución personalizada para tu negocio.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 
            className="text-[#0F172A] mb-8 text-center" 
            style={{ 
              fontFamily: 'Space Grotesk, sans-serif', 
              fontSize: 'clamp(1.5rem, 4vw, 2rem)',
              fontWeight: 700,
              margin: 0,
              marginBottom: '2rem'
            }}
          >
            Otros Servicios que te Pueden Interesar
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services
              .filter(s => s.id !== id)
              .slice(0, 3)
              .map(relatedService => (
                <Link 
                  key={relatedService.id}
                  to={`/servicio/${relatedService.id}`}
                  className="group"
                >
                  <div className="bg-[#F8FAFC] rounded-xl p-6 hover:shadow-lg transition-all duration-300 border border-gray-200 group-hover:-translate-y-1">
                    <div className="aspect-video w-full rounded-lg overflow-hidden mb-4 bg-gradient-to-br from-[#0F172A] to-[#1E293B]">
                      <img 
                        src={relatedService.image} 
                        alt={relatedService.title}
                        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                      />
                    </div>
                    <h3 
                      className="text-[#0F172A] mb-2"
                      style={{ 
                        fontFamily: 'Space Grotesk, sans-serif',
                        fontSize: '1.125rem',
                        fontWeight: 600,
                        margin: 0,
                        marginBottom: '0.5rem'
                      }}
                    >
                      {relatedService.title}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-2">
                      {relatedService.shortDescription}
                    </p>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
}
