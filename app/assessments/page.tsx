'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Home } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

interface AssessmentResult {
  id: string
  type: 'phq9' | 'gad7'
  date: string
  score: number
  severity: string
}

const PHQ9_QUESTIONS = [
  'Pouco interesse ou prazer em fazer coisas',
  'Sentir-se para baixo, deprimido ou desesperado',
  'Dificuldade para adormecer, manter o sono ou dormir demais',
  'Sentir-se cansado ou com pouca energia',
  'Pouco apetite ou comer demais',
  'Sentir-se mal consigo mesmo ou que é um fracasso',
  'Dificuldade de concentração em coisas',
  'Movimentos lentificados ou agitação (notável por outros)',
  'Pensamentos de que seria melhor estar morto ou de se machucar',
]

const GAD7_QUESTIONS = [
  'Sentir-se nervoso, ansioso ou em pânico',
  'Não conseguir parar ou controlar a preocupação',
  'Preocupar-se muito com várias coisas',
  'Dificuldade em relaxar',
  'Ser tão inquieto que é difícil ficar sentado',
  'Ficar irritável facilmente',
  'Sentir medo como se algo ruim fosse acontecer',
]

const SEVERITY_PHQ9 = [
  { min: 0, max: 4, label: 'Sem Depressão', color: 'text-green-600' },
  { min: 5, max: 9, label: 'Depressão Leve', color: 'text-blue-600' },
  { min: 10, max: 14, label: 'Depressão Moderada', color: 'text-yellow-600' },
  { min: 15, max: 19, label: 'Depressão Moderadamente Severa', color: 'text-orange-600' },
  { min: 20, max: 27, label: 'Depressão Severa', color: 'text-red-600' },
]

const SEVERITY_GAD7 = [
  { min: 0, max: 4, label: 'Sem Ansiedade', color: 'text-green-600' },
  { min: 5, max: 9, label: 'Ansiedade Leve', color: 'text-blue-600' },
  { min: 10, max: 14, label: 'Ansiedade Moderada', color: 'text-yellow-600' },
  { min: 15, max: 21, label: 'Ansiedade Severa', color: 'text-red-600' },
]

export default function Assessments() {
  const [screen, setScreen] = useState<'select' | 'phq9' | 'gad7' | 'result'>('select')
  const [results, setResults] = useState<AssessmentResult[]>([])
  const [currentAssessment, setCurrentAssessment] = useState<'phq9' | 'gad7' | null>(null)
  const [currentScore, setCurrentScore] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [resultData, setResultData] = useState<AssessmentResult | null>(null)

  // Load data from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('assessmentResults')
    if (saved) {
      setResults(JSON.parse(saved))
    }
    setIsLoading(false)
  }, [])

  // Save data to localStorage
  const saveResults = (newResults: AssessmentResult[]) => {
    setResults(newResults)
    localStorage.setItem('assessmentResults', JSON.stringify(newResults))
  }

  const handleStartAssessment = (type: 'phq9' | 'gad7') => {
    setCurrentAssessment(type)
    setAnswers(new Array(type === 'phq9' ? 9 : 7).fill(0))
    setCurrentQuestion(0)
    setScreen(type)
  }

  const handleAnswer = (value: number) => {
    const newAnswers = [...answers]
    newAnswers[currentQuestion] = value
    setAnswers(newAnswers)

    const questions = currentAssessment === 'phq9' ? PHQ9_QUESTIONS : GAD7_QUESTIONS
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      finishAssessment(newAnswers)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const finishAssessment = (finalAnswers: number[]) => {
    const score = finalAnswers.reduce((a, b) => a + b, 0)
    const result: AssessmentResult = {
      id: Date.now().toString(),
      type: currentAssessment as 'phq9' | 'gad7',
      date: new Date().toLocaleDateString('pt-BR'),
      score,
      severity: currentAssessment === 'phq9'
        ? SEVERITY_PHQ9.find(s => score >= s.min && score <= s.max)?.label || 'Desconhecido'
        : SEVERITY_GAD7.find(s => score >= s.min && score <= s.max)?.label || 'Desconhecido',
    }
    setResultData(result)
    saveResults([result, ...results])
    setScreen('result')
  }

  const getSeverityColor = (type: 'phq9' | 'gad7', score: number) => {
    const severities = type === 'phq9' ? SEVERITY_PHQ9 : SEVERITY_GAD7
    return severities.find(s => score >= s.min && score <= s.max)?.color || 'text-gray-600'
  }

  if (isLoading) {
    return <div>Carregando...</div>
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/40 bg-card/50 backdrop-blur sticky top-0">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="p-2 hover:bg-muted rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h1 className="text-2xl font-bold text-foreground">Avaliações</h1>
          </div>
          {screen !== 'select' && (
            <Button
              onClick={() => setScreen('select')}
              variant="outline"
            >
              Voltar
            </Button>
          )}
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Select Assessment */}
        {screen === 'select' && (
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-8">Escolha uma Avaliação</h2>
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <Card className="p-8 border-2 border-border/60 hover:border-primary/50 cursor-pointer transition-all"
                onClick={() => handleStartAssessment('phq9')}>
                <div className="text-4xl mb-4">😔</div>
                <h3 className="text-xl font-bold text-foreground mb-2">PHQ-9 (Depressão)</h3>
                <p className="text-foreground/60 mb-4">
                  Avaliação de 9 questões para detectar sinais de depressão
                </p>
                <Button className="w-full bg-primary hover:bg-primary/90">
                  Começar Teste
                </Button>
              </Card>

              <Card className="p-8 border-2 border-border/60 hover:border-secondary/50 cursor-pointer transition-all"
                onClick={() => handleStartAssessment('gad7')}>
                <div className="text-4xl mb-4">😰</div>
                <h3 className="text-xl font-bold text-foreground mb-2">GAD-7 (Ansiedade)</h3>
                <p className="text-foreground/60 mb-4">
                  Avaliação de 7 questões para detectar sinais de ansiedade
                </p>
                <Button className="w-full bg-secondary hover:bg-secondary/90">
                  Começar Teste
                </Button>
              </Card>
            </div>

            {/* Recent Results */}
            {results.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-6">Resultados Anteriores</h2>
                <div className="space-y-4">
                  {results.map((result) => (
                    <Card key={result.id} className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-foreground/60">{result.date}</p>
                          <p className="font-semibold text-foreground mb-2">
                            {result.type === 'phq9' ? 'PHQ-9 (Depressão)' : 'GAD-7 (Ansiedade)'}
                          </p>
                          <p className={`font-medium ${getSeverityColor(result.type, result.score)}`}>
                            {result.severity}
                          </p>
                        </div>
                        <div className="text-4xl font-bold text-primary">{result.score}</div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* PHQ-9 Assessment */}
        {screen === 'phq9' && currentAssessment === 'phq9' && (
          <div>
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-foreground">PHQ-9: Avaliação de Depressão</h2>
                <span className="text-sm text-foreground/60">
                  {currentQuestion + 1} de {PHQ9_QUESTIONS.length}
                </span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div
                  className="bg-primary h-2 rounded-full transition-all"
                  style={{ width: `${((currentQuestion + 1) / PHQ9_QUESTIONS.length) * 100}%` }}
                />
              </div>
            </div>

            <Card className="p-8 mb-8">
              <h3 className="text-lg font-semibold text-foreground mb-6">
                {PHQ9_QUESTIONS[currentQuestion]}
              </h3>
              <p className="text-sm text-foreground/60 mb-6">
                Nas últimas duas semanas, com que frequência você se sentiu incomodado por isso?
              </p>

              <div className="space-y-3 mb-8">
                {[
                  { value: 0, label: 'Nenhuma vez' },
                  { value: 1, label: 'Vários dias' },
                  { value: 2, label: 'Mais de metade dos dias' },
                  { value: 3, label: 'Quase todos os dias' },
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleAnswer(option.value)}
                    className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                      answers[currentQuestion] === option.value
                        ? 'border-primary bg-primary/10'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <p className="font-medium text-foreground">{option.label}</p>
                  </button>
                ))}
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={handlePrevious}
                  disabled={currentQuestion === 0}
                  variant="outline"
                  className="flex-1"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Anterior
                </Button>
              </div>
            </Card>
          </div>
        )}

        {/* GAD-7 Assessment */}
        {screen === 'gad7' && currentAssessment === 'gad7' && (
          <div>
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-foreground">GAD-7: Avaliação de Ansiedade</h2>
                <span className="text-sm text-foreground/60">
                  {currentQuestion + 1} de {GAD7_QUESTIONS.length}
                </span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div
                  className="bg-secondary h-2 rounded-full transition-all"
                  style={{ width: `${((currentQuestion + 1) / GAD7_QUESTIONS.length) * 100}%` }}
                />
              </div>
            </div>

            <Card className="p-8 mb-8">
              <h3 className="text-lg font-semibold text-foreground mb-6">
                {GAD7_QUESTIONS[currentQuestion]}
              </h3>
              <p className="text-sm text-foreground/60 mb-6">
                Nas últimas duas semanas, com que frequência você se sentiu incomodado por isso?
              </p>

              <div className="space-y-3 mb-8">
                {[
                  { value: 0, label: 'Nenhuma vez' },
                  { value: 1, label: 'Vários dias' },
                  { value: 2, label: 'Mais de metade dos dias' },
                  { value: 3, label: 'Quase todos os dias' },
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleAnswer(option.value)}
                    className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                      answers[currentQuestion] === option.value
                        ? 'border-secondary bg-secondary/10'
                        : 'border-border hover:border-secondary/50'
                    }`}
                  >
                    <p className="font-medium text-foreground">{option.label}</p>
                  </button>
                ))}
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={handlePrevious}
                  disabled={currentQuestion === 0}
                  variant="outline"
                  className="flex-1"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Anterior
                </Button>
              </div>
            </Card>
          </div>
        )}

        {/* Result */}
        {screen === 'result' && resultData && (
          <div>
            <Card className="p-8 text-center mb-8 bg-gradient-to-br from-primary/5 to-secondary/5">
              <div className="text-6xl mb-6">✓</div>
              <h2 className="text-3xl font-bold text-foreground mb-4">Avaliação Concluída!</h2>
              <p className="text-foreground/60 mb-8">
                {resultData.type === 'phq9' ? 'PHQ-9 (Depressão)' : 'GAD-7 (Ansiedade)'}
              </p>

              <div className="bg-card border border-border/60 rounded-xl p-8 mb-8">
                <p className="text-sm text-foreground/60 mb-2">Sua Pontuação</p>
                <p className="text-6xl font-bold text-primary mb-6">{resultData.score}</p>
                <p className={`text-2xl font-bold ${getSeverityColor(resultData.type, resultData.score)}`}>
                  {resultData.severity}
                </p>
              </div>

              <div className="bg-muted/50 rounded-lg p-6 mb-8 text-left">
                <h3 className="font-bold text-foreground mb-3">O que significam esses resultados?</h3>
                {resultData.type === 'phq9' ? (
                  <ul className="text-sm text-foreground/70 space-y-2 list-disc list-inside">
                    <li>0-4: Sem sinais significativos de depressão</li>
                    <li>5-9: Sinais leves de depressão</li>
                    <li>10-14: Sintomas moderados de depressão</li>
                    <li>15-19: Sintomas de depressão moderadamente severa</li>
                    <li>20+: Sintomas severos de depressão</li>
                  </ul>
                ) : (
                  <ul className="text-sm text-foreground/70 space-y-2 list-disc list-inside">
                    <li>0-4: Sem sinais significativos de ansiedade</li>
                    <li>5-9: Ansiedade leve</li>
                    <li>10-14: Ansiedade moderada</li>
                    <li>15+: Ansiedade severa</li>
                  </ul>
                )}
              </div>

              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6 mb-8 text-left">
                <h3 className="font-bold text-foreground mb-3">Próximos Passos</h3>
                <p className="text-sm text-foreground/70 mb-4">
                  Esses resultados são apenas informativos. Se você está preocupado com sua saúde mental, considere:
                </p>
                <ul className="text-sm text-foreground/70 space-y-2 list-disc list-inside">
                  <li>Consultar um profissional de saúde mental</li>
                  <li>Procurar por um psicólogo ou psiquiatra</li>
                  <li>Ligar para uma linha de apoio em caso de crise</li>
                  <li>Praticar técnicas de auto-cuidado e relaxamento</li>
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={() => setScreen('select')}
                  className="flex-1 bg-primary hover:bg-primary/90"
                >
                  Fazer Outra Avaliação
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="flex-1"
                >
                  <Link href="/">Voltar ao Início</Link>
                </Button>
              </div>
            </Card>
          </div>
        )}
      </main>
    </div>
  )
}
