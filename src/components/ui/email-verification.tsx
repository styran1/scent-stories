"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Mail, CheckCircle, Loader2, RefreshCw } from "lucide-react";

interface EmailVerificationProps {
  email: string;
  onVerified: () => void;
  className?: string;
}

type VState = "idle" | "sending" | "sent" | "verifying" | "verified" | "error";

export function EmailVerification({ email, onVerified, className }: EmailVerificationProps) {
  const [state, setState] = useState<VState>("idle");
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [message, setMessage] = useState("");
  const [countdown, setCountdown] = useState(0);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (countdown <= 0) return;
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  const doVerify = useCallback(async (emailStr: string, codeStr: string) => {
    setState("verifying");
    setMessage("");
    try {
      const res = await fetch("/api/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: emailStr, code: codeStr }),
      });
      const data = await res.json();
      if (data.verified) {
        setState("verified");
        setMessage("Email verified successfully!");
        onVerified();
      } else {
        setState("sent");
        setMessage(data.message || "Invalid code. Please try again.");
        setCode(["", "", "", "", "", ""]);
        setTimeout(() => inputRefs.current[0]?.focus(), 100);
      }
    } catch {
      setState("sent");
      setMessage("Network error. Please try again.");
    }
  }, [onVerified]);

  const sendCode = useCallback(async () => {
    if (!email) return;
    setState("sending");
    setMessage("");
    try {
      const res = await fetch("/api/send-verification", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (res.ok) {
        setState("sent");
        setMessage("Verification code sent! Check your inbox.");
        setCountdown(60);
        setTimeout(() => inputRefs.current[0]?.focus(), 100);
      } else {
        setState("error");
        setMessage(data.error || "Failed to send code");
      }
    } catch {
      setState("error");
      setMessage("Network error. Please try again.");
    }
  }, [email]);

  const handleInput = (index: number, value: string) => {
    const digit = value.replace(/\D/g, "").slice(-1);
    const next = [...code];
    next[index] = digit;
    setCode(next);
    if (digit && index < 5) inputRefs.current[index + 1]?.focus();
    if (digit && index === 5) {
      const full = next.join("");
      if (full.length === 6) setTimeout(() => doVerify(email, full), 0);
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const p = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (p) {
      const arr = p.split("").concat(Array(6 - p.length).fill(""));
      setCode(arr);
      inputRefs.current[Math.min(p.length, 5)]?.focus();
    }
  };

  if (state === "verified") {
    return (
      <div className={cn("flex items-center gap-2 text-sage bg-sage/5 rounded-lg p-3", className)}>
        <CheckCircle size={18} />
        <span className="text-sm font-medium">{message}</span>
      </div>
    );
  }

  return (
    <div className={cn("space-y-3", className)}>
      {state === "idle" && (
        <Button type="button" variant="secondary" onClick={sendCode} className="w-full">
          <Mail size={16} className="mr-2" />
          Send Verification Code
        </Button>
      )}

      {state === "sending" && (
        <div className="flex items-center gap-2 text-text-muted text-sm">
          <Loader2 size={16} className="animate-spin" />
          Sending code...
        </div>
      )}

      {(state === "sent" || state === "verifying") && (
        <div className="space-y-3">
          <p className="text-sm text-text-secondary">
            Enter the 6-digit code sent to{" "}
            <span className="font-medium text-text-primary">{email}</span>
          </p>
          <div className="flex gap-2 justify-center">
            {code.map((digit, i) => (
              <input
                key={i}
                ref={(el) => { inputRefs.current[i] = el; }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleInput(i, e.target.value)}
                onKeyDown={(e) => handleKeyDown(i, e)}
                onPaste={i === 0 ? handlePaste : undefined}
                disabled={state === "verifying"}
                className={cn(
                  "w-11 h-12 text-center text-lg font-mono font-semibold",
                  "border-2 rounded-lg bg-warm-white",
                  "focus:outline-none focus:border-brass focus:ring-1 focus:ring-brass/30",
                  "transition-colors",
                  digit ? "border-brass/40" : "border-cream-dark",
                  state === "verifying" && "opacity-60"
                )}
              />
            ))}
          </div>
          {state === "verifying" && (
            <div className="flex items-center justify-center gap-2 text-text-muted text-sm">
              <Loader2 size={14} className="animate-spin" />
              Verifying...
            </div>
          )}
          <div className="flex items-center justify-between text-xs text-text-muted">
            <span>{"Didn't receive it?"}</span>
            {countdown > 0 ? (
              <span>Resend in {countdown}s</span>
            ) : (
              <button
                type="button"
                onClick={sendCode}
                className="text-brass hover:text-brass-dark flex items-center gap-1 transition-colors"
              >
                <RefreshCw size={12} />
                Resend code
              </button>
            )}
          </div>
        </div>
      )}

      {state === "error" && (
        <div className="space-y-2">
          <p className="text-sm text-coral">{message}</p>
          <Button type="button" variant="secondary" onClick={sendCode} size="sm">
            Try again
          </Button>
        </div>
      )}

      {message && state === "sent" && (
        <p className="text-xs text-sage">{message}</p>
      )}
    </div>
  );
}
