'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Heart, Brain, Users, BookOpen, Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navigation = [
    { name: 'Diário de Humor', href: '/mood-diary' },
    { name: 'Avaliações', href: '/assessments' },
    { name: 'Psicólogos', href: '/psychologists' },
    { name: 'Recursos', href: '/resources' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20">
      {/* Navigation */}
      <header className="border-b border-border/40 backdrop-blur">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-primary text-primary-foreground flex items-center justify-center font-bold">
              M
            </div>
            <span className="text-xl font-bold text-foreground">Mente</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-foreground/70 hover:text-foreground transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </nav>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-border/40 bg-card">
            <div className="px-4 py-4 space-y-3">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block py-2 text-foreground/70 hover:text-foreground transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
              Sua jornada de <span className="text-primary">bem-estar mental</span> começa aqui
            </h1>
            <p className="text-lg text-foreground/70 mb-8 leading-relaxed">
              Rastreie seu humor, faça avaliações psicológicas e conecte-se com profissionais de saúde mental de qualidade. Tudo em um único lugar, pensado para você.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                <Link href="/mood-diary">Começar Agora</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/psychologists">Encontrar Psicólogo</Link>
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl p-8 flex flex-col justify-center items-center text-center aspect-square">
              <Heart className="w-12 h-12 text-primary mb-4" />
              <p className="text-sm font-medium text-foreground">Cuide de</p>
              <p className="text-sm font-medium text-foreground">sua saúde</p>
            </div>
            <div className="bg-gradient-to-br from-secondary/10 to-secondary/5 rounded-2xl p-8 flex flex-col justify-center items-center text-center aspect-square">
              <Brain className="w-12 h-12 text-secondary mb-4" />
              <p className="text-sm font-medium text-foreground">Monitore seu</p>
              <p className="text-sm font-medium text-foreground">bem-estar</p>
            </div>
            <div className="bg-gradient-to-br from-accent/10 to-accent/5 rounded-2xl p-8 flex flex-col justify-center items-center text-center aspect-square">
              <Users className="w-12 h-12 text-accent mb-4" />
              <p className="text-sm font-medium text-foreground">Conecte com</p>
              <p className="text-sm font-medium text-foreground">profissionais</p>
            </div>
            <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-8 flex flex-col justify-center items-center text-center aspect-square">
              <BookOpen className="w-12 h-12 text-foreground/60 mb-4" />
              <p className="text-sm font-medium text-foreground">Aprenda sobre</p>
              <p className="text-sm font-medium text-foreground">saúde mental</p>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <section className="py-16 border-t border-border/40">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
            Recursos Principais
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Heart,
                title: 'Diário de Humor',
                description: 'Registre seu humor diário e veja padrões em sua saúde emocional',
                href: '/mood-diary',
              },
              {
                icon: Brain,
                title: 'Avaliações',
                description: 'Testes de ansiedade e depressão para auto-avaliação (PHQ-9, GAD-7)',
                href: '/assessments',
              },
              {
                icon: Users,
                title: 'Diretório de Psicólogos',
                description: 'Encontre psicólogos qualificados perto de você com filtros personalizados',
                href: '/psychologists',
              },
              {
                icon: BookOpen,
                title: 'Recursos Educacionais',
                description: 'Artigos e dicas sobre saúde mental, bem-estar e autocuidado',
                href: '/resources',
              },
            ].map((feature, index) => {
              const Icon = feature.icon
              return (
                <Link
                  key={index}
                  href={feature.href}
                  className="group"
                >
                  <div className="bg-card border border-border/60 rounded-xl p-6 h-full hover:border-primary/50 hover:shadow-lg transition-all">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-bold text-foreground mb-2">{feature.title}</h3>
                    <p className="text-sm text-foreground/60 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </Link>
              )
            })}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 mt-16 bg-primary/5 rounded-2xl px-8 text-center border border-primary/10">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Pronto para começar sua jornada?
          </h2>
          <p className="text-foreground/70 mb-8 max-w-2xl mx-auto">
            Sua saúde mental é importante. Comece a rastrear seu bem-estar hoje com Mente.
          </p>
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
            <Link href="/mood-diary">Iniciar Diário de Humor</Link>
          </Button>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 mt-20 py-12 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                  M
                </div>
                <span className="font-bold text-foreground">Mente</span>
              </div>
              <p className="text-sm text-foreground/60">
                Cuidando da sua saúde mental
              </p>
            </div>
            <div>
              <h4 className="font-bold text-foreground mb-4">Plataforma</h4>
              <ul className="space-y-2">
                {navigation.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-sm text-foreground/60 hover:text-foreground transition-colors"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-foreground mb-4">Recursos</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#"
                    className="text-sm text-foreground/60 hover:text-foreground transition-colors"
                  >
                    Sobre Nós
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-sm text-foreground/60 hover:text-foreground transition-colors"
                  >
                    Privacidade
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-sm text-foreground/60 hover:text-foreground transition-colors"
                  >
                    Termos
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-foreground mb-4">Contato</h4>
              <p className="text-sm text-foreground/60">
                suporte@mente.com.br
              </p>
            </div>
          </div>
          <div className="border-t border-border/40 pt-8 text-center text-sm text-foreground/60">
            <p>&copy; 2024 Mente. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
