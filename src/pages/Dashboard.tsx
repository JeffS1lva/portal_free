import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import {
  FileText,
  Package,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts'

const boletosData = [
  { mes: 'Jan', valor: 12500 },
  { mes: 'Fev', valor: 18200 },
  { mes: 'Mar', valor: 15800 },
  { mes: 'Abr', valor: 22100 },
  { mes: 'Mai', valor: 19500 },
  { mes: 'Jun', valor: 25300 },
]

const pedidosData = [
  { mes: 'Jan', entregues: 45, pendentes: 12 },
  { mes: 'Fev', entregues: 52, pendentes: 8 },
  { mes: 'Mar', entregues: 48, pendentes: 15 },
  { mes: 'Abr', entregues: 61, pendentes: 10 },
  { mes: 'Mai', entregues: 55, pendentes: 7 },
  { mes: 'Jun', entregues: 67, pendentes: 9 },
]

const recentBoletos = [
  { id: 'BOL-001', cliente: 'Empresa ABC Ltda', valor: 'R$ 2.450,00', vencimento: '15/04/2026', status: 'pendente' },
  { id: 'BOL-002', cliente: 'Tech Solutions', valor: 'R$ 5.800,00', vencimento: '12/04/2026', status: 'pago' },
  { id: 'BOL-003', cliente: 'Comércio XYZ', valor: 'R$ 1.200,00', vencimento: '10/04/2026', status: 'vencido' },
  { id: 'BOL-004', cliente: 'Indústria Beta', valor: 'R$ 8.900,00', vencimento: '20/04/2026', status: 'pendente' },
]

const recentPedidos = [
  { id: 'PED-001', destino: 'São Paulo, SP', status: 'entregue', data: '28/03/2026' },
  { id: 'PED-002', destino: 'Rio de Janeiro, RJ', status: 'transito', data: '29/03/2026' },
  { id: 'PED-003', destino: 'Belo Horizonte, MG', status: 'transito', data: '29/03/2026' },
  { id: 'PED-004', destino: 'Curitiba, PR', status: 'preparando', data: '30/03/2026' },
]

function getStatusBadge(status: string) {
  switch (status) {
    case 'pago':
      return <Badge variant="success">Pago</Badge>
    case 'pendente':
      return <Badge variant="warning">Pendente</Badge>
    case 'vencido':
      return <Badge variant="destructive">Vencido</Badge>
    case 'entregue':
      return <Badge variant="success">Entregue</Badge>
    case 'transito':
      return <Badge variant="default">Em trânsito</Badge>
    case 'preparando':
      return <Badge variant="secondary">Preparando</Badge>
    default:
      return <Badge variant="outline">{status}</Badge>
  }
}

export default function Dashboard() {
  return (
    <div className="space-y-8 pb-8">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-900 bg-clip-text text-transparent">Dashboard</h1>
        <p className="text-muted-foreground text-lg">
          Visão geral completa do seu portal empresarial
        </p>
      </div>

      {/* Stats Cards com Design Atraente */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Card 1 - Total em Boletos */}
        <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 bg-gradient-to-br from-blue-50 to-blue-100/50">
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <CardTitle className="text-sm font-semibold text-slate-700">Total em Boletos</CardTitle>
            <div className="p-2.5 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 shadow-md">
              <FileText className="size-5 text-white" />
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-3xl font-bold text-slate-900">R$ 113.400</div>
            <div className="flex items-center gap-1 text-xs font-medium text-green-600 bg-green-50 rounded px-2 py-1 w-fit">
              <ArrowUpRight className="size-3" />
              +12.5% mês anterior
            </div>
          </CardContent>
        </Card>

        {/* Card 2 - Boletos Pendentes */}
        <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 bg-gradient-to-br from-amber-50 to-amber-100/50">
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <CardTitle className="text-sm font-semibold text-slate-700">Boletos Pendentes</CardTitle>
            <div className="p-2.5 rounded-lg bg-gradient-to-br from-amber-500 to-amber-600 shadow-md">
              <AlertCircle className="size-5 text-white" />
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-3xl font-bold text-slate-900">23</div>
            <div className="flex items-center gap-1 text-xs font-medium text-red-600 bg-red-50 rounded px-2 py-1 w-fit">
              <AlertCircle className="size-3" />
              5 vencidos
            </div>
          </CardContent>
        </Card>

        {/* Card 3 - Pedidos em Trânsito */}
        <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 bg-gradient-to-br from-purple-50 to-purple-100/50">
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <CardTitle className="text-sm font-semibold text-slate-700">Em Trânsito</CardTitle>
            <div className="p-2.5 rounded-lg bg-gradient-to-br from-purple-500 to-purple-600 shadow-md">
              <Package className="size-5 text-white" />
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-3xl font-bold text-slate-900">47</div>
            <div className="flex items-center gap-1 text-xs font-medium text-blue-600 bg-blue-50 rounded px-2 py-1 w-fit">
              <Clock className="size-3" />
              Previsão: 3 dias
            </div>
          </CardContent>
        </Card>

        {/* Card 4 - Taxa de Entrega */}
        <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 bg-gradient-to-br from-emerald-50 to-emerald-100/50">
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <CardTitle className="text-sm font-semibold text-slate-700">Taxa de Entrega</CardTitle>
            <div className="p-2.5 rounded-lg bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-md">
              <TrendingUp className="size-5 text-white" />
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="text-3xl font-bold text-slate-900">94.5%</div>
            <Progress value={94.5} className="h-2" />
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg font-bold">Boletos por Mês</CardTitle>
            <CardDescription>Análise de valores emitidos</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[320px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={boletosData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200" />
                  <XAxis dataKey="mes" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--popover))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                    formatter={(value: number) => [`R$ ${value.toLocaleString('pt-BR')}`, 'Valor']}
                  />
                  <Bar dataKey="valor" fill="url(#colorBar)" radius={[8, 8, 0, 0]} />
                  <defs>
                    <linearGradient id="colorBar" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="rgb(59, 130, 246)" stopOpacity={1} />
                      <stop offset="100%" stopColor="rgb(59, 130, 246)" stopOpacity={0.8} />
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg font-bold">Pedidos por Mês</CardTitle>
            <CardDescription>Entregues vs Pendentes</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[320px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={pedidosData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200" />
                  <XAxis dataKey="mes" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--popover))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="entregues"
                    stroke="hsl(var(--success))"
                    strokeWidth={3}
                    dot={{ fill: 'hsl(var(--success))', r: 4 }}
                    name="Entregues"
                  />
                  <Line
                    type="monotone"
                    dataKey="pendentes"
                    stroke="hsl(var(--warning))"
                    strokeWidth={3}
                    dot={{ fill: 'hsl(var(--warning))', r: 4 }}
                    name="Pendentes"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg font-bold">Boletos Recentes</CardTitle>
            <CardDescription>Últimos boletos emitidos</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentBoletos.map((boleto, idx) => (
                <div key={boleto.id} className="flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:bg-slate-50 transition-colors">
                  <div className="space-y-1 flex-1">
                    <p className="text-sm font-semibold text-slate-900">{boleto.cliente}</p>
                    <p className="text-xs text-muted-foreground">
                      {boleto.id} • Venc: {boleto.vencimento}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-slate-900">{boleto.valor}</span>
                    {getStatusBadge(boleto.status)}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg font-bold">Pedidos Recentes</CardTitle>
            <CardDescription>Últimos pedidos registrados</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentPedidos.map((pedido) => (
                <div key={pedido.id} className="flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-3 flex-1">
                    {pedido.status === 'entregue' ? (
                      <div className="p-2 rounded-lg bg-green-100">
                        <CheckCircle2 className="size-4 text-green-600" />
                      </div>
                    ) : pedido.status === 'transito' ? (
                      <div className="p-2 rounded-lg bg-blue-100">
                        <Package className="size-4 text-blue-600" />
                      </div>
                    ) : (
                      <div className="p-2 rounded-lg bg-amber-100">
                        <Clock className="size-4 text-amber-600" />
                      </div>
                    )}
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-slate-900">{pedido.id}</p>
                      <p className="text-xs text-muted-foreground">{pedido.destino}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-muted-foreground">{pedido.data}</span>
                    {getStatusBadge(pedido.status)}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
