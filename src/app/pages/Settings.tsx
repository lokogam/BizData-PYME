import { useNavigate } from "react-router";
import { Shield, Bell, Database, Globe, Settings as SettingsIcon, Save } from "lucide-react";
import { Sidebar } from "../components/Sidebar";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Switch } from "../components/ui/switch";
import { Separator } from "../components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";

export function Settings() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar onLogout={() => navigate('/')} />

      <div className="ml-64 p-8">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 rounded-lg" style={{ backgroundColor: '#E0E7FF' }}>
            <SettingsIcon className="w-8 h-8" style={{ color: '#1E3A5F' }} />
          </div>
          <div>
            <h1 className="text-3xl" style={{ color: '#1E3A5F' }}>Configuración del Sistema</h1>
            <p className="text-gray-600 mt-1">Administra las preferencias de BizData PYME</p>
          </div>
        </div>

      <div className="max-w-5xl mx-auto space-y-6">
        {/* Security Settings */}
        <Card className="border-2">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5" style={{ color: '#1E3A5F' }} />
              <CardTitle style={{ color: '#1E3A5F' }}>Seguridad y Autenticación</CardTitle>
            </div>
            <CardDescription>Configuración de seguridad y control de acceso</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div>
                <Label>MFA obligatorio para administradores</Label>
                <div className="flex items-center gap-3 mt-2">
                  <Switch defaultChecked />
                  <span className="text-sm text-green-600">✓ ON</span>
                </div>
              </div>

              <Separator />

              <div>
                <Label>Tiempo de sesión</Label>
                <div className="mt-2">
                  <Input
                    type="text"
                    defaultValue="30 minutos"
                    className="border-2 max-w-xs"
                    disabled
                  />
                </div>
              </div>

              <Separator />

              <div>
                <Label>Cifrado TLS 1.3</Label>
                <div className="flex items-center gap-3 mt-2">
                  <Switch defaultChecked />
                  <span className="text-sm text-green-600">✓ Activo</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* AI Settings */}
        <Card className="border-2">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Database className="w-5 h-5" style={{ color: '#1E3A5F' }} />
              <CardTitle style={{ color: '#1E3A5F' }}>Módulo IA</CardTitle>
            </div>
            <CardDescription>Configuración de detección de anomalías</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <Label>Detección automática de anomalías</Label>
              <div className="flex items-center gap-3 mt-2">
                <Switch defaultChecked />
                <span className="text-sm text-green-600">✓ ON</span>
              </div>
            </div>

            <Separator />

            <div>
              <Label>Nivel de sensibilidad</Label>
              <div className="mt-2">
                <Select defaultValue="alto">
                  <SelectTrigger className="w-48 border-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="alto">Alto</SelectItem>
                    <SelectItem value="medio">Medio</SelectItem>
                    <SelectItem value="bajo">Bajo</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card className="border-2">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Bell className="w-5 h-5" style={{ color: '#1E3A5F' }} />
              <CardTitle style={{ color: '#1E3A5F' }}>Notificaciones</CardTitle>
            </div>
            <CardDescription>Administra las alertas del sistema</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <Label>Alertas por correo</Label>
              <div className="flex items-center gap-3 mt-2">
                <Switch defaultChecked />
                <span className="text-sm text-green-600">✓ ON</span>
              </div>
            </div>

            <Separator />

            <div>
              <Label>Resumen diario automático</Label>
              <div className="flex items-center gap-3 mt-2">
                <Switch defaultChecked />
                <span className="text-sm text-green-600">✓ ON</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Company Info */}
        <Card className="border-2">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Globe className="w-5 h-5" style={{ color: '#1E3A5F' }} />
              <CardTitle style={{ color: '#1E3A5F' }}>Empresa</CardTitle>
            </div>
            <CardDescription>Datos generales de tu organización</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="empresa">Nombre de empresa</Label>
                <Input
                  id="empresa"
                  defaultValue="Mi Empresa PYME S.A.S"
                  className="border-2"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="nit">NIT</Label>
                <Input
                  id="nit"
                  defaultValue="900.123.456-7"
                  className="border-2"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="sector">Sector</Label>
                <Select defaultValue="comercio">
                  <SelectTrigger className="border-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="comercio">Comercio</SelectItem>
                    <SelectItem value="servicios">Servicios</SelectItem>
                    <SelectItem value="manufactura">Manufactura</SelectItem>
                    <SelectItem value="tecnologia">Tecnología</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Save Button */}
        <div className="flex justify-end gap-3">
          <Button variant="outline" className="border-2">
            Cancelar
          </Button>
          <Button 
            className="text-white"
            style={{ backgroundColor: '#1E3A5F' }}
          >
            <Save className="w-4 h-4 mr-2" />
            Guardar cambios
          </Button>
        </div>

        {/* Footer */}
        <div className="mt-8 pt-4 border-t text-center text-xs text-gray-500">
          Prototipo Bajo Nivel – Duvan Gamboa – Etapa 4 UNAD Grupo 115
        </div>
      </div>
      </div>
    </div>
  );
}
