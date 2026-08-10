"use client";

import { useState } from "react";
import { MessageCircle, X, Send, Linkedin } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { DATA } from "@/data/resume";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: [{ role: "user", content: userMessage }],
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      const data = await response.json();
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.message },
      ]);
    } catch (error) {
      console.error("Error:", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Sorry, something went wrong. Please try again.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleContactClick = () => {
    const linkedinUrl = DATA.contact.social.LinkedIn?.url || "https://linkedin.com";
    window.open(linkedinUrl, "_blank");
  };

  return (
    <>
      {/* Chat Button - Glassmorphic Design */}
      <motion.button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 z-50 rounded-full p-3 sm:p-4 shadow-lg hover:scale-110 transition-transform"
        style={{
          background: "rgba(255, 255, 255, 0.1)",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          border: "1px solid rgba(255, 255, 255, 0.2)",
          boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 text-foreground" />
      </motion.button>

      {/* Chat Window - Mobile Responsive with Apple Intelligence Border */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-20 right-4 left-4 h-[70vh] max-h-[500px] sm:bottom-20 sm:right-4 sm:left-auto sm:top-auto z-[100] sm:w-96 sm:h-[500px] flex flex-col group"
          >
            {/* Animated Rainbow Border - Apple Intelligence Style */}
            <div className="absolute inset-0 rounded-2xl overflow-hidden">
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: "linear-gradient(90deg, #ff0080, #ff8c00, #40e0d0, #4169e1, #9370db, #ff0080)",
                  backgroundSize: "400% 100%",
                  animation: "rainbowFlow 3s linear infinite",
                  padding: "2px",
                  borderRadius: "16px",
                }}
              >
                <div 
                  className="w-full h-full rounded-2xl"
                  style={{
                    background: "rgba(0, 0, 0, 0.9)",
                  }}
                />
              </div>
            </div>

            {/* Main Chat Container */}
            <div
              className="relative w-full h-full flex flex-col"
              style={{
                background: "rgba(255, 255, 255, 0.05)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                border: "1px solid rgba(255, 255, 255, 0.18)",
                borderRadius: "16px",
                boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
              }}
            >
              {/* Header - Glass Effect */}
              <div 
                className="flex items-center justify-between p-3 sm:p-4"
                style={{
                  borderBottom: "1px solid rgba(255, 255, 255, 0.18)",
                }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <h3 className="font-semibold text-foreground text-sm sm:text-base">AI Assistant</h3>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="hover:bg-white/10 rounded-full p-1 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Messages - Scrollable Glass Container */}
              <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3 sm:space-y-4">
                {messages.length === 0 && (
                  <div className="text-center text-muted-foreground text-xs sm:text-sm mt-8 px-4">
                    👋 Hi! Ask me anything about Abhinav&apos;s background,
                    skills, or projects.
                  </div>
                )}
                {messages.map((message, index) => (
                  <div key={index}>
                    <div
                      className={`flex ${
                        message.role === "user" ? "justify-end" : "justify-start"
                      }`}
                    >
                      <div
                        className={`max-w-[85%] sm:max-w-[80%] rounded-lg p-2.5 sm:p-3 ${
                          message.role === "user"
                            ? "bg-primary text-primary-foreground"
                            : ""
                        }`}
                        style={
                          message.role === "assistant"
                            ? {
                                background: "rgba(255, 255, 255, 0.1)",
                                backdropFilter: "blur(10px)",
                                WebkitBackdropFilter: "blur(10px)",
                                border: "1px solid rgba(255, 255, 255, 0.2)",
                              }
                            : {}
                        }
                      >
                        <p className="text-xs sm:text-sm whitespace-pre-wrap">
                          {message.content}
                        </p>
                      </div>
                    </div>
                    
                    {/* Contact Button after AI responses */}
                    {message.role === "assistant" && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex justify-start mt-2"
                      >
                        <button
                          onClick={handleContactClick}
                          className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-all hover:scale-105"
                          style={{
                            background: "linear-gradient(135deg, rgba(0, 119, 181, 0.8), rgba(0, 102, 204, 0.8))",
                            backdropFilter: "blur(10px)",
                            WebkitBackdropFilter: "blur(10px)",
                            border: "1px solid rgba(255, 255, 255, 0.3)",
                            color: "white",
                            boxShadow: "0 4px 15px 0 rgba(0, 119, 181, 0.4)",
                          }}
                        >
                          <Linkedin className="w-3 h-3 sm:w-4 sm:h-4" />
                          <span>Contact Me on LinkedIn</span>
                        </button>
                      </motion.div>
                    )}
                  </div>
                ))}
                {isLoading && (
                  <div className="flex justify-start">
                    <div 
                      className="rounded-lg p-2.5 sm:p-3"
                      style={{
                        background: "rgba(255, 255, 255, 0.1)",
                        backdropFilter: "blur(10px)",
                        WebkitBackdropFilter: "blur(10px)",
                        border: "1px solid rgba(255, 255, 255, 0.2)",
                      }}
                    >
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-foreground/50 rounded-full animate-bounce" />
                        <div className="w-2 h-2 bg-foreground/50 rounded-full animate-bounce [animation-delay:0.2s]" />
                        <div className="w-2 h-2 bg-foreground/50 rounded-full animate-bounce [animation-delay:0.4s]" />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Input - Glass Effect */}
              <form 
                onSubmit={handleSubmit} 
                className="p-3 sm:p-4"
                style={{
                  borderTop: "1px solid rgba(255, 255, 255, 0.18)",
                }}
              >
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask something..."
                    className="flex-1 rounded-lg px-3 sm:px-4 py-2 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground placeholder:text-muted-foreground"
                    style={{
                      background: "rgba(255, 255, 255, 0.1)",
                      backdropFilter: "blur(10px)",
                      WebkitBackdropFilter: "blur(10px)",
                      border: "1px solid rgba(255, 255, 255, 0.2)",
                    }}
                    disabled={isLoading}
                  />
                  <button
                    type="submit"
                    disabled={isLoading || !input.trim()}
                    className="bg-primary text-primary-foreground rounded-lg p-2 hover:opacity-90 transition-opacity disabled:opacity-50"
                  >
                    <Send className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CSS Animation for Rainbow Border */}
      <style jsx>{`
        @keyframes rainbowFlow {
          0% {
            background-position: 0% 50%;
          }
          100% {
            background-position: 400% 50%;
          }
        }
      `}</style>
    </>
  );
}
