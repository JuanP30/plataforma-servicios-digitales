import React, { useState } from "react";
import { useLocation } from "react-router";
import { Mail, Phone, Clock, MapPin, Send, CheckCircle } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";

export function Contact() {
  const location = useLocation();
  const serviceFromState = location.state?.service || "";
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: serviceFromState ? `Cotización: ${serviceFromState}` : "",
    message: ""
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: ""
      });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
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
              Contáctanos
            </h1>
            <p className="text-xl text-white/80">
              Estamos listos para transformar tus ideas en soluciones tecnológicas reales
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Left Column - Contact Info */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                <h2 
                  className="text-[#0F172A] mb-6"
                  style={{ 
                    fontFamily: 'Space Grotesk, sans-serif',
                    fontSize: '1.5rem',
                    fontWeight: 600,
                    margin: 0,
                    marginBottom: '1.5rem'
                  }}
                >
                  Información de Contacto
                </h2>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#06B6D4] to-[#10B981] rounded-xl flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#0F172A] mb-1">Correo Electrónico</h3>
                      <p className="text-gray-600">contacto@cape.com.co</p>
                      <p className="text-gray-600">ventas@cape.com.co</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#06B6D4] to-[#10B981] rounded-xl flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#0F172A] mb-1">Teléfono</h3>
                      <p className="text-gray-600">+57 (4) 123-4567</p>
                      <p className="text-gray-600">WhatsApp: +57 300 123 4567</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#06B6D4] to-[#10B981] rounded-xl flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#0F172A] mb-1">Horario de Atención</h3>
                      <p className="text-gray-600">Lunes a Viernes</p>
                      <p className="text-gray-600">8:00 AM - 6:00 PM</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#06B6D4] to-[#10B981] rounded-xl flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#0F172A] mb-1">Ubicación</h3>
                      <p className="text-gray-600">Medellín, Colombia</p>
                      <p className="text-gray-600">El Poblado</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Image */}
              <div className="rounded-2xl overflow-hidden shadow-lg hidden lg:block">
                <img 
                  src="https://images.unsplash.com/photo-1758518730384-be3d205838e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1lZXRpbmclMjBoYW5kc2hha2UlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzc0MzgxNTQzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Contacto profesional"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right Column - Contact Form */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                <h2 
                  className="text-[#0F172A] mb-2"
                  style={{ 
                    fontFamily: 'Space Grotesk, sans-serif',
                    fontSize: '1.5rem',
                    fontWeight: 600,
                    margin: 0,
                    marginBottom: '0.5rem'
                  }}
                >
                  Envíanos un Mensaje
                </h2>
                <p className="text-gray-600 mb-8">
                  Completa el formulario y nos pondremos en contacto contigo lo antes posible
                </p>

                {isSubmitted ? (
                  <div className="bg-gradient-to-br from-[#10B981]/10 to-[#06B6D4]/10 border border-[#10B981]/30 rounded-xl p-8 text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-[#06B6D4] to-[#10B981] rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-8 h-8 text-white" />
                    </div>
                    <h3 
                      className="text-[#0F172A] mb-2"
                      style={{ 
                        fontFamily: 'Space Grotesk, sans-serif',
                        fontSize: '1.25rem',
                        fontWeight: 600,
                        margin: 0,
                        marginBottom: '0.5rem'
                      }}
                    >
                      ¡Mensaje Enviado!
                    </h3>
                    <p className="text-gray-600">
                      Gracias por contactarnos. Responderemos tu solicitud en las próximas 24 horas.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">Nombre Completo *</Label>
                        <Input 
                          id="name"
                          name="name"
                          type="text"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          placeholder="Juan Pérez"
                          className="bg-[#F8FAFC] border-gray-300 focus:border-[#06B6D4] focus:ring-[#06B6D4]"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">Correo Electrónico *</Label>
                        <Input 
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          placeholder="juan@empresa.com"
                          className="bg-[#F8FAFC] border-gray-300 focus:border-[#06B6D4] focus:ring-[#06B6D4]"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subject">Asunto *</Label>
                      <Input 
                        id="subject"
                        name="subject"
                        type="text"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        placeholder="¿En qué podemos ayudarte?"
                        className="bg-[#F8FAFC] border-gray-300 focus:border-[#06B6D4] focus:ring-[#06B6D4]"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Mensaje *</Label>
                      <Textarea 
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={6}
                        placeholder="Cuéntanos sobre tu proyecto o consulta..."
                        className="bg-[#F8FAFC] border-gray-300 focus:border-[#06B6D4] focus:ring-[#06B6D4] resize-none"
                      />
                    </div>

                    <Button 
                      type="submit"
                      className="w-full bg-gradient-to-r from-[#06B6D4] to-[#10B981] hover:from-[#0891B2] hover:to-[#059669] text-white border-0 shadow-lg"
                      size="lg"
                    >
                      <Send className="mr-2 w-5 h-5" />
                      Enviar Mensaje
                    </Button>

                    <p className="text-sm text-gray-500 text-center">
                      Al enviar este formulario, aceptas que CAPE contacte contigo para responder tu consulta.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map or Additional Info */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-[#0F172A] to-[#1E293B] rounded-3xl p-12 shadow-2xl text-center">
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
              ¿Prefieres una reunión presencial?
            </h2>
            <p className="text-white/80 mb-8 text-lg max-w-2xl mx-auto">
              Agenda una cita en nuestras oficinas en Medellín y conversemos cara a cara sobre tu proyecto
            </p>
            <Button 
              size="lg"
              className="bg-gradient-to-r from-[#06B6D4] to-[#10B981] hover:from-[#0891B2] hover:to-[#059669] text-white border-0 shadow-lg shadow-[#06B6D4]/30"
            >
              <Phone className="mr-2 w-5 h-5" />
              Agendar Reunión
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
