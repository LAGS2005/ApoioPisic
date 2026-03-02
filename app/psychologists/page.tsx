'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { ArrowLeft, MapPin, Globe, Phone, Star, Search, Filter } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

interface Psychologist {
  id: number
  name: string
  specialty: string[]
  location: string
  city: string
  priceRange: string
  rating: number
  reviews: number
  phone: string
  website?: string
  experience: string
  languages: string[]
  online: boolean
  photo: string
}

const psychologists: Psychologist[] = [
  {
    id: 1,
    name: 'Dra. Camila Mendes',
    specialty: ['Ansiedade', 'Depressão', 'Terapia Cognitivo-Comportamental'],
    location: 'Zona Sul - Pinheiros',
    city: 'São Paulo',
    priceRange: 'R$ 150-200',
    rating: 4.9,
    reviews: 45,
    phone: '(11) 98765-4321',
    website: 'www.camila-psico.com.br',
    experience: '12 anos',
    languages: ['Português', 'Inglês'],
    online: true,
    photo: '👩‍⚕️'
  },
  {
    id: 2,
    name: 'Dr. Ricardo Silva',
    specialty: ['Estresse', 'Terapia Familiar', 'Relacionamentos'],
    location: 'Zona Oeste - Osasco',
    city: 'São Paulo',
    priceRange: 'R$ 120-180',
    rating: 4.7,
    reviews: 38,
    phone: '(11) 97654-3210',
    website: 'www.ricardo-psico.com.br',
    experience: '8 anos',
    languages: ['Português', 'Espanhol'],
    online: true,
    photo: '👨‍⚕️'
  },
  {
    id: 3,
    name: 'Dra. Mariana Costa',
    specialty: ['Fobias', 'Pânico', 'Terapia Cognitivo-Comportamental'],
    location: 'Centro - Av. Paulista',
    city: 'São Paulo',
    priceRange: 'R$ 180-250',
    rating: 5.0,
    reviews: 52,
    phone: '(11) 99876-5432',
    experience: '15 anos',
    languages: ['Português', 'Inglês', 'Francês'],
    online: true,
    photo: '👩‍⚕️'
  },
  {
    id: 4,
    name: 'Dr. Felipe Rocha',
    specialty: ['Adolescentes', 'Depressão', 'Autoestima'],
    location: 'Zona Norte - Santana',
    city: 'São Paulo',
    priceRange: 'R$ 100-150',
    rating: 4.6,
    reviews: 31,
    phone: '(11) 98654-7654',
    experience: '6 anos',
    languages: ['Português'],
    online: false,
    photo: '👨‍⚕️'
  },
  {
    id: 5,
    name: 'Dra. Beatriz Oliveira',
    specialty: ['Trauma', 'TEPT', 'Terapia Emocional'],
    location: 'Zona Leste - Vila Mariana',
    city: 'São Paulo',
    priceRange: 'R$ 160-220',
    rating: 4.8,
    reviews: 44,
    phone: '(11) 99234-5678',
    experience: '10 anos',
    languages: ['Português', 'Italiano'],
    online: true,
    photo: '👩‍⚕️'
  },
  {
    id: 6,
    name: 'Dr. Lucas Ferreira',
    specialty: ['Coaching Emocional', 'Produtividade', 'Desenvolvimento Pessoal'],
    location: 'Centro - Bom Retiro',
    city: 'São Paulo',
    priceRange: 'R$ 140-190',
    rating: 4.5,
    reviews: 29,
    phone: '(11) 97765-4321',
    website: 'www.lucas-coach.com.br',
    experience: '7 anos',
    languages: ['Português', 'Inglês'],
    online: true,
    photo: '👨‍⚕️'
  },
  {
    id: 7,
    name: 'Dra. Amanda Santos',
    specialty: ['Mulheres', 'Relacionamentos', 'Auto-conhecimento'],
    location: 'Zona Sul - Liberdade',
    city: 'São Paulo',
    priceRange: 'R$ 130-180',
    rating: 4.7,
    reviews: 36,
    phone: '(11) 98765-1234',
    experience: '9 anos',
    languages: ['Português', 'Inglês'],
    online: true,
    photo: '👩‍⚕️'
  },
  {
    id: 8,
    name: 'Dr. Daniel Barbosa',
    specialty: ['Homens', 'Masculinidade', 'Relacionamentos'],
    location: 'Zona Sul - Vila Madalena',
    city: 'São Paulo',
    priceRange: 'R$ 150-200',
    rating: 4.4,
    reviews: 22,
    phone: '(11) 99123-4567',
    experience: '5 anos',
    languages: ['Português'],
    online: false,
    photo: '👨‍⚕️'
  },
  {
    id: 9,
    name: 'Dra. Sofia Gomes',
    specialty: ['Crianças', 'Desenvolvimento', 'Comportamento'],
    location: 'Zona Oeste - Taboão da Serra',
    city: 'São Paulo',
    priceRange: 'R$ 120-160',
    rating: 4.9,
    reviews: 41,
    phone: '(11) 97654-8901',
    experience: '11 anos',
    languages: ['Português', 'Espanhol'],
    online: true,
    photo: '👩‍⚕️'
  },
  {
    id: 10,
    name: 'Dr. Paulo Alves',
    specialty: ['Ansiedade Profissional', 'Síndrome do Pânico', 'Estresse'],
    location: 'Centro - Av. Brasil',
    city: 'São Paulo',
    priceRange: 'R$ 170-220',
    rating: 4.8,
    reviews: 39,
    phone: '(11) 99654-3210',
    website: 'www.paulo-psico.com.br',
    experience: '13 anos',
    languages: ['Português', 'Inglês', 'Alemão'],
    online: true,
    photo: '👨‍⚕️'
  },
  {
    id: 11,
    name: 'Dra. Juliana Rocha',
    specialty: ['Idosos', 'Demência', 'Perdas'],
    location: 'Zona Norte - Tucuruvi',
    city: 'São Paulo',
    priceRange: 'R$ 140-190',
    rating: 4.6,
    reviews: 28,
    phone: '(11) 98765-9012',
    experience: '9 anos',
    languages: ['Português'],
    online: false,
    photo: '👩‍⚕️'
  },
  {
    id: 12,
    name: 'Dr. Roberto Dias',
    specialty: ['Dependência Química', 'Compulsão', 'Apoio'],
    location: 'Zona Leste - Itaquera',
    city: 'São Paulo',
    priceRange: 'R$ 160-210',
    rating: 4.7,
    reviews: 34,
    phone: '(11) 99234-7890',
    experience: '11 anos',
    languages: ['Português', 'Inglês'],
    online: true,
    photo: '👨‍⚕️'
  }
]

const allSpecialties = Array.from(
  new Set(psychologists.flatMap(p => p.specialty))
).sort()

export default function Psychologists() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSpecialties, setSelectedSpecialties] = useState<string[]>([])
  const [selectedCity, setSelectedCity] = useState<string>('')
  const [onlineOnly, setOnlineOnly] = useState(false)
  const [showFilters, setShowFilters] = useState(false)

  const filteredPsychologists = useMemo(() => {
    return psychologists.filter(psych => {
      // Search query
      if (searchQuery && !psych.name.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false
      }

      // Specialties filter
      if (selectedSpecialties.length > 0) {
        const hasSpecialty = selectedSpecialties.some(spec =>
          psych.specialty.includes(spec)
        )
        if (!hasSpecialty) return false
      }

      // City filter
      if (selectedCity && psych.city !== selectedCity) {
        return false
      }

      // Online filter
      if (onlineOnly && !psych.online) {
        return false
      }

      return true
    })
  }, [searchQuery, selectedSpecialties, selectedCity, onlineOnly])

  const toggleSpecialty = (specialty: string) => {
    setSelectedSpecialties(prev =>
      prev.includes(specialty)
        ? prev.filter(s => s !== specialty)
        : [...prev, specialty]
    )
  }

  const clearFilters = () => {
    setSearchQuery('')
    setSelectedSpecialties([])
    setSelectedCity('')
    setOnlineOnly(false)
  }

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
            <h1 className="text-2xl font-bold text-foreground">Diretório de Psicólogos</h1>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-foreground/40" />
            <input
              type="text"
              placeholder="Procurar psicólogo por nome..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-lg bg-card border border-border focus:border-primary focus:outline-none"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="mb-8">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-2 bg-muted hover:bg-muted/80 rounded-lg transition-colors mb-4"
          >
            <Filter className="w-4 h-4" />
            <span className="font-medium">Filtros</span>
            {(selectedSpecialties.length > 0 || selectedCity || onlineOnly) && (
              <span className="ml-2 px-2 py-1 bg-primary text-primary-foreground rounded-full text-xs font-bold">
                {selectedSpecialties.length + (selectedCity ? 1 : 0) + (onlineOnly ? 1 : 0)}
              </span>
            )}
          </button>

          {showFilters && (
            <Card className="p-6 mb-6 border-primary/30 bg-primary/5">
              {/* Online Filter */}
              <div className="mb-6">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={onlineOnly}
                    onChange={(e) => setOnlineOnly(e.target.checked)}
                    className="w-4 h-4 rounded border-border"
                  />
                  <span className="font-medium text-foreground">Apenas Atendimento Online</span>
                </label>
              </div>

              {/* Specialties Filter */}
              <div className="mb-6">
                <h3 className="font-bold text-foreground mb-3">Especialidades</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {allSpecialties.map((specialty) => (
                    <button
                      key={specialty}
                      onClick={() => toggleSpecialty(specialty)}
                      className={`py-2 px-3 rounded-lg text-sm font-medium transition-all text-left ${
                        selectedSpecialties.includes(specialty)
                          ? 'bg-secondary text-secondary-foreground'
                          : 'bg-muted text-foreground hover:bg-muted/80'
                      }`}
                    >
                      {specialty}
                    </button>
                  ))}
                </div>
              </div>

              {/* City Filter */}
              <div className="mb-6">
                <h3 className="font-bold text-foreground mb-3">Cidade</h3>
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg bg-background border border-border focus:border-primary focus:outline-none"
                >
                  <option value="">Todas as cidades</option>
                  {Array.from(new Set(psychologists.map(p => p.city))).map(city => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>

              {/* Clear Filters */}
              {(selectedSpecialties.length > 0 || selectedCity || onlineOnly) && (
                <button
                  onClick={clearFilters}
                  className="text-sm text-primary hover:text-primary/80 font-medium"
                >
                  Limpar Filtros
                </button>
              )}
            </Card>
          )}
        </div>

        {/* Results */}
        <div className="mb-4">
          <p className="text-sm text-foreground/60">
            {filteredPsychologists.length} psicólogo{filteredPsychologists.length !== 1 ? 's' : ''} encontrado{filteredPsychologists.length !== 1 ? 's' : ''}
          </p>
        </div>

        {filteredPsychologists.length === 0 ? (
          <Card className="p-12 text-center">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-foreground mb-2">
              Nenhum psicólogo encontrado
            </h3>
            <p className="text-foreground/60 mb-6">
              Tente ajustar seus filtros ou fazer uma nova busca
            </p>
            <Button
              onClick={clearFilters}
              variant="outline"
            >
              Limpar Filtros
            </Button>
          </Card>
        ) : (
          <div className="grid gap-6">
            {filteredPsychologists.map((psych) => (
              <Card key={psych.id} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-6 mb-4">
                  <div className="text-5xl flex-shrink-0">{psych.photo}</div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-xl font-bold text-foreground">{psych.name}</h3>
                        <p className="text-sm text-foreground/60">{psych.experience} de experiência</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-accent text-accent" />
                          <span className="font-semibold text-foreground">{psych.rating}</span>
                        </div>
                        <span className="text-xs text-foreground/60">({psych.reviews})</span>
                      </div>
                    </div>

                    {/* Location & Price */}
                    <div className="flex flex-wrap gap-4 text-sm mb-4">
                      <div className="flex items-center gap-1 text-foreground/60">
                        <MapPin className="w-4 h-4" />
                        {psych.location}
                      </div>
                      <div className="font-semibold text-primary">
                        {psych.priceRange}
                      </div>
                      {psych.online && (
                        <div className="px-3 py-1 bg-secondary/20 text-secondary rounded-full text-xs font-medium">
                          Online
                        </div>
                      )}
                    </div>

                    {/* Specialties */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {psych.specialty.map((spec) => (
                        <span
                          key={spec}
                          className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>

                    {/* Languages */}
                    <div className="text-xs text-foreground/60 mb-4">
                      <strong>Idiomas:</strong> {psych.languages.join(', ')}
                    </div>

                    {/* Contact & Website */}
                    <div className="flex flex-wrap gap-3">
                      <a
                        href={`tel:${psych.phone}`}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary transition-colors"
                      >
                        <Phone className="w-4 h-4" />
                        <span className="text-sm font-medium">{psych.phone}</span>
                      </a>
                      {psych.website && (
                        <a
                          href={`https://${psych.website}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-muted hover:bg-muted/80 transition-colors"
                        >
                          <Globe className="w-4 h-4" />
                          <span className="text-sm font-medium">Website</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
