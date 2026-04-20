import { useNavigate } from "react-router";
import { AlertTriangle, TrendingUp, LogOut } from "lucide-react";
import { Sidebar } from "../components/Sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const salesData = [
  { month: 'Oct', sales: 42000 },
  { month: 'Nov', sales: 38000 },
  { month: 'Dic', sales: 55000 },
  { month: 'Ene', sales: 48000 },
  { month: 'Feb', sales: 51000 },
  { month: 'Mar', sales: 62000 },
];

export function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar onLogout={() => navigate('/')} />

      <div className="ml-64 p-8">
        {/* Header */}
        <div className="mb-8 pb-4 border-b-2 border-gray-300 flex items-center justify-between">
          <div>
            <h1 className="text-2xl" style={{ color: '#1E3A5F' }}>Dashboard Principal</h1>
            <p className="text-gray-600 mt-1">Duvan Gamboa – Administrador</p>
          </div>
          <Button 
            onClick={() => navigate('/')}
            variant="outline"
            className="border-2"
            style={{ borderColor: '#1E3A5F', color: '#1E3A5F' }}
          >
            <LogOut className="w-4 h-4 mr-2" />
            Cerrar sesión
          </Button>
        </div>

        {/* Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-2">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-gray-600">Total clientes registrados</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl" style={{ color: '#1E3A5F' }}>324</div>
            </CardContent>
          </Card>

          <Card className="border-2">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-gray-600">Ventas del mes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl" style={{ color: '#1E3A5F' }}>$62,000</div>
            </CardContent>
          </Card>

          <Card className="border-2" style={{ borderColor: '#FF6B35' }}>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-gray-600">Alertas de anomalías detectadas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl" style={{ color: '#FF6B35' }}>7</div>
            </CardContent>
          </Card>

          <Card className="border-2">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-gray-600">Calidad de datos (%)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl text-green-600">94%</div>
            </CardContent>
          </Card>
        </div>

        {/* Sales Chart */}
        <Card className="mb-8 border-2">
          <CardHeader>
            <CardTitle style={{ color: '#1E3A5F' }}>Ventas últimos 6 meses</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="sales" fill="#1E3A5F" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* AI Alerts Section */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2" style={{ color: '#1E3A5F' }}>
              <TrendingUp className="w-5 h-5" />
              Alertas Recientes - Motor de IA
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-start gap-3 p-3 rounded-lg" style={{ backgroundColor: '#FFF4E6' }}>
                <AlertTriangle className="w-5 h-5 mt-0.5" style={{ color: '#FF6B35' }} />
                <div>
                  <p className="text-sm">Venta inusual detectada en el producto "Laptop Dell XPS"</p>
                  <p className="text-xs text-gray-500">Hace 2 horas</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 p-3 rounded-lg" style={{ backgroundColor: '#FFF4E6' }}>
                <AlertTriangle className="w-5 h-5 mt-0.5" style={{ color: '#FF6B35' }} />
                <div>
                  <p className="text-sm">Cantidad fuera de rango en inventario - Producto ID: 4523</p>
                  <p className="text-xs text-gray-500">Hace 5 horas</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-lg" style={{ backgroundColor: '#FFF4E6' }}>
                <AlertTriangle className="w-5 h-5 mt-0.5" style={{ color: '#FF6B35' }} />
                <div>
                  <p className="text-sm">Patrón atípico en registro de cliente nuevo</p>
                  <p className="text-xs text-gray-500">Hace 1 día</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="mt-8 pt-4 border-t text-center text-xs text-gray-500">
          Prototipo Bajo Nivel – Duvan Gamboa – Etapa 4 UNAD Grupo 115
        </div>
      </div>
    </div>
  );
}