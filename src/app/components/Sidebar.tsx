import { useNavigate, useLocation } from "react-router";
import {
  LayoutDashboard,
  Users,
  Package,
  ShoppingCart,
  FileText,
  Settings,
  UserCog,
  LogOut,
  Brain,
  Info,
  Network,
  Map
} from "lucide-react";

interface SidebarProps {
  onLogout?: () => void;
}

export function Sidebar({ onLogout }: SidebarProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/clientes', icon: Users, label: 'Clientes' },
    { path: '/inventario', icon: Package, label: 'Inventario' },
    { path: '/ventas', icon: ShoppingCart, label: 'Ventas' },
    { path: '/reportes', icon: FileText, label: 'Reportes' },
    { path: '/ia-predictiva', icon: Brain, label: 'IA Predictiva' },
    { path: '/usuarios', icon: UserCog, label: 'Usuarios' },
    { path: '/configuracion', icon: Settings, label: 'Configuración' },
  ];

  const technicalItems = [
    { path: '/diagrama-tecnico', icon: Network, label: 'Diagrama Técnico' },
    { path: '/mapa-navegacion', icon: Map, label: 'Mapa de Navegación' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="fixed left-0 top-0 h-full w-64 border-r-2 border-gray-300 bg-white flex flex-col">
      <div className="p-6" style={{ backgroundColor: '#1E3A5F' }}>
        <h2 className="text-xl text-white">BizData PYME</h2>
      </div>

      <nav className="p-4 space-y-2 flex-1 overflow-y-auto">
        {menuItems.map(({ path, icon: Icon, label }) => (
          <button
            key={path}
            onClick={() => navigate(path)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg ${
              isActive(path)
                ? 'text-white'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
            style={isActive(path) ? { backgroundColor: '#1E3A5F' } : {}}
          >
            <Icon className="w-5 h-5" />
            <span>{label}</span>
          </button>
        ))}

        <div className="pt-4 mt-4 border-t border-gray-200">
          <p className="px-4 py-2 text-xs text-gray-500">Documentación Técnica</p>
          {technicalItems.map(({ path, icon: Icon, label }) => (
            <button
              key={path}
              onClick={() => navigate(path)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg ${
                isActive(path)
                  ? 'text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
              style={isActive(path) ? { backgroundColor: '#1E3A5F' } : {}}
            >
              <Icon className="w-5 h-5" />
              <span className="text-sm">{label}</span>
            </button>
          ))}
        </div>
      </nav>

      <div className="p-4 border-t border-gray-200">
        <div className="flex items-start gap-2 mb-4 p-3 rounded-lg bg-blue-50">
          <Info className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: '#1E3A5F' }} />
          <p className="text-xs text-gray-700">
            Cada pantalla consume datos reales desde PostgreSQL vía API NestJS
          </p>
        </div>

        {onLogout && (
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg"
          >
            <LogOut className="w-5 h-5" />
            <span>Cerrar sesión</span>
          </button>
        )}
      </div>
    </div>
  );
}
