import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";
import { Badge } from "@/components/ui/badge";
import {
  Play,
  Users,
  Star,
  ArrowRight,
  Video,
  MessageSquare,
  Award,
  Smartphone,
  Globe,
  TrendingUp,
  Clock,
  CheckCircle,
  Zap,
  Target,
  Lightbulb,
  Trophy,
  Heart,
  Shield,
  Headphones,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <Play className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">
                LearnHub
              </span>
            </div>

            <nav className="hidden md:flex items-center space-x-8">
              <a
                href="#courses"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Courses
              </a>
              <a
                href="#instructors"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Instructors
              </a>
              <a
                href="#pricing"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Pricing
              </a>
              <a
                href="#community"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Community
              </a>
            </nav>

            <div className="flex items-center space-x-4">
              <SignedOut>
                <SignUpButton>
                  <Button variant="ghost" className="hidden sm:inline-flex">
                    Sign In
                  </Button>
                </SignUpButton>
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  <SignInButton>Get Started</SignInButton>
                </Button>
              </SignedOut>
              <SignedIn>
                <UserButton />
              </SignedIn>
            </div>
          </div>
        </div>
      </header>

      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/5"></div>
        <div className="absolute inset-0 bg-[url('/abstract-geometric-pattern.png')] opacity-5"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-5xl mx-auto text-center">
            <Badge className="mb-8 bg-primary/10 text-primary border-primary/20 text-sm px-4 py-2">
              🚀 Join 100,000+ learners transforming their careers
            </Badge>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-foreground mb-8 text-balance leading-tight">
              Master Skills Through
              <span className="text-primary block"> Interactive Learning</span>
            </h1>
            <p className="text-xl sm:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto text-pretty leading-relaxed">
              Experience the future of education with AI-powered video courses,
              personalized learning paths, and a global community of experts and
              learners.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-4 h-auto"
              >
                Start Learning Free
                <ArrowRight className="ml-2 h-6 w-6" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary text-primary hover:bg-primary/5 bg-transparent text-lg px-8 py-4 h-auto"
              >
                <Play className="mr-2 h-6 w-6" />
                Watch Platform Demo
              </Button>
            </div>

            <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
              <div className="text-sm text-muted-foreground">
                Trusted by learners at:
              </div>
              <div className="flex items-center gap-6">
                <div className="h-8 w-20 bg-muted rounded flex items-center justify-center text-xs font-medium">
                  Google
                </div>
                <div className="h-8 w-20 bg-muted rounded flex items-center justify-center text-xs font-medium">
                  Microsoft
                </div>
                <div className="h-8 w-20 bg-muted rounded flex items-center justify-center text-xs font-medium">
                  Apple
                </div>
                <div className="h-8 w-20 bg-muted rounded flex items-center justify-center text-xs font-medium">
                  Netflix
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-b from-card/50 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
              🎯 Personalized Learning
            </Badge>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 text-balance">
              Choose Your Learning Path
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              AI-powered recommendations guide you through structured learning
              journeys tailored to your goals and skill level.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <Card className="border-2 border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-primary/10 rounded-bl-full"></div>
              <CardHeader className="pb-4">
                <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-2xl">Beginner Friendly</CardTitle>
                <CardDescription className="text-base">
                  Start from zero with guided tutorials, interactive exercises,
                  and supportive community mentorship.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 text-primary mr-3 flex-shrink-0" />
                    Foundation courses in 12+ subjects
                  </li>
                  <li className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 text-primary mr-3 flex-shrink-0" />
                    1-on-1 mentor matching
                  </li>
                  <li className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 text-primary mr-3 flex-shrink-0" />
                    Progress tracking & certificates
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 border-accent/20 hover:border-accent/40 transition-all duration-300 hover:shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-accent/10 rounded-bl-full"></div>
              <CardHeader className="pb-4">
                <div className="h-14 w-14 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                  <Zap className="h-8 w-8 text-accent" />
                </div>
                <CardTitle className="text-2xl">Skill Advancement</CardTitle>
                <CardDescription className="text-base">
                  Level up existing skills with advanced projects, industry case
                  studies, and expert-led workshops.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 text-accent mr-3 flex-shrink-0" />
                    Advanced project-based learning
                  </li>
                  <li className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 text-accent mr-3 flex-shrink-0" />
                    Industry expert sessions
                  </li>
                  <li className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 text-accent mr-3 flex-shrink-0" />
                    Portfolio development support
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-primary/10 rounded-bl-full"></div>
              <CardHeader className="pb-4">
                <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <Trophy className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-2xl">Career Mastery</CardTitle>
                <CardDescription className="text-base">
                  Achieve professional excellence with specialized tracks,
                  leadership training, and career coaching.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 text-primary mr-3 flex-shrink-0" />
                    Executive-level curriculum
                  </li>
                  <li className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 text-primary mr-3 flex-shrink-0" />
                    Career coaching & networking
                  </li>
                  <li className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 text-primary mr-3 flex-shrink-0" />
                    Industry certifications
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Enhanced Features Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <Badge className="mb-4 bg-accent text-accent-foreground border-accent">
              ⚡ Next-Gen Features
            </Badge>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 text-balance">
              Revolutionary Learning Experience
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Cutting-edge technology meets proven pedagogy to create the most
              effective online learning platform ever built.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-border hover:shadow-xl transition-all duration-300 group">
              <CardHeader>
                <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Video className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-xl">
                  AI-Powered Video Learning
                </CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  Interactive videos with real-time quizzes, personalized pace
                  control, and AI-generated summaries that adapt to your
                  learning style.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-border hover:shadow-xl transition-all duration-300 group">
              <CardHeader>
                <div className="h-14 w-14 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Lightbulb className="h-8 w-8 text-accent" />
                </div>
                <CardTitle className="text-xl">Smart Course Creation</CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  Intuitive tools for educators with AI-assisted content
                  generation, automated assessments, and engagement analytics.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-border hover:shadow-xl transition-all duration-300 group">
              <CardHeader>
                <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-xl">
                  Global Learning Community
                </CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  Connect with millions of learners worldwide through study
                  groups, peer reviews, and collaborative projects.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-border hover:shadow-xl transition-all duration-300 group">
              <CardHeader>
                <div className="h-14 w-14 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Smartphone className="h-8 w-8 text-accent" />
                </div>
                <CardTitle className="text-xl">Mobile-First Design</CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  Seamless learning experience across all devices with offline
                  downloads and progress synchronization.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-border hover:shadow-xl transition-all duration-300 group">
              <CardHeader>
                <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-xl">
                  Verified Certifications
                </CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  Industry-recognized certificates with blockchain verification
                  and direct integration with LinkedIn profiles.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-border hover:shadow-xl transition-all duration-300 group">
              <CardHeader>
                <div className="h-14 w-14 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <TrendingUp className="h-8 w-8 text-accent" />
                </div>
                <CardTitle className="text-xl">Advanced Analytics</CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  Detailed learning insights, skill gap analysis, and
                  personalized recommendations powered by machine learning.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-b from-card/30 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
              👨‍🏫 World-Class Instructors
            </Badge>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 text-balance">
              Learn from Industry Leaders
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Our instructors are practicing professionals from top companies,
              bringing real-world experience directly to your learning journey.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-border hover:shadow-xl transition-all duration-300 text-center">
              <CardHeader>
                <div className="h-24 w-24 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary">SJ</span>
                </div>
                <CardTitle className="text-xl">Sarah Johnson</CardTitle>
                <CardDescription>
                  Senior Software Engineer at Google
                </CardDescription>
                <div className="flex justify-center mt-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                  <span className="ml-2 text-sm text-muted-foreground">
                    4.9 (2.1k reviews)
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  &quot;Teaching React and Next.js with 8+ years of experience
                  building scalable web applications.&quot;
                </p>
                <Badge variant="secondary" className="mr-2">
                  React
                </Badge>
                <Badge variant="secondary" className="mr-2">
                  Next.js
                </Badge>
                <Badge variant="secondary">TypeScript</Badge>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-xl transition-all duration-300 text-center">
              <CardHeader>
                <div className="h-24 w-24 rounded-full bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-accent">MR</span>
                </div>
                <CardTitle className="text-xl">Michael Rodriguez</CardTitle>
                <CardDescription>Data Science Lead at Netflix</CardDescription>
                <div className="flex justify-center mt-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                  <span className="ml-2 text-sm text-muted-foreground">
                    4.8 (1.8k reviews)
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  &quot;Specializing in machine learning and data visualization
                  with Python and advanced analytics.&quot;
                </p>
                <Badge variant="secondary" className="mr-2">
                  Python
                </Badge>
                <Badge variant="secondary" className="mr-2">
                  ML
                </Badge>
                <Badge variant="secondary">Data Science</Badge>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-xl transition-all duration-300 text-center">
              <CardHeader>
                <div className="h-24 w-24 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary">EL</span>
                </div>
                <CardTitle className="text-xl">Emily Liu</CardTitle>
                <CardDescription>Design Director at Apple</CardDescription>
                <div className="flex justify-center mt-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                  <span className="ml-2 text-sm text-muted-foreground">
                    4.9 (3.2k reviews)
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  &quot;Creating beautiful, user-centered designs with 10+ years
                  in product design and UX research.&quot;
                </p>
                <Badge variant="secondary" className="mr-2">
                  UI/UX
                </Badge>
                <Badge variant="secondary" className="mr-2">
                  Figma
                </Badge>
                <Badge variant="secondary">Design Systems</Badge>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Enhanced Stats Section */}
      <section className="py-20 bg-gradient-to-r from-primary via-primary/90 to-accent text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/abstract-geometric-pattern.png')] opacity-10"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">
              Trusted by Learners Worldwide
            </h2>
            <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
              Join millions who have transformed their careers through our
              platform
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="group">
              <div className="text-4xl sm:text-5xl font-black mb-2 group-hover:scale-110 transition-transform">
                100K+
              </div>
              <div className="text-primary-foreground/80 text-sm sm:text-base">
                Active Learners
              </div>
            </div>
            <div className="group">
              <div className="text-4xl sm:text-5xl font-black mb-2 group-hover:scale-110 transition-transform">
                5K+
              </div>
              <div className="text-primary-foreground/80 text-sm sm:text-base">
                Expert Instructors
              </div>
            </div>
            <div className="group">
              <div className="text-4xl sm:text-5xl font-black mb-2 group-hover:scale-110 transition-transform">
                25K+
              </div>
              <div className="text-primary-foreground/80 text-sm sm:text-base">
                Video Courses
              </div>
            </div>
            <div className="group">
              <div className="text-4xl sm:text-5xl font-black mb-2 group-hover:scale-110 transition-transform">
                98%
              </div>
              <div className="text-primary-foreground/80 text-sm sm:text-base">
                Success Rate
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-accent/10 text-accent border-accent/20">
              💎 Flexible Pricing
            </Badge>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 text-balance">
              Choose Your Learning Journey
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Start free and upgrade as you grow. All plans include access to
              our core features and community.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="border-border hover:shadow-lg transition-all duration-300">
              <CardHeader className="text-center pb-8">
                <CardTitle className="text-2xl mb-2">Starter</CardTitle>
                <div className="text-4xl font-bold text-foreground mb-2">
                  Free
                </div>
                <CardDescription>
                  Perfect for exploring and getting started
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-primary mr-3" />
                    <span>Access to 100+ free courses</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-primary mr-3" />
                    <span>Community forum access</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-primary mr-3" />
                    <span>Basic progress tracking</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-primary mr-3" />
                    <span>Mobile app access</span>
                  </li>
                </ul>
                <Button
                  className="w-full mt-8 bg-transparent"
                  variant="outline"
                >
                  Get Started Free
                </Button>
              </CardContent>
            </Card>

            <Card className="border-2 border-primary hover:shadow-xl transition-all duration-300 relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-primary text-primary-foreground px-4 py-1">
                  Most Popular
                </Badge>
              </div>
              <CardHeader className="text-center pb-8">
                <CardTitle className="text-2xl mb-2">Pro</CardTitle>
                <div className="text-4xl font-bold text-foreground mb-2">
                  $29
                  <span className="text-lg text-muted-foreground">/month</span>
                </div>
                <CardDescription>
                  For serious learners and professionals
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-primary mr-3" />
                    <span>Unlimited course access</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-primary mr-3" />
                    <span>Verified certificates</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-primary mr-3" />
                    <span>1-on-1 mentor sessions</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-primary mr-3" />
                    <span>Advanced analytics</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-primary mr-3" />
                    <span>Offline downloads</span>
                  </li>
                </ul>
                <Button className="w-full mt-8 bg-primary hover:bg-primary/90">
                  Start Pro Trial
                </Button>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-all duration-300">
              <CardHeader className="text-center pb-8">
                <CardTitle className="text-2xl mb-2">Enterprise</CardTitle>
                <div className="text-4xl font-bold text-foreground mb-2">
                  Custom
                </div>
                <CardDescription>For teams and organizations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-primary mr-3" />
                    <span>Everything in Pro</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-primary mr-3" />
                    <span>Team management tools</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-primary mr-3" />
                    <span>Custom learning paths</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-primary mr-3" />
                    <span>Priority support</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-primary mr-3" />
                    <span>SSO integration</span>
                  </li>
                </ul>
                <Button
                  className="w-full mt-8 bg-transparent"
                  variant="outline"
                >
                  Contact Sales
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-24 bg-gradient-to-b from-card/30 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
              🔥 Trending Now
            </Badge>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 text-balance">
              Featured Courses
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Discover our most popular courses taught by industry experts and
              loved by students worldwide.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-border hover:shadow-xl transition-all duration-300 overflow-hidden group">
              <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center relative overflow-hidden">
                <Play className="h-16 w-16 text-primary group-hover:scale-110 transition-transform" />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-primary text-primary-foreground">
                    Bestseller
                  </Badge>
                </div>
              </div>
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="secondary">Web Development</Badge>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Star className="h-4 w-4 fill-accent text-accent mr-1" />
                    4.9 (3.2k)
                  </div>
                </div>
                <CardTitle className="text-xl group-hover:text-primary transition-colors">
                  Complete React & Next.js Mastery
                </CardTitle>
                <CardDescription className="text-base">
                  Master modern web development with React and Next.js through
                  hands-on projects and real-world examples. Build 5
                  production-ready applications.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Clock className="h-4 w-4 mr-1" />
                    42 hours
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Users className="h-4 w-4 mr-1" />
                    15.2k students
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold text-primary">$89</span>
                  <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                    Enroll Now
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-xl transition-all duration-300 overflow-hidden group">
              <div className="aspect-video bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center relative overflow-hidden">
                <Play className="h-16 w-16 text-accent group-hover:scale-110 transition-transform" />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-accent text-accent-foreground">
                    New
                  </Badge>
                </div>
              </div>
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="secondary">Data Science</Badge>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Star className="h-4 w-4 fill-accent text-accent mr-1" />
                    4.8 (1.8k)
                  </div>
                </div>
                <CardTitle className="text-xl group-hover:text-primary transition-colors">
                  Python for Data Analysis
                </CardTitle>
                <CardDescription className="text-base">
                  Learn data analysis and visualization with Python, pandas, and
                  matplotlib through practical projects and real datasets.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Clock className="h-4 w-4 mr-1" />
                    38 hours
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Users className="h-4 w-4 mr-1" />
                    8.5k students
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold text-primary">$79</span>
                  <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                    Enroll Now
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-xl transition-all duration-300 overflow-hidden group">
              <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center relative overflow-hidden">
                <Play className="h-16 w-16 text-primary group-hover:scale-110 transition-transform" />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-primary text-primary-foreground">
                    Popular
                  </Badge>
                </div>
              </div>
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="secondary">Design</Badge>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Star className="h-4 w-4 fill-accent text-accent mr-1" />
                    4.9 (2.7k)
                  </div>
                </div>
                <CardTitle className="text-xl group-hover:text-primary transition-colors">
                  UI/UX Design Fundamentals
                </CardTitle>
                <CardDescription className="text-base">
                  Master the principles of user interface and user experience
                  design with industry-standard tools and methodologies.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Clock className="h-4 w-4 mr-1" />
                    35 hours
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Users className="h-4 w-4 mr-1" />
                    12.1k students
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold text-primary">$99</span>
                  <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                    Enroll Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-16">
            <Button
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary/5 bg-transparent text-lg px-8 py-4 h-auto"
            >
              Explore All 25,000+ Courses
              <ArrowRight className="ml-2 h-6 w-6" />
            </Button>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge className="mb-4 bg-accent/10 text-accent border-accent/20">
                📱 Learn Anywhere
              </Badge>
              <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 text-balance">
                Take Learning On The Go
              </h2>
              <p className="text-xl text-muted-foreground mb-8 text-pretty">
                Download courses for offline viewing, sync progress across
                devices, and never miss a learning opportunity with our
                award-winning mobile app.
              </p>

              <div className="space-y-6 mb-8">
                <div className="flex items-start space-x-4">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Smartphone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">
                      Offline Downloads
                    </h3>
                    <p className="text-muted-foreground">
                      Download entire courses and watch without internet
                      connection
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <Globe className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">
                      Cross-Device Sync
                    </h3>
                    <p className="text-muted-foreground">
                      Seamlessly continue learning across phone, tablet, and
                      desktop
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Headphones className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">
                      Audio-Only Mode
                    </h3>
                    <p className="text-muted-foreground">
                      Listen to courses like podcasts during commutes or
                      workouts
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  Download iOS App
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary/5 bg-transparent"
                >
                  Download Android App
                </Button>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[3/4] bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl flex items-center justify-center">
                <div className="text-center">
                  <Smartphone className="h-24 w-24 text-primary mx-auto mb-4" />
                  <p className="text-muted-foreground">Mobile App Preview</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Testimonials */}
      <section className="py-24 bg-gradient-to-b from-card/30 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
              💬 Success Stories
            </Badge>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 text-balance">
              What Our Community Says
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Join thousands of satisfied learners and educators who have
              transformed their skills and careers with LearnHub.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-border hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <div className="flex items-center space-x-4">
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-primary font-bold text-lg">SJ</span>
                  </div>
                  <div>
                    <CardTitle className="text-lg">Sarah Johnson</CardTitle>
                    <CardDescription>
                      Software Engineer → Senior Developer
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  &quot;LearnHub&apos;s React course helped me land my dream job
                  at a tech startup. The interactive projects and mentor support
                  made all the difference. I got promoted within 6 months!&quot;
                </p>
                <div className="mt-4 pt-4 border-t border-border">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Heart className="h-4 w-4 mr-2 text-red-500" />
                    Completed 8 courses • 95% average score
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <div className="flex items-center space-x-4">
                  <div className="h-16 w-16 rounded-full bg-accent/10 flex items-center justify-center">
                    <span className="text-accent font-bold text-lg">MR</span>
                  </div>
                  <div>
                    <CardTitle className="text-lg">Michael Rodriguez</CardTitle>
                    <CardDescription>Teacher → Course Creator</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  &quot;Creating courses on LearnHub transformed my teaching
                  career. I now reach 10,000+ students globally and earn 3x more
                  than traditional teaching. The platform is incredible!&quot;
                </p>
                <div className="mt-4 pt-4 border-t border-border">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Trophy className="h-4 w-4 mr-2 text-yellow-500" />
                    Top instructor • 12 published courses
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <div className="flex items-center space-x-4">
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-primary font-bold text-lg">EL</span>
                  </div>
                  <div>
                    <CardTitle className="text-lg">Emily Liu</CardTitle>
                    <CardDescription>
                      Marketing Coordinator → Product Manager
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  &quot;The UX design and product management courses gave me the
                  skills to transition careers. I&apos;m now a Product Manager
                  at a Fortune 500 company with 40% salary increase!&quot;
                </p>
                <div className="mt-4 pt-4 border-t border-border">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Award className="h-4 w-4 mr-2 text-blue-500" />
                    Career changer • 15 certificates earned
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Enhanced CTA Section */}
      <section className="py-24 bg-gradient-to-r from-primary via-primary/95 to-accent text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/abstract-waves.png')] opacity-10"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <Badge className="mb-6 bg-primary-foreground/10 text-primary-foreground border-primary-foreground/20">
            🚀 Start Your Journey Today
          </Badge>
          <h2 className="text-4xl sm:text-6xl font-black mb-6 text-balance">
            Ready to Transform Your Future?
          </h2>
          <p className="text-xl sm:text-2xl text-primary-foreground/90 mb-12 max-w-3xl mx-auto text-pretty leading-relaxed">
            Join over 100,000 learners who have already started their journey to
            success. Begin with our free courses and unlock your potential
            today.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
            <Button
              size="lg"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 text-xl px-10 py-5 h-auto"
            >
              Start Learning Free
              <ArrowRight className="ml-3 h-6 w-6" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 bg-transparent text-xl px-10 py-5 h-auto"
            >
              Explore Courses
            </Button>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-8 text-primary-foreground/80">
            <div className="flex items-center">
              <CheckCircle className="h-5 w-5 mr-2" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center">
              <CheckCircle className="h-5 w-5 mr-2" />
              <span>Cancel anytime</span>
            </div>
            <div className="flex items-center">
              <CheckCircle className="h-5 w-5 mr-2" />
              <span>30-day money-back guarantee</span>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Footer */}
      <footer className="bg-card border-t border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid md:grid-cols-5 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 mb-6">
                <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center">
                  <Play className="h-6 w-6 text-primary-foreground" />
                </div>
                <span className="text-2xl font-bold text-foreground">
                  LearnHub
                </span>
              </div>
              <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
                Empowering millions of learners and educators worldwide through
                cutting-edge video-based education and AI-powered learning
                experiences.
              </p>
              <div className="flex space-x-4">
                <Button
                  size="sm"
                  variant="ghost"
                  className="p-3 hover:bg-primary/10"
                >
                  <MessageSquare className="h-5 w-5" />
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="p-3 hover:bg-primary/10"
                >
                  <Users className="h-5 w-5" />
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="p-3 hover:bg-primary/10"
                >
                  <Award className="h-5 w-5" />
                </Button>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-foreground mb-6 text-lg">
                Platform
              </h3>
              <ul className="space-y-4 text-muted-foreground">
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Browse Courses
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Create Course
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Become Instructor
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Mobile App
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Enterprise
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-foreground mb-6 text-lg">
                Support
              </h3>
              <ul className="space-y-4 text-muted-foreground">
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Help Center
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Community
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Contact Us
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    System Status
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Bug Reports
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-foreground mb-6 text-lg">
                Stay Updated
              </h3>
              <p className="text-muted-foreground mb-6">
                Get the latest courses, features, and learning tips delivered to
                your inbox.
              </p>
              <div className="space-y-4">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 bg-input border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                />
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>

          <div className="border-t border-border mt-16 pt-8 flex flex-col sm:flex-row justify-between items-center">
            <p className="text-muted-foreground">
              © 2024 LearnHub. All rights reserved.
            </p>
            <div className="flex space-x-8 text-sm text-muted-foreground mt-4 sm:mt-0">
              <a href="#" className="hover:text-foreground transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-foreground transition-colors">
                Terms of Service
              </a>
              <a href="#" className="hover:text-foreground transition-colors">
                Cookie Policy
              </a>
              <a href="#" className="hover:text-foreground transition-colors">
                Accessibility
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
