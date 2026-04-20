import { useNavigate } from "react-router";
import { Lock, ArrowRight } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Card } from "../components/ui/card";

export function Login() {
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-6xl p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Login Form */}
          <div className="space-y-8 bg-white p-8 border-2 border-gray-300 rounded-lg">
            {/* Logo */}
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 mb-4 rounded-lg" style={{ backgroundColor: '#1E3A5F' }}>
                <Lock className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-4xl" style={{ color: '#1E3A5F' }}>BizData PYME</h1>
              <p className="text-gray-600 mt-2">Plataforma de Gestión Empresarial</p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email">Correo electrónico</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="correo@empresa.com" 
                  className="border-2"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Contraseña</Label>
                <Input 
                  id="password" 
                  type="password" 
                  placeholder="••••••••" 
                  className="border-2"
                  required
                />
              </div>

              <Button 
                type="submit" 
                className="w-full text-white"
                style={{ backgroundColor: '#1E3A5F' }}
              >
                Iniciar sesión
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </form>

            {/* Security Info */}
            <div className="space-y-2 text-center text-sm text-gray-600 pt-4 border-t">
              <p className="flex items-center justify-center gap-2">
                <Lock className="w-4 h-4" />
                Autenticación segura con OAuth 2.0 + MFA
              </p>
              <p className="text-xs">Solo usuarios autorizados por su empresa</p>
            </div>
          </div>

          {/* Navigation Flow */}
          <div className="space-y-4">
            <div className="bg-white p-6 border-2 rounded-lg" style={{ borderColor: '#1E3A5F' }}>
              <h2 className="text-xl mb-4" style={{ color: '#1E3A5F' }}>Módulos de la Plataforma</h2>
              <div className="space-y-3">
                <Card className="p-3 border-2 hover:shadow-md transition-shadow cursor-pointer" onClick={() => navigate('/dashboard')}>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">📊 Dashboard Principal</span>
                    <ArrowRight className="w-4 h-4 text-gray-400" />
                  </div>
                </Card>
                
                <Card className="p-3 border-2 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">👥 Gestión de Clientes</span>
                    <ArrowRight className="w-4 h-4 text-gray-400" />
                  </div>
                </Card>

                <Card className="p-3 border-2 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">📦 Control de Inventario</span>
                    <ArrowRight className="w-4 h-4 text-gray-400" />
                  </div>
                </Card>

                <Card className="p-3 border-2 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">💰 Registro de Ventas</span>
                    <ArrowRight className="w-4 h-4 text-gray-400" />
                  </div>
                </Card>

                <Card className="p-3 border-2 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">📈 Reportes y Analítica</span>
                    <ArrowRight className="w-4 h-4 text-gray-400" />
                  </div>
                </Card>

                <Card className="p-3 border-2 hover:shadow-md transition-shadow" style={{ borderColor: '#8B5CF6' }}>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">🧠 IA Predictiva (Nuevo)</span>
                    <ArrowRight className="w-4 h-4 text-gray-400" />
                  </div>
                </Card>

                <Card className="p-3 border-2 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">🔐 Admin. de Usuarios</span>
                    <ArrowRight className="w-4 h-4 text-gray-400" />
                  </div>
                </Card>

                <Card className="p-3 border-2 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">⚙️ Configuración</span>
                    <ArrowRight className="w-4 h-4 text-gray-400" />
                  </div>
                </Card>
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg border-2 border-blue-200">
              <h3 className="text-sm mb-2" style={{ color: '#1E3A5F' }}>Características principales:</h3>
              <ul className="text-xs text-gray-700 space-y-1">
                <li>✓ Motor de validación de datos en tiempo real</li>
                <li>✓ Detección de anomalías con IA</li>
                <li>✓ Control de acceso basado en roles (RBAC)</li>
                <li>✓ Análisis predictivo de ventas e inventario</li>
                <li>✓ Reportes automatizados y exportables</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 pt-6 border-t text-center text-xs text-gray-500">
          <p className="mb-2">Proyecto: BizData PYME - Plataforma Web de Gestión de Información Empresarial para PYMEs</p>
          <p>Prototipo Bajo Nivel – Duvan Andrés Gamboa Guiza – Etapa 4 UNAD Grupo 115</p>
          <p className="mt-1 text-gray-400">Universidad Nacional Abierta y a Distancia (UNAD) - Ingeniería de Sistemas</p>
        </div>
      </div>
    </div>
  );
}