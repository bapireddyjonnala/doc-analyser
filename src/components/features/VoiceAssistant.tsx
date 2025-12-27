import { useState, useRef, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Mic, MicOff, Send, Volume2, VolumeX, Loader2 } from 'lucide-react';
import { useVoiceRecognition } from '@/hooks/useVoiceRecognition';
import { useTextToSpeech } from '@/hooks/useTextToSpeech';
import { useLegalChat } from '@/hooks/useLegalChat';
import type { ChatMessage } from '@/types';
import { useToast } from '@/hooks/use-toast';

interface VoiceAssistantProps {
  documentText: string;
}

export const VoiceAssistant = ({ documentText }: VoiceAssistantProps) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const { sendMessage, isLoading } = useLegalChat();
  const { speak, stop, isSpeaking, isSupported: ttsSupported } = useTextToSpeech();

  const handleTranscript = async (text: string) => {
    console.log('Voice input:', text);
    await handleSendMessage(text);
  };

  const { isSupported: voiceSupported, isVoiceRecording, startRecording, stopRecording } = 
    useVoiceRecognition(handleTranscript);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');

    const chatHistory = [...messages, userMessage].map(m => ({
      role: m.role,
      content: m.content,
    }));

    const reply = await sendMessage(chatHistory, documentText);

    if (reply) {
      const assistantMessage: ChatMessage = {
        id: `msg-${Date.now()}-assistant`,
        role: 'assistant',
        content: reply,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, assistantMessage]);
      
      // Auto-speak the response
      if (ttsSupported) {
        speak(reply);
      }
    } else {
      toast({
        title: 'Failed to get response',
        description: 'Please try again',
        variant: 'destructive',
      });
    }
  };

  const handleVoiceToggle = () => {
    if (isVoiceRecording) {
      stopRecording();
    } else {
      if (!voiceSupported) {
        toast({
          title: 'Voice not supported',
          description: 'Your browser does not support voice recognition',
          variant: 'destructive',
        });
        return;
      }
      startRecording();
    }
  };

  const handleSpeakToggle = (message: ChatMessage) => {
    if (isSpeaking) {
      stop();
    } else {
      speak(message.content);
    }
  };

  return (
    <Card className="glass-effect p-6 h-[600px] flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <Mic className="w-5 h-5 text-primary" />
          Voice Assistant
        </h3>
        {!voiceSupported && (
          <p className="text-xs text-muted-foreground">Voice input not available</p>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2">
        {messages.length === 0 && (
          <div className="flex items-center justify-center h-full">
            <div className="text-center text-muted-foreground">
              <Volume2 className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p className="text-sm">Ask questions about your document</p>
              <p className="text-xs mt-1">Use voice or type your questions</p>
            </div>
          </div>
        )}

        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`
                max-w-[80%] rounded-lg p-3 text-sm
                ${message.role === 'user' 
                  ? 'bg-primary text-primary-foreground' 
                  : 'bg-muted'
                }
              `}
            >
              <p>{message.content}</p>
              {message.role === 'assistant' && ttsSupported && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="mt-2 h-6 px-2 text-xs"
                  onClick={() => handleSpeakToggle(message)}
                >
                  {isSpeaking ? (
                    <>
                      <VolumeX className="w-3 h-3 mr-1" />
                      Stop
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3 h-3 mr-1" />
                      Speak
                    </>
                  )}
                </Button>
              )}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-muted rounded-lg p-3 flex items-center gap-2 text-sm">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Thinking...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="flex gap-2">
        <Button
          variant={isVoiceRecording ? 'destructive' : 'outline'}
          size="icon"
          onClick={handleVoiceToggle}
          disabled={isLoading}
          className={isVoiceRecording ? 'recording-pulse' : ''}
        >
          {isVoiceRecording ? (
            <MicOff className="w-4 h-4" />
          ) : (
            <Mic className="w-4 h-4" />
          )}
        </Button>

        <Input
          placeholder="Ask about the document..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSendMessage(inputText);
            }
          }}
          disabled={isLoading || isVoiceRecording}
          className="flex-1"
        />

        <Button
          onClick={() => handleSendMessage(inputText)}
          disabled={!inputText.trim() || isLoading}
          size="icon"
        >
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </Card>
  );
};
