# House Finances Frontend

Frontend completo para la aplicación de finanzas compartidas House Finances, construido con **Astro + React + TypeScript + Tailwind CSS**.

## 🚀 Características Principales

### 📊 Dashboard Completo

- **Finanzas Personales**: Balance, ingresos, gastos por categoría
- **Finanzas Compartidas**: Obligaciones grupales, resumen de grupos activos
- **Métricas Visuales**: Gráficos de gastos por categoría, indicadores de balance
- **Vista Unificada**: Panorama financiero completo en una sola pantalla

### 👥 Gestión de Grupos Financieros

- **Crear Grupos**: Formulario intuitivo para nuevos grupos
- **Estrategias de División**:
  - **Proportional**: Divide gastos según ingresos de cada usuario
  - **Equal**: División equitativa entre miembros
- **Gestión de Miembros**: Agregar/remover usuarios de grupos
- **Vista de Grupos**: Lista completa con métricas y acciones

### 💰 Gastos Compartidos

- **Crear Gastos**: Personales o compartidos por grupo
- **Cálculo Automático**: Contribuciones calculadas según estrategia del grupo
- **Historial**: Gastos recientes con categorización
- **Balance Personal**: Incluye gastos personales + obligaciones compartidas

### 🔐 Sistema de Autenticación

- **Login/Registro**: Formularios con validación Zod
- **JWT**: Autenticación segura con tokens
- **Protección de Rutas**: Acceso controlado a funcionalidades

## 🛠️ Tecnologías Utilizadas

- **Astro 5.13.2**: Framework web moderno para React
- **React 19.1.1**: Biblioteca de interfaz de usuario
- **TypeScript 5.9.2**: Tipado estático para JavaScript
- **Tailwind CSS 3.4.17**: Framework CSS utilitario
- **Zustand 5.0.7**: Gestión de estado ligera
- **React Hook Form 7.62.0**: Formularios eficientes
- **Zod 3.25.76**: Validación de esquemas

## 📁 Estructura del Proyecto

```
src/
├── components/          # Componentes React reutilizables
│   ├── Dashboard.tsx           # Dashboard principal
│   ├── DashboardMetrics.tsx    # Métricas del dashboard
│   ├── FinancialGroups.tsx     # Lista de grupos
│   ├── CreateGroupForm.tsx     # Formulario de creación
│   ├── CategoryChart.tsx       # Gráfico de categorías
│   ├── RecentExpenses.tsx      # Gastos recientes
│   ├── Navigation.tsx          # Navegación principal
│   ├── LoginForm.tsx           # Formulario de login
│   └── RegisterForm.tsx        # Formulario de registro
├── pages/              # Páginas de Astro
│   ├── dashboard.astro         # Dashboard principal
│   ├── groups.astro            # Lista de grupos
│   ├── create-group.astro      # Crear grupo
│   ├── login.astro             # Página de login
│   └── register.astro          # Página de registro
├── stores/             # Stores de Zustand
│   ├── authStore.ts            # Estado de autenticación
│   └── financialStore.ts       # Estado de finanzas
├── services/           # Servicios de API
│   └── api.ts                 # Cliente HTTP para Rails API
├── types/              # Tipos TypeScript
│   ├── auth.ts                # Tipos de autenticación
│   └── financial.ts           # Tipos de finanzas
└── styles/             # Estilos globales
    └── global.css             # CSS global con Tailwind
```

## 🚀 Instalación y Configuración

### Prerrequisitos

- **Node.js 18+** y **Yarn**
- **API de Rails** funcionando en `http://localhost:3000`

### 1. Clonar e instalar dependencias

```bash
git clone <repository-url>
cd house-finances-front
yarn install
```

### 2. Configurar variables de entorno

Crear archivo `.env.local`:

```env
PUBLIC_API_URL=http://localhost:3000/api/v1
```

### 3. Ejecutar en desarrollo

```bash
yarn dev
```

La aplicación estará disponible en `http://localhost:4321`

## 🔌 Integración con API Rails

### Endpoints Utilizados

- **Autenticación**: `/api/v1/auth/login`, `/api/v1/auth/register`
- **Dashboard**: `/api/v1/dashboard`
- **Grupos**: `/api/v1/financial_groups`
- **Estrategias**: `/api/v1/strategies`
- **Gastos**: `/api/v1/expenses`

### Autenticación

- **JWT Bearer Token** en headers de autorización
- **Almacenamiento local** del token de autenticación
- **Protección automática** de rutas privadas

## 🎨 Diseño y UX

### Principios de Diseño

- **Responsive**: Adaptable a todos los dispositivos
- **Accesible**: Cumple estándares de accesibilidad web
- **Intuitivo**: Navegación clara y flujos de usuario simples
- **Visual**: Métricas claras con colores significativos

### Componentes de UI

- **Cards informativas** para métricas principales
- **Gráficos de barras** para categorías de gastos
- **Modales de confirmación** para acciones destructivas
- **Formularios validados** con feedback visual
- **Navegación consistente** en todas las páginas

## 📱 Funcionalidades por Página

### Dashboard (`/dashboard`)

- Resumen de finanzas personales y compartidas
- Métricas clave con indicadores visuales
- Gráfico de gastos por categoría
- Lista de grupos activos
- Gastos recientes combinados

### Mis Grupos (`/groups`)

- Lista de grupos financieros del usuario
- Información de estrategia y miembros
- Acciones: ver detalles, eliminar grupo
- Estado vacío con call-to-action

### Crear Grupo (`/create-group`)

- Formulario de creación con validación
- Selección de estrategia de división
- Información explicativa de estrategias
- Navegación de regreso

## 🔒 Seguridad y Validación

### Validación de Formularios

- **Zod schemas** para validación robusta
- **React Hook Form** para manejo eficiente
- **Feedback visual** para errores y éxito
- **Sanitización** de inputs del usuario

### Protección de Rutas

- **Verificación de autenticación** en componentes
- **Redirección automática** para usuarios no autenticados
- **Manejo seguro** de tokens JWT

## 🚀 Despliegue

### Build de Producción

```bash
yarn build
```

### Archivos Generados

- **`dist/`**: Archivos optimizados para producción
- **SSR habilitado** para mejor SEO
- **Assets optimizados** con Astro

## 🤝 Contribución

### Estándares de Código

- **TypeScript strict mode** habilitado
- **ESLint + Prettier** para consistencia
- **Componentes funcionales** con hooks
- **Props tipadas** para todos los componentes

### Flujo de Desarrollo

1. Crear feature branch desde `main`
2. Implementar funcionalidad con tests
3. Crear Pull Request con descripción clara
4. Code review y merge

## 📊 Estado del Proyecto

### ✅ Completado

- [x] Sistema de autenticación completo
- [x] Dashboard con métricas personales y compartidas
- [x] Gestión completa de grupos financieros
- [x] Formularios de creación y edición
- [x] Integración con API Rails
- [x] UI responsive y accesible
- [x] Validación de formularios
- [x] Manejo de errores

### 🚧 En Desarrollo

- [ ] Vista detallada de grupos
- [ ] Creación de gastos compartidos
- [ ] Historial completo de transacciones
- [ ] Notificaciones y alertas

### 📋 Próximas Funcionalidades

- [ ] Reportes financieros avanzados
- [ ] Exportación de datos
- [ ] Integración con bancos
- [ ] Aplicación móvil

## 🐛 Solución de Problemas

### Problemas Comunes

1. **Error de CORS**: Verificar configuración de API Rails
2. **Token inválido**: Limpiar localStorage y relogear
3. **Estilos no cargan**: Verificar configuración de Tailwind
4. **API no responde**: Verificar URL y estado del backend

### Logs de Debug

- **Console del navegador** para errores de frontend
- **Network tab** para problemas de API
- **React DevTools** para estado de componentes

## 📞 Soporte

Para soporte técnico o preguntas:

- **Issues**: Crear issue en GitHub
- **Documentación**: Revisar este README
- **API**: Verificar endpoints en backend Rails

---

**House Finances Frontend** - Gestiona tus finanzas personales y compartidas de manera inteligente 🏠💰
