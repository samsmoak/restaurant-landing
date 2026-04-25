"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { toast } from "sonner";
import emailjs from "@emailjs/browser";
import { leadSchema, type LeadInput } from "@/lib/validations";
import { REVENUE_RANGES, SOURCES } from "@/lib/constants";

const API_URL = "https://restaurant-saas-api-ehcmeros6a-uc.a.run.app/api/leads";
const EMAILJS_PUBLIC_KEY = "2EuILTYn4o-BQFXZj";
const EMAILJS_SERVICE_ID = "service_7tlmjlx";
const EMAILJS_TEMPLATE_ID = "template_48oruhi";

function SuccessState() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col items-center text-center py-16"
    >
      <motion.svg width="72" height="72" viewBox="0 0 72 72" fill="none" style={{ marginBottom: "1.5rem" }}>
        <motion.circle cx="36" cy="36" r="34" stroke="#4F46E5" strokeWidth="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, ease: "easeOut" }} />
        <motion.path d="M20 36l12 12 20-20" stroke="#4F46E5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, ease: "easeOut", delay: 0.4 }} />
      </motion.svg>
      <h3 style={{ fontFamily: "var(--font-jakarta)", fontSize: "2.5rem", fontWeight: 700, fontStyle: "italic", color: "#0F172A", marginBottom: "1rem" }}>
        You&apos;re on the list.
      </h3>
      <p style={{ fontFamily: "var(--font-inter)", fontSize: "1rem", color: "#475569", lineHeight: 1.7, maxWidth: 400 }}>
        We&apos;ll reach out within 24 hours to schedule your onboarding call.
        Check your email for a confirmation.
      </p>
    </motion.div>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  background: "#F8FAFC",
  border: "1px solid #E2E8F0",
  color: "#0F172A",
  fontFamily: "var(--font-inter)",
  fontSize: "0.9rem",
  padding: "0.875rem 1rem",
  outline: "none",
  borderRadius: 6,
  transition: "border-color 0.2s, box-shadow 0.2s",
};

const labelStyle: React.CSSProperties = {
  display: "block",
  fontFamily: "var(--font-space)",
  fontSize: "0.7rem",
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  color: "#64748B",
  marginBottom: "0.4rem",
};

const errorStyle: React.CSSProperties = {
  fontFamily: "var(--font-inter)",
  fontSize: "0.75rem",
  color: "#EF4444",
  marginTop: "0.3rem",
};

interface FieldProps {
  label: string;
  error?: string;
  children: React.ReactNode;
}

function Field({ label, error, children }: FieldProps) {
  return (
    <div>
      <label style={labelStyle}>{label}</label>
      {children}
      {error && <p style={errorStyle}>{error}</p>}
    </div>
  );
}

export function LeadForm() {
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LeadInput>({
    resolver: zodResolver(leadSchema),
  });

  const getFocusStyle = (name: string): React.CSSProperties => ({
    ...inputStyle,
    borderColor: focused === name ? "#4F46E5" : errors[name as keyof LeadInput] ? "#EF4444" : "#E2E8F0",
    boxShadow: focused === name ? "0 0 0 3px rgba(79,70,229,0.12)" : "none",
  });

  const onSubmit = async (data: LeadInput) => {
    setServerError(null);

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          restaurant_name: data.restaurant_name,
          owner_name: data.owner_name,
          phone: data.phone,
          email: data.email,
          city_state: data.city_state,
          revenue_range: data.revenue_range,
          ...(data.source ? { source: data.source } : {}),
          ...(data.message ? { message: data.message } : {}),
        }),
      });

      if (res.status === 400) {
        const body = await res.json();
        setServerError(body.error ?? "Please check your details and try again.");
        return;
      }

      if (!res.ok) {
        throw new Error("Server error");
      }

      // Email notification via EmailJS
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          restaurant_name: data.restaurant_name,
          owner_name: data.owner_name,
          phone: data.phone,
          email: data.email,
          city_state: data.city_state,
          revenue_range: data.revenue_range,
          source: data.source ?? "—",
          message: data.message ?? "—",
        },
        EMAILJS_PUBLIC_KEY
      );

      setSubmitted(true);
      toast.success("Application received! We'll be in touch soon.");
    } catch {
      toast.error("Something went wrong, please try again.");
    }
  };

  if (submitted) return <SuccessState />;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="flex flex-col gap-5">
        <Field label="Restaurant Name *" error={errors.restaurant_name?.message}>
          <input
            {...register("restaurant_name")}
            style={getFocusStyle("restaurant_name")}
            placeholder="e.g. Trattoria Marco"
            onFocus={() => setFocused("restaurant_name")}
            onBlur={() => setFocused(null)}
          />
        </Field>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Field label="Owner / Manager Name *" error={errors.owner_name?.message}>
            <input
              {...register("owner_name")}
              style={getFocusStyle("owner_name")}
              placeholder="Your full name"
              onFocus={() => setFocused("owner_name")}
              onBlur={() => setFocused(null)}
            />
          </Field>
          <Field label="Phone Number *" error={errors.phone?.message}>
            <input
              {...register("phone")}
              type="tel"
              style={getFocusStyle("phone")}
              placeholder="(555) 000-0000"
              onFocus={() => setFocused("phone")}
              onBlur={() => setFocused(null)}
            />
          </Field>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Field label="Email Address *" error={errors.email?.message}>
            <input
              {...register("email")}
              type="email"
              style={getFocusStyle("email")}
              placeholder="you@restaurant.com"
              onFocus={() => setFocused("email")}
              onBlur={() => setFocused(null)}
            />
          </Field>
          <Field label="City & State *" error={errors.city_state?.message}>
            <input
              {...register("city_state")}
              style={getFocusStyle("city_state")}
              placeholder="e.g. Austin, TX"
              onFocus={() => setFocused("city_state")}
              onBlur={() => setFocused(null)}
            />
          </Field>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Field
            label="Monthly Online Order Revenue"
            error={errors.revenue_range?.message}
          >
            <select
              {...register("revenue_range")}
              style={{
                ...getFocusStyle("revenue_range"),
                appearance: "none",
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%236B6B7A' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E")`,
                backgroundRepeat: "no-repeat",
                backgroundPosition: "right 1rem center",
                paddingRight: "2.5rem",
                cursor: "pointer",
              }}
              onFocus={() => setFocused("revenue_range")}
              onBlur={() => setFocused(null)}
            >
              <option value="">Select a range...</option>
              {REVENUE_RANGES.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </Field>

          <Field label="How Did You Hear About Us?">
            <select
              {...register("source")}
              style={{
                ...inputStyle,
                appearance: "none",
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%236B6B7A' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E")`,
                backgroundRepeat: "no-repeat",
                backgroundPosition: "right 1rem center",
                paddingRight: "2.5rem",
                cursor: "pointer",
              }}
              onFocus={() => setFocused("source")}
              onBlur={() => setFocused(null)}
            >
              <option value="">Select...</option>
              {SOURCES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <Field label="Anything Else? (Optional)">
          <textarea
            {...register("message")}
            rows={3}
            style={{
              ...getFocusStyle("message"),
              resize: "vertical",
              minHeight: 80,
            }}
            placeholder="Any questions, special requirements, or context that would help us..."
            onFocus={() => setFocused("message")}
            onBlur={() => setFocused(null)}
          />
        </Field>

        {/* Server-side 400 error */}
        {serverError && (
          <p style={{ ...errorStyle, fontSize: "0.85rem" }}>{serverError}</p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-4 text-base font-bold transition-all"
          style={{
            background: isSubmitting ? "#94A3B8" : "#4F46E5",
            color: "#FFFFFF",
            fontFamily: "var(--font-space)",
            letterSpacing: "0.03em",
            borderRadius: 6,
            cursor: isSubmitting ? "not-allowed" : "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.5rem",
          }}
        >
          {isSubmitting ? (
            <>
              <svg
                className="animate-spin"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeDasharray="31.4"
                  strokeDashoffset="10"
                />
              </svg>
              Sending...
            </>
          ) : (
            "Get My Custom Website →"
          )}
        </button>
      </div>
    </form>
  );
}
