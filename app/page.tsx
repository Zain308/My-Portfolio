"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  MessageSquare,
  Code,
  Database,
  Globe,
  Github,
  Linkedin,
  Mail,
  Download,
  ExternalLink,
  Zap,
  Brain,
  Rocket,
  Terminal,
  ChevronRight,
  Award,
  BookOpen,
  Users,
  TrendingUp,
  Star,
  Bot,
  ShoppingCart,
  Sparkles,
  Phone,
  MapPin,
} from "lucide-react"
import { motion, useMotionValue, useSpring } from "framer-motion"
import { useEffect, useState } from "react"
import Image from "next/image"

// Custom cursor component
function CustomCursor() {
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)

  const springConfig = { damping: 25, stiffness: 700 }
  const cursorXSpring = useSpring(cursorX, springConfig)
  const cursorYSpring = useSpring(cursorY, springConfig)

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 16)
      cursorY.set(e.clientY - 16)
    }

    window.addEventListener("mousemove", moveCursor)
    return () => window.removeEventListener("mousemove", moveCursor)
  }, [cursorX, cursorY])

  return (
    <motion.div
      className="fixed top-0 left-0 w-8 h-8 bg-blue-500/30 rounded-full pointer-events-none z-50 mix-blend-difference hidden lg:block"
      style={{
        translateX: cursorXSpring,
        translateY: cursorYSpring,
      }}
    />
  )
}

// Floating particles background
function FloatingParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-blue-400/20 rounded-full"
          animate={{
            x: [0, 100, 0],
            y: [0, -100, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Number.POSITIVE_INFINITY,
            delay: Math.random() * 10,
          }}
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
        />
      ))}
    </div>
  )
}

// Glitch text effect
function GlitchText({ children, className = "" }: { children: string; className?: string }) {
  const [isGlitching, setIsGlitching] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setIsGlitching(true)
      setTimeout(() => setIsGlitching(false), 200)
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <span className={`relative ${className}`}>
      {children}
      {isGlitching && (
        <>
          <span className="absolute inset-0 text-red-500 animate-pulse" style={{ clipPath: "inset(0 0 50% 0)" }}>
            {children}
          </span>
          <span className="absolute inset-0 text-blue-500 animate-pulse" style={{ clipPath: "inset(50% 0 0 0)" }}>
            {children}
          </span>
        </>
      )}
    </span>
  )
}

export default function Portfolio() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener("mousemove", updateMousePosition)
    return () => window.removeEventListener("mousemove", updateMousePosition)
  }, [])

  const skills = [
    { name: "React", level: 95, icon: Code },
    { name: "Next.js", level: 90, icon: Globe },
    { name: "Node.js", level: 85, icon: Terminal },
    { name: "MongoDB", level: 80, icon: Database },
    { name: "Python", level: 75, icon: Brain },
    { name: "Firebase", level: 85, icon: Zap },
    { name: "AI/ML", level: 70, icon: Bot },
    { name: "Data Science", level: 60, icon: TrendingUp },
  ]

  const projects = [
    {
      title: "AI ChatBot",
      description: "Advanced AI-powered chatbot with natural language processing and real-time responses",
      tech: ["Next.js", "AI SDK", "OpenAI", "Tailwind CSS"],
      status: "Live",
      link: "https://next-ai-chatbot-amber.vercel.app/",
      icon: Bot,
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Elisha Fashion Store",
      description: "Full-stack e-commerce platform with payment integration and admin dashboard",
      tech: ["React", "Node.js", "MongoDB", "Stripe"],
      status: "Live",
      link: "https://elisha-fashion.vercel.app/",
      icon: ShoppingCart,
      color: "from-green-500 to-blue-500",
    },
    {
      title: "Real-time Chat Application",
      description: "Secure messaging platform with encrypted data transactions and Firebase integration",
      tech: ["React", "Firebase", "Socket.io", "Tailwind"],
      status: "Completed",
      link: "#",
      icon: MessageSquare,
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Data Analytics Dashboard",
      description: "Interactive dashboard for data visualization and analytics with Python backend",
      tech: ["Python", "Pandas", "NumPy", "React"],
      status: "In Progress",
      link: "#",
      icon: TrendingUp,
      color: "from-orange-500 to-red-500",
    },
  ]

  const certifications = [
    {
      title: "Frontend Developer",
      provider: "Simplilearn",
      status: "Completed",
      icon: Award,
      date: "2024",
    },
    {
      title: "Python Programming",
      provider: "LinkedIn Learning",
      status: "Completed",
      icon: BookOpen,
      date: "2024",
    },
    {
      title: "Full Stack Developer",
      provider: "Udemy",
      status: "In Progress",
      icon: Code,
      date: "2024",
    },
    {
      title: "IBM Data Science Professional",
      provider: "Coursera",
      status: "50% Complete",
      icon: Brain,
      date: "2024",
    },
  ]

  const socialLinks = [
    {
      name: "GitHub",
      url: "https://github.com/Zain308",
      icon: Github,
      color: "hover:text-gray-400",
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/muhammad-zain-ul-abideen-3b6798266",
      icon: Linkedin,
      color: "hover:text-blue-400",
    },
    {
      name: "Fiverr",
      url: "https://www.fiverr.com/s/Eg67roD",
      icon: Star,
      color: "hover:text-green-400",
    },
    {
      name: "Email",
      url: "mailto:mr.zain903@gmail.com",
      icon: Mail,
      color: "hover:text-red-400",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-900 text-white overflow-hidden">
      <CustomCursor />
      <FloatingParticles />

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-40 bg-gray-900/80 backdrop-blur-md border-b border-blue-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <motion.div className="flex items-center space-x-2" whileHover={{ scale: 1.05 }}>
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                <Terminal className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                <GlitchText>Zain.dev</GlitchText>
              </span>
            </motion.div>
            <div className="hidden md:flex items-center space-x-6">
              <Link href="#about" className="text-gray-300 hover:text-blue-400 transition-colors">
                About
              </Link>
              <Link href="#projects" className="text-gray-300 hover:text-blue-400 transition-colors">
                Projects
              </Link>
              <Link href="#contact" className="text-gray-300 hover:text-blue-400 transition-colors">
                Contact
              </Link>
              <Link href="/dashboard">
                <Button
                  variant="outline"
                  className="border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white bg-transparent"
                >
                  Dashboard
                </Button>
              </Link>
            </div>
            <div className="md:hidden">
              <Button
                variant="outline"
                size="sm"
                className="border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white bg-transparent"
              >
                Menu
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-16">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-gray-900 to-purple-900/20" />

        {/* Animated grid background */}
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `
              linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
            `,
              backgroundSize: "50px 50px",
              animation: "grid-move 20s linear infinite",
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left side - Text content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="flex items-center space-x-2 text-blue-400"
                >
                  <Zap className="w-5 h-5" />
                  <span className="text-sm font-medium tracking-wider uppercase">Full-Stack Developer</span>
                </motion.div>

                <h1 className="text-4xl lg:text-7xl font-bold leading-tight">
                  <GlitchText className="bg-gradient-to-r from-white via-blue-200 to-cyan-400 bg-clip-text text-transparent">
                    M. Zain ul Abideen
                  </GlitchText>
                </h1>

                <p className="text-lg lg:text-xl text-gray-300 leading-relaxed max-w-2xl">
                  Crafting innovative digital experiences with the{" "}
                  <span className="text-blue-400 font-semibold">MERN stack</span>,{" "}
                  <span className="text-cyan-400 font-semibold">AI integration</span>, and{" "}
                  <span className="text-purple-400 font-semibold">Data Science</span>. Transforming ideas into scalable,
                  user-centric applications.
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link href="/sign-up">
                    <Button className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white px-8 py-3 text-lg font-semibold rounded-lg shadow-lg hover:shadow-blue-500/25">
                      <MessageSquare className="mr-2 h-5 w-5" />
                      Send Message
                    </Button>
                  </Link>
                </motion.div>

                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    variant="outline"
                    className="border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white px-8 py-3 text-lg font-semibold rounded-lg bg-transparent"
                    onClick={() => {
                      const link = document.createElement("a")
                      link.href = "/resume.pdf"
                      link.download = "Zain_Resume.pdf"
                      link.click()
                    }}
                  >
                    <Download className="mr-2 h-5 w-5" />
                    Download CV
                  </Button>
                </motion.div>
              </div>

              <div className="flex items-center space-x-6">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.3 }}
                    className={`text-gray-400 ${social.color} transition-colors`}
                  >
                    <social.icon className="w-6 h-6" />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Right side - Profile image and stats */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative">
                {/* Animated border */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-500 rounded-2xl animate-pulse" />
                <div className="absolute inset-1 bg-gray-900 rounded-2xl" />

                {/* Profile image */}
                <div className="relative p-8">
                  <Image
                    src="/profile.jpg"
                    alt="M. Zain ul Abideen"
                    width={400}
                    height={400}
                    className="rounded-xl shadow-2xl"
                  />

                  {/* Floating stats */}
                  <motion.div
                    className="absolute -top-4 -right-4 bg-blue-500/90 backdrop-blur-sm rounded-lg p-4 shadow-lg"
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                  >
                    <div className="text-center">
                      <div className="text-2xl font-bold">2+</div>
                      <div className="text-xs">Years Experience</div>
                    </div>
                  </motion.div>

                  <motion.div
                    className="absolute -bottom-4 -left-4 bg-cyan-500/90 backdrop-blur-sm rounded-lg p-4 shadow-lg"
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, delay: 1 }}
                  >
                    <div className="text-center">
                      <div className="text-2xl font-bold">15+</div>
                      <div className="text-xs">Projects</div>
                    </div>
                  </motion.div>

                  <motion.div
                    className="absolute top-1/2 -left-6 bg-purple-500/90 backdrop-blur-sm rounded-lg p-3 shadow-lg"
                    animate={{ x: [0, -5, 0] }}
                    transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, delay: 0.5 }}
                  >
                    <div className="text-center">
                      <Bot className="w-6 h-6 mx-auto mb-1" />
                      <div className="text-xs">AI Expert</div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">
              <GlitchText className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                About Me
              </GlitchText>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Computer Science undergraduate at NUML, Islamabad, passionate about creating innovative solutions that
              bridge the gap between technology and user experience. Specialized in AI integration and real-time
              applications.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Skills */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="bg-gray-800/50 border-blue-500/20 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-2xl text-blue-400 flex items-center gap-2">
                    <Rocket className="w-6 h-6" />
                    Technical Skills
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {skills.map((skill, index) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="space-y-2"
                    >
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <skill.icon className="w-4 h-4 text-blue-400" />
                          <span className="font-medium">{skill.name}</span>
                        </div>
                        <span className="text-sm text-gray-400">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <motion.div
                          className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          transition={{ duration: 1, delay: index * 0.1 }}
                          viewport={{ once: true }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>

            {/* Experience & Education */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <Card className="bg-gray-800/50 border-blue-500/20 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-2xl text-blue-400 flex items-center gap-2">
                    <Users className="w-6 h-6" />
                    Experience
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="border-l-2 border-blue-500 pl-4 space-y-4">
                    <div>
                      <h4 className="font-semibold text-lg">Full-Stack Developer Intern</h4>
                      <p className="text-blue-400">Developers Hub Corporation</p>
                      <p className="text-sm text-gray-400">March 2025 - May 2025</p>
                      <p className="text-gray-300 mt-2">
                        Developed dynamic e-commerce features using React and Node.js, improving performance by 30%.
                        Integrated AI chatbots and real-time messaging systems.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">Full-Stack Developer Intern</h4>
                      <p className="text-blue-400">Carura</p>
                      <p className="text-sm text-gray-400">April 2025 - May 2025</p>
                      <p className="text-gray-300 mt-2">
                        Built responsive interfaces with 100% cross-browser compatibility and 95% success rate in secure
                        transactions. Implemented Firebase real-time database solutions.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-800/50 border-blue-500/20 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-2xl text-blue-400 flex items-center gap-2">
                    <BookOpen className="w-6 h-6" />
                    Education
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-lg">Bachelor of Science in Computer Science</h4>
                      <p className="text-blue-400">National University of Modern Languages (NUML)</p>
                      <p className="text-sm text-gray-400">February 2023 - Present (6th Semester)</p>
                      <p className="text-gray-300 mt-2">
                        Specializing in AI/ML, Data Science, and Full-Stack Development. Maintaining strong academic
                        record.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">FSC (Pre-Engineering)</h4>
                      <p className="text-blue-400">KRL Model College for Boys</p>
                      <p className="text-sm text-gray-400">May 2014 - May 2016</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-20 bg-gray-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">
              <GlitchText className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Certifications & Learning
              </GlitchText>
            </h2>
            <p className="text-xl text-gray-300">Continuous learning and professional development</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <Card className="bg-gray-800/50 border-blue-500/20 backdrop-blur-sm h-full hover:border-blue-400/50 transition-colors">
                  <CardHeader className="text-center">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <cert.icon className="w-6 h-6 text-white" />
                    </div>
                    <CardTitle className="text-lg">{cert.title}</CardTitle>
                    <CardDescription className="text-blue-400">{cert.provider}</CardDescription>
                  </CardHeader>
                  <CardContent className="text-center space-y-2">
                    <Badge
                      variant={cert.status === "Completed" ? "default" : "secondary"}
                      className={cert.status === "Completed" ? "bg-green-500" : "bg-yellow-500"}
                    >
                      {cert.status}
                    </Badge>
                    <p className="text-sm text-gray-400">{cert.date}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">
              <GlitchText className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Featured Projects
              </GlitchText>
            </h2>
            <p className="text-xl text-gray-300">Showcasing my latest work and innovations</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
              >
                <Card className="bg-gray-800/50 border-blue-500/20 backdrop-blur-sm h-full hover:border-blue-400/50 transition-colors group">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-12 h-12 bg-gradient-to-r ${project.color} rounded-lg flex items-center justify-center`}
                        >
                          <project.icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <CardTitle className="text-xl group-hover:text-blue-400 transition-colors">
                            {project.title}
                          </CardTitle>
                          <Badge
                            variant={project.status === "Live" ? "default" : "secondary"}
                            className={project.status === "Live" ? "bg-green-500 mt-1" : "bg-yellow-500 mt-1"}
                          >
                            {project.status}
                          </Badge>
                        </div>
                      </div>
                      {project.link !== "#" && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-400 group-hover:text-blue-400 transition-colors"
                        >
                          <ExternalLink className="w-5 h-5" />
                        </a>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-300">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <Badge key={tech} variant="outline" className="border-blue-500/50 text-blue-400">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex justify-between items-center">
                      {project.link !== "#" ? (
                        <a href={project.link} target="_blank" rel="noopener noreferrer" className="inline-flex">
                          <Button variant="ghost" size="sm" className="text-blue-400 hover:text-blue-300">
                            View Live <ExternalLink className="w-4 h-4 ml-1" />
                          </Button>
                        </a>
                      ) : (
                        <Button variant="ghost" size="sm" className="text-gray-500 cursor-not-allowed">
                          Coming Soon <ChevronRight className="w-4 h-4 ml-1" />
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-800/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">
              <GlitchText className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Let's Connect
              </GlitchText>
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Have a project in mind or want to collaborate? I'd love to hear from you! Sign up to send me a message.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link href="/sign-up">
                  <Button className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white px-8 py-4 text-lg font-semibold rounded-lg shadow-lg hover:shadow-blue-500/25">
                    <MessageSquare className="mr-2 h-5 w-5" />
                    Send Message (Sign Up Required)
                  </Button>
                </Link>
              </motion.div>

              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="outline"
                  className="border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white px-8 py-4 text-lg font-semibold rounded-lg bg-transparent"
                  onClick={() => window.open("mailto:mr.zain903@gmail.com")}
                >
                  <Mail className="mr-2 h-5 w-5" />
                  Email Me Directly
                </Button>
              </motion.div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-gray-800/50 border-blue-500/20 backdrop-blur-sm">
                <CardContent className="p-6 text-center">
                  <Mail className="w-8 h-8 text-blue-400 mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Email</h3>
                  <p className="text-gray-300 text-sm">mr.zain903@gmail.com</p>
                </CardContent>
              </Card>

              <Card className="bg-gray-800/50 border-blue-500/20 backdrop-blur-sm">
                <CardContent className="p-6 text-center">
                  <Phone className="w-8 h-8 text-blue-400 mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Phone</h3>
                  <p className="text-gray-300 text-sm">+923344770224</p>
                </CardContent>
              </Card>

              <Card className="bg-gray-800/50 border-blue-500/20 backdrop-blur-sm">
                <CardContent className="p-6 text-center">
                  <MapPin className="w-8 h-8 text-blue-400 mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Location</h3>
                  <p className="text-gray-300 text-sm">Islamabad, Pakistan</p>
                </CardContent>
              </Card>

              <Card className="bg-gray-800/50 border-blue-500/20 backdrop-blur-sm">
                <CardContent className="p-6 text-center">
                  <Sparkles className="w-8 h-8 text-blue-400 mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Availability</h3>
                  <p className="text-gray-300 text-sm">Open for Projects</p>
                </CardContent>
              </Card>
            </div>

            <div className="mt-12 flex justify-center space-x-6">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  transition={{ duration: 0.3 }}
                  className={`text-gray-400 ${social.color} transition-colors`}
                >
                  <social.icon className="w-8 h-8" />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-blue-500/20 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Terminal className="h-6 w-6 text-blue-400" />
              <span className="text-lg font-semibold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Zain.dev
              </span>
            </div>
            <div className="text-gray-400 text-sm">
              © 2024 M. Zain ul Abideen. Crafted with passion, code, and AI. ✨
            </div>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes grid-move {
          0% { transform: translate(0, 0); }
          100% { transform: translate(50px, 50px); }
        }
      `}</style>
    </div>
  )
}
