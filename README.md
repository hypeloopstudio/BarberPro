# BarberPro - Landing Page

Landing page pública para el sistema BarberPro. Permite a los clientes registrarse, ver información de la barbería y agendar citas.

## 🚀 Tecnologías

- **React 18** + **Vite**
- **Tailwind CSS** (tema dark)
- **Supabase** (autenticación y base de datos)

## 📋 Características

- ✅ Secciones públicas (Hero, Servicios, Equipo)
- ✅ Registro y login de clientes
- ✅ Sistema de agendamiento con stepper
- ✅ Integración con Supabase (RLS, triggers)
- ✅ Diseño dark premium con efectos visuales

## 🛠️ Instalación

1. Instalar dependencias:
```bash
npm install
```

2. Configurar variables de entorno:

Crea un archivo `.env` en la raíz del proyecto:
```
VITE_SUPABASE_URL=tu_url_de_supabase
VITE_SUPABASE_ANON_KEY=tu_clave_anon_de_supabase
```

3. Ejecutar en desarrollo:
```bash
npm run dev
```

4. Construir para producción:
```bash
npm run build
```

## 📁 Estructura del Proyecto

```
src/
├── components/
│   ├── auth/
│   │   ├── LoginModal.jsx
│   │   └── RegisterModal.jsx
│   ├── layout/
│   │   ├── Navbar.jsx
│   │   └── Footer.jsx
│   └── sections/
│       ├── Hero.jsx
│       ├── Services.jsx
│       ├── Team.jsx
│       └── Booking.jsx
├── context/
│   └── AuthContext.jsx
├── lib/
│   └── supabaseClient.js
├── App.jsx
├── main.jsx
└── index.css
```

## 🎨 Estilo Visual

- **Tema**: Dark mode
- **Color primario**: `#cd8032` (naranja/dorado)
- **Tipografía**: Inter (display) + Playfair Display (serif para branding)
- **Iconos**: Material Symbols Outlined

## 📚 Documentación

Ver `GUIA_LANDING_PAGE.md` para documentación completa sobre:
- Arquitectura de base de datos
- Sistema de permisos (RLS)
- Flujos de autenticación
- Funcionalidades de agendamiento

## ✅ Checklist de Implementación

- [x] Estructura base React + Vite
- [x] Configuración Tailwind CSS
- [x] Cliente Supabase
- [x] Componentes de layout (Navbar, Footer)
- [x] Secciones públicas (Hero, Services, Team)
- [x] Modales de autenticación (Register, Login)
- [x] Formulario de agendamiento con stepper
- [x] Integración con Supabase (consultas y agendamiento)
