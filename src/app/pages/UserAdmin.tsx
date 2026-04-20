import { useNavigate } from "react-router";
import { Plus, Shield, ShieldCheck, ShieldAlert } from "lucide-react";
import { Sidebar } from "../components/Sidebar";
import { Button } from "../components/ui/button";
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

const users = [
  { 
    nombre: 'Duvan Gamboa', 
    correo: 'duvan.gamboa@empresa.com', 
    rol: 'Administrador', 
    estado: 'Activo',
    mfa: true 
  },
  { 
    nombre: 'María González', 
    correo: 'maria.gonzalez@empresa.com', 
    rol: 'Contador', 
    estado: 'Activo',
    mfa: true 
  },
  { 
    nombre: 'Carlos Rodríguez', 
    correo: 'carlos.rodriguez@empresa.com', 
    rol: 'Vendedor', 
    estado: 'Activo',
    mfa: false 
  },
  { 
    nombre: 'Ana Martínez', 
    correo: 'ana.martinez@empresa.com', 
    rol: 'Solo lectura', 
    estado: 'Activo',
    mfa: true 
  },
  { 
    nombre: 'Pedro López', 
    correo: 'pedro.lopez@empresa.com', 
    rol: 'Vendedor', 
    estado: 'Inactivo',
    mfa: false 
  },
];

export function UserAdmin() {
  const navigate = useNavigate();

  const getRoleBadgeColor = (rol: string) => {
    switch (rol) {
      case 'Administrador':
        return 'bg-blue-100 text-blue-800';
      case 'Contador':
        return 'bg-purple-100 text-purple-800';
      case 'Vendedor':
        return 'bg-green-100 text-green-800';
      case 'Solo lectura':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar onLogout={() => navigate('/')} />

      <div className="ml-64 p-8">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl" style={{ color: '#1E3A5F' }}>Panel de Administración de Usuarios (RBAC)</h1>
            <Button
              className="text-white"
              style={{ backgroundColor: '#1E3A5F' }}
            >
              <Plus className="w-4 h-4 mr-2" />
              Agregar usuario
            </Button>
          </div>

          {/* Security Notice */}
          <div className="p-4 rounded-lg border-2 flex items-center gap-3" style={{ 
            backgroundColor: '#F0F9FF',
            borderColor: '#1E3A5F'
          }}>
            <Shield className="w-6 h-6" style={{ color: '#1E3A5F' }} />
            <div>
              <p className="text-sm" style={{ color: '#1E3A5F' }}>
                Principio de mínimo privilegio activo
              </p>
              <p className="text-xs text-gray-600">
                Los usuarios solo tienen acceso a los módulos necesarios para su función
              </p>
            </div>
          </div>

          {/* Roles Legend */}
          <Card className="border-2">
            <CardHeader>
              <CardTitle style={{ color: '#1E3A5F' }}>Roles Disponibles</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="p-3 border-2 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <ShieldCheck className="w-5 h-5 text-blue-600" />
                    <span className="text-sm">Administrador</span>
                  </div>
                  <p className="text-xs text-gray-600">Acceso completo a todos los módulos</p>
                </div>

                <div className="p-3 border-2 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <ShieldCheck className="w-5 h-5 text-purple-600" />
                    <span className="text-sm">Contador</span>
                  </div>
                  <p className="text-xs text-gray-600">Reportes, ventas e inventario</p>
                </div>

                <div className="p-3 border-2 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <ShieldAlert className="w-5 h-5 text-green-600" />
                    <span className="text-sm">Vendedor</span>
                  </div>
                  <p className="text-xs text-gray-600">Registro de ventas y clientes</p>
                </div>

                <div className="p-3 border-2 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Shield className="w-5 h-5 text-gray-600" />
                    <span className="text-sm">Solo lectura</span>
                  </div>
                  <p className="text-xs text-gray-600">Visualización sin edición</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Users Table */}
          <Card className="border-2">
            <CardHeader>
              <CardTitle style={{ color: '#1E3A5F' }}>Usuarios del Sistema</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border-2 rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-gray-100">
                      <TableHead className="border-r">Nombre</TableHead>
                      <TableHead className="border-r">Correo</TableHead>
                      <TableHead className="border-r">Rol</TableHead>
                      <TableHead className="border-r">MFA</TableHead>
                      <TableHead className="border-r">Estado</TableHead>
                      <TableHead>Acciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {users.map((user, index) => (
                      <TableRow key={index}>
                        <TableCell className="border-r">{user.nombre}</TableCell>
                        <TableCell className="border-r">{user.correo}</TableCell>
                        <TableCell className="border-r">
                          <Badge className={getRoleBadgeColor(user.rol)}>
                            {user.rol}
                          </Badge>
                        </TableCell>
                        <TableCell className="border-r">
                          {user.mfa ? (
                            <span className="inline-flex items-center gap-1 text-xs text-green-700">
                              <ShieldCheck className="w-4 h-4" />
                              Activo
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-xs text-red-700">
                              <ShieldAlert className="w-4 h-4" />
                              Inactivo
                            </span>
                          )}
                        </TableCell>
                        <TableCell className="border-r">
                          <span className={`inline-flex px-2 py-1 rounded text-xs ${
                            user.estado === 'Activo' 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-red-100 text-red-800'
                          }`}>
                            {user.estado}
                          </span>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm" className="text-xs">
                              Editar
                            </Button>
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="text-xs"
                              onClick={() => navigate('/acceso-denegado')}
                            >
                              Ver detalles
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

          {/* Footer */}
          <div className="mt-8 text-center text-xs text-gray-500">
            Prototipo Bajo Nivel – Duvan Gamboa – Etapa 4 UNAD Grupo 115
          </div>
        </div>
      </div>
    </div>
  );
}
