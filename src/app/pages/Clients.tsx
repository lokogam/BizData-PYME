import { useState } from "react";
import { useNavigate } from "react-router";
import { Plus, Search, Phone, MapPin, AlertTriangle } from "lucide-react";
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

const clients = [
  {
    id: 'CLI-001',
    nombre: 'Comercial del Valle S.A.S',
    nit: '900.123.456-7',
    ciudad: 'Cali',
    telefono: '+57 300 123 4567',
    estado: 'Activo'
  },
  {
    id: 'CLI-002',
    nombre: 'Distribuidora Central Ltda',
    nit: '900.234.567-8',
    ciudad: 'Bogotá',
    telefono: '+57 310 987 6543',
    estado: 'Activo'
  },
  {
    id: 'CLI-003',
    nombre: 'TecnoShop Colombia',
    nit: '900.345.678-9',
    ciudad: 'Medellín',
    telefono: '+57 315 456 7890',
    estado: 'Activo'
  },
  {
    id: 'CLI-004',
    nombre: 'Papelería El Estudiante S.A.S',
    nit: '900.456.789-0',
    ciudad: 'Barranquilla',
    telefono: '+57 320 111 2222',
    estado: 'Inactivo'
  },
];

export function Clients() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredClients = clients.filter(client =>
    client.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.nit.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar onLogout={() => navigate('/')} />

      <div className="ml-64 p-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl" style={{ color: '#1E3A5F' }}>Gestión de Clientes</h1>
          <Button
            className="text-white"
            style={{ backgroundColor: '#1E3A5F' }}
          >
            <Plus className="w-4 h-4 mr-2" />
            Agregar cliente
          </Button>
        </div>

      <div className="max-w-7xl mx-auto space-y-6">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            placeholder="Buscar cliente por nombre o NIT..."
            className="pl-10 border-2"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Clients Table */}
        <Card className="border-2">
          <CardContent className="pt-6">
            <div className="border-2 rounded-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-100">
                    <TableHead className="border-r">ID</TableHead>
                    <TableHead className="border-r">Nombre</TableHead>
                    <TableHead className="border-r">NIT</TableHead>
                    <TableHead className="border-r">Ciudad</TableHead>
                    <TableHead className="border-r">Teléfono</TableHead>
                    <TableHead className="border-r">Estado</TableHead>
                    <TableHead>Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredClients.map((client, index) => (
                    <TableRow key={index}>
                      <TableCell className="border-r">{client.id}</TableCell>
                      <TableCell className="border-r">{client.nombre}</TableCell>
                      <TableCell className="border-r">{client.nit}</TableCell>
                      <TableCell className="border-r">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-gray-400" />
                          <span className="text-sm">{client.ciudad}</span>
                        </div>
                      </TableCell>
                      <TableCell className="border-r">
                        <div className="flex items-center gap-2">
                          <Phone className="w-4 h-4 text-gray-400" />
                          <span className="text-sm">{client.telefono}</span>
                        </div>
                      </TableCell>
                      <TableCell className="border-r">
                        <span className={`inline-flex px-2 py-1 rounded text-xs ${
                          client.estado === 'Activo'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {client.estado}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" className="text-xs">
                            Ver
                          </Button>
                          <Button variant="outline" size="sm" className="text-xs">
                            Editar
                          </Button>
                        </div>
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
              ⚠ IA: 2 posibles duplicados detectados – Revisar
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
