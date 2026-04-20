import { useNavigate } from "react-router";
import { Lock, ArrowLeft } from "lucide-react";
import { Button } from "../components/ui/button";

export function AccessDenied() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-8">
      <div className="max-w-md w-full text-center space-y-6">
        {/* Lock Icon */}
        <div className="flex justify-center">
          <div 
            className="w-24 h-24 rounded-full flex items-center justify-center"
            style={{ backgroundColor: '#FFEBE6' }}
          >
            <Lock className="w-12 h-12" style={{ color: '#FF6B35' }} />
          </div>
        </div>

        {/* Error Message */}
        <div className="space-y-3">
          <h1 className="text-4xl" style={{ color: '#FF6B35' }}>
            Acceso denegado
          </h1>
          
          <div className="p-6 border-2 rounded-lg bg-white" style={{ borderColor: '#FF6B35' }}>
            <p className="text-lg text-gray-700 mb-3">
              No tienes permisos para acceder a este módulo.
            </p>
            <p className="text-sm text-gray-600">
              Tu rol es: <span className="px-2 py-1 rounded bg-green-100 text-green-800">Vendedor</span>
            </p>
          </div>

          <div className="text-sm text-gray-600 bg-blue-50 border-2 border-blue-200 rounded-lg p-4">
            <p className="mb-2">Para acceder a este módulo necesitas uno de los siguientes roles:</p>
            <ul className="text-left space-y-1 pl-4">
              <li>• Administrador</li>
              <li>• Contador</li>
            </ul>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-3 pt-4">
          <Button 
            onClick={() => navigate('/dashboard')}
            className="w-full text-white"
            style={{ backgroundColor: '#1E3A5F' }}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver al Dashboard
          </Button>

          <Button 
            variant="outline" 
            className="w-full border-2"
            onClick={() => navigate('/usuarios')}
          >
            Solicitar acceso
          </Button>
        </div>

        {/* Security Notice */}
        <div className="pt-6 border-t">
          <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
            <Lock className="w-4 h-4" />
            <span>Control de acceso basado en roles (RBAC)</span>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Sistema de seguridad con principio de mínimo privilegio
          </p>
        </div>

        {/* Footer */}
        <div className="pt-6 text-xs text-gray-500">
          Prototipo Bajo Nivel – Duvan Gamboa – Etapa 4 UNAD Grupo 115
        </div>
      </div>
    </div>
  );
}
