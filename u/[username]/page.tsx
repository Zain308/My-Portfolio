"use client"

import { useState } from "react"
import axios, { type AxiosError } from "axios"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { Loader2, Sparkles, Send, MessageSquare, User, Heart, Star, Zap, Terminal, Code, Rocket } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import type * as z from "zod"
import type { ApiResponse } from "@/types/ApiResponse"
import { MessageSchema } from "@/schemas/messageSchema"
import { useParams } from "next/navigation"
import Link from "next/link"
import { motion } from "framer-motion"

const specialChar = "||"

const parseStringMessages = (messageString: string): string[] => {
  return messageString.split(specialChar).filter((msg) => msg.trim().length > 0)
}

const initialMessageString =
  "What's your favorite project you've worked on?||How do you stay updated with new technologies?||What advice would you give to aspiring developers?||What's your biggest achievement in programming?||Which technology excites you the most right now?"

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

export default function SendMessage() {
  const params = useParams<{ username: string }>()
  const username = params.username
  const { toast } = useToast()

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuggestLoading, setIsSuggestLoading] = useState(false)
  const [suggestedMessages, setSuggestedMessages] = useState<string[]>(parseStringMessages(initialMessageString))

  const form = useForm<z.infer<typeof MessageSchema>>({
    resolver: zodResolver(MessageSchema),
  })

  const messageContent = form.watch("content")

  const handleMessageClick = (message: string) => {
    form.setValue("content", message)
  }

  const onSubmit = async (data: z.infer<typeof MessageSchema>) => {
    setIsSubmitting(true)
    try {
      const response = await axios.post<ApiResponse>("/api/send-message", {
        ...data,
        username,
      })

      toast({
        title: "Message Sent Successfully! 🚀",
        description: "Your anonymous message has been delivered to Zain.",
      })
      form.reset({ ...form.getValues(), content: "" })
    } catch (error) {
      const axiosError = error as AxiosError<ApiResponse>
      toast({
        title: "Failed to Send",
        description: axiosError.response?.data.message ?? "Failed to send message. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const fetchSuggestedMessages = async () => {
    setIsSuggestLoading(true)
    try {
      const response = await axios.post("/api/suggest-messages")

      if (response.data.success && response.data.message) {
        const messages = parseStringMessages(response.data.message)
        if (messages.length > 0) {
          setSuggestedMessages(messages)
          toast({
            title: response.data.fallback ? "Backup Suggestions Ready! 💡" : "New AI Suggestions Generated! ✨",
            description: response.data.fallback
              ? "AI is temporarily unavailable, but here are some great conversation starters!"
              : "Fresh AI-powered message ideas are ready for you.",
          })
        }
      }
    } catch (error) {
      const fallbackSuggestions = [
        "What's your favorite programming language and why?",
        "How do you approach learning new technologies?",
        "What's the most challenging project you've worked on?",
        "What advice would you give to someone starting in tech?",
        "Which emerging technology excites you the most?",
      ]

      setSuggestedMessages(fallbackSuggestions)

      toast({
        title: "Using Backup Suggestions 💡",
        description: "AI is temporarily unavailable, but here are some great conversation starters!",
        variant: "default",
      })
    } finally {
      setIsSuggestLoading(false)
    }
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
            <Link href="/">
              <Button
                variant="outline"
                className="border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white bg-transparent"
              >
                ← Back to Portfolio
              </Button>
            </Link>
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
            <div className="relative inline-block mb-8">
              <div className="w-32 h-32 bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-500 rounded-full flex items-center justify-center mx-auto shadow-2xl relative">
                <User className="w-16 h-16 text-white" />
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-500 rounded-full animate-pulse opacity-50" />
              </div>
              <div className="absolute -top-2 -right-2 w-10 h-10 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
                <Heart className="w-5 h-5 text-white" />
              </div>
            </div>

            <motion.h1
              className="text-5xl font-bold mb-4"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
                @{username}
              </span>
            </motion.h1>

            <motion.p
              className="text-xl text-gray-300 mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Send me an anonymous message about anything!
            </motion.p>

            <motion.div
              className="flex items-center justify-center gap-3 text-sm text-gray-400"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-yellow-500" />
                <span>100% Anonymous</span>
              </div>
              <div className="w-1 h-1 bg-gray-500 rounded-full" />
              <div className="flex items-center gap-1">
                <Zap className="w-4 h-4 text-blue-500" />
                <span>Secure & Private</span>
              </div>
              <div className="w-1 h-1 bg-gray-500 rounded-full" />
              <div className="flex items-center gap-1">
                <Rocket className="w-4 h-4 text-cyan-500" />
                <span>Instant Delivery</span>
              </div>
            </motion.div>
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
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                      <Send className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl font-bold text-white">Send Message</CardTitle>
                      <p className="text-blue-300">Your identity stays completely hidden</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-8">
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <FormField
                        control={form.control}
                        name="content"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-lg font-semibold text-gray-200 flex items-center gap-2">
                              <MessageSquare className="w-5 h-5 text-blue-400" />
                              Your Anonymous Message
                            </FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Share your thoughts, ask a question, give feedback, or just say hello... 🚀"
                                className="min-h-[140px] resize-none border-2 border-gray-600 focus:border-blue-500 rounded-xl text-lg p-4 bg-gray-700/50 focus:bg-gray-700 text-white placeholder-gray-400 transition-all duration-200"
                                {...field}
                              />
                            </FormControl>
                            <div className="flex justify-between items-center text-sm">
                              <span className="text-gray-400">{messageContent?.length || 0}/500 characters</span>
                              <div className="flex items-center gap-2">
                                <div className="flex items-center gap-1 text-green-400">
                                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                                  <span>Anonymous</span>
                                </div>
                                <div className="flex items-center gap-1 text-blue-400">
                                  <Zap className="w-4 h-4" />
                                  <span>Encrypted</span>
                                </div>
                              </div>
                            </div>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button
                        type="submit"
                        disabled={isSubmitting || !messageContent}
                        className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white py-4 rounded-xl text-lg font-semibold shadow-lg hover:shadow-blue-500/25 transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                            Sending Message...
                          </>
                        ) : (
                          <>
                            <Send className="mr-2 h-5 w-5" />
                            Send Anonymous Message 🚀
                          </>
                        )}
                      </Button>
                    </form>
                  </Form>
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
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center">
                      <Sparkles className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl font-bold text-white">Need Ideas?</CardTitle>
                      <p className="text-cyan-300">AI-powered conversation starters</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-8">
                  <Button
                    onClick={fetchSuggestedMessages}
                    disabled={isSuggestLoading}
                    className="w-full mb-6 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white py-4 rounded-xl text-lg font-semibold shadow-lg hover:shadow-cyan-500/25 transition-all duration-200 transform hover:scale-105"
                  >
                    {isSuggestLoading ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Generating Ideas...
                      </>
                    ) : (
                      <>
                        <Sparkles className="mr-2 h-5 w-5" />
                        Get New Suggestions ✨
                      </>
                    )}
                  </Button>

                  <div className="space-y-3">
                    <p className="text-gray-300 text-center mb-4 flex items-center justify-center gap-2">
                      <Code className="w-4 h-4 text-blue-400" />
                      Click any suggestion to use it:
                    </p>
                    {suggestedMessages.map((message, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                      >
                        <Button
                          variant="outline"
                          className="w-full p-4 h-auto text-left justify-start bg-gray-700/30 hover:bg-gray-600/50 border border-gray-600 hover:border-blue-400/50 rounded-xl transition-all duration-200 transform hover:scale-102 group text-white"
                          onClick={() => handleMessageClick(message)}
                        >
                          <MessageSquare className="w-5 h-5 mr-3 text-blue-400 group-hover:text-cyan-400 flex-shrink-0 transition-colors" />
                          <span className="text-gray-200 group-hover:text-white leading-relaxed transition-colors">
                            {message}
                          </span>
                        </Button>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Call to Action */}
          <motion.div
            className="mt-16 text-center"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Card className="bg-gradient-to-r from-blue-500/20 via-cyan-500/20 to-blue-500/20 border border-blue-500/30 backdrop-blur-lg shadow-2xl">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-white mb-4">Want Your Own Portfolio?</h3>
                <p className="text-xl text-gray-300 mb-6">
                  Check out my work and see how I can help bring your ideas to life!
                </p>
                <Link href="/">
                  <Button className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white px-8 py-4 rounded-xl text-lg font-semibold shadow-lg hover:shadow-blue-500/25 transition-all duration-200 transform hover:scale-105">
                    <Star className="mr-2 h-5 w-5" />
                    View My Portfolio
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </motion.div>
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
