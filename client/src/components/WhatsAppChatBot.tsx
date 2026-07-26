import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';

/**
 * WhatsApp ChatBot Component
 * Displays a floating WhatsApp button that opens a chat interface
 * Users can send inquiries via WhatsApp directly to the support team
 */
export default function WhatsAppChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');

  // WhatsApp Business number (replace with your actual number)
  // Format: country code + number (e.g., 919876543210 for India)
  // Updated to user's number: 7018636578 with India country code (+91)
  const WHATSAPP_NUMBER = '917018636578';
  const DEFAULT_MESSAGE = 'Hello! I am interested in learning more about Shimla travel packages and attractions.';

  const handleSendMessage = () => {
    if (message.trim()) {
      const encodedMessage = encodeURIComponent(message);
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
      window.open(whatsappUrl, '_blank');
      setMessage('');
      setIsOpen(false);
    }
  };

  const handleQuickMessage = (quickMsg: string) => {
    const encodedMessage = encodeURIComponent(quickMsg);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
    setIsOpen(false);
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

  return (
    <>
      {/* WhatsApp Floating Button */}
      <div className="fixed bottom-6 right-6 z-40">
        {/* Chat Window */}
        {isOpen && (
          <div className="absolute bottom-20 right-0 w-80 bg-white rounded-2xl shadow-2xl border border-border overflow-hidden animate-in slide-in-from-bottom-4 duration-300">
            {/* Header */}
            <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <MessageCircle className="w-5 h-5" />
                <div>
                  <h3 className="font-bold text-sm">Travel Shimla Support</h3>
                  <p className="text-xs text-green-100">Typically replies instantly</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="hover:bg-green-700 p-1 rounded transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Content */}
            <div className="p-4 space-y-3 max-h-96 overflow-y-auto">
              {/* Welcome Message */}
              <div className="bg-gray-100 rounded-lg p-3 text-sm text-foreground">
                <p className="font-semibold mb-2">👋 Welcome to Travel Shimla!</p>
                <p>How can we help you today? Choose a topic or type your message below.</p>
              </div>

              {/* Quick Messages */}
              <div className="space-y-2">
                {quickMessages.map((quickMsg, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleQuickMessage(quickMsg)}
                    className="w-full text-left bg-green-50 hover:bg-green-100 border border-green-200 rounded-lg p-2 text-sm text-foreground transition-colors"
                  >
                    {quickMsg}
                  </button>
                ))}
              </div>

              {/* Or Type Message */}
              <div className="border-t border-border pt-3">
                <p className="text-xs text-muted-foreground mb-2">Or type your message:</p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Type message..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="flex-1 px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={!message.trim()}
                    className="bg-green-500 hover:bg-green-600 disabled:bg-gray-300 text-white px-3 py-2 rounded-lg text-sm font-semibold transition-colors"
                  >
                    Send
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Floating Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white rounded-full p-4 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 flex items-center justify-center group relative"
        >
          <MessageCircle className="w-6 h-6" />
          
          {/* Notification Badge */}
          <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full animate-pulse"></span>

          {/* Tooltip */}
          <div className="absolute bottom-full right-0 mb-2 bg-gray-900 text-white text-xs rounded px-2 py-1 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            Chat with us on WhatsApp
          </div>
        </button>
      </div>
    </>
  );
}
