"use client"

import { useState, useEffect } from "react"
import {
  collection,
  query,
  where,
  orderBy,
  onSnapshot,
  addDoc,
  deleteDoc,
  doc,
  serverTimestamp,
  type Timestamp,
} from "firebase/firestore"
import { db } from "@/lib/firebase"
import { useAuth } from "./useAuth"

export interface Message {
  id: string
  content: string
  senderEmail: string
  senderName: string
  recipientId: string
  createdAt: Timestamp
  isRead: boolean
}

export function useMessages() {
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()

  useEffect(() => {
    if (!user) {
      setMessages([])
      setLoading(false)
      return
    }

    const messagesRef = collection(db, "messages")
    const q = query(messagesRef, where("recipientId", "==", user.uid), orderBy("createdAt", "desc"))

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const messagesData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Message[]

      setMessages(messagesData)
      setLoading(false)
    })

    return unsubscribe
  }, [user])

  const sendMessage = async (recipientId: string, content: string, senderEmail: string, senderName: string) => {
    try {
      await addDoc(collection(db, "messages"), {
        content,
        senderEmail,
        senderName,
        recipientId,
        createdAt: serverTimestamp(),
        isRead: false,
      })
      return { success: true }
    } catch (error) {
      console.error("Error sending message:", error)
      return { success: false, error: "Failed to send message" }
    }
  }

  const deleteMessage = async (messageId: string) => {
    try {
      await deleteDoc(doc(db, "messages", messageId))
      return { success: true }
    } catch (error) {
      console.error("Error deleting message:", error)
      return { success: false, error: "Failed to delete message" }
    }
  }

  return {
    messages,
    loading,
    sendMessage,
    deleteMessage,
  }
}
