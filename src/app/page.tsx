import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { FileCheck, Kanban, Rocket } from 'lucide-react'
import Link from 'next/link'
import { SwiftHireIcon } from '@/components/icons'

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <SwiftHireIcon className="h-6 w-6" />
            <span>SwiftHire</span>
          </Link>
          <Button asChild>
            <Link href="/dashboard">Get Started</Link>
          </Button>
        </div>
      </header>
      <main className="flex-1">
        <section className="py-24 md:py-32 lg:py-40 text-center">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter mb-4 font-headline">
              AI Job Intelligence & Application Copilot
            </h1>
            <p className="max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground mb-8">
              “Find, tailor, and track the right jobs in minutes—not months.”
            </p>
            <Button size="lg" asChild>
              <Link href="/dashboard">Upload Resume & Find Jobs</Link>
            </Button>
          </div>
        </section>

        <section className="py-16 bg-muted/50 dark:bg-card/50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <Card>
                <CardHeader>
                  <div className="mx-auto bg-primary/10 text-primary rounded-full p-3 w-fit">
                    <Rocket className="h-8 w-8" />
                  </div>
                  <CardTitle className="font-headline mt-4">Time-to-Fit</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Surface 10 high-fit roles in under 60 seconds after uploading your resume.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <div className="mx-auto bg-primary/10 text-primary rounded-full p-3 w-fit">
                    <FileCheck className="h-8 w-8" />
                  </div>
                  <CardTitle className="font-headline mt-4">Application Velocity</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    One-click “prepare application pack” with a tailored resume, cover letter, and talking points.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <div className="mx-auto bg-primary/10 text-primary rounded-full p-3 w-fit">
                    <Kanban className="h-8 w-8" />
                  </div>
                  <CardTitle className="font-headline mt-4">Simple Tracking</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Manage your job applications with a simple Kanban board from saved to offer.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <footer className="py-6 border-t">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} SwiftHire. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
