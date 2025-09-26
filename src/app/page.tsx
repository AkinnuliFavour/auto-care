import Link from "next/link";
import { ThemeToggle } from "@/components/common/theme-toggle";
import {
  ArrowRight,
  Car,
  Clock,
  TrendingUp,
  Shield,
  Star,
  CheckCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function LandingPage() {
  return (
    <div
      className="min-h-screen bg-white dark:bg-steel-900"
      style={{
        backgroundColor: "#ffffff",
        // color: "#0f172a",
      }}
    >
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b border-steel-200 bg-white/95 dark:bg-steel-900/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-steel-900/60">
        <div className="container flex h-16 max-w-screen-2xl items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">
                CK
              </span>
            </div>
            <span className="font-bold text-xl text-steel-900 dark:text-steel-100">
              CarKeep
            </span>
          </Link>

          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Link
              href="/login"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              Sign In
            </Link>
            <Button asChild>
              <Link href="/register">Get Started</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-white to-steel-50/50 dark:from-steel-900 dark:to-steel-800">
        <div className="container max-w-screen-xl">
          <div className="mx-auto text-center space-y-8">
            <h1 className="text-display bg-gradient-to-r from-steel-900 to-steel-600 dark:from-steel-100 dark:to-steel-400 bg-clip-text text-transparent">
              Never Miss Vehicle Maintenance Again
            </h1>
            <p className="text-xl text-steel-600 dark:text-steel-400 max-w-2xl mx-auto leading-relaxed">
              Track maintenance schedules, set smart reminders, and analyze
              costs across your entire fleet. Keep your vehicles running
              smoothly with CarKeep.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="text-base px-8" asChild>
                <Link href="/register">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="text-base px-8"
                asChild
              >
                <Link href="/dashboard">View Demo</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white dark:bg-steel-900">
        <div className="container max-w-screen-xl">
          <div className="text-center mb-16">
            <h2 className="text-heading mb-4 text-steel-800 dark:text-steel-200">
              Everything you need to manage your vehicles
            </h2>
            <p className="text-body text-steel-600 dark:text-steel-400 max-w-2xl mx-auto">
              Powerful features designed to simplify vehicle maintenance
              management for individuals and fleets.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="card-hover border-border/50">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-success/10 flex items-center justify-center mb-4">
                  <Car className="h-6 w-6" />
                </div>
                <CardTitle className="text-xl">Vehicle Management</CardTitle>
                <CardDescription>
                  Add unlimited vehicles with detailed specs, photos, and
                  maintenance history tracking.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="card-hover border-border/50">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-success/10 flex items-center justify-center mb-4">
                  <Clock className="h-6 w-6" />
                </div>
                <CardTitle className="text-xl">Smart Reminders</CardTitle>
                <CardDescription>
                  Get notified before maintenance is due based on mileage, time,
                  or custom intervals.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="card-hover border-border/50">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-success/10 flex items-center justify-center mb-4">
                  <TrendingUp className="h-6 w-6 trending-success" />
                </div>
                <CardTitle className="text-xl">Cost Analytics</CardTitle>
                <CardDescription>
                  Track expenses, analyze trends, and optimize your maintenance
                  budget with detailed reports.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="card-hover border-border/50">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-destructive/10 flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-destructive" />
                </div>
                <CardTitle className="text-xl">Secure & Reliable</CardTitle>
                <CardDescription>
                  Your data is encrypted and backed up automatically. Access
                  your information anywhere, anytime.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-steel-50 dark:bg-steel-800">
        <div className="container max-w-screen-xl">
          <div className="text-center mb-16">
            <h2 className="text-heading mb-4 text-steel-800 dark:text-steel-200">
              Simple 3-step process
            </h2>
            <p className="text-body text-steel-600 dark:text-steel-400">
              Get started with CarKeep in minutes, not hours.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <div className="h-16 w-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto text-2xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold text-steel-800 dark:text-steel-200">
                Add Your Vehicles
              </h3>
              <p className="text-steel-600 dark:text-steel-400">
                Input your vehicle details, upload photos, and set current
                mileage to get started.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="h-16 w-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto text-2xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold text-steel-800 dark:text-steel-200">
                Set Reminders
              </h3>
              <p className="text-steel-600 dark:text-steel-400">
                Configure maintenance schedules based on time, mileage, or
                custom intervals.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="h-16 w-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto text-2xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold text-steel-800 dark:text-steel-200">
                Track & Analyze
              </h3>
              <p className="text-steel-600 dark:text-steel-400">
                Log services, track costs, and get insights to optimize your
                maintenance strategy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white dark:bg-steel-900">
        <div className="container max-w-screen-xl">
          <div className="text-center mb-16">
            <h2 className="text-heading mb-4 text-steel-800 dark:text-steel-200">
              Trusted by vehicle owners worldwide
            </h2>
            <div className="flex items-center justify-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-primary text-primary" />
              ))}
              <span className="ml-2 text-sm text-steel-600 dark:text-steel-400">
                4.9/5 from 2,000+ users
              </span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="card-hover">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback>SJ</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">Sarah Johnson</p>
                    <p className="text-sm text-steel-600 dark:text-steel-400">
                      Fleet Manager
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-steel-600 dark:text-steel-400">
                  &ldquo;CarKeep has transformed how we manage our 50+ vehicle
                  fleet. The cost analytics alone saved us 20% on maintenance
                  expenses.&rdquo;
                </p>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback>MD</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">Mike Davis</p>
                    <p className="text-sm text-steel-600 dark:text-steel-400">
                      Car Enthusiast
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-steel-600 dark:text-steel-400">
                  &ldquo;Finally, a maintenance app that actually works! I never
                  miss oil changes anymore, and the reminders are
                  spot-on.&rdquo;
                </p>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback>LR</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">Lisa Rodriguez</p>
                    <p className="text-sm text-steel-600 dark:text-steel-400">
                      Business Owner
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-steel-600 dark:text-steel-400">
                  &ldquo;The mobile app makes it so easy to log services on the
                  go. My mechanic loves having access to complete maintenance
                  history.&rdquo;
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 bg-steel-50 dark:bg-steel-800">
        <div className="container max-w-screen-xl">
          <div className="text-center mb-16">
            <h2 className="text-heading mb-4 text-steel-800 dark:text-steel-200">
              Simple, transparent pricing
            </h2>
            <p className="text-body text-steel-600 dark:text-steel-400">
              Choose the plan that works for you. Upgrade or downgrade at any
              time.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Card className="card-hover relative">
              <CardHeader>
                <CardTitle className="text-xl">Free</CardTitle>
                <CardDescription>Perfect for individual users</CardDescription>
                <div className="text-3xl font-bold">
                  $0
                  <span className="text-sm font-normal text-steel-600 dark:text-steel-400">
                    /month
                  </span>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4" />
                  <span className="text-sm">Up to 3 vehicles</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4" />
                  <span className="text-sm">Basic reminders</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4" />
                  <span className="text-sm">Service history</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4" />
                  <span className="text-sm">Mobile app</span>
                </div>
                <Button className="w-full mt-6" variant="outline" asChild>
                  <Link href="/register">Get Started</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="card-hover relative border-primary shadow-lg">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-primary text-primary-foreground px-3 py-1 text-sm rounded-full">
                  Most Popular
                </span>
              </div>
              <CardHeader>
                <CardTitle className="text-xl">Pro</CardTitle>
                <CardDescription>For serious car enthusiasts</CardDescription>
                <div className="text-3xl font-bold">
                  $9
                  <span className="text-sm font-normal text-steel-600 dark:text-steel-400">
                    /month
                  </span>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 trending-success" />
                  <span className="text-sm">Unlimited vehicles</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 trending-success" />
                  <span className="text-sm">Advanced analytics</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 trending-success" />
                  <span className="text-sm">Custom reminders</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 trending-success" />
                  <span className="text-sm">Document storage</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 trending-success" />
                  <span className="text-sm">Priority support</span>
                </div>
                <Button className="w-full mt-6" asChild>
                  <Link href="/register">Start Free Trial</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="card-hover relative">
              <CardHeader>
                <CardTitle className="text-xl">Business</CardTitle>
                <CardDescription>For fleets and businesses</CardDescription>
                <div className="text-3xl font-bold">
                  $29
                  <span className="text-sm font-normal text-steel-600 dark:text-steel-400">
                    /month
                  </span>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 trending-success" />
                  <span className="text-sm">Everything in Pro</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 trending-success" />
                  <span className="text-sm">Team collaboration</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 trending-success" />
                  <span className="text-sm">Advanced reports</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 trending-success" />
                  <span className="text-sm">API access</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 trending-success" />
                  <span className="text-sm">Dedicated support</span>
                </div>
                <Button className="w-full mt-6" variant="outline" asChild>
                  <Link href="/contact">Contact Sales</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white dark:bg-steel-900">
        <div className="container max-w-screen-xl">
          <div className="text-center space-y-6">
            <h2 className="text-heading text-steel-800 dark:text-steel-200">
              Ready to take control of your vehicle maintenance?
            </h2>
            <p className="text-body text-steel-600 dark:text-steel-400 max-w-2xl mx-auto">
              Join thousands of satisfied users who never miss maintenance
              again. Start your free trial today.
            </p>
            <Button size="lg" className="text-base px-8" asChild>
              <Link href="/register">
                Start Free Trial
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-steel-100 dark:bg-steel-800 py-12">
        <div className="container max-w-screen-xl">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <Link href="/" className="flex items-center space-x-2">
                <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-sm">
                    CK
                  </span>
                </div>
                <span className="font-bold text-xl text-steel-800 dark:text-steel-200">
                  CarKeep
                </span>
              </Link>
              <p className="text-sm text-steel-600 dark:text-steel-400">
                The easiest way to track vehicle maintenance and never miss a
                service again.
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-steel-800 dark:text-steel-200">
                Product
              </h4>
              <div className="space-y-2 text-sm">
                <Link
                  href="/features"
                  className="block text-steel-600 dark:text-steel-400 hover:text-steel-800 dark:hover:text-steel-200"
                >
                  Features
                </Link>
                <Link
                  href="/pricing"
                  className="block text-steel-600 dark:text-steel-400 hover:text-steel-800 dark:hover:text-steel-200"
                >
                  Pricing
                </Link>
                <Link
                  href="/changelog"
                  className="block text-steel-600 dark:text-steel-400 hover:text-steel-800 dark:hover:text-steel-200"
                >
                  Changelog
                </Link>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-steel-800 dark:text-steel-200">
                Support
              </h4>
              <div className="space-y-2 text-sm">
                <Link
                  href="/help"
                  className="block text-steel-600 dark:text-steel-400 hover:text-steel-800 dark:hover:text-steel-200"
                >
                  Help Center
                </Link>
                <Link
                  href="/contact"
                  className="block text-steel-600 dark:text-steel-400 hover:text-steel-800 dark:hover:text-steel-200"
                >
                  Contact
                </Link>
                <Link
                  href="/status"
                  className="block text-steel-600 dark:text-steel-400 hover:text-steel-800 dark:hover:text-steel-200"
                >
                  Status
                </Link>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-steel-800 dark:text-steel-200">
                Company
              </h4>
              <div className="space-y-2 text-sm">
                <Link
                  href="/about"
                  className="block text-steel-600 dark:text-steel-400 hover:text-steel-800 dark:hover:text-steel-200"
                >
                  About
                </Link>
                <Link
                  href="/privacy"
                  className="block text-steel-600 dark:text-steel-400 hover:text-steel-800 dark:hover:text-steel-200"
                >
                  Privacy
                </Link>
                <Link
                  href="/terms"
                  className="block text-steel-600 dark:text-steel-400 hover:text-steel-800 dark:hover:text-steel-200"
                >
                  Terms
                </Link>
              </div>
            </div>
          </div>

          <div className="border-t mt-8 pt-8 text-center text-sm text-steel-600 dark:text-steel-400">
            © 2024 CarKeep. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
