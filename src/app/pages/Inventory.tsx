import { useState } from "react";
import { useNavigate } from "react-router";
import { Plus, Search, Package, AlertTriangle, TrendingUp, TrendingDown } from "lucide-react";
import { Sidebar } from "../components/Sidebar";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import { Badge } from "../components/ui/badge";

const inventory = [
  { 
    id: 'PRD-001',
    nombre: 'Laptop Dell XPS 15',
    categoria: 'Computación',
    stock: 45,
    stockMin: 10,
    stockMax: 100,
    precio: '$1,600',
    proveedor: 'Dell Colombia',
    estado: 'Óptimo'
  },
  { 
    id: 'PRD-002',
    nombre: 'Mouse Logitech MX Master',
    categoria: 'Periféricos',
    stock: 8,
    stockMin: 15,
    stockMax: 50,
    precio: '$50',
    proveedor: 'Logitech',
    estado: 'Bajo stock'
  },
  { 
    id: 'PRD-003',
    nombre: 'Monitor LG 27" 4K',
    categoria: 'Pantallas',
    stock: 98,
    stockMin: 20,
    stockMax: 80,
    precio: '$250',
    proveedor: 'LG Electronics',
    estado: 'Exceso'
  },
  { 
    id: 'PRD-004',
    nombre: 'Teclado Mecánico RGB',
    categoria: 'Periféricos',
    stock: 32,
    stockMin: 10,
    stockMax: 60,
    precio: '$80',
    proveedor: 'Corsair',
    estado: 'Óptimo'
  },
  { 
    id: 'PRD-005',
    nombre: 'Webcam HD 1080p',
    categoria: 'Video',
    stock: 5,
    stockMin: 12,
    stockMax: 40,
    precio: '$60',
    proveedor: 'Logitech',
    estado: 'Crítico'
  },
];

export function Inventory() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredInventory = inventory.filter(item =>
    item.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.categoria.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (estado: string) => {
    switch (estado) {
      case 'Óptimo':
        return 'bg-green-100 text-green-800';
      case 'Bajo stock':
        return 'bg-yellow-100 text-yellow-800';
      case 'Crítico':
        return 'bg-red-100 text-red-800';
      case 'Exceso':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (estado: string) => {
    switch (estado) {
      case 'Crítico':
      case 'Bajo stock':
        return <TrendingDown className="w-4 h-4" />;
      case 'Exceso':
        return <TrendingUp className="w-4 h-4" />;
      default:
        return <Package className="w-4 h-4" />;
    }
  };

  const criticalItems = inventory.filter(item => item.estado === 'Crítico' || item.estado === 'Bajo stock').length;
  const totalItems = inventory.reduce((sum, item) => sum + item.stock, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar onLogout={() => navigate('/')} />

      <div className="ml-64 p-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl" style={{ color: '#1E3A5F' }}>Control de Inventario</h1>
          <Button
            className="text-white"
            style={{ backgroundColor: '#1E3A5F' }}
          >
            <Plus className="w-4 h-4 mr-2" />
            Registrar entrada de inventario
          </Button>
        </div>

      <div className="max-w-7xl mx-auto space-y-6">
        {/* Alert Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-2" style={{ borderColor: '#FF6B35' }}>
            <CardContent className="pt-6">
              <div className="text-sm text-gray-600 mb-1">Stock crítico</div>
              <div className="text-3xl" style={{ color: '#FF6B35' }}>3 productos</div>
            </CardContent>
          </Card>

          <Card className="border-2" style={{ borderColor: '#1E3A5F' }}>
            <CardContent className="pt-6">
              <div className="text-sm text-gray-600 mb-1">Valor total inventario</div>
              <div className="text-3xl" style={{ color: '#1E3A5F' }}>$45.200.000</div>
            </CardContent>
          </Card>

          <Card className="border-2">
            <CardContent className="pt-6">
              <div className="text-sm text-gray-600 mb-1">Productos activos</div>
              <div className="text-3xl text-green-600">128</div>
            </CardContent>
          </Card>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            placeholder="Buscar producto por nombre o categoría..."
            className="pl-10 border-2"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Inventory Table */}
        <Card className="border-2">
          <CardContent className="pt-6">
            <div className="border-2 rounded-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-100">
                    <TableHead className="border-r">Producto</TableHead>
                    <TableHead className="border-r">Categoría</TableHead>
                    <TableHead className="border-r">Stock actual</TableHead>
                    <TableHead className="border-r">Stock mínimo</TableHead>
                    <TableHead className="border-r">Precio unitario</TableHead>
                    <TableHead>Estado</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredInventory.map((item, index) => (
                    <TableRow key={index}>
                      <TableCell className="border-r">{item.nombre}</TableCell>
                      <TableCell className="border-r">
                        <Badge variant="outline">{item.categoria}</Badge>
                      </TableCell>
                      <TableCell className="border-r">
                        <div className="flex items-center gap-2">
                          {getStatusIcon(item.estado)}
                          <span>{item.stock}</span>
                        </div>
                      </TableCell>
                      <TableCell className="border-r">{item.stockMin}</TableCell>
                      <TableCell className="border-r">{item.precio}</TableCell>
                      <TableCell>
                        <span className={`inline-flex px-2 py-1 rounded text-xs ${getStatusColor(item.estado)}`}>
                          {item.estado}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* AI Alert */}
        <div className="p-4 rounded-lg border-2 flex items-start gap-3" style={{
          backgroundColor: '#FFF4E6',
          borderColor: '#FF6B35'
        }}>
          <AlertTriangle className="w-6 h-6 mt-0.5" style={{ color: '#FF6B35' }} />
          <div className="flex-1">
            <p className="text-sm" style={{ color: '#FF6B35' }}>
              ⚠ IA detectó 1 patrón inusual de consumo en Producto Monitor LG 27" 4K
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-xs text-gray-500">
          Prototipo Bajo Nivel – Duvan Gamboa – Etapa 4 UNAD Grupo 115
        </div>
      </div>
      </div>
    </div>
  );
}
