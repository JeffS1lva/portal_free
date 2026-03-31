import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import {
  Search,
  Package,
  Truck,
  CheckCircle2,
  Clock,
  MapPin,
  Calendar,
  ArrowRight,
  Box,
  Building,
  User,
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface Pedido {
  id: string
  cliente: string
  origem: string
  destino: string
  dataEnvio: string
  previsaoEntrega: string
  dataEntrega?: string
  status: 'preparando' | 'coletado' | 'transito' | 'saiu-entrega' | 'entregue'
  progresso: number
  itens: number
  transportadora: string
  historico: {
    data: string
    hora: string
    local: string
    descricao: string
  }[]
}

const pedidosData: Pedido[] = [
  {
    id: 'PED-2026-001',
    cliente: 'João Silva',
    origem: 'São Paulo, SP',
    destino: 'Rio de Janeiro, RJ',
    dataEnvio: '28/03/2026',
    previsaoEntrega: '31/03/2026',
    dataEntrega: '30/03/2026',
    status: 'entregue',
    progresso: 100,
    itens: 3,
    transportadora: 'Express Logística',
    historico: [
      { data: '30/03/2026', hora: '14:30', local: 'Rio de Janeiro, RJ', descricao: 'Entregue ao destinatário' },
      { data: '30/03/2026', hora: '08:15', local: 'Rio de Janeiro, RJ', descricao: 'Saiu para entrega' },
      { data: '29/03/2026', hora: '22:00', local: 'Rio de Janeiro, RJ', descricao: 'Chegou ao centro de distribuição' },
      { data: '29/03/2026', hora: '06:00', local: 'São Paulo, SP', descricao: 'Em trânsito' },
      { data: '28/03/2026', hora: '15:00', local: 'São Paulo, SP', descricao: 'Coletado pela transportadora' },
      { data: '28/03/2026', hora: '10:00', local: 'São Paulo, SP', descricao: 'Pedido preparado' },
    ],
  },
  {
    id: 'PED-2026-002',
    cliente: 'Maria Oliveira',
    origem: 'Curitiba, PR',
    destino: 'Belo Horizonte, MG',
    dataEnvio: '29/03/2026',
    previsaoEntrega: '02/04/2026',
    status: 'saiu-entrega',
    progresso: 85,
    itens: 1,
    transportadora: 'Rápido Entregas',
    historico: [
      { data: '30/03/2026', hora: '07:30', local: 'Belo Horizonte, MG', descricao: 'Saiu para entrega' },
      { data: '29/03/2026', hora: '23:00', local: 'Belo Horizonte, MG', descricao: 'Chegou ao centro de distribuição' },
      { data: '29/03/2026', hora: '14:00', local: 'Curitiba, PR', descricao: 'Em trânsito' },
      { data: '29/03/2026', hora: '09:00', local: 'Curitiba, PR', descricao: 'Coletado pela transportadora' },
    ],
  },
  {
    id: 'PED-2026-003',
    cliente: 'Carlos Santos',
    origem: 'Porto Alegre, RS',
    destino: 'Florianópolis, SC',
    dataEnvio: '29/03/2026',
    previsaoEntrega: '01/04/2026',
    status: 'transito',
    progresso: 50,
    itens: 5,
    transportadora: 'Sul Express',
    historico: [
      { data: '30/03/2026', hora: '03:00', local: 'Em trânsito', descricao: 'Carga em deslocamento' },
      { data: '29/03/2026', hora: '16:00', local: 'Porto Alegre, RS', descricao: 'Coletado pela transportadora' },
      { data: '29/03/2026', hora: '11:00', local: 'Porto Alegre, RS', descricao: 'Pedido preparado' },
    ],
  },
  {
    id: 'PED-2026-004',
    cliente: 'Ana Costa',
    origem: 'Recife, PE',
    destino: 'Salvador, BA',
    dataEnvio: '30/03/2026',
    previsaoEntrega: '03/04/2026',
    status: 'coletado',
    progresso: 25,
    itens: 2,
    transportadora: 'Nordeste Log',
    historico: [
      { data: '30/03/2026', hora: '14:00', local: 'Recife, PE', descricao: 'Coletado pela transportadora' },
      { data: '30/03/2026', hora: '09:30', local: 'Recife, PE', descricao: 'Pedido preparado' },
    ],
  },
  {
    id: 'PED-2026-005',
    cliente: 'Pedro Lima',
    origem: 'Brasília, DF',
    destino: 'Goiânia, GO',
    dataEnvio: '30/03/2026',
    previsaoEntrega: '01/04/2026',
    status: 'preparando',
    progresso: 10,
    itens: 4,
    transportadora: 'Centro-Oeste Cargas',
    historico: [
      { data: '30/03/2026', hora: '11:00', local: 'Brasília, DF', descricao: 'Pedido em preparação' },
    ],
  },
]

function getStatusInfo(status: string) {
  switch (status) {
    case 'preparando':
      return { label: 'Preparando', color: 'secondary', icon: Box }
    case 'coletado':
      return { label: 'Coletado', color: 'default', icon: Package }
    case 'transito':
      return { label: 'Em Trânsito', color: 'default', icon: Truck }
    case 'saiu-entrega':
      return { label: 'Saiu para Entrega', color: 'warning', icon: Truck }
    case 'entregue':
      return { label: 'Entregue', color: 'success', icon: CheckCircle2 }
    default:
      return { label: status, color: 'outline', icon: Package }
  }
}

export default function Rastreamento() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedPedido, setSelectedPedido] = useState<Pedido | null>(null)

  const filteredPedidos = pedidosData.filter((pedido) =>
    pedido.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    pedido.cliente.toLowerCase().includes(searchTerm.toLowerCase()) ||
    pedido.destino.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const statusCounts = {
    preparando: pedidosData.filter(p => p.status === 'preparando').length,
    transito: pedidosData.filter(p => p.status === 'transito' || p.status === 'coletado' || p.status === 'saiu-entrega').length,
    entregue: pedidosData.filter(p => p.status === 'entregue').length,
  }

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-900 bg-clip-text text-transparent">Rastreamento de Pedidos</h1>
        <p className="text-muted-foreground text-lg">
          Acompanhe em tempo real o status de todos os seus pedidos
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="border-0 shadow-lg hover:shadow-xl transition-all bg-gradient-to-br from-amber-50 to-amber-100/50">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center size-12 rounded-lg bg-gradient-to-br from-amber-500 to-amber-600 shadow-md">
                <Box className="size-6 text-white" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-600">Preparando</p>
                <p className="text-3xl font-bold text-slate-900">{statusCounts.preparando}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg hover:shadow-xl transition-all bg-gradient-to-br from-blue-50 to-blue-100/50">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center size-12 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 shadow-md">
                <Truck className="size-6 text-white" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-600">Em Trânsito</p>
                <p className="text-3xl font-bold text-slate-900">{statusCounts.transito}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg hover:shadow-xl transition-all bg-gradient-to-br from-emerald-50 to-emerald-100/50">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center size-12 rounded-lg bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-md">
                <CheckCircle2 className="size-6 text-white" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-600">Entregues</p>
                <p className="text-3xl font-bold text-slate-900">{statusCounts.entregue}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <Card className="border-0 shadow-lg">
        <CardHeader className="bg-gradient-to-r from-slate-50 to-slate-100 border-b">
          <CardTitle className="text-lg font-bold">Buscar Pedido</CardTitle>
          <CardDescription>
            Digite o código do pedido, nome do cliente ou destino
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input
              placeholder="Ex: PED-2026-001, João Silva, Rio de Janeiro"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 border-2 border-slate-200 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 h-11"
            />
          </div>
        </CardContent>
      </Card>

      {/* Pedidos - Responsivo */}
      <div className="grid gap-4 lg:grid-cols-3">
        {/* Lista de Pedidos */}
        <Card className={cn('border-0 shadow-lg lg:col-span-2', selectedPedido?.id && 'lg:col-span-2')}>
          <CardHeader className="bg-gradient-to-r from-slate-50 to-slate-100 border-b">
            <CardTitle className="text-lg font-bold">Lista de Pedidos</CardTitle>
            <CardDescription>
              {filteredPedidos.length} de {pedidosData.length} pedidos encontrados
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 p-4">
            {filteredPedidos.length > 0 ? (
              filteredPedidos.map((pedido) => {
                const statusInfo = getStatusInfo(pedido.status)
                const StatusIcon = statusInfo.icon

                return (
                  <div
                    key={pedido.id}
                    className={cn(
                      'p-4 rounded-lg border-2 cursor-pointer transition-all hover:shadow-md',
                      selectedPedido?.id === pedido.id
                        ? 'border-blue-600 bg-blue-50 shadow-md'
                        : 'border-slate-200 hover:border-blue-300'
                    )}
                    onClick={() => setSelectedPedido(pedido)}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-3">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center size-10 rounded-lg bg-blue-100">
                          <Package className="size-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">{pedido.id}</p>
                          <p className="text-sm text-muted-foreground">{pedido.cliente}</p>
                        </div>
                      </div>
                      <Badge variant={statusInfo.color as "default" | "secondary" | "destructive" | "outline" | "success" | "warning"} className="w-fit">
                        <StatusIcon className="size-3 mr-1" />
                        {statusInfo.label}
                      </Badge>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm text-muted-foreground mb-3">
                      <div className="flex items-center gap-1">
                        <Building className="size-4" />
                        <span className="truncate">{pedido.origem}</span>
                      </div>
                      <ArrowRight className="size-4 hidden sm:block" />
                      <div className="flex items-center gap-1">
                        <MapPin className="size-4" />
                        <span className="truncate">{pedido.destino}</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs font-medium">
                        <span className="text-slate-600">Progresso</span>
                        <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded">{pedido.progresso}%</span>
                      </div>
                      <Progress value={pedido.progresso} className="h-2" />
                      <div className="flex justify-between text-xs text-muted-foreground pt-1">
                        <span>{pedido.itens} item{pedido.itens !== 1 ? 's' : ''}</span>
                        <span>{pedido.transportadora}</span>
                      </div>
                    </div>
                  </div>
                )
              })
            ) : (
              <div className="text-center py-8">
                <Package className="size-12 text-muted-foreground mx-auto mb-2 opacity-50" />
                <p className="text-muted-foreground">Nenhum pedido encontrado</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Detalhes do Pedido */}
        {selectedPedido && (
          <Card className="border-0 shadow-lg lg:col-span-1">
            <CardHeader className="bg-gradient-to-r from-slate-50 to-slate-100 border-b flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-lg font-bold">{selectedPedido.id}</CardTitle>
                <CardDescription>Detalhes e rastreamento</CardDescription>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedPedido(null)}
                className="lg:hidden"
              >
                ✕
              </Button>
            </CardHeader>
            <CardContent className="space-y-4 p-4">
              {/* Info Grid */}
              <div className="grid gap-3 text-sm">
                <div className="flex items-start gap-3 pb-3 border-b">
                  <User className="size-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="text-xs text-muted-foreground font-medium">Cliente</p>
                    <p className="font-semibold text-slate-900">{selectedPedido.cliente}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 pb-3 border-b">
                  <Truck className="size-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="text-xs text-muted-foreground font-medium">Transportadora</p>
                    <p className="font-semibold text-slate-900">{selectedPedido.transportadora}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 pb-3 border-b">
                  <Calendar className="size-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="text-xs text-muted-foreground font-medium">Data de Envio</p>
                    <p className="font-semibold text-slate-900">{selectedPedido.dataEnvio}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 pb-3 border-b">
                  <Clock className="size-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="text-xs text-muted-foreground font-medium">Previsão de Entrega</p>
                    <p className="font-semibold text-slate-900">{selectedPedido.previsaoEntrega}</p>
                  </div>
                </div>
                {selectedPedido.dataEntrega && (
                  <div className="flex items-start gap-3 pb-3 border-b">
                    <CheckCircle2 className="size-5 text-green-600 mt-0.5" />
                    <div>
                      <p className="text-xs text-muted-foreground font-medium">Data de Entrega</p>
                      <p className="font-semibold text-slate-900">{selectedPedido.dataEntrega}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Progresso */}
              <div className="space-y-2 bg-slate-50 rounded-lg p-3">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-700">Progresso da Entrega</span>
                  <span className="bg-blue-100 text-blue-700 rounded px-2 py-1">{selectedPedido.progresso}%</span>
                </div>
                <Progress value={selectedPedido.progresso} className="h-3" />
              </div>

              {/* Timeline */}
              <div>
                <h4 className="font-bold text-slate-900 mb-3 text-sm">Histórico</h4>
                <div className="space-y-3 text-sm">
                  {selectedPedido.historico.map((evento, index) => (
                    <div key={index} className="flex gap-3">
                      <div className="flex flex-col items-center">
                        <div className={cn(
                          'size-3 rounded-full border-2',
                          index === 0 ? 'bg-blue-600 border-blue-600' : 'bg-slate-200 border-slate-300'
                        )} />
                        {index < selectedPedido.historico.length - 1 && (
                          <div className="w-0.5 h-12 bg-gradient-to-b from-blue-300 to-slate-200 mt-1" />
                        )}
                      </div>
                      <div className="flex-1 pb-2">
                        <p className="font-semibold text-slate-900">{evento.descricao}</p>
                        <p className="text-xs text-muted-foreground">
                          📍 {evento.local}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          🕐 {evento.data} às {evento.hora}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
