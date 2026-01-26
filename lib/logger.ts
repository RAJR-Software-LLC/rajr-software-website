import { randomUUID } from "crypto";

export type LogLevel = "info" | "warn" | "error";

interface LogContext {
  requestId?: string;
  [key: string]: string | number | boolean | undefined | object | object[];
}

class Logger {
  private requestId: string;

  constructor(requestId?: string) {
    this.requestId = requestId || randomUUID();
  }

  private formatLog(level: LogLevel, message: string, context?: LogContext) {
    const timestamp = new Date().toISOString();
    const logContext = {
      timestamp,
      level,
      requestId: this.requestId,
      message,
      ...context,
    };
    return logContext;
  }

  info(message: string, context?: LogContext) {
    const log = this.formatLog("info", message, context);
    console.log(JSON.stringify(log));
  }

  warn(message: string, context?: LogContext) {
    const log = this.formatLog("warn", message, context);
    console.warn(JSON.stringify(log));
  }

  error(message: string, context?: LogContext) {
    const log = this.formatLog("error", message, context);
    console.error(JSON.stringify(log));
  }

  getRequestId(): string {
    return this.requestId;
  }
}

export function createLogger(requestId?: string): Logger {
  return new Logger(requestId);
}
