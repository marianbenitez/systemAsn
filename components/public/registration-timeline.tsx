"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { CheckCircle2, FileText, CreditCard, User, Briefcase, Send, PartyPopper } from "lucide-react"

interface TimelineItemProps {
  step: number
  title: string
  description: React.ReactNode
  icon: React.ReactNode
  isLast?: boolean
}

function TimelineItem({ step, title, description, icon, isLast }: TimelineItemProps) {
  return (
    <div className="relative flex gap-6 pb-12 last:pb-0">
      {!isLast && (
        <div className="absolute left-6 top-14 h-full w-px bg-border" aria-hidden="true" />
      )}
      <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border bg-background shadow-sm">
        {icon}
      </div>
      <div className="flex flex-col gap-2 pt-2">
        <h3 className="text-lg font-semibold leading-none tracking-tight">
          Paso {step}: {title}
        </h3>
        <div className="text-muted-foreground">{description}</div>
      </div>
    </div>
  )
}

export function RegistrationTimeline() {
  const steps = [
    {
      title: "Datos Personales",
      description: "Ten a mano tu información personal básica para completar el formulario.",
      icon: <User className="h-6 w-6 text-primary" />,
    },
    {
      title: "Datos Laborales",
      description: "Prepara la información sobre tu actividad profesional actual.",
      icon: <Briefcase className="h-6 w-6 text-primary" />,
    },
    {
      title: "Documentación Requerida",
      description: (
        <ul className="list-disc pl-4 space-y-1 text-sm">
          <li>DNI (ambos lados)</li>
          <li>Matrícula Profesional o Resolución Provisoria</li>
          <li>Título (ambos lados)</li>
        </ul>
      ),
      icon: <FileText className="h-6 w-6 text-primary" />,
    },
    {
      title: "Completar Formulario",
      description: (
        <span>
          Ingresa al{" "}
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSdnWlDH1-B0_36ojcYv5hwBWkTjfb-wufCc8_FKGeKDUMZDtg/viewform"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-primary underline underline-offset-4 hover:text-primary/80"
          >
            Formulario de Inscripción
          </a>{" "}
          y completa todos los campos con la información recopilada.
        </span>
      ),
      icon: <Send className="h-6 w-6 text-primary" />,
    },
    {
      title: "Pago de Inscripción",
      description: (
        <span>
          Realiza el pago de la cuota de inscripción.{" "}
          <a
            href="#" // TODO: Actualizar con link real si existe, o dejar como placeholder si es externo
            className="font-medium text-primary underline underline-offset-4 hover:text-primary/80"
          >
            Ver detalles de pago
          </a>
        </span>
      ),
      icon: <CreditCard className="h-6 w-6 text-primary" />,
    },
    {
      title: "Pago Cuota Societaria",
      description: "Abona la primera cuota societaria para activar tu membresía.",
      icon: <CreditCard className="h-6 w-6 text-primary" />,
    },
    {
      title: "¡Bienvenido/a!",
      description: "Una vez verificados los datos y pagos, ya eres parte de la ASN y puedes disfrutar de todos los beneficios.",
      icon: <PartyPopper className="h-6 w-6 text-primary" />,
    },
  ]

  return (
    <div className="mx-auto max-w-3xl">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl text-center">Proceso de Asociación</CardTitle>
        </CardHeader>
        <CardContent className="p-6 md:p-10">
          <div className="flex flex-col">
            {steps.map((step, index) => (
              <TimelineItem
                key={index}
                step={index + 1}
                title={step.title}
                description={step.description}
                icon={step.icon}
                isLast={index === steps.length - 1}
              />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
