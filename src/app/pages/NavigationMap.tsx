import { useNavigate } from "react-router";
import { Sidebar } from "../components/Sidebar";
import {
  LayoutDashboard,
  Users,
  Package,
  ShoppingCart,
  FileText,
  Settings,
  UserCog,
  Brain,
  Network,
  LogIn,
  XCircle,
  ArrowRight
} from "lucide-react";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";

export function NavigationMap() {
  const navigate = useNavigate();

  const screens = [
    { path: '/', icon: LogIn, name: 'Login', color: '#1E3A5F', description: 'Autenticación OAuth 2.0 + MFA' },
    { path: '/dashboard', icon: LayoutDashboard, name: 'Dashboard', color: '#1E3A5F', description: 'Vista principal con métricas' },
    { path: '/clientes', icon: Users, name: 'Clientes', color: '#1E3A5F', description: 'Gestión de clientes y NIT' },
    { path: '/inventario', icon: Package, name: 'Inventario', color: '#1E3A5F', description: 'Control de stock y productos' },
    { path: '/ventas', icon: ShoppingCart, name: 'Ventas', color: '#1E3A5F', description: 'Registro y seguimiento' },
    { path: '/reportes', icon: FileText, name: 'Reportes', color: '#1E3A5F', description: 'Análisis y exportación' },
    { path: '/ia-predictiva', icon: Brain, name: 'IA Predictiva', color: '#8B5CF6', description: 'Detección de anomalías' },
    { path: '/usuarios', icon: UserCog, name: 'Usuarios', color: '#1E3A5F', description: 'Administración RBAC' },
    { path: '/configuracion', icon: Settings, name: 'Configuración', color: '#1E3A5F', description: 'Ajustes del sistema' },
    { path: '/diagrama-tecnico', icon: Network, name: 'Diagrama Técnico', color: '#10B981', description: 'Arquitectura del sistema' },
    { path: '/acceso-denegado', icon: XCircle, name: 'Acceso Denegado', color: '#FF6B35', description: 'Control de permisos' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar onLogout={() => navigate('/')} />

      <div className="ml-64 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl mb-2" style={{ color: '#1E3A5F' }}>
              Mapa de navegación – BizData PYME
            </h1>
            <p className="text-xl text-gray-600">
              Vista general de todas las pantallas del prototipo
            </p>
          </div>

          {/* Estadísticas */}
          <div className="grid grid-cols-4 gap-4 mb-8">
            <Card className="border-2" style={{ borderColor: '#1E3A5F' }}>
              <CardContent className="pt-6">
                <div className="text-sm text-gray-600 mb-1">Total de Pantallas</div>
                <div className="text-3xl" style={{ color: '#1E3A5F' }}>11</div>
              </CardContent>
            </Card>

            <Card className="border-2" style={{ borderColor: '#8B5CF6' }}>
              <CardContent className="pt-6">
                <div className="text-sm text-gray-600 mb-1">Módulos Funcionales</div>
                <div className="text-3xl" style={{ color: '#8B5CF6' }}>8</div>
              </CardContent>
            </Card>

            <Card className="border-2" style={{ borderColor: '#10B981' }}>
              <CardContent className="pt-6">
                <div className="text-sm text-gray-600 mb-1">Documentación Técnica</div>
                <div className="text-3xl text-green-600">2</div>
              </CardContent>
            </Card>

            <Card className="border-2" style={{ borderColor: '#FF6B35' }}>
              <CardContent className="pt-6">
                <div className="text-sm text-gray-600 mb-1">Gráficos con Recharts</div>
                <div className="text-3xl" style={{ color: '#FF6B35' }}>5</div>
              </CardContent>
            </Card>
          </div>

          {/* Flujo de navegación principal */}
          <div className="mb-8 p-6 rounded-lg border-2" style={{ backgroundColor: '#F0F9FF', borderColor: '#1E3A5F' }}>
            <h2 className="text-xl mb-4" style={{ color: '#1E3A5F' }}>Flujo Principal de Navegación</h2>
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              <div className="px-4 py-2 rounded-lg text-white whitespace-nowrap" style={{ backgroundColor: '#1E3A5F' }}>
                Login
              </div>
              <ArrowRight className="w-5 h-5" style={{ color: '#1E3A5F' }} />
              <div className="px-4 py-2 rounded-lg text-white whitespace-nowrap" style={{ backgroundColor: '#1E3A5F' }}>
                Dashboard
              </div>
              <ArrowRight className="w-5 h-5" style={{ color: '#1E3A5F' }} />
              <div className="px-4 py-2 rounded-lg bg-gray-200 text-gray-700 whitespace-nowrap">
                Módulos (Clientes, Inventario, Ventas...)
              </div>
            </div>
          </div>

          {/* Grid de todas las pantallas */}
          <h2 className="text-2xl mb-6" style={{ color: '#1E3A5F' }}>Todas las Pantallas</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {screens.map(({ path, icon: Icon, name, color, description }) => (
              <Card
                key={path}
                className="border-2 hover:shadow-lg transition-shadow cursor-pointer"
                style={{ borderColor: color }}
                onClick={() => navigate(path)}
              >
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div
                      className="p-3 rounded-lg"
                      style={{ backgroundColor: `${color}20` }}
                    >
                      <Icon className="w-6 h-6" style={{ color }} />
                    </div>
                    <h3 className="text-xl font-medium" style={{ color }}>
                      {name}
                    </h3>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">
                    {description}
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full"
                    style={{ borderColor: color, color }}
                  >
                    Ir a {name}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Características técnicas */}
          <div className="mt-8 p-6 rounded-lg border-2" style={{ backgroundColor: '#F9FAFB' }}>
            <h2 className="text-xl mb-4" style={{ color: '#1E3A5F' }}>Características Técnicas del Prototipo</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="flex items-start gap-2">
                <div className="w-2 h-2 rounded-full mt-1.5" style={{ backgroundColor: '#1E3A5F' }}></div>
                <div>
                  <strong>Frontend:</strong> React.js con TypeScript + Tailwind CSS
                </div>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-2 h-2 rounded-full mt-1.5" style={{ backgroundColor: '#1E3A5F' }}></div>
                <div>
                  <strong>Backend propuesto:</strong> NestJS + PostgreSQL
                </div>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-2 h-2 rounded-full mt-1.5" style={{ backgroundColor: '#1E3A5F' }}></div>
                <div>
                  <strong>Autenticación:</strong> OAuth 2.0 + MFA
                </div>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-2 h-2 rounded-full mt-1.5" style={{ backgroundColor: '#1E3A5F' }}></div>
                <div>
                  <strong>IA:</strong> FastAPI + scikit-learn para anomalías
                </div>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-2 h-2 rounded-full mt-1.5" style={{ backgroundColor: '#1E3A5F' }}></div>
                <div>
                  <strong>Validación:</strong> Motor en tiempo real con Zod
                </div>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-2 h-2 rounded-full mt-1.5" style={{ backgroundColor: '#1E3A5F' }}></div>
                <div>
                  <strong>Gráficos:</strong> Recharts para visualización de datos
                </div>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-2 h-2 rounded-full mt-1.5" style={{ backgroundColor: '#1E3A5F' }}></div>
                <div>
                  <strong>Navegación:</strong> React Router con rutas protegidas
                </div>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-2 h-2 rounded-full mt-1.5" style={{ backgroundColor: '#1E3A5F' }}></div>
                <div>
                  <strong>Seguridad:</strong> RBAC + TLS 1.3 + cifrado de datos
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t text-center text-xs text-gray-500">
            Prototipo Bajo Nivel – Duvan Gamboa – Etapa 4 UNAD Grupo 115
          </div>
        </div>
      </div>
    </div>
  );
}
