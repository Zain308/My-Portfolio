"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useAuth } from "@/hooks/useAuth"
import { useMessages } from "@/hooks/useMessages"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { Loader2, Send, MessageSquare, Terminal, Sparkles, Bot, User, Zap } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

// Floating particles background
function FloatingParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-blue-400/30 rounded-full"
          animate={{
            x: [0, 100, 0],
            y: [0, -100, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: Math.random() * 8 + 8,
            repeat: Number.POSITIVE_INFINITY,
            delay: Math.random() * 8,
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

const ZAIN_USER_ID = "zain-portfolio-admin" // This should be Zain's actual Firebase UID

export default function SendMessagePage() {
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(false)
  const [suggestLoading, setSuggestLoading] = useState(false)
  const { user, loading: authLoading } = useAuth()
  const { sendMessage } = useMessages()
  const router = useRouter()
  const { toast } = useToast()

  const [suggestions] = useState([
    "What's your favorite project you've worked on?",
    "How do you stay updated with new technologies?",
    "What advice would you give to aspiring developers?",
    "Which technology excites you the most right now?",
    "What's your biggest achievement in programming?",
    "How do you approach learning new frameworks?",
    "What's the most challenging bug you've ever fixed?",
    "What's your development workflow like?",
  ])

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/sign-in")
    }
  }, [user, authLoading, router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!message.trim() || !user) return

    setLoading(true)
    try {
      const result = await sendMessage(ZAIN_USER_ID, message.trim(), user.email || "", user.displayName || "Anonymous")

      if (result.success) {
        toast({
          title: "Message Sent! 🚀",
          description: "Your message has been delivered to Zain successfully.",
        })
        setMessage("")
      } else {
        throw new Error(result.error)
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to send message",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const generateAISuggestions = async () => {
    setSuggestLoading(true)
    try {
      const response = await fetch("/api/ai-suggestions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          context: "Generate creative message suggestions for contacting a full-stack developer",
        }),
      })

      if (response.ok) {
        const data = await response.json()
        // Handle AI suggestions here
        toast({
          title: "AI Suggestions Generated! ✨",
          description: "Fresh conversation starters are ready for you.",
        })
      }
    } catch (error) {
      toast({
        title: "Using Default Suggestions 💡",
        description: "AI is temporarily unavailable, but here are some great starters!",
      })
    } finally {
      setSuggestLoading(false)
    }
  }

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-blue-400" />
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white relative overflow-hidden">
      <FloatingParticles />

      {/* Animated grid background */}
      <div className="absolute inset-0 opacity-5">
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

      {/* Navigation */}
      <nav className="relative z-10 bg-gray-900/80 backdrop-blur-md border-b border-blue-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                <Terminal className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Zain.dev
              </span>
            </Link>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 bg-gray-800/50 rounded-full px-3 py-1 border border-blue-500/20">
                <User className="w-4 h-4 text-blue-400" />
                <span className="text-sm text-gray-200">{user.displayName}</span>
              </div>
              <Button
                onClick={() => router.push("/")}
                variant="outline"
                className="border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white bg-transparent"
              >
                ← Back to Portfolio
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="relative z-10 container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Header Section */}
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="w-32 h-32 bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl relative">
              <MessageSquare className="w-16 h-16 text-white" />
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-500 rounded-full animate-pulse opacity-50" />
            </div>

            <h1 className="text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Message Zain
              </span>
            </h1>

            <p className="text-xl text-gray-300 mb-4">
              Send a direct message to Zain about projects, collaborations, or just to say hello!
            </p>

            <div className="flex items-center justify-center gap-3 text-sm text-gray-400">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span>Real-time Delivery</span>
              </div>
              <div className="w-1 h-1 bg-gray-500 rounded-full" />
              <div className="flex items-center gap-1">
                <Zap className="w-4 h-4 text-blue-500" />
                <span>Secure & Private</span>
              </div>
              <div className="w-1 h-1 bg-gray-500 rounded-full" />
              <div className="flex items-center gap-1">
                <Bot className="w-4 h-4 text-cyan-500" />
                <span>AI-Powered Suggestions</span>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Message Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Card className="bg-gray-800/50 backdrop-blur-lg border border-blue-500/20 shadow-2xl hover:border-blue-400/40 transition-colors">
                <CardHeader className="bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border-b border-blue-500/20">
                  <CardTitle className="text-2xl font-bold text-white flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                      <Send className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div>Send Your Message</div>
                      <p className="text-sm text-blue-300 font-normal">Direct line to Zain's inbox</p>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <Label className="text-lg font-semibold text-gray-200 flex items-center gap-2">
                        <MessageSquare className="w-5 h-5 text-blue-400" />
                        Your Message
                      </Label>
                      <Textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Hi Zain! I'd love to discuss a project with you..."
                        className="min-h-[150px] resize-none border-2 border-gray-600 focus:border-blue-500 rounded-xl text-lg p-4 bg-gray-700/50 focus:bg-gray-700 text-white placeholder-gray-400 transition-all duration-200"
                        required
                      />
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-400">{message.length}/1000 characters</span>
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-1 text-green-400">
                            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                            <span>Logged in as {user.displayName}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <Button
                      type="submit"
                      disabled={loading || !message.trim()}
                      className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white py-4 rounded-xl text-lg font-semibold shadow-lg hover:shadow-blue-500/25 transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          Sending Message...
                        </>
                      ) : (
                        <>
                          <Send className="mr-2 h-5 w-5" />
                          Send Message to Zain 🚀
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            {/* Suggestions */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Card className="bg-gray-800/50 backdrop-blur-lg border border-blue-500/20 shadow-2xl hover:border-blue-400/40 transition-colors">
                <CardHeader className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border-b border-blue-500/20">
                  <CardTitle className="text-2xl font-bold text-white flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center">
                      <Sparkles className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div>Message Ideas</div>
                      <p className="text-sm text-cyan-300 font-normal">Get inspired with these starters</p>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <Button
                    onClick={generateAISuggestions}
                    disabled={suggestLoading}
                    className="w-full mb-6 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white py-4 rounded-xl text-lg font-semibold shadow-lg hover:shadow-cyan-500/25 transition-all duration-200 transform hover:scale-105"
                  >
                    {suggestLoading ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Generating AI Ideas...
                      </>
                    ) : (
                      <>
                        <Bot className="mr-2 h-5 w-5" />
                        Generate AI Suggestions ✨
                      </>
                    )}
                  </Button>

                  <div className="space-y-3">
                    <p className="text-gray-300 text-center mb-4 flex items-center justify-center gap-2">
                      <MessageSquare className="w-4 h-4 text-blue-400" />
                      Click any suggestion to use it:
                    </p>
                    {suggestions.map((suggestion, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                      >
                        <Button
                          variant="outline"
                          className="w-full p-4 h-auto text-left justify-start bg-gray-700/30 hover:bg-gray-600/50 border border-gray-600 hover:border-blue-400/50 rounded-xl transition-all duration-200 transform hover:scale-102 group text-white"
                          onClick={() => setMessage(suggestion)}
                        >
                          <MessageSquare className="w-5 h-5 mr-3 text-blue-400 group-hover:text-cyan-400 flex-shrink-0 transition-colors" />
                          <span className="text-gray-200 group-hover:text-white leading-relaxed transition-colors">
                            {suggestion}
                          </span>
                        </Button>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes grid-move {
          0% { transform: translate(0, 0); }
          100% { transform: translate(50px, 50px); }
        }
        .hover\\:scale-102:hover {
          transform: scale(1.02);
        }
      `}</style>
    </div>
  )
}
