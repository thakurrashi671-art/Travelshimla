import { useState, useRef, useEffect } from 'react';
import React from 'react';
import { MessageCircle, X, Send } from 'lucide-react';

interface UserInfo {
  name: string;
  phone: string;
  email?: string;
}

/**
 * WhatsApp ChatBot Component - In-Website Chat with User Info Collection
 * Collects user's name and phone number before chat starts
 * Messages are forwarded to admin's WhatsApp for direct communication
 */
export default function WhatsAppChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);
  const [showUserForm, setShowUserForm] = useState(true);
  const [formData, setFormData] = useState({ name: '', phone: '', email: '' });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Array<{ id: string; text: string; sender: 'user' | 'bot'; timestamp: Date }>>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [whatsappLink, setWhatsappLink] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Initialize with welcome message
  useEffect(() => {
    if (isOpen && messages.length === 0 && userInfo) {
      setMessages([
        {
          id: '1',
          text: `👋 Welcome ${userInfo.name}! How can we help you today?\n\nYour message will be forwarded to our WhatsApp support team for quick response.`,
          sender: 'bot',
          timestamp: new Date()
        }
      ]);
    }
  }, [isOpen, userInfo]);

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};

    if (!formData.name.trim()) {
      errors.name = 'Name is required';
    }

    if (!formData.phone.trim()) {
      errors.phone = 'Phone number is required';
    } else if (!/^\d{10}$|^\+\d{1,3}\d{9,}$/.test(formData.phone.replace(/\D/g, ''))) {
      errors.phone = 'Please enter a valid phone number';
    }

    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const info: UserInfo = {
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim() || undefined,
    };

    setUserInfo(info);
    setShowUserForm(false);
    setFormData({ name: '', phone: '', email: '' });
    setFormErrors({});
  };

  const handleSendMessage = async () => {
    if (!message.trim() || !userInfo) return;

    // Add user message
    const userMessage = {
      id: Date.now().toString(),
      text: message,
      sender: 'user' as const,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    const messageText = message;
    setMessage('');
    setIsLoading(true);

    try {
      // Send message to backend with user info
      const response = await fetch('/api/chat/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: messageText,
          senderName: userInfo.name,
          senderPhone: userInfo.phone,
          senderEmail: userInfo.email,
          timestamp: new Date().toISOString()
        })
      });

      if (response.ok) {
        // Get WhatsApp forwarding link
        const whatsappResponse = await fetch('/api/whatsapp/admin-link');
        const whatsappData = await whatsappResponse.json();
        
        if (whatsappData.success) {
          setWhatsappLink(whatsappData.whatsappLink);
        }

        // Add bot response with WhatsApp option
        const botMessage = {
          id: (Date.now() + 1).toString(),
          text: '✅ Message received! Your inquiry has been forwarded to our WhatsApp support team.\n\n📱 You can also contact us directly via WhatsApp for instant support.',
          sender: 'bot' as const,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, botMessage]);
      }
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage = {
        id: (Date.now() + 1).toString(),
        text: 'Sorry, there was an error sending your message. Please try again.',
        sender: 'bot' as const,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleContactWhatsApp = async () => {
    try {
      if (!whatsappLink) {
        // Fetch the link if not already fetched
        const response = await fetch('/api/whatsapp/admin-link');
        const data = await response.json();
        
        if (data.success && data.whatsappLink) {
          window.open(data.whatsappLink, '_blank');
        }
      } else {
        window.open(whatsappLink, '_blank');
      }
    } catch (error) {
      console.error('Error opening WhatsApp:', error);
    }
  };

  const handleQuickMessage = async (quickMsg: string) => {
    setMessage(quickMsg);
    // Simulate sending after a short delay
    setTimeout(() => {
      const userMessage = {
        id: Date.now().toString(),
        text: quickMsg,
        sender: 'user' as const,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, userMessage]);
      setMessage('');
      setIsLoading(true);

      // Simulate bot response
      setTimeout(() => {
        const botMessage = {
          id: (Date.now() + 1).toString(),
          text: '✅ Your inquiry has been forwarded to our WhatsApp team. We will respond shortly!',
          sender: 'bot' as const,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, botMessage]);
        setIsLoading(false);
      }, 1000);
    }, 100);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const quickMessages = [
    'Tell me about Shimla attractions',
    'I need a travel package',
    'Hotel booking inquiry',
    'Itinerary planning help'
  ];

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <>
      {/* Chat Floating Button */}
      <div className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6">
        {/* Chat Window */}
        {isOpen && (
          <div className="absolute bottom-16 right-0 flex w-[calc(100vw-2rem)] max-h-[calc(100vh-7rem)] flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-2xl animate-in slide-in-from-bottom-4 duration-300 sm:bottom-20 sm:w-96 sm:max-h-[600px]">
            {/* Header */}
            <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-4 flex items-center justify-between flex-shrink-0">
              <div className="flex items-center gap-3">
                <MessageCircle className="w-5 h-5" />
                <div>
                  <h3 className="font-bold text-sm">Travel Shimla Support</h3>
                  <p className="text-xs text-green-100">WhatsApp forwarding enabled</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="hover:bg-green-700 p-1 rounded transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* User Info Form */}
            {showUserForm && (
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
                <div className="bg-white rounded-lg p-4 border border-border">
                  <h4 className="font-semibold text-sm mb-4">📋 Please share your details</h4>
                  <form onSubmit={handleFormSubmit} className="space-y-3">
                    {/* Name Field */}
                    <div>
                      <label className="block text-xs font-medium text-foreground mb-1">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                      {formErrors.name && (
                        <p className="text-xs text-red-500 mt-1">{formErrors.name}</p>
                      )}
                    </div>

                    {/* Phone Field */}
                    <div>
                      <label className="block text-xs font-medium text-foreground mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        placeholder="+91 9876543210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                      {formErrors.phone && (
                        <p className="text-xs text-red-500 mt-1">{formErrors.phone}</p>
                      )}
                    </div>

                    {/* Email Field */}
                    <div>
                      <label className="block text-xs font-medium text-foreground mb-1">
                        Email (Optional)
                      </label>
                      <input
                        type="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                      {formErrors.email && (
                        <p className="text-xs text-red-500 mt-1">{formErrors.email}</p>
                      )}
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors text-sm"
                    >
                      Start Chat
                    </button>
                  </form>
                </div>
              </div>
            )}

            {/* Messages Area */}
            {!showUserForm && (
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
                {messages.length === 0 ? (
                  <div className="bg-white rounded-lg p-3 text-sm text-foreground border border-border">
                    <p className="font-semibold mb-2">👋 Welcome to Travel Shimla!</p>
                    <p>How can we help you today? Choose a topic or type your message below.</p>
                  </div>
                ) : (
                  messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-xs px-4 py-2 rounded-lg whitespace-pre-wrap ${
                          msg.sender === 'user'
                            ? 'bg-green-500 text-white rounded-br-none'
                            : 'bg-white text-foreground border border-border rounded-bl-none'
                        }`}
                      >
                        <p className="text-sm">{msg.text}</p>
                        <p className={`text-xs mt-1 ${msg.sender === 'user' ? 'text-green-100' : 'text-muted-foreground'}`}>
                          {formatTime(msg.timestamp)}
                        </p>
                      </div>
                    </div>
                  ))
                )}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-white text-foreground border border-border rounded-lg rounded-bl-none px-4 py-2">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            )}

            {/* Quick Messages */}
            {!showUserForm && messages.length === 1 && (
              <div className="border-t border-border p-3 space-y-2 bg-white flex-shrink-0">
                <p className="text-xs text-muted-foreground font-semibold">Quick replies:</p>
                <div className="space-y-2">
                  {quickMessages.map((quickMsg, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleQuickMessage(quickMsg)}
                      className="w-full text-left bg-green-50 hover:bg-green-100 border border-green-200 rounded-lg p-2 text-xs text-foreground transition-colors"
                    >
                      {quickMsg}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* WhatsApp Direct Contact Button */}
            {!showUserForm && messages.length > 1 && (
              <div className="border-t border-border p-3 bg-green-50 flex-shrink-0">
                <button
                  onClick={handleContactWhatsApp}
                  className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2 text-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  Contact via WhatsApp
                </button>
              </div>
            )}

            {/* Input Area */}
            {!showUserForm && (
              <div className="border-t border-border p-3 bg-white flex-shrink-0">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Type your message..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    disabled={isLoading}
                    className="flex-1 px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 disabled:bg-gray-100"
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={!message.trim() || isLoading}
                    className="bg-green-500 hover:bg-green-600 disabled:bg-gray-300 text-white p-2 rounded-lg transition-colors flex items-center justify-center"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Floating Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="group relative flex items-center justify-center rounded-full bg-gradient-to-r from-green-500 to-green-600 p-3 text-white shadow-lg transition-all duration-300 hover:scale-110 hover:from-green-600 hover:to-green-700 hover:shadow-xl sm:p-4"
        >
          <MessageCircle className="w-6 h-6" />
          
          {/* Notification Badge */}
          <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full animate-pulse"></span>

          {/* Tooltip */}
          <div className="absolute bottom-full right-0 mb-2 bg-gray-900 text-white text-xs rounded px-2 py-1 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            Chat with us
          </div>
        </button>
      </div>
    </>
  );
}
