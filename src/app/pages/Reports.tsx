import { useState } from "react";
import { useNavigate } from "react-router";
import { Download, FileText, CheckCircle } from "lucide-react";
import { Sidebar } from "../components/Sidebar";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const trendData = [
  { date: '10 Mar', value: 48000 },
  { date: '11 Mar', value: 52000 },
  { date: '12 Mar', value: 49000 },
  { date: '13 Mar', value: 55000 },
  { date: '14 Mar', value: 58000 },
  { date: '15 Mar', value: 62000 },
  { date: '16 Mar', value: 60000 },
];

const sampleData = [
  { fecha: '16/04/2026', producto: 'Laptop Dell XPS 15', cantidad: 2, valor: '$3,200', estado: 'Completada' },
  { fecha: '15/04/2026', producto: 'Mouse Logitech MX', cantidad: 15, valor: '$750', estado: 'Completada' },
  { fecha: '14/04/2026', producto: 'Monitor LG 27"', cantidad: 5, valor: '$1,250', estado: 'Completada' },
  { fecha: '13/04/2026', producto: 'Teclado Mecánico', cantidad: 8, valor: '$640', estado: 'Pendiente' },
  { fecha: '12/04/2026', producto: 'Webcam HD', cantidad: 12, valor: '$720', estado: 'Completada' },
];

export function Reports() {
  const navigate = useNavigate();
  const [generated, setGenerated] = useState(false);

  const handleGenerate = () => {
    setGenerated(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar onLogout={() => navigate('/')} />

      <div className="ml-64 p-8">
        <h1 className="text-3xl mb-8" style={{ color: '#1E3A5F' }}>Módulo de Reportes y Analítica</h1>

      <div className="max-w-7xl mx-auto space-y-6">
        {/* Filters Card */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle style={{ color: '#1E3A5F' }}>Filtros de Reporte</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {/* Fecha inicio */}
              <div className="space-y-2">
                <Label htmlFor="fecha-inicio">Fecha inicio</Label>
                <Input 
                  id="fecha-inicio" 
                  type="date" 
                  className="border-2"
                  defaultValue="2026-03-01"
                />
              </div>

              {/* Fecha fin */}
              <div className="space-y-2">
                <Label htmlFor="fecha-fin">Fecha fin</Label>
                <Input 
                  id="fecha-fin" 
                  type="date" 
                  className="border-2"
                  defaultValue="2026-04-16"
                />
              </div>

              {/* Módulo */}
              <div className="space-y-2">
                <Label>Módulo</Label>
                <Select defaultValue="ventas">
                  <SelectTrigger className="border-2">
                    <SelectValue placeholder="Seleccionar módulo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ventas">Ventas</SelectItem>
                    <SelectItem value="clientes">Clientes</SelectItem>
                    <SelectItem value="inventario">Inventario</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Formato */}
              <div className="space-y-2">
                <Label>Formato de exportación</Label>
                <Select defaultValue="pdf">
                  <SelectTrigger className="border-2">
                    <SelectValue placeholder="Formato" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pdf">PDF</SelectItem>
                    <SelectItem value="excel">Excel</SelectItem>
                    <SelectItem value="csv">CSV</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <Button 
                onClick={handleGenerate}
                className="text-white"
                style={{ backgroundColor: '#1E3A5F' }}
              >
                <FileText className="w-4 h-4 mr-2" />
                Generar reporte
              </Button>
              <Button variant="outline" className="border-2">
                <Download className="w-4 h-4 mr-2" />
                Exportar
              </Button>
            </div>

            {/* Generation Status */}
            {generated && (
              <div className="mt-4 p-3 rounded-lg flex items-center gap-2" style={{ backgroundColor: '#F0F9FF' }}>
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="text-sm text-gray-700">Reporte generado en 1.8 seg.</span>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Data Table */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle style={{ color: '#1E3A5F' }}>Datos del Reporte</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="border-2 rounded-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-100">
                    <TableHead className="border-r">Fecha</TableHead>
                    <TableHead className="border-r">Producto</TableHead>
                    <TableHead className="border-r">Cantidad</TableHead>
                    <TableHead className="border-r">Valor</TableHead>
                    <TableHead>Estado</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sampleData.map((row, index) => (
                    <TableRow key={index}>
                      <TableCell className="border-r">{row.fecha}</TableCell>
                      <TableCell className="border-r">{row.producto}</TableCell>
                      <TableCell className="border-r">{row.cantidad}</TableCell>
                      <TableCell className="border-r">{row.valor}</TableCell>
                      <TableCell>
                        <span className={`inline-flex px-2 py-1 rounded text-xs ${
                          row.estado === 'Completada' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {row.estado}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Trend Chart */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle style={{ color: '#1E3A5F' }}>Tendencia de Ventas</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#1E3A5F" 
                  strokeWidth={2}
                  dot={{ fill: '#1E3A5F', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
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
