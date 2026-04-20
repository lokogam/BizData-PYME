import { useState } from "react";
import { useNavigate } from "react-router";
import { CheckCircle, XCircle, AlertTriangle } from "lucide-react";
import { Sidebar } from "../components/Sidebar";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";

export function Sales() {
  const navigate = useNavigate();
  const [cantidad, setCantidad] = useState("");
  const [showAnomaly, setShowAnomaly] = useState(false);
  const [isValid, setIsValid] = useState(true);

  const handleCantidadChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setCantidad(value);
    
    const numValue = parseInt(value);
    if (numValue > 100) {
      setShowAnomaly(true);
      setIsValid(false);
    } else if (numValue < 0) {
      setIsValid(false);
      setShowAnomaly(false);
    } else {
      setIsValid(true);
      setShowAnomaly(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar onLogout={() => navigate('/')} />

      <div className="ml-64 p-8">
        <h1 className="text-3xl mb-8" style={{ color: '#1E3A5F' }}>Módulo de Registro de Ventas</h1>
      </div>

      <div className="max-w-3xl mx-auto">
        <Card className="border-2">
          <CardHeader>
            <CardTitle style={{ color: '#1E3A5F' }}>Registrar Nueva Venta</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-6">
              {/* Producto */}
              <div className="space-y-2">
                <Label htmlFor="producto">Producto</Label>
                <Input 
                  id="producto" 
                  placeholder="Ej: Laptop Dell XPS 15" 
                  className="border-2"
                />
              </div>

              {/* Cantidad */}
              <div className="space-y-2">
                <Label htmlFor="cantidad">Cantidad</Label>
                <Input 
                  id="cantidad" 
                  type="number" 
                  placeholder="0" 
                  className="border-2"
                  value={cantidad}
                  onChange={handleCantidadChange}
                />
              </div>

              {/* Precio unitario */}
              <div className="space-y-2">
                <Label htmlFor="precio">Precio unitario</Label>
                <Input 
                  id="precio" 
                  type="number" 
                  placeholder="$0.00" 
                  className="border-2"
                />
              </div>

              {/* Cliente */}
              <div className="space-y-2">
                <Label htmlFor="cliente">Cliente</Label>
                <Input 
                  id="cliente" 
                  placeholder="Nombre del cliente" 
                  className="border-2"
                />
              </div>

              {/* Fecha */}
              <div className="space-y-2">
                <Label htmlFor="fecha">Fecha</Label>
                <Input 
                  id="fecha" 
                  type="date" 
                  className="border-2"
                  defaultValue="2026-04-16"
                />
              </div>

              {/* Notas */}
              <div className="space-y-2">
                <Label htmlFor="notas">Notas</Label>
                <Textarea 
                  id="notas" 
                  placeholder="Observaciones adicionales..." 
                  className="border-2"
                  rows={3}
                />
              </div>

              {/* Validation Indicator */}
              <div className="p-4 rounded-lg border-2" style={{ 
                backgroundColor: isValid ? '#F0F9FF' : '#FEF2F2',
                borderColor: isValid ? '#0EA5E9' : '#EF4444'
              }}>
                <div className="flex items-center gap-2">
                  {isValid ? (
                    <>
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <span className="text-sm text-green-700">✓ Motor de Validación: Datos válidos</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-5 h-5 text-red-600" />
                      <span className="text-sm text-red-700">✗ Error: cantidad fuera de rango</span>
                    </>
                  )}
                </div>
              </div>

              {/* AI Anomaly Alert */}
              {showAnomaly && (
                <div className="p-4 rounded-lg border-2" style={{ 
                  backgroundColor: '#FFF4E6',
                  borderColor: '#FF6B35'
                }}>
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-6 h-6 mt-0.5" style={{ color: '#FF6B35' }} />
                    <div className="flex-1">
                      <p className="text-sm" style={{ color: '#FF6B35' }}>
                        ⚠ Anomalía detectada por Motor de IA: valor inusual detectado
                      </p>
                      <p className="text-sm text-gray-600 mt-1">
                        La cantidad supera el promedio histórico. ¿Desea confirmar esta transacción?
                      </p>
                      <div className="flex gap-2 mt-3">
                        <Button 
                          size="sm" 
                          variant="outline"
                          style={{ borderColor: '#FF6B35', color: '#FF6B35' }}
                        >
                          Confirmar de todas formas
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => setCantidad("")}
                        >
                          Revisar
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <Button 
                type="submit" 
                className="w-full text-white"
                style={{ backgroundColor: '#1E3A5F' }}
                disabled={!isValid}
              >
                Registrar venta
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="mt-8 text-center text-xs text-gray-500">
          Prototipo Bajo Nivel – Duvan Gamboa – Etapa 4 UNAD Grupo 115
        </div>
      </div>
    </div>
  );
}
