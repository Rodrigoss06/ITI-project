import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Footer } from "@/components/layout/footer"
import { ArrowRight, TrendingUp, Users, Shield, Play, BarChart3, Wallet, CheckCircle2 } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-info/10">
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-5" />
        <div className="container relative mx-auto px-4 py-24 md:py-32">
          <div className="mx-auto max-w-3xl space-y-8 text-center">
            <div className="inline-block animate-fade-in-down rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              Plataforma de Crowdfunding con Deuda
            </div>
            <h1 className="animate-fade-in-up text-balance text-5xl font-bold tracking-tight md:text-6xl">
              Invierte en{" "}
              <span className="bg-gradient-to-r from-primary to-info bg-clip-text text-transparent">
                Pequeñas Empresas
              </span>
            </h1>
            <p className="animate-fade-in-up animation-delay-200 text-balance text-xl leading-relaxed text-muted-foreground">
              Descubre emprendimientos prometedores mediante videos atractivos. Financia negocios, obtén retornos y
              apoya el emprendimiento.
            </p>
            <div className="animate-fade-in-up animation-delay-400 flex flex-col justify-center gap-4 sm:flex-row">
              <Button asChild size="lg" className="text-lg shadow-lg shadow-primary/20">
                <Link href="/register">
                  Comenzar a Invertir <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-lg bg-transparent">
                <Link href="/login">Iniciar Sesión</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y bg-gradient-to-b from-background to-muted/30 py-24">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">¿Por qué elegir MyPimes?</h2>
            <p className="text-balance text-lg text-muted-foreground">
              Una plataforma moderna diseñada para inversionistas y emprendedores
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="animate-fade-in-up group space-y-4 rounded-xl border border-primary/20 bg-card p-8 text-center shadow-sm transition-all hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary/70 shadow-lg shadow-primary/20 transition-transform group-hover:scale-110">
                <TrendingUp className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold">Altos Retornos</h3>
              <p className="text-muted-foreground">
                Gana retornos competitivos invirtiendo en pequeñas empresas verificadas
              </p>
            </div>
            <div className="animate-fade-in-up animation-delay-200 group space-y-4 rounded-xl border border-success/20 bg-card p-8 text-center shadow-sm transition-all hover:border-success/40 hover:shadow-lg hover:shadow-success/10">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-success to-success/70 shadow-lg shadow-success/20 transition-transform group-hover:scale-110">
                <Users className="h-8 w-8 text-success-foreground" />
              </div>
              <h3 className="text-xl font-semibold">Impulsado por la Comunidad</h3>
              <p className="text-muted-foreground">Únete a pools de inversión y toma decisiones en conjunto</p>
            </div>
            <div className="animate-fade-in-up animation-delay-400 group space-y-4 rounded-xl border border-warning/20 bg-card p-8 text-center shadow-sm transition-all hover:border-warning/40 hover:shadow-lg hover:shadow-warning/10">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-warning to-warning/70 shadow-lg shadow-warning/20 transition-transform group-hover:scale-110">
                <Shield className="h-8 w-8 text-warning-foreground" />
              </div>
              <h3 className="text-xl font-semibold">Plataforma Segura</h3>
              <p className="text-muted-foreground">
                Usuarios verificados con KYC y seguimiento transparente de inversiones
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Cómo Funciona</h2>
            <p className="text-balance text-lg text-muted-foreground">
              Pasos simples para comenzar a invertir o recaudar fondos
            </p>
          </div>
          <div className="grid gap-12 md:grid-cols-3">
            <div className="animate-fade-in-left space-y-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary/70 text-xl font-bold text-primary-foreground shadow-lg shadow-primary/20">
                1
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Play className="h-5 w-5 text-primary" />
                  <h3 className="text-xl font-semibold">Explora Proyectos</h3>
                </div>
                <p className="text-muted-foreground">
                  Mira videos atractivos de pequeñas empresas que buscan financiamiento
                </p>
              </div>
            </div>
            <div className="animate-fade-in-left animation-delay-200 space-y-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-success to-success/70 text-xl font-bold text-success-foreground shadow-lg shadow-success/20">
                2
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Wallet className="h-5 w-5 text-success" />
                  <h3 className="text-xl font-semibold">Realiza tu Inversión</h3>
                </div>
                <p className="text-muted-foreground">
                  Elige proyectos que se alineen con tus objetivos de inversión y tolerancia al riesgo
                </p>
              </div>
            </div>
            <div className="animate-fade-in-left animation-delay-400 space-y-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-warning to-warning/70 text-xl font-bold text-warning-foreground shadow-lg shadow-warning/20">
                3
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-warning" />
                  <h3 className="text-xl font-semibold">Gana Retornos</h3>
                </div>
                <p className="text-muted-foreground">
                  Rastrea tus inversiones y recibe retornos a medida que los negocios prosperan
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary/95 to-info py-20 text-primary-foreground">
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-10" />
        <div className="container relative mx-auto px-4">
          <div className="grid gap-12 text-center md:grid-cols-4">
            <div className="animate-scale-in space-y-2">
              <div className="mb-2 text-5xl font-bold">500+</div>
              <div className="text-sm uppercase tracking-wider text-primary-foreground/80">Proyectos Financiados</div>
            </div>
            <div className="animate-scale-in animation-delay-200 space-y-2">
              <div className="mb-2 text-5xl font-bold">$10M+</div>
              <div className="text-sm uppercase tracking-wider text-primary-foreground/80">Total Invertido</div>
            </div>
            <div className="animate-scale-in animation-delay-400 space-y-2">
              <div className="mb-2 text-5xl font-bold">15%</div>
              <div className="text-sm uppercase tracking-wider text-primary-foreground/80">ROI Promedio</div>
            </div>
            <div className="animate-scale-in animation-delay-600 space-y-2">
              <div className="mb-2 text-5xl font-bold">10K+</div>
              <div className="text-sm uppercase tracking-wider text-primary-foreground/80">Inversionistas Activos</div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t bg-muted/30 py-24">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Inversión Segura y Transparente</h2>
            <p className="text-balance text-lg text-muted-foreground">Tu confianza es nuestra prioridad</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="animate-fade-in-up flex items-start gap-3 rounded-lg border bg-card p-6">
              <CheckCircle2 className="h-6 w-6 shrink-0 text-success" />
              <div>
                <h4 className="mb-1 font-semibold">Verificación KYC</h4>
                <p className="text-sm text-muted-foreground">Todos los usuarios verificados</p>
              </div>
            </div>
            <div className="animate-fade-in-up animation-delay-200 flex items-start gap-3 rounded-lg border bg-card p-6">
              <CheckCircle2 className="h-6 w-6 shrink-0 text-success" />
              <div>
                <h4 className="mb-1 font-semibold">Proyectos Auditados</h4>
                <p className="text-sm text-muted-foreground">Cada proyecto es revisado</p>
              </div>
            </div>
            <div className="animate-fade-in-up animation-delay-400 flex items-start gap-3 rounded-lg border bg-card p-6">
              <CheckCircle2 className="h-6 w-6 shrink-0 text-success" />
              <div>
                <h4 className="mb-1 font-semibold">Seguimiento en Tiempo Real</h4>
                <p className="text-sm text-muted-foreground">Monitorea tus inversiones 24/7</p>
              </div>
            </div>
            <div className="animate-fade-in-up animation-delay-600 flex items-start gap-3 rounded-lg border bg-card p-6">
              <CheckCircle2 className="h-6 w-6 shrink-0 text-success" />
              <div>
                <h4 className="mb-1 font-semibold">Soporte Dedicado</h4>
                <p className="text-sm text-muted-foreground">Equipo disponible para ayudarte</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/5 via-background to-info/5 p-12 text-center shadow-xl">
            <h2 className="mb-4 text-balance text-3xl font-bold md:text-4xl">
              ¿Listo para descubrir tu próxima inversión?
            </h2>
            <p className="mb-8 text-balance text-lg text-muted-foreground">
              Únete a miles de inversionistas que apoyan pequeñas empresas y obtienen retornos
            </p>
            <Button asChild size="lg" className="text-lg shadow-lg shadow-primary/20">
              <Link href="/register">
                Comenzar Ahora <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
