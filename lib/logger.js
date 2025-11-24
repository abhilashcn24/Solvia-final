const N8N_FRONTEND_LOGGING_WEBHOOK = 
  "https://n8n.digitalsignageindia.co.in/webhook/45370f92-22f9-4313-b8cc-cbdef8fd2212";

class FrontendLogger {
  constructor() {
    this.buffer = [];
    this.maxBuffer = 30;
    this.flushTimer = null;
    this.sessionId = this.getOrCreateSessionId();
    
    if (typeof window !== 'undefined') {
      this.startFlushTimer();
      this.setupErrorHandlers();
    }
  }

  getOrCreateSessionId() {
    if (typeof window === 'undefined') return 'ssr';
    
    let sessionId = sessionStorage.getItem('log_session_id');
    if (!sessionId) {
      sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      sessionStorage.setItem('log_session_id', sessionId);
    }
    return sessionId;
  }

  log(level, message, context) {
    const entry = {
      level,
      message,
      timestamp: new Date().toISOString(),
      service: 'frontend',
      context: {
        ...context,
        sessionId: this.sessionId,
        url: window.location.href,
        userAgent: navigator.userAgent,
      },
    };

    // Console output with emoji
    const emoji = {
      debug: '🔍',
      info: 'ℹ️',
      warn: '⚠️',
      error: '💥',
    };

    console.log(
      `${emoji[level]} [${new Date().toLocaleTimeString()}] ${message}`,
      context || ''
    );

    this.buffer.push(entry);

    if (this.buffer.length >= this.maxBuffer || level === 'error') {
      this.flush();
    }
  }

  debug(message, context) { this.log('debug', message, context); }
  info(message, context) { this.log('info', message, context); }
  warn(message, context) { this.log('warn', message, context); }
  error(message, context) { this.log('error', message, context); }

  async flush() {
    if (this.buffer.length === 0) return;

    const logs = [...this.buffer];
    this.buffer = [];

    try {
      await fetch(N8N_FRONTEND_LOGGING_WEBHOOK, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          logs,
          batchSize: logs.length,
          sessionId: this.sessionId,
          timestamp: new Date().toISOString(),
        }),
      });
    } catch (error) {
      console.error('Failed to send frontend logs:', error);
    }
  }

  startFlushTimer() {
    this.flushTimer = setInterval(() => this.flush(), 10000); // 10s
  }

  setupErrorHandlers() {
    window.addEventListener('error', (event) => {
      this.error('Unhandled error', {
        message: event.error?.message,
        stack: event.error?.stack,
        filename: event.filename,
        lineno: event.lineno,
      });
    });

    window.addEventListener('unhandledrejection', (event) => {
      this.error('Unhandled promise rejection', {
        reason: String(event.reason),
      });
    });
  }
}

const frontendLogger = new FrontendLogger();

// For Node.js/CommonJS
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { frontendLogger };
}