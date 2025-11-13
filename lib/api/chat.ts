// /lib/api/chat.ts

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  metadata?: {
    technique: string;
    goal: string;
    progress: any[];
    analysis?: {
      emotionalState: string;
      themes: string[];
      riskLevel: number;
      recommendedApproach: string;
      progressIndicators: string[];
    };
  };
}

export interface ApiResponse {
  message: string;
  response?: string;
  output?: string;
  analysis?: {
    emotionalState: string;
    themes: string[];
    riskLevel: number;
    recommendedApproach: string;
    progressIndicators: string[];
  };
  metadata?: {
    technique: string;
    goal: string;
    progress: any[];
  };
}

// Helper function to get auth headers
const getAuthHeaders = () => {
  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;
  return {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
  };
};

export const sendChatMessage = async (
  message: string
): Promise<ApiResponse> => {
  try {
    console.log(`Sending message to backend API:`, message);

    // Call YOUR BACKEND API instead of n8n directly
    // This avoids CORS issues
    const response = await fetch("/api/chat/send-message", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message,
        userId: "user123",
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      console.error("Failed to send message:", error);
      throw new Error(error.error || `HTTP ${response.status}`);
    }

    const data = await response.json();
    console.log("Message sent successfully:", data);
    return data;
  } catch (error) {
    console.error("Error sending chat message:", error);
    throw error;
  }
};

// Stub functions for chat history (implement based on your backend)
export const createChatSession = async (
  sessionName: string
): Promise<any> => {
  try {
    const response = await fetch("/api/chat/sessions", {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify({ name: sessionName }),
    });
    if (!response.ok) throw new Error("Failed to create session");
    return response.json();
  } catch (error) {
    console.error("Error creating chat session:", error);
    throw error;
  }
};

export const getChatHistory = async (
  sessionId: string
): Promise<ChatMessage[]> => {
  try {
    const response = await fetch(`/api/chat/sessions/${sessionId}`, {
      headers: getAuthHeaders(),
    });
    if (!response.ok) throw new Error("Failed to get chat history");
    const data = await response.json();
    return data.messages || [];
  } catch (error) {
    console.error("Error getting chat history:", error);
    return [];
  }
};

export const getAllChatSessions = async (): Promise<any[]> => {
  try {
    const response = await fetch("/api/chat/sessions", {
      headers: getAuthHeaders(),
    });
    if (!response.ok) throw new Error("Failed to get sessions");
    const data = await response.json();
    return data.sessions || [];
  } catch (error) {
    console.error("Error getting chat sessions:", error);
    return [];
  }
};