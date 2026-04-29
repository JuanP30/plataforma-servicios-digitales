export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  benefits: string[];
  technologies?: string[];
}

export const services: Service[] = [
  {
    id: "sistemas-pos",
    title: "Sistemas POS a Medida",
    shortDescription: "Desarrollamos sistemas de punto de venta personalizados que se adaptan perfectamente a tu negocio.",
    fullDescription: "Diseñamos e implementamos soluciones POS completamente adaptadas a las necesidades específicas de tu negocio. Nuestros sistemas incluyen gestión de inventario, facturación electrónica, reportes en tiempo real y total integración con tus procesos operativos. Todo desarrollado con las tecnologías más modernas y seguras del mercado.",
    image: "https://images.unsplash.com/photo-1758556548980-1e56e501c72f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb2ludCUyMG9mJTIwc2FsZSUyMFBPUyUyMHN5c3RlbSUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzc0NDA5NDE4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    benefits: [
      "Interfaz intuitiva y fácil de usar para tu personal",
      "Reportes detallados y análisis en tiempo real",
      "Integración con hardware de tu elección (impresoras, lectores, cajones)",
      "Soporte técnico dedicado y actualizaciones constantes",
      "Sistema multi-tienda y multi-usuario con permisos personalizados"
    ],
    technologies: ["React", "Node.js", "PostgreSQL", "REST API"]
  },
  {
    id: "integracion-ecommerce",
    title: "Integración E-commerce",
    shortDescription: "Conectamos tu tienda online con Siigo y Wompi para automatizar ventas y pagos.",
    fullDescription: "Implementamos integraciones robustas entre tu tienda WordPress/WooCommerce y sistemas financieros como Siigo y pasarelas de pago como Wompi. Automatizamos completamente el flujo de ventas, inventario y facturación, eliminando procesos manuales y reduciendo errores. Tu equipo se enfoca en vender mientras nosotros nos encargamos de que todo fluya sin problemas.",
    image: "https://images.unsplash.com/photo-1758524944006-ba8116008496?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY29tbWVyY2UlMjBzaG9wcGluZyUyMG9ubGluZSUyMGludGVncmF0aW9ufGVufDF8fHx8MTc3NDQwOTQxOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    benefits: [
      "Sincronización automática de inventario entre plataformas",
      "Facturación electrónica generada automáticamente en Siigo",
      "Procesamiento de pagos seguro con Wompi y PSE",
      "Notificaciones automáticas de estado de pedidos",
      "Dashboard unificado para monitorear todas tus ventas"
    ],
    technologies: ["WordPress", "WooCommerce", "Siigo API", "Wompi API", "PHP"]
  },
  {
    id: "automatizacion-datos",
    title: "Automatización de Datos Financieros",
    shortDescription: "Consolidamos y procesamos datos financieros con Python y Pandas para decisiones más inteligentes.",
    fullDescription: "Desarrollamos scripts y pipelines de automatización que consolidan información financiera de múltiples fuentes, la procesan y generan reportes ejecutivos listos para toma de decisiones. Utilizamos Python y Pandas para manejar grandes volúmenes de datos con eficiencia, creando dashboards interactivos y alertas automáticas cuando detectamos patrones importantes.",
    image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxweXRob24lMjBjb2RlJTIwZGF0YSUyMGFuYWx5dGljc3xlbnwxfHx8fDE3NzQ0MDk0MTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    benefits: [
      "Consolidación de datos de múltiples fuentes (ERPs, Excel, bases de datos)",
      "Reportes automatizados enviados directamente a tu correo",
      "Detección temprana de anomalías y tendencias financieras",
      "Reducción del 90% en tiempo de preparación de reportes",
      "Visualizaciones interactivas y dashboards en tiempo real"
    ],
    technologies: ["Python", "Pandas", "NumPy", "Plotly", "Excel API"]
  },
  {
    id: "renders-3d",
    title: "Renders Arquitectónicos 3D",
    shortDescription: "Creamos visualizaciones fotorrealistas de proyectos arquitectónicos antes de construir.",
    fullDescription: "Producimos renders 3D de alta calidad que dan vida a proyectos arquitectónicos antes de su construcción. Desde pequeñas remodelaciones hasta grandes desarrollos inmobiliarios, nuestros renders fotorrealistas ayudan a tus clientes a visualizar exactamente cómo se verá el proyecto terminado. Incluimos iluminación profesional, texturas realistas y la posibilidad de crear recorridos virtuales.",
    image: "https://images.unsplash.com/photo-1760801802787-86f7958c439e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMGFyY2hpdGVjdHVyYWwlMjByZW5kZXIlMjBidWlsZGluZ3xlbnwxfHx8fDE3NzQ0MDk0MTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    benefits: [
      "Renders fotorrealistas con iluminación y materiales profesionales",
      "Recorridos virtuales 360° interactivos",
      "Múltiples opciones de acabados y diseño para que el cliente elija",
      "Entrega rápida en alta resolución para presentaciones",
      "Modificaciones ilimitadas hasta lograr la visión perfecta"
    ],
    technologies: ["Blender", "V-Ray", "SketchUp", "Unreal Engine", "Photoshop"]
  }
];
