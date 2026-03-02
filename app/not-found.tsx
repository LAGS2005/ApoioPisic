import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="text-center">
        <div className="text-9xl font-bold text-primary/20 mb-4">404</div>
        <h1 className="text-4xl font-bold text-foreground mb-4">Página não encontrada</h1>
        <p className="text-foreground/60 mb-8 max-w-md mx-auto">
          Desculpe, a página que você está procurando não existe. Que tal voltar ao início?
        </p>
        <Button asChild className="bg-primary hover:bg-primary/90">
          <Link href="/">Voltar ao Início</Link>
        </Button>
      </div>
    </div>
  )
}
