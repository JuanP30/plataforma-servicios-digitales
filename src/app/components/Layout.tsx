import { Outlet, Link, useLocation } from "react-router";
import { Code2, Mail, Phone, Clock } from "lucide-react";

export function Layout() {
  const location = useLocation();
  
  const isActive = (path: string) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ fontFamily: 'Inter, sans-serif' }}>
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#0F172A] border-b border-[#06B6D4]/20 shadow-lg">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-[#06B6D4] to-[#10B981] rounded-lg flex items-center justify-center transform group-hover:scale-105 transition-transform">
              <Code2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-white font-bold" style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '1.5rem', margin: 0, lineHeight: 1 }}>
                CAPE
              </h1>
              <p className="text-[#06B6D4] text-xs" style={{ margin: 0 }}>Soluciones Tecnológicas</p>
            </div>
          </Link>

          {/* Navigation */}
          <div className="flex items-center gap-8">
            <Link 
              to="/" 
              className={`transition-colors ${isActive("/") && location.pathname === "/" ? "text-[#06B6D4]" : "text-white/80 hover:text-[#06B6D4]"}`}
            >
              Inicio
            </Link>
            <Link 
              to="/catalogo" 
              className={`transition-colors ${isActive("/catalogo") ? "text-[#06B6D4]" : "text-white/80 hover:text-[#06B6D4]"}`}
            >
              Catálogo
            </Link>
            <Link 
              to="/favoritos" 
              className={`transition-colors ${isActive("/favoritos") ? "text-[#06B6D4]" : "text-white/80 hover:text-[#06B6D4]"}`}
            >
              Favoritos
            </Link>
            <Link 
              to="/gestion" 
              className={`transition-colors ${isActive("/gestion") ? "text-[#06B6D4]" : "text-white/80 hover:text-[#06B6D4]"}`}
            >
              Gestión
            </Link>
            <Link 
              to="/contacto" 
              className={`transition-colors ${isActive("/contacto") ? "text-[#06B6D4]" : "text-white/80 hover:text-[#06B6D4]"}`}
            >
              Contacto
            </Link>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-[#0F172A] border-t border-[#06B6D4]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Company Info */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-[#06B6D4] to-[#10B981] rounded-lg flex items-center justify-center">
                  <Code2 className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-white font-bold" style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '1.25rem', margin: 0 }}>
                  CAPE
                </h3>
              </div>
              <p className="text-white/70 mb-2">Soluciones Tecnológicas Integrales</p>
              <p className="text-[#06B6D4] italic">"Arquitectura digital y precisión para tu negocio."</p>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-white font-bold mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Contacto
              </h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-white/70">
                  <Mail className="w-5 h-5 text-[#06B6D4]" />
                  <span>contacto@cape.com.co</span>
                </div>
                <div className="flex items-center gap-3 text-white/70">
                  <Phone className="w-5 h-5 text-[#06B6D4]" />
                  <span>+57 (4) 123-4567</span>
                </div>
                <div className="flex items-center gap-3 text-white/70">
                  <Clock className="w-5 h-5 text-[#06B6D4]" />
                  <span>Lun - Vie: 8:00 AM - 6:00 PM</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-bold mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Enlaces Rápidos
              </h4>
              <div className="space-y-2">
                <Link to="/" className="block text-white/70 hover:text-[#06B6D4] transition-colors">
                  Inicio
                </Link>
                <Link to="/catalogo" className="block text-white/70 hover:text-[#06B6D4] transition-colors">
                  Catálogo de Servicios
                </Link>
                <Link to="/contacto" className="block text-white/70 hover:text-[#06B6D4] transition-colors">
                  Contáctanos
                </Link>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 mt-8 pt-8 text-center text-white/50 text-sm">
            © 2026 CAPE - Soluciones Tecnológicas Integrales. Todos los derechos reservados. | Medellín, Colombia
          </div>
        </div>
      </footer>
    </div>
  );
}
