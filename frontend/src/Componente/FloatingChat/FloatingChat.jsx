// src/Componente/FloatingChat/FloatingChat.jsx
import { useState, useRef, useEffect } from 'react';
import './FloatingChat.css';

function FloatingChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: '¡Hola! Soy tu asistente de noticias con IA. Puedo ayudarte con:\n\n• Buscar noticias por tema\n• Ver estadísticas\n• Encontrar noticias recientes\n• Responder preguntas sobre las noticias\n\n¿En qué puedo ayudarte?'
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const chatContainerRef = useRef(null);

  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  
  const sendToBackend = async (userMessage) => {
    try {
      const response = await fetch('http://localhost:5000/api/ollama/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userMessage
        })
      });

      if (!response.ok) {
        throw new Error('Error al conectar con el servidor');
      }

      const data = await response.json();
      
      if (data.success) {
        return data.response;
      } else {
        throw new Error(data.error || 'Error desconocido');
      }
    } catch (error) {
      console.error('Error:', error);
      throw error;
    }
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const userMessage = inputMessage.trim();
    setInputMessage('');

    
    setMessages(prev => [...prev, {
      role: 'user',
      content: userMessage
    }]);

    setIsLoading(true);

    try {
      
      const aiResponse = await sendToBackend(userMessage);

     
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: aiResponse
      }]);
    } catch (error) {
      let errorMessage = '❌ Error: No se pudo procesar tu solicitud.\n\n';
      
      if (error.message.includes('servidor')) {
        errorMessage += ' Asegúrate de que:\n';
        errorMessage += '• El backend esté corriendo (npm run dev)\n';
        errorMessage += '• El backend esté en http://localhost:5000\n';
      } else if (error.message.includes('Ollama')) {
        errorMessage += ' Asegúrate de que:\n';
        errorMessage += '• Ollama esté corriendo (ollama serve)\n';
        errorMessage += '• Tengas el modelo gemma3:latest instalado\n';
      } else {
        errorMessage += '• Verifica la consola para más detalles\n';
      }
      
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: errorMessage
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const clearChat = () => {
    setMessages([
      {
        role: 'assistant',
        content: '¡Hola!  Soy tu asistente de noticias con IA. Puedo ayudarte con:\n\n• Buscar noticias por tema\n• Ver estadísticas\n• Encontrar noticias recientes\n• Responder preguntas sobre las noticias\n\n¿En qué puedo ayudarte?'
      }
    ]);
  };

  // Sugerencias rápidas
  const quickSuggestions = [
    '¿Qué noticias recientes hay?',
    'Buscar noticias de tecnología',
    'Estadísticas de noticias',
    'Noticias más vistas'
  ];

  const handleQuickSuggestion = (suggestion) => {
    setInputMessage(suggestion);
  };

  return (
    <>
      {/* Botón flotante */}
      <button 
        className={`chat-button ${isOpen ? 'chat-button-open' : ''}`}
        onClick={toggleChat}
        aria-label="Abrir chat"
      >
        {isOpen ? '✕' : '💬'}
        {!isOpen && <span className="chat-badge">IA</span>}
      </button>

      {/* Ventana del chat */}
      {isOpen && (
        <div className="chat-window">
          {/* Header del chat */}
          <div className="chat-header">
            <div className="chat-header-info">
              <div className="chat-avatar">
                <img 
                  src="https://ih1.redbubble.net/image.5891125319.8515/st,small,507x507-pad,600x600,f8f8f8.jpg" 
                  alt="Ollama Logo" 
                  className="chat-avatar-img"
                />
              </div>
              <div>
                <h3>Asistente IA</h3>
                <span className="chat-status">
                  <span className="status-dot"></span>
                  Conectado a BD
                </span>
              </div>
            </div>
            <div className="chat-header-actions">
              <button 
                onClick={clearChat}
                className="btn-clear"
                title="Limpiar chat"
              >
                
              </button>
              <button 
                onClick={toggleChat}
                className="btn-close"
                title="Cerrar"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Mensajes */}
          <div className="chat-messages" ref={chatContainerRef}>
            {messages.map((message, index) => (
              <div 
                key={index}
                className={`message ${message.role === 'user' ? 'message-user' : 'message-assistant'}`}
              >
                <div className="message-avatar">
                  {message.role === 'user' ? '' : ''}
                </div>
                <div className="message-content">
                  <p>{message.content}</p>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="message message-assistant">
                <div className="message-avatar"></div>
                <div className="message-content">
                  <div className="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                  <small className="typing-text">Consultando base de datos...</small>
                </div>
              </div>
            )}

            {/* Sugerencias rápidas (solo si no hay muchos mensajes) */}
            {messages.length <= 2 && !isLoading && (
              <div className="quick-suggestions">
                <p className="suggestions-title">Preguntas sugeridas:</p>
                {quickSuggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    className="suggestion-btn"
                    onClick={() => handleQuickSuggestion(suggestion)}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="chat-input-container">
            <textarea
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Pregunta sobre las noticias..."
              className="chat-input"
              rows="1"
              disabled={isLoading}
            />
            <button
              onClick={handleSendMessage}
              className="btn-send"
              disabled={!inputMessage.trim() || isLoading}
            >
              {isLoading ? '⏳' : '➤'}
            </button>
          </div>

          {}
          <div className="chat-footer">
            <small> Ollama + Gemma 2 + MySQL</small>
          </div>
        </div>
      )}
    </>
  );
}

export default FloatingChat;
