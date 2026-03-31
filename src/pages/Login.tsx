import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../App'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Lock, Mail, Building2 } from 'lucide-react'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    // Simulação de delay de autenticação
    await new Promise(resolve => setTimeout(resolve, 1000))

    if (login(email, password)) {
      navigate('/')
    } else {
      setError('E-mail ou senha inválidos')
    }
    setIsLoading(false)
  }

  return (
    <div className="min-h-screen flex bg-linear-to-br from-slate-50 to-white">
      {/* Lado esquerdo - Branding com Gradiente */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-900 flex-col justify-between p-12 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 flex items-center gap-3">
          <div className="flex items-center justify-center size-12 rounded-xl bg-white/20 backdrop-blur border border-white/30 shadow-lg">
            <Building2 className="size-7 text-white" />
          </div>
          <span className="text-2xl font-bold text-white">Portal Empresarial</span>
        </div>

        <div className="relative z-10 space-y-8">
          <h1 className="text-5xl font-bold text-white leading-tight">
            Gerencie seus negócios com excelência
          </h1>
          <p className="text-lg text-blue-100">
            Controle total sobre boletos, rastreamento de pedidos e muito mais em uma única plataforma intuitiva.
          </p>

          <div className="grid grid-cols-3 gap-6 pt-4">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-4">
              <p className="text-3xl font-bold text-white">+2.500</p>
              <p className="text-sm text-blue-100 mt-1">Empresas ativas</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-4">
              <p className="text-3xl font-bold text-white">99.9%</p>
              <p className="text-sm text-blue-100 mt-1">Uptime</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-4">
              <p className="text-3xl font-bold text-white">24/7</p>
              <p className="text-sm text-blue-100 mt-1">Suporte</p>
            </div>
          </div>
        </div>

        <div className="relative z-10 text-sm text-blue-100">
          Portal Empresarial v1.0 • Sua confiança é nossa prioridade
        </div>
      </div>

      {/* Lado direito - Formulário */}
      <div className="flex-1 flex items-center justify-center p-4 sm:p-8 bg-white">
        <Card className="w-full max-w-md border-0 shadow-2xl lg:shadow-lg bg-white">
          <CardHeader className="text-center space-y-2 pb-6">
            <div className="flex items-center justify-center gap-2 lg:hidden mb-4">
              <div className="flex items-center justify-center size-12 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-900 shadow-lg">
                <Building2 className="size-6 text-white" />
              </div>
              <span className="text-xl font-bold text-foreground">Portal Empresarial</span>
            </div>
            <CardTitle className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-900 bg-clip-text text-transparent">
              Bem-vindo de volta
            </CardTitle>
            <CardDescription className="text-base">
              Acesse sua conta para gerenciar seus negócios
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-semibold">E-mail</Label>
                <div className="relative group">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground group-focus-within:text-blue-600 transition-colors" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="seu@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 border-2 border-slate-200 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 transition-all"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password" className="text-sm font-semibold">Senha</Label>
                  <a href="#" className="text-xs text-blue-600 hover:text-blue-700 font-medium transition-colors">
                    Esqueceu?
                  </a>
                </div>
                <div className="relative group">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground group-focus-within:text-blue-600 transition-colors" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="Digite sua senha"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 border-2 border-slate-200 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 transition-all"
                    required
                  />
                </div>
              </div>

              {error && (
                <div className="p-4 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg animate-in fade-in">
                  {error}
                </div>
              )}

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-900 hover:from-blue-700 hover:to-indigo-950 text-white font-semibold py-2.5 rounded-lg transition-all transform hover:scale-105 active:scale-95"
                disabled={isLoading}
              >
                {isLoading ? 'Acessando...' : 'Acessar Conta'}
              </Button>

              <p className="text-center text-sm text-muted-foreground">
                Precisa de ajuda?{' '}
                <a href="#" className="text-blue-600 hover:text-blue-700 font-medium transition-colors">
                  Contate o suporte
                </a>
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
