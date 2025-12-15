import { Sidebar } from "@/components/sidebar"
import { TreatmentCard } from "@/components/treatment-card"
import { StatsCard } from "@/components/stats-card"
import { Users, Calendar, Activity, TrendingUp } from "lucide-react"

const treatments = [
  {
    title: "Fisioterapia",
    description: "Reabilitação de joelho pós-cirúrgico",
    patient: "Maria Santos",
    duration: "45 min",
    status: "Em andamento" as const,
    date: "Hoje, 14:00",
  },
  {
    title: "Consulta Ortopédica",
    description: "Avaliação inicial e diagnóstico",
    patient: "João Silva",
    duration: "30 min",
    status: "Agendado" as const,
    date: "Amanhã, 10:00",
  },
  {
    title: "Acupuntura",
    description: "Tratamento para dores crônicas",
    patient: "Ana Costa",
    duration: "60 min",
    status: "Concluído" as const,
    date: "Hoje, 09:00",
  },
  {
    title: "Nutrição Esportiva",
    description: "Plano alimentar personalizado",
    patient: "Pedro Oliveira",
    duration: "40 min",
    status: "Agendado" as const,
    date: "Segunda, 15:30",
  },
  {
    title: "Psicologia Clínica",
    description: "Sessão de acompanhamento",
    patient: "Carla Mendes",
    duration: "50 min",
    status: "Em andamento" as const,
    date: "Hoje, 16:00",
  },
  {
    title: "Cardiologia",
    description: "Check-up cardiovascular",
    patient: "Roberto Lima",
    duration: "45 min",
    status: "Cancelado" as const,
    date: "Hoje, 11:00",
  },
]

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <main className="ml-64 flex-1 p-8">
        <div className="mx-auto max-w-7xl space-y-8">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-balance">Dashboard</h1>
            <p className="text-muted-foreground mt-2">Bem-vindo ao sistema de gestão da clínica</p>
          </div>

          {/* Stats */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <StatsCard
              title="Total de Pacientes"
              value="1,284"
              icon={Users}
              trend={{ value: "12% vs mês anterior", isPositive: true }}
            />
            <StatsCard title="Consultas Hoje" value="24" icon={Calendar} description="8 concluídas, 16 pendentes" />
            <StatsCard
              title="Tratamentos Ativos"
              value="156"
              icon={Activity}
              trend={{ value: "8% vs mês anterior", isPositive: true }}
            />
            <StatsCard
              title="Taxa de Ocupação"
              value="87%"
              icon={TrendingUp}
              trend={{ value: "5% vs mês anterior", isPositive: true }}
            />
          </div>

          {/* Treatments List */}
          <div>
            <div className="mb-4">
              <h2 className="text-2xl font-semibold tracking-tight text-balance">Tratamentos Recentes</h2>
              <p className="text-muted-foreground mt-1">Acompanhe os tratamentos e consultas agendadas</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {treatments.map((treatment, index) => (
                <TreatmentCard key={index} {...treatment} />
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
