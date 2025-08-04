"use client"

import { useAuth } from "@/hooks/useAuth"
import { useMessages } from "@/hooks/useMessages"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import {
  MessageSquare,
  Terminal,
  Users,
  TrendingUp,
  Activity,
  Trash2,
  Clock,
  Mail,
  User,
  RefreshCcw,
} from "lucide-react"
import { motion } from "framer-motion"
import { format } from "date-fns"
import { useState } from "react"

// Floating particles background
function FloatingParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(10)].map((_, i) => (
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

export default function DashboardPage() {
  const { user, loading: authLoading, signOut } = useAuth()
  const { messages, loading: messagesLoading, deleteMessage } = useMessages()
  const router = useRouter()
  const { toast } = useToast()
  const [deletingId, setDeletingId] = useState<string | null>(null)

  // Check if user is Zain (admin)
  const isAdmin = user?.email === "mr.zain903@gmail.com" // Replace with your actual email

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
            <Terminal className="w-8 h-8 text-white" />
          </div>
          <p className="text-gray-300">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  if (!user || !isAdmin) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center p-4 relative overflow-hidden">
        <FloatingParticles />

        <motion.div
          className="text-center bg-gray-800/50 backdrop-blur-lg border border-red-500/20 rounded-2xl shadow-2xl p-8 max-w-md w-full relative z-10"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Terminal className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Access Denied</h2>
          <p className="text-gray-300 mb-6">This dashboard is restricted to authorized users only.</p>
          <div className="space-y-3">
            <Button
              onClick={() => router.push("/")}
              className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white py-3 rounded-lg font-semibold"
            >
              Back to Portfolio
            </Button>
            {user && (
              <Button
                onClick={signOut}
                variant="outline"
                className="w-full border-red-500/50 text-red-400 hover:bg-red-500 hover:text-white bg-transparent"
              >
                Sign Out
              </Button>
            )}
          </div>
        </motion.div>
      </div>
    )
  }

  const handleDeleteMessage = async (messageId: string) => {
    setDeletingId(messageId)
    try {
      const result = await deleteMessage(messageId)
      if (result.success) {
        toast({
          title: "Message Deleted 🗑️",
          description: "The message has been permanently removed.",
        })
      } else {
        throw new Error(result.error)
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to delete message",
        variant: "destructive",
      })
    } finally {
      setDeletingId(null)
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

      {/* Header */}
      <header className="relative z-40 bg-gray-900/80 backdrop-blur-md border-b border-blue-500/20 sticky top-0 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <motion.div
              className="flex items-center space-x-4"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                <Terminal className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Zain's Dashboard
                </h1>
                <div className="hidden sm:block">
                  <span className="text-sm text-gray-400">Message Control Center</span>
                </div>
              </div>
            </motion.div>
            <div className="flex items-center space-x-4">
              <div className="hidden sm:flex items-center space-x-2 bg-gray-800/50 rounded-full px-3 py-1 border border-blue-500/20">
                <Users className="w-4 h-4 text-blue-400" />
                <span className="text-sm text-gray-200 font-medium">{user.displayName || "Admin"}</span>
              </div>
              <Button
                onClick={() => router.push("/")}
                variant="outline"
                size="sm"
                className="border-blue-500/50 text-blue-400 hover:bg-blue-500 hover:text-white"
              >
                ← Portfolio
              </Button>
              <Button
                onClick={signOut}
                variant="outline"
                size="sm"
                className="border-red-500/50 text-red-400 hover:bg-red-500 hover:text-white bg-transparent"
              >
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <motion.div
          className="mb-8 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-bold bg-gradient-to-r from-white via-blue-200 to-cyan-400 bg-clip-text text-transparent mb-3">
            Welcome back, Zain! 🚀
          </h2>
          <p className="text-gray-300 text-lg">Monitor your messages and manage your digital presence</p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-lg border border-blue-500/20 p-6 hover:border-blue-400/40 transition-all duration-300 hover:shadow-blue-500/10"
          >
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                  <MessageSquare className="h-6 w-6 text-white" />
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-400">Total Messages</p>
                <p className="text-3xl font-bold text-white">{messages.length}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-lg border border-blue-500/20 p-6 hover:border-blue-400/40 transition-all duration-300 hover:shadow-blue-500/10"
          >
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                  <Activity className="h-6 w-6 text-white" />
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-400">Status</p>
                <p className="text-3xl font-bold text-green-400">Active</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-lg border border-blue-500/20 p-6 hover:border-blue-400/40 transition-all duration-300 hover:shadow-blue-500/10"
          >
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-cyan-600 rounded-xl flex items-center justify-center">
                  <Users className="h-6 w-6 text-white" />
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-400">Unique Senders</p>
                <p className="text-3xl font-bold text-white">{new Set(messages.map((m) => m.senderEmail)).size}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-lg border border-blue-500/20 p-6 hover:border-blue-400/40 transition-all duration-300 hover:shadow-blue-500/10"
          >
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-white" />
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-400">This Week</p>
                <p className="text-3xl font-bold text-white">
                  {
                    messages.filter((m) => {
                      const messageDate = m.createdAt.toDate()
                      const weekAgo = new Date()
                      weekAgo.setDate(weekAgo.getDate() - 7)
                      return messageDate > weekAgo
                    }).length
                  }
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Messages Section */}
        <motion.div
          className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-lg border border-blue-500/20 overflow-hidden hover:border-blue-400/40 transition-all duration-300"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="px-8 py-6 border-b border-gray-700/50 bg-gradient-to-r from-gray-800/50 to-gray-700/50">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Your Messages</h3>
                  <p className="text-sm text-gray-400">{messages.length} total messages</p>
                </div>
              </div>
              <Button
                onClick={() => window.location.reload()}
                disabled={messagesLoading}
                variant="outline"
                className="flex items-center gap-2 border-2 border-blue-500/50 text-blue-400 hover:border-blue-400 hover:bg-blue-500/10"
              >
                <RefreshCcw className={`h-4 w-4 ${messagesLoading ? "animate-spin" : ""}`} />
                Refresh
              </Button>
            </div>
          </div>

          <div className="p-8">
            {messagesLoading ? (
              <div className="text-center py-16">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                  <MessageSquare className="h-8 w-8 text-white" />
                </div>
                <p className="text-gray-400">Loading messages...</p>
              </div>
            ) : messages.length > 0 ? (
              <div className="space-y-4">
                {messages.map((message, index) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <Card className="bg-gray-700/30 border border-gray-600/50 hover:border-blue-400/50 transition-colors">
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                              <User className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <p className="font-semibold text-white">{message.senderName}</p>
                              <div className="flex items-center space-x-2 text-sm text-gray-400">
                                <Mail className="w-3 h-3" />
                                <span>{message.senderEmail}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="flex items-center space-x-1 text-sm text-gray-400">
                              <Clock className="w-3 h-3" />
                              <span>{format(message.createdAt.toDate(), "MMM d, yyyy h:mm a")}</span>
                            </div>
                            <Button
                              onClick={() => handleDeleteMessage(message.id)}
                              disabled={deletingId === message.id}
                              variant="ghost"
                              size="sm"
                              className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                            >
                              {deletingId === message.id ? (
                                <RefreshCcw className="h-4 w-4 animate-spin" />
                              ) : (
                                <Trash2 className="h-4 w-4" />
                              )}
                            </Button>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <p className="text-gray-200 leading-relaxed">{message.content}</p>
                        {!message.isRead && <Badge className="mt-3 bg-blue-500">New</Badge>}
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="w-24 h-24 bg-gradient-to-r from-gray-700 to-gray-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <MessageSquare className="h-12 w-12 text-gray-400" />
                </div>
                <h4 className="text-2xl font-bold text-white mb-3">No messages yet</h4>
                <p className="text-gray-400 mb-8 max-w-md mx-auto">
                  Share your portfolio link to start receiving messages from visitors!
                </p>
                <Button
                  onClick={() => router.push("/")}
                  size="lg"
                  className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 px-8 py-3 text-lg font-semibold"
                >
                  <MessageSquare className="w-5 h-5 mr-2" />
                  View Portfolio
                </Button>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        @keyframes grid-move {
          0% { transform: translate(0, 0); }
          100% { transform: translate(50px, 50px); }
        }
      `}</style>
    </div>
  )
}
