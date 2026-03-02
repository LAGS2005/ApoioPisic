'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowLeft, Plus, Trash2, TrendingUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

interface MoodEntry {
  id: string
  date: string
  mood: number
  notes: string
  activities: string[]
}

const moodEmojis = ['😢', '😟', '😐', '🙂', '😊']
const moodLabels = ['Muito Ruim', 'Ruim', 'Neutro', 'Bem', 'Excelente']

export default function MoodDiary() {
  const [entries, setEntries] = useState<MoodEntry[]>([])
  const [showForm, setShowForm] = useState(false)
  const [selectedMood, setSelectedMood] = useState(3)
  const [notes, setNotes] = useState('')
  const [selectedActivities, setSelectedActivities] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const activities = [
    'Exercício',
    'Meditação',
    'Sono bom',
    'Tempo com amigos',
    'Trabalho',
    'Hobby',
    'Natureza',
    'Terapia'
  ]

  // Load data from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('moodEntries')
    if (saved) {
      setEntries(JSON.parse(saved))
    }
    setIsLoading(false)
  }, [])

  // Save data to localStorage
  const saveEntries = (newEntries: MoodEntry[]) => {
    setEntries(newEntries)
    localStorage.setItem('moodEntries', JSON.stringify(newEntries))
  }

  const handleAddEntry = () => {
    if (!notes.trim()) {
      alert('Por favor, adicione algumas notas sobre seu humor')
      return
    }

    const newEntry: MoodEntry = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString('pt-BR'),
      mood: selectedMood,
      notes,
      activities: selectedActivities,
    }

    saveEntries([newEntry, ...entries])
    setNotes('')
    setSelectedMood(3)
    setSelectedActivities([])
    setShowForm(false)
  }

  const handleDeleteEntry = (id: string) => {
    saveEntries(entries.filter(entry => entry.id !== id))
  }

  const toggleActivity = (activity: string) => {
    setSelectedActivities(prev =>
      prev.includes(activity)
        ? prev.filter(a => a !== activity)
        : [...prev, activity]
    )
  }

  const getAvgMood = () => {
    if (entries.length === 0) return 0
    const sum = entries.reduce((acc, entry) => acc + entry.mood, 0)
    return (sum / entries.length).toFixed(1)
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
            <h1 className="text-2xl font-bold text-foreground">Diário de Humor</h1>
          </div>
          <Button
            onClick={() => setShowForm(!showForm)}
            className="bg-primary hover:bg-primary/90"
          >
            <Plus className="w-4 h-4 mr-2" />
            Novo Registro
          </Button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        {entries.length > 0 && (
          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <Card className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-foreground/60">Humor Médio</p>
                  <p className="text-3xl font-bold text-primary">{getAvgMood()}</p>
                </div>
              </div>
            </Card>
            <Card className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center text-2xl">
                  {moodEmojis[Math.round(parseFloat(getAvgMood()))]}
                </div>
                <div>
                  <p className="text-sm text-foreground/60">Estado Atual</p>
                  <p className="text-lg font-semibold text-foreground">
                    {moodLabels[Math.round(parseFloat(getAvgMood()))]}
                  </p>
                </div>
              </div>
            </Card>
            <Card className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center text-xl font-bold">
                  {entries.length}
                </div>
                <div>
                  <p className="text-sm text-foreground/60">Total de Registros</p>
                  <p className="text-lg font-semibold text-foreground">
                    {entries.length} entrada{entries.length !== 1 ? 's' : ''}
                  </p>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Form */}
        {showForm && (
          <Card className="p-6 mb-8 border-primary/30 bg-primary/5">
            <h2 className="text-xl font-bold text-foreground mb-6">Como você está se sentindo?</h2>

            {/* Mood Selector */}
            <div className="mb-8">
              <p className="text-sm font-medium text-foreground mb-4">Seu Humor</p>
              <div className="flex gap-4 justify-between">
                {[0, 1, 2, 3, 4].map((mood) => (
                  <button
                    key={mood}
                    onClick={() => setSelectedMood(mood)}
                    className={`flex-1 py-4 rounded-lg transition-all ${
                      selectedMood === mood
                        ? 'bg-primary text-primary-foreground scale-105'
                        : 'bg-muted hover:bg-muted/80'
                    }`}
                  >
                    <div className="text-3xl mb-2">{moodEmojis[mood]}</div>
                    <div className="text-xs font-medium">{moodLabels[mood]}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Activities */}
            <div className="mb-8">
              <p className="text-sm font-medium text-foreground mb-4">Atividades de Hoje</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {activities.map((activity) => (
                  <button
                    key={activity}
                    onClick={() => toggleActivity(activity)}
                    className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                      selectedActivities.includes(activity)
                        ? 'bg-secondary text-secondary-foreground'
                        : 'bg-muted text-foreground hover:bg-muted/80'
                    }`}
                  >
                    {activity}
                  </button>
                ))}
              </div>
            </div>

            {/* Notes */}
            <div className="mb-8">
              <label className="text-sm font-medium text-foreground block mb-2">
                Notas (Obrigatório)
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Como você se sente? O que afetou seu humor hoje?"
                className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none resize-none"
                rows={4}
              />
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
              <Button
                onClick={handleAddEntry}
                className="flex-1 bg-primary hover:bg-primary/90"
              >
                Salvar Registro
              </Button>
              <Button
                onClick={() => setShowForm(false)}
                variant="outline"
                className="flex-1"
              >
                Cancelar
              </Button>
            </div>
          </Card>
        )}

        {/* Entries List */}
        <div className="space-y-4">
          {entries.length === 0 ? (
            <Card className="p-12 text-center">
              <div className="text-6xl mb-4">📔</div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Seu diário está vazio
              </h3>
              <p className="text-foreground/60 mb-6">
                Comece a rastrear seu humor para ver padrões em sua saúde emocional
              </p>
              <Button
                onClick={() => setShowForm(true)}
                className="bg-primary hover:bg-primary/90"
              >
                <Plus className="w-4 h-4 mr-2" />
                Criar Primeiro Registro
              </Button>
            </Card>
          ) : (
            entries.map((entry) => (
              <Card key={entry.id} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-4">
                    <div className="text-4xl">{moodEmojis[entry.mood]}</div>
                    <div>
                      <p className="text-sm text-foreground/60">{entry.date}</p>
                      <p className="font-semibold text-foreground">{moodLabels[entry.mood]}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDeleteEntry(entry.id)}
                    className="p-2 hover:bg-destructive/10 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-5 h-5 text-destructive" />
                  </button>
                </div>

                {entry.activities.length > 0 && (
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-2">
                      {entry.activities.map((activity) => (
                        <span
                          key={activity}
                          className="px-3 py-1 rounded-full text-xs font-medium bg-secondary/20 text-secondary"
                        >
                          {activity}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <p className="text-foreground/80 leading-relaxed">{entry.notes}</p>
              </Card>
            ))
          )}
        </div>
      </main>
    </div>
  )
}
