'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Clock, BookOpen, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

interface Article {
  id: number
  title: string
  category: string
  readTime: number
  date: string
  excerpt: string
  content: string
  icon: string
}

const articles: Article[] = [
  {
    id: 1,
    title: 'Como Identificar Sinais de Ansiedade',
    category: 'Ansiedade',
    readTime: 5,
    date: '2024-02-15',
    excerpt: 'Aprenda a reconhecer os principais sinais de ansiedade e quando procurar ajuda profissional.',
    content: `A ansiedade é uma resposta natural do corpo ao estresse, mas quando se torna excessiva, pode afetar significativamente sua qualidade de vida. Os sinais mais comuns incluem:

1. **Sintomas Físicos**: Palpitações, tremores, sudoração excessiva, dificuldade para respirar
2. **Sintomas Emocionais**: Preocupação constante, irritabilidade, medo irracional
3. **Sintomas Comportamentais**: Evitar situações, insônia, dificuldade de concentração

Se esses sintomas persistem por mais de duas semanas, é importante procurar orientação de um profissional de saúde mental.

**Dicas para Gerenciar a Ansiedade:**
- Pratique técnicas de respiração profunda
- Mantenha uma rotina regular de exercícios
- Limite a cafeína e o álcool
- Reserve tempo para relaxamento diário
- Considere meditação ou mindfulness`,
    icon: '😰'
  },
  {
    id: 2,
    title: 'Técnicas de Meditação para Iniciantes',
    category: 'Bem-estar',
    readTime: 7,
    date: '2024-02-10',
    excerpt: 'Comece sua jornada de meditação com técnicas simples e eficazes para reduzir estresse.',
    content: `A meditação é uma prática comprovada para reduzir estresse, ansiedade e melhorar o bem-estar geral. Para iniciantes, recomendamos começar com:

**Meditação Básica (10 minutos)**
1. Encontre um local tranquilo e confortável
2. Sente-se com a coluna reta
3. Feche os olhos
4. Respire profundamente pelo nariz, expire pela boca
5. Foque na sensação da respiração
6. Quando a mente vagar, traga gentilmente a atenção de volta à respiração

**Benefícios da Meditação Regular:**
- Redução de estresse e ansiedade
- Melhora da concentração e foco
- Aumento da empatia e compaixão
- Melhor qualidade do sono
- Redução da pressão arterial

Comece com apenas 5 minutos por dia e vá aumentando gradualmente.`,
    icon: '🧘'
  },
  {
    id: 3,
    title: 'Entendendo a Depressão',
    category: 'Depressão',
    readTime: 8,
    date: '2024-02-08',
    excerpt: 'Guia completo para entender os sintomas, causas e opções de tratamento para depressão.',
    content: `A depressão é um transtorno mental comum que afeta milhões de pessoas. É importante entender que:

**O que é Depressão?**
A depressão é mais que apenas sentir-se triste. É um estado persistente de baixo humor que afeta:
- Energia e motivation
- Capacidade de dormir
- Apetite
- Concentração
- Interesse em atividades

**Sintomas Principais:**
- Tristeza persistente
- Perda de interesse em atividades que você gostava
- Fadiga extrema
- Alterações no apetite ou sono
- Sentimentos de inutilidade ou culpa
- Dificuldade de concentração
- Pensamentos sobre morte ou suicídio

**Opções de Tratamento:**
1. **Psicoterapia**: Conversar com um profissional sobre seus sentimentos
2. **Medicação**: Antidepressivos prescritos por médicos
3. **Combinação de Terapia e Medicação**: Frequentemente mais efetiva
4. **Mudanças no Estilo de Vida**: Exercício, sono regular, dieta saudável

Se você ou alguém que conhece está passando por depressão, não hesite em procurar ajuda profissional.`,
    icon: '😔'
  },
  {
    id: 4,
    title: 'Autodescoberta: 5 Exercícios Práticos',
    category: 'Autoconhecimento',
    readTime: 6,
    date: '2024-02-05',
    excerpt: 'Exercícios comprovados para aumentar o auto-conhecimento e melhorar a relação com você mesmo.',
    content: `Entender a si mesmo é fundamental para uma vida mais plena e satisfatória. Aqui estão 5 exercícios práticos:

**1. Diário Reflexivo**
Dedique 10 minutos por dia para escrever sobre seus sentimentos, pensamentos e experiências do dia. Isso ajuda a processar emoções e identificar padrões.

**2. Análise de Valores**
Liste 10 valores que são importantes para você (honestidade, família, liberdade, etc.). Depois, avalie se suas ações diárias estão alinhadas com esses valores.

**3. Mapa de Sentimentos**
Crie um círculo com diferentes cores representando seus sentimentos. Use essa ferramenta para rastrear sua saúde emocional ao longo das semanas.

**4. Conversa com o Seu "Eu Futuro"**
Escreva uma carta para si mesmo falando sobre quem você quer ser em um ano. Descreva seus objetivos, sonhos e como pretende trabalhar em seus desafios.

**5. Reflexão sobre Padrões**
Identifique padrões repetitivos em seus relacionamentos, trabalho ou vida pessoal. Pergunte-se: "Por que isso acontece?" e "O que posso mudar?"

Esses exercícios, praticados regularmente, levam a maior clareza e auto-aceitação.`,
    icon: '🌟'
  },
  {
    id: 5,
    title: 'Sono de Qualidade: Guia Completo',
    category: 'Saúde',
    readTime: 6,
    date: '2024-01-30',
    excerpt: 'Dicas e estratégias para melhorar a qualidade do seu sono e acordar mais descansado.',
    content: `O sono é fundamental para a saúde mental e física. Se você está tendo dificuldades, considere essas estratégias:

**Higiene do Sono:**
- Durma sempre nos mesmos horários
- Mantenha o quarto escuro, silencioso e fresco
- Evite eletrônicos 1 hora antes de dormir
- Evite cafeína após 14h
- Limite a ingestão de álcool

**Antes de Dormir:**
- Faça uma leitura relaxante
- Pratique alongamentos suaves
- Use técnicas de respiração
- Tome um banho quente
- Evite refeições pesadas

**Se Acordar no Meio da Noite:**
- Não fique muito tempo na cama (deixe a cama se acordar)
- Leia algo entediante
- Evite olhar o relógio
- Considere técnicas de relaxamento

**Sinais de que você precisa de ajuda profissional:**
- Insônia persistente por mais de 2 semanas
- Sonolência excessiva durante o dia
- Ronco alto ou apneia do sono

Um sono de qualidade é essencial para sua saúde mental e bem-estar geral.`,
    icon: '😴'
  },
  {
    id: 6,
    title: 'Relacionamentos Saudáveis: Princípios Fundamentais',
    category: 'Relacionamentos',
    readTime: 7,
    date: '2024-01-25',
    excerpt: 'Aprenda os princípios fundamentais para construir e manter relacionamentos saudáveis e significativos.',
    content: `Relacionamentos saudáveis são construídos sobre uma base sólida de respeito, confiança e comunicação aberta.

**Pilares de um Relacionamento Saudável:**

1. **Comunicação Honesta**: Compartilhe seus sentimentos, necessidades e preocupações de forma clara e respeitosa.

2. **Confiança**: Seja confiável e confie nos outros. Construir confiança leva tempo.

3. **Respeito Mútuo**: Valorize as diferenças e respeite os limites de cada um.

4. **Apoio Emocional**: Esteja presente nos momentos difíceis e celebre as vitórias juntos.

5. **Resolução de Conflitos**: Aborde desacordos com calma, escuta ativa e vontade de compromisso.

**Sinais de Alerta de Relacionamentos Não-Saudáveis:**
- Comunicação agressiva ou abusiva
- Falta de respeito pelos limites
- Controle ou manipulação
- Isolamento social
- Desigualdade de poder

Se você está em um relacionamento abusivo, procure ajuda profissional ou entre em contato com uma linha de apoio.`,
    icon: '💑'
  }
]

const categories = ['Todos', ...Array.from(new Set(articles.map(a => a.category)))]

export default function Resources() {
  const [selectedCategory, setSelectedCategory] = useState('Todos')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null)

  const filteredArticles = articles.filter(article => {
    const categoryMatch = selectedCategory === 'Todos' || article.category === selectedCategory
    const searchMatch = !searchQuery || article.title.toLowerCase().includes(searchQuery.toLowerCase())
    return categoryMatch && searchMatch
  })

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/40 bg-card/50 backdrop-blur sticky top-0">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="p-2 hover:bg-muted rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h1 className="text-2xl font-bold text-foreground">Recursos Educacionais</h1>
          </div>
        </div>
      </header>

      {selectedArticle ? (
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <button
            onClick={() => setSelectedArticle(null)}
            className="flex items-center gap-2 text-primary hover:text-primary/80 mb-8 font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar aos Artigos
          </button>

          <article>
            <div className="mb-8">
              <div className="text-6xl mb-4">{selectedArticle.icon}</div>
              <h1 className="text-4xl font-bold text-foreground mb-4">{selectedArticle.title}</h1>
              <div className="flex items-center gap-4 text-sm text-foreground/60">
                <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full font-medium">
                  {selectedArticle.category}
                </span>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {selectedArticle.readTime} min de leitura
                </div>
                <span>{new Date(selectedArticle.date).toLocaleDateString('pt-BR')}</span>
              </div>
            </div>

            <Card className="p-8 prose prose-invert max-w-none">
              <div className="whitespace-pre-wrap text-foreground leading-relaxed">
                {selectedArticle.content.split('\n').map((paragraph, idx) => {
                  if (paragraph.startsWith('**') && paragraph.endsWith(':**')) {
                    return (
                      <h3 key={idx} className="font-bold text-foreground mt-6 mb-3">
                        {paragraph.slice(2, -2)}
                      </h3>
                    )
                  }
                  if (paragraph.startsWith('- ')) {
                    return (
                      <li key={idx} className="ml-6 text-foreground/80">
                        {paragraph.slice(2)}
                      </li>
                    )
                  }
                  if (paragraph.startsWith('1. ') || paragraph.startsWith('2. ') || paragraph.startsWith('3. ') || paragraph.startsWith('4. ') || paragraph.startsWith('5. ')) {
                    return (
                      <li key={idx} className="ml-6 text-foreground/80">
                        {paragraph.slice(3)}
                      </li>
                    )
                  }
                  if (paragraph.trim()) {
                    return (
                      <p key={idx} className="text-foreground/80 mb-4">
                        {paragraph}
                      </p>
                    )
                  }
                  return null
                })}
              </div>
            </Card>

            <div className="mt-12 pt-8 border-t border-border/40">
              <h3 className="text-2xl font-bold text-foreground mb-6">Próximas Etapas</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <Card className="p-6">
                  <BookOpen className="w-6 h-6 text-primary mb-3" />
                  <h4 className="font-bold text-foreground mb-2">Leia Mais Artigos</h4>
                  <p className="text-sm text-foreground/60 mb-4">
                    Explore nossos outros recursos educacionais sobre saúde mental.
                  </p>
                  <button
                    onClick={() => setSelectedArticle(null)}
                    className="text-primary hover:text-primary/80 font-medium text-sm"
                  >
                    Voltar →
                  </button>
                </Card>

                <Card className="p-6">
                  <div className="text-2xl mb-3">👥</div>
                  <h4 className="font-bold text-foreground mb-2">Fale com um Profissional</h4>
                  <p className="text-sm text-foreground/60 mb-4">
                    Se precisar de ajuda profissional, temos psicólogos qualificados.
                  </p>
                  <Link href="/psychologists" className="text-primary hover:text-primary/80 font-medium text-sm">
                    Encontrar Psicólogo →
                  </Link>
                </Card>
              </div>
            </div>
          </article>
        </main>
      ) : (
        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Search */}
          <div className="mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-foreground/40" />
              <input
                type="text"
                placeholder="Procurar artigos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-lg bg-card border border-border focus:border-primary focus:outline-none"
              />
            </div>
          </div>

          {/* Categories */}
          <div className="flex overflow-x-auto gap-3 mb-8 pb-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full font-medium whitespace-nowrap transition-all ${
                  selectedCategory === category
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-foreground hover:bg-muted/80'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Articles Grid */}
          {filteredArticles.length === 0 ? (
            <Card className="p-12 text-center">
              <div className="text-6xl mb-4">📚</div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Nenhum artigo encontrado
              </h3>
              <p className="text-foreground/60">
                Tente uma busca diferente ou explore outras categorias
              </p>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArticles.map((article) => (
                <button
                  key={article.id}
                  onClick={() => setSelectedArticle(article)}
                  className="text-left"
                >
                  <Card className="h-full p-6 hover:shadow-lg hover:border-primary/50 transition-all">
                    <div className="text-5xl mb-4">{article.icon}</div>
                    <div className="mb-3">
                      <span className="inline-block px-2 py-1 bg-primary/10 text-primary rounded text-xs font-medium">
                        {article.category}
                      </span>
                    </div>
                    <h3 className="font-bold text-foreground mb-3 line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-sm text-foreground/60 mb-4 line-clamp-2">
                      {article.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-xs text-foreground/50">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {article.readTime} min
                      </div>
                      <span>{new Date(article.date).toLocaleDateString('pt-BR')}</span>
                    </div>
                  </Card>
                </button>
              ))}
            </div>
          )}
        </main>
      )}
    </div>
  )
}
