import { useNavigate } from "react-router";
import { Sidebar } from "../components/Sidebar";
import { ArrowDown, Database, Cpu, FileJson, Cloud, AlertTriangle, FileText } from "lucide-react";
import { Card, CardContent } from "../components/ui/card";

export function TechnicalFlowDiagram() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar onLogout={() => navigate('/')} />

      <div className="ml-64 p-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl mb-2" style={{ color: '#1E3A5F' }}>
            Flujo Técnico: Interfaz → Sistema Interno
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Cómo cada pantalla se conecta con el backend
          </p>

          <div className="space-y-6">
            {/* Usuario */}
            <div className="flex justify-center">
              <Card className="border-4 w-96" style={{ borderColor: '#1E3A5F' }}>
                <CardContent className="p-6 text-center">
                  <h3 className="text-xl" style={{ color: '#1E3A5F' }}>
                    Usuario (Navegador Web)
                  </h3>
                </CardContent>
              </Card>
            </div>

            <div className="flex justify-center">
              <ArrowDown className="w-8 h-8" style={{ color: '#1E3A5F' }} />
            </div>

            {/* Frontend */}
            <div className="flex justify-center">
              <Card className="border-4 w-96" style={{ borderColor: '#1E3A5F' }}>
                <CardContent className="p-6 text-center">
                  <div className="flex items-center justify-center gap-3 mb-2">
                    <Cpu className="w-6 h-6" style={{ color: '#1E3A5F' }} />
                    <h3 className="text-xl" style={{ color: '#1E3A5F' }}>
                      Frontend – React.js
                    </h3>
                  </div>
                  <p className="text-sm text-gray-600">(Interfaz visual)</p>
                </CardContent>
              </Card>
            </div>

            <div className="flex justify-center">
              <ArrowDown className="w-8 h-8" style={{ color: '#1E3A5F' }} />
            </div>

            {/* API Gateway */}
            <div className="flex justify-center">
              <Card className="border-4 w-96" style={{ borderColor: '#1E3A5F' }}>
                <CardContent className="p-6 text-center">
                  <div className="flex items-center justify-center gap-3 mb-2">
                    <FileJson className="w-6 h-6" style={{ color: '#1E3A5F' }} />
                    <h3 className="text-xl" style={{ color: '#1E3A5F' }}>
                      API Gateway – NestJS
                    </h3>
                  </div>
                  <p className="text-sm text-gray-600">(Lógica de negocio)</p>
                </CardContent>
              </Card>
            </div>

            {/* Motores - Grid horizontal */}
            <div className="flex justify-center">
              <div className="flex gap-4">
                <ArrowDown className="w-8 h-8" style={{ color: '#1E3A5F' }} />
                <ArrowDown className="w-8 h-8" style={{ color: '#1E3A5F' }} />
                <ArrowDown className="w-8 h-8" style={{ color: '#1E3A5F' }} />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-6">
              {/* Motor de Validación */}
              <Card className="border-4" style={{ borderColor: '#1E3A5F' }}>
                <CardContent className="p-6 text-center">
                  <h3 className="text-lg mb-2" style={{ color: '#1E3A5F' }}>
                    Motor de Validación
                  </h3>
                  <p className="text-sm text-gray-600">Zod</p>
                </CardContent>
              </Card>

              {/* Motor de IA */}
              <Card className="border-4" style={{ borderColor: '#FF6B35' }}>
                <CardContent className="p-6 text-center">
                  <h3 className="text-lg mb-2" style={{ color: '#FF6B35' }}>
                    Motor de IA
                  </h3>
                  <p className="text-sm text-gray-600">FastAPI + scikit-learn</p>
                </CardContent>
              </Card>

              {/* Motor de Reportes */}
              <Card className="border-4" style={{ borderColor: '#1E3A5F' }}>
                <CardContent className="p-6 text-center">
                  <h3 className="text-lg mb-2" style={{ color: '#1E3A5F' }}>
                    Motor de Reportes
                  </h3>
                  <p className="text-sm text-gray-600">D3.js</p>
                </CardContent>
              </Card>
            </div>

            {/* Flechas a destinos */}
            <div className="grid grid-cols-3 gap-6">
              <div className="flex justify-center">
                <ArrowDown className="w-8 h-8" style={{ color: '#1E3A5F' }} />
              </div>
              <div className="flex justify-center">
                <ArrowDown className="w-8 h-8" style={{ color: '#FF6B35' }} strokeDasharray="10,5" />
              </div>
              <div className="flex justify-center">
                <ArrowDown className="w-8 h-8" style={{ color: '#1E3A5F' }} />
              </div>
            </div>

            {/* Destinos finales */}
            <div className="grid grid-cols-3 gap-6">
              {/* Base de Datos */}
              <Card className="border-4" style={{ borderColor: '#1E3A5F' }}>
                <CardContent className="p-6 text-center">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Database className="w-6 h-6" style={{ color: '#1E3A5F' }} />
                    <h3 className="text-lg" style={{ color: '#1E3A5F' }}>
                      Base de Datos
                    </h3>
                  </div>
                  <p className="text-sm text-gray-600">PostgreSQL</p>
                </CardContent>
              </Card>

              {/* Alerta de anomalía */}
              <Card className="border-4" style={{ borderColor: '#FF6B35', backgroundColor: '#FFF4E6' }}>
                <CardContent className="p-6 text-center">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <AlertTriangle className="w-6 h-6" style={{ color: '#FF6B35' }} />
                    <h3 className="text-lg" style={{ color: '#FF6B35' }}>
                      Alerta de anomalía
                    </h3>
                  </div>
                  <p className="text-sm text-gray-600">en pantalla</p>
                </CardContent>
              </Card>

              {/* Exportación */}
              <Card className="border-4" style={{ borderColor: '#1E3A5F' }}>
                <CardContent className="p-6 text-center">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <FileText className="w-6 h-6" style={{ color: '#1E3A5F' }} />
                    <h3 className="text-lg" style={{ color: '#1E3A5F' }}>
                      Exportación
                    </h3>
                  </div>
                  <p className="text-sm text-gray-600">PDF / Excel</p>
                </CardContent>
              </Card>
            </div>

            {/* Flecha a Cloud */}
            <div className="flex justify-start ml-32">
              <ArrowDown className="w-8 h-8" style={{ color: '#1E3A5F' }} />
            </div>

            {/* Infraestructura Cloud */}
            <div className="flex justify-start ml-16">
              <Card className="border-4 w-96" style={{ borderColor: '#1E3A5F' }}>
                <CardContent className="p-6 text-center">
                  <div className="flex items-center justify-center gap-3 mb-2">
                    <Cloud className="w-6 h-6" style={{ color: '#1E3A5F' }} />
                    <h3 className="text-xl" style={{ color: '#1E3A5F' }}>
                      Infraestructura Cloud
                    </h3>
                  </div>
                  <p className="text-sm text-gray-600">AWS / Docker</p>
                </CardContent>
              </Card>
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
