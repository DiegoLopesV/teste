import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Clock, User } from "lucide-react"

interface TreatmentCardProps {
  title: string
  description: string
  patient: string
  duration: string
  status: "Em andamento" | "Agendado" | "Concluído" | "Cancelado"
  date: string
}

export function TreatmentCard({ title, description, patient, duration, status, date }: TreatmentCardProps) {
  const statusColors = {
    "Em andamento": "bg-primary text-primary-foreground",
    Agendado: "bg-secondary text-secondary-foreground",
    Concluído: "bg-accent text-accent-foreground",
    Cancelado: "bg-muted text-muted-foreground",
  }

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <CardTitle className="text-lg">{title}</CardTitle>
            <CardDescription>{description}</CardDescription>
          </div>
          <Badge className={statusColors[status]}>{status}</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <User className="h-4 w-4" />
            <span>{patient}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>
              {duration} • {date}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
