import { useNavigate } from "react-router";
import { Brain, TrendingUp, AlertCircle, Zap, Target, BarChart3 } from "lucide-react";
import { Sidebar } from "../components/Sidebar";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const predictiveData = [
  { mes: 'Abr', real: 62000, prediccion: 62000 },
  { mes: 'May', real: null, prediccion: 68000 },
  { mes: 'Jun', real: null, prediccion: 72000 },
  { mes: 'Jul', real: null, prediccion: 69000 },
  { mes: 'Ago', real: null, prediccion: 75000 },
  { mes: 'Sep', real: null, prediccion: 81000 },
];

const anomalyTrend = [
  { dia: 'Día 1', errores: 12 },
  { dia: 'Día 5', errores: 10 },
  { dia: 'Día 10', errores: 8 },
  { dia: 'Día 15', errores: 6 },
  { dia: 'Día 20', errores: 5 },
  { dia: 'Día 25', errores: 4 },
  { dia: 'Día 30', errores: 3 },
];

const insights = [
  {
    tipo: 'Predicción',
    titulo: 'Incremento de ventas proyectado',
    descripcion: 'Se espera un aumento del 23% en ventas para el próximo trimestre basado en tendencias históricas.',
    confianza: 87,
    icono: TrendingUp,
    color: '#1E3A5F'
  },
  {
    tipo: 'Alerta',
    titulo: 'Riesgo de desabastecimiento',
    descripcion: '3 productos alcanzarán stock crítico en los próximos 15 días si continúa la demanda actual.',
    confianza: 92,
    icono: AlertCircle,
    color: '#FF6B35'
  },
  {
    tipo: 'Oportunidad',
    titulo: 'Cliente de alto valor identificado',
    descripcion: 'Comercial del Valle S.A.S muestra patrón de compra que sugiere potencial de crecimiento del 45%.',
    confianza: 78,
    icono: Target,
    color: '#10B981'
  },
  {
    tipo: 'Recomendación',
    titulo: 'Optimización de inventario',
    descripcion: 'Se recomienda reducir stock de Monitor LG 27" en 20% para mejorar eficiencia de capital.',
    confianza: 81,
    icono: Zap,
    color: '#8B5CF6'
  },
];

export function AIPredictive() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar onLogout={() => navigate('/')} />

      <div className="ml-64 p-8">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 rounded-lg" style={{ backgroundColor: '#E0E7FF' }}>
            <Brain className="w-8 h-8" style={{ color: '#1E3A5F' }} />
          </div>
          <div>
            <h1 className="text-3xl" style={{ color: '#1E3A5F' }}>Asistente Inteligente de Calidad de Datos</h1>
            <p className="text-gray-600 mt-1">Motor de IA para detección de anomalías y validación</p>
          </div>
        </div>

      <div className="max-w-7xl mx-auto space-y-6">
        {/* AI Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-2" style={{ borderColor: '#FF6B35' }}>
            <CardContent className="pt-6">
              <div className="text-sm text-gray-600 mb-1">Anomalías detectadas hoy</div>
              <div className="text-3xl" style={{ color: '#FF6B35' }}>4</div>
            </CardContent>
          </Card>

          <Card className="border-2" style={{ borderColor: '#FF6B35' }}>
            <CardContent className="pt-6">
              <div className="text-sm text-gray-600 mb-1">Duplicados identificados</div>
              <div className="text-3xl" style={{ color: '#FF6B35' }}>7</div>
            </CardContent>
          </Card>

          <Card className="border-2">
            <CardContent className="pt-6">
              <div className="text-sm text-gray-600 mb-1">Precisión del modelo</div>
              <div className="text-3xl text-green-600">91%</div>
            </CardContent>
          </Card>
        </div>

        {/* Error Trend Chart */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2" style={{ color: '#1E3A5F' }}>
              <BarChart3 className="w-5 h-5" />
              Tendencia de errores de datos – últimos 30 días
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={anomalyTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="dia" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="errores"
                  stroke="#10B981"
                  strokeWidth={3}
                  dot={{ fill: '#10B981', r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Active Alerts */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle style={{ color: '#1E3A5F' }}>Alertas activas del sistema</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="p-4 rounded-lg border-2 flex items-start gap-3" style={{
                backgroundColor: '#FFF4E6',
                borderColor: '#FF6B35'
              }}>
                <AlertCircle className="w-5 h-5 mt-0.5" style={{ color: '#FF6B35' }} />
                <div className="flex-1">
                  <p className="text-sm">
                    Venta de 5.000 unidades supera 10x el promedio – Usuario: jperez
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-lg border-2 flex items-start gap-3" style={{
                backgroundColor: '#FFF4E6',
                borderColor: '#FF6B35'
              }}>
                <AlertCircle className="w-5 h-5 mt-0.5" style={{ color: '#FF6B35' }} />
                <div className="flex-1">
                  <p className="text-sm">
                    Registro duplicado detectado: Cliente 'Distribuidora XYZ' y 'Distrib. XYZ'
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-lg border-2 flex items-start gap-3" style={{
                backgroundColor: '#FFF4E6',
                borderColor: '#FF6B35'
              }}>
                <AlertCircle className="w-5 h-5 mt-0.5" style={{ color: '#FF6B35' }} />
                <div className="flex-1">
                  <p className="text-sm">
                    Formato inválido en campo NIT – Registro #4521
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <Button
                variant="outline"
                className="w-full border-2"
                style={{ borderColor: '#1E3A5F', color: '#1E3A5F' }}
              >
                Ver historial de anomalías
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Ethical Note */}
        <Card className="border-2" style={{ borderColor: '#8B5CF6' }}>
          <CardContent className="pt-6">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg" style={{ backgroundColor: '#EDE9FE' }}>
                <Brain className="w-6 h-6" style={{ color: '#8B5CF6' }} />
              </div>
              <div className="flex-1">
                <h3 className="text-lg mb-2" style={{ color: '#8B5CF6' }}>
                  Nota sobre Transparencia y Ética en IA
                </h3>
                <p className="text-sm text-gray-700">
                  El sistema es transparente: el usuario tiene la última palabra sobre las sugerencias de la IA.
                  Todas las recomendaciones son auditables y el modelo opera bajo principios éticos establecidos
                  (IEEE, Morandín-Ahuerma 2023).
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="mt-8 text-center text-xs text-gray-500">
          Prototipo Bajo Nivel – Duvan Gamboa – Etapa 4 UNAD Grupo 115
        </div>
      </div>
      </div>
    </div>
  );
}
