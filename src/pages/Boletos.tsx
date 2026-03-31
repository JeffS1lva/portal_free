import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Search,
  Filter,
  Download,
  MoreHorizontal,
  Eye,
  Copy,
  Printer,
  FileText,
  Plus,
  CheckCircle2,
  Clock,
  AlertTriangle,
} from 'lucide-react'

interface Boleto {
  id: string
  cliente: string
  cnpj: string
  valor: number
  vencimento: string
  emissao: string
  status: 'pago' | 'pendente' | 'vencido'
  codigoBarras: string
}

const boletosData: Boleto[] = [
  {
    id: 'BOL-2026-001',
    cliente: 'Empresa ABC Ltda',
    cnpj: '12.345.678/0001-90',
    valor: 2450.00,
    vencimento: '15/04/2026',
    emissao: '01/04/2026',
    status: 'pendente',
    codigoBarras: '23793.38128 60000.000003 00000.000408 1 84340000024500',
  },
  {
    id: 'BOL-2026-002',
    cliente: 'Tech Solutions ME',
    cnpj: '98.765.432/0001-10',
    valor: 5800.00,
    vencimento: '12/04/2026',
    emissao: '28/03/2026',
    status: 'pago',
    codigoBarras: '23793.38128 60000.000003 00000.000408 2 84340000058000',
  },
  {
    id: 'BOL-2026-003',
    cliente: 'Comércio XYZ S.A.',
    cnpj: '45.678.901/0001-23',
    valor: 1200.00,
    vencimento: '10/04/2026',
    emissao: '25/03/2026',
    status: 'vencido',
    codigoBarras: '23793.38128 60000.000003 00000.000408 3 84340000012000',
  },
  {
    id: 'BOL-2026-004',
    cliente: 'Indústria Beta Ltda',
    cnpj: '11.222.333/0001-44',
    valor: 8900.00,
    vencimento: '20/04/2026',
    emissao: '05/04/2026',
    status: 'pendente',
    codigoBarras: '23793.38128 60000.000003 00000.000408 4 84340000089000',
  },
  {
    id: 'BOL-2026-005',
    cliente: 'Distribuidora Norte',
    cnpj: '55.666.777/0001-88',
    valor: 3250.00,
    vencimento: '18/04/2026',
    emissao: '03/04/2026',
    status: 'pendente',
    codigoBarras: '23793.38128 60000.000003 00000.000408 5 84340000032500',
  },
  {
    id: 'BOL-2026-006',
    cliente: 'Serviços Omega',
    cnpj: '22.333.444/0001-55',
    valor: 4100.00,
    vencimento: '05/04/2026',
    emissao: '20/03/2026',
    status: 'pago',
    codigoBarras: '23793.38128 60000.000003 00000.000408 6 84340000041000',
  },
  {
    id: 'BOL-2026-007',
    cliente: 'Logística Express',
    cnpj: '77.888.999/0001-11',
    valor: 6750.00,
    vencimento: '08/04/2026',
    emissao: '22/03/2026',
    status: 'vencido',
    codigoBarras: '23793.38128 60000.000003 00000.000408 7 84340000067500',
  },
  {
    id: 'BOL-2026-008',
    cliente: 'Construções Delta',
    cnpj: '33.444.555/0001-66',
    valor: 12500.00,
    vencimento: '25/04/2026',
    emissao: '10/04/2026',
    status: 'pendente',
    codigoBarras: '23793.38128 60000.000003 00000.000408 8 84340000125000',
  },
]

function getStatusBadge(status: string) {
  switch (status) {
    case 'pago':
      return (
        <Badge variant="success" className="gap-1">
          <CheckCircle2 className="size-3" />
          Pago
        </Badge>
      )
    case 'pendente':
      return (
        <Badge variant="warning" className="gap-1">
          <Clock className="size-3" />
          Pendente
        </Badge>
      )
    case 'vencido':
      return (
        <Badge variant="destructive" className="gap-1">
          <AlertTriangle className="size-3" />
          Vencido
        </Badge>
      )
    default:
      return <Badge variant="outline">{status}</Badge>
  }
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value)
}

export default function Boletos() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState<string | null>(null)

  const filteredBoletos = boletosData.filter((boleto) => {
    const matchesSearch =
      boleto.cliente.toLowerCase().includes(searchTerm.toLowerCase()) ||
      boleto.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      boleto.cnpj.includes(searchTerm)

    const matchesFilter = filterStatus ? boleto.status === filterStatus : true

    return matchesSearch && matchesFilter
  })

  const totalPago = boletosData.filter(b => b.status === 'pago').reduce((acc, b) => acc + b.valor, 0)
  const totalPendente = boletosData.filter(b => b.status === 'pendente').reduce((acc, b) => acc + b.valor, 0)
  const totalVencido = boletosData.filter(b => b.status === 'vencido').reduce((acc, b) => acc + b.valor, 0)

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-900 bg-clip-text text-transparent">Boletos</h1>
          <p className="text-muted-foreground">
            Gerencie todos os seus boletos de forma eficiente
          </p>
        </div>
        
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="border-0 shadow-lg hover:shadow-xl transition-all bg-gradient-to-br from-emerald-50 to-emerald-100/50">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center size-12 rounded-lg bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-md">
                <CheckCircle2 className="size-6 text-white" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-600">Total Pago</p>
                <p className="text-xl font-bold text-slate-900">{formatCurrency(totalPago)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg hover:shadow-xl transition-all bg-gradient-to-br from-amber-50 to-amber-100/50">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center size-12 rounded-lg bg-gradient-to-br from-amber-500 to-amber-600 shadow-md">
                <Clock className="size-6 text-white" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-600">Total Pendente</p>
                <p className="text-xl font-bold text-slate-900">{formatCurrency(totalPendente)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg hover:shadow-xl transition-all bg-gradient-to-br from-red-50 to-red-100/50">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center size-12 rounded-lg bg-gradient-to-br from-red-500 to-red-600 shadow-md">
                <AlertTriangle className="size-6 text-white" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-600">Total Vencido</p>
                <p className="text-xl font-bold text-slate-900">{formatCurrency(totalVencido)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Table Card */}
      <Card className="border-0 shadow-lg overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-slate-50 to-slate-100 border-b">
          <div className="space-y-4">
            <div>
              <CardTitle className="text-lg font-bold">Lista de Boletos</CardTitle>
              <CardDescription>
                {filteredBoletos.length} de {boletosData.length} boletos encontrados
              </CardDescription>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar por cliente, ID ou CNPJ..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-full border-2 border-slate-200 focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
                />
              </div>
              <div className="flex gap-2">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="gap-2 border-2">
                      <Filter className="size-4" />
                      <span className="hidden sm:inline">Filtro</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => setFilterStatus(null)}>
                      Todos
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setFilterStatus('pago')}>
                      ✓ Pagos
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setFilterStatus('pendente')}>
                      ⏳ Pendentes
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setFilterStatus('vencido')}>
                      ⚠️ Vencidos
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                <Button variant="outline" className="gap-2 border-2 hidden sm:flex">
                  <Download className="size-4" />
                  Exportar
                </Button>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {/* Desktop View - Table */}
          <div className="hidden md:block overflow-x-auto">
            <Table>
              <TableHeader className="bg-slate-50 border-b-2">
                <TableRow>
                  <TableHead className="font-bold">Boleto</TableHead>
                  <TableHead className="font-bold">Cliente</TableHead>
                  <TableHead className="font-bold">Valor</TableHead>
                  <TableHead className="font-bold">Vencimento</TableHead>
                  <TableHead className="font-bold">Status</TableHead>
                  <TableHead className="w-12 font-bold">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBoletos.map((boleto) => (
                  <TableRow key={boleto.id} className="border-b hover:bg-slate-50 transition-colors">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center size-9 rounded-lg bg-blue-100">
                          <FileText className="size-4 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900">{boleto.id}</p>
                          <p className="text-xs text-muted-foreground">
                            {boleto.emissao}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-semibold text-slate-900">{boleto.cliente}</p>
                        <p className="text-xs text-muted-foreground">{boleto.cnpj}</p>
                      </div>
                    </TableCell>
                    <TableCell className="font-bold text-slate-900">
                      {formatCurrency(boleto.valor)}
                    </TableCell>
                    <TableCell className="font-semibold">{boleto.vencimento}</TableCell>
                    <TableCell>{getStatusBadge(boleto.status)}</TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon-sm" className="hover:bg-slate-100">
                            <MoreHorizontal className="size-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Eye className="mr-2 size-4" />
                            Visualizar
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Copy className="mr-2 size-4" />
                            Copiar código
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Printer className="mr-2 size-4" />
                            Imprimir
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Download className="mr-2 size-4" />
                            Download PDF
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Mobile View - Cards */}
          <div className="md:hidden space-y-3 p-4">
            {filteredBoletos.map((boleto) => (
              <div key={boleto.id} className="border-2 border-slate-200 rounded-lg p-4 hover:shadow-md transition-all">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center justify-center size-8 rounded-lg bg-blue-100">
                      <FileText className="size-4 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">{boleto.id}</p>
                      <p className="text-xs text-muted-foreground">{boleto.emissao}</p>
                    </div>
                  </div>
                  {getStatusBadge(boleto.status)}
                </div>

                <div className="space-y-2 mb-3">
                  <div>
                    <p className="text-xs text-muted-foreground">Cliente</p>
                    <p className="font-semibold text-slate-900">{boleto.cliente}</p>
                    <p className="text-xs text-muted-foreground">{boleto.cnpj}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <p className="text-xs text-muted-foreground">Valor</p>
                      <p className="font-bold text-slate-900">{formatCurrency(boleto.valor)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Vencimento</p>
                      <p className="font-semibold text-slate-900">{boleto.vencimento}</p>
                    </div>
                  </div>
                </div>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="w-full gap-2 border-2">
                      Ações
                      <MoreHorizontal className="size-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <Eye className="mr-2 size-4" />
                      Visualizar
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Copy className="mr-2 size-4" />
                      Copiar código
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Printer className="mr-2 size-4" />
                      Imprimir
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Download className="mr-2 size-4" />
                      Download PDF
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
