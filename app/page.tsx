"use client";

import { useState, useTransition } from "react";
import { submitLeaveAction } from "./actions";
import type { LeaveInput } from "@/lib/schema";

function today() { return new Date().toISOString().slice(0, 10); }

export default function LeaveForm() {
  const [employeeName,   setEmployeeName]   = useState("");
  const [employeeId,     setEmployeeId]     = useState("");
  const [leaveFrom,      setLeaveFrom]      = useState(today());
  const [leaveTo,        setLeaveTo]        = useState(today());
  const [workingDays,    setWorkingDays]    = useState("1");
  const [managerEmail,   setManagerEmail]   = useState("");
  const [hrManagerEmail, setHrManagerEmail] = useState("");
  const [reason,         setReason]         = useState("");

  const [state,     setState]     = useState<"idle" | "sent">("idle");
  const [error,     setError]     = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = () => {
    setError(null);
    const payload: LeaveInput = {
      employeeName,
      employeeId,
      leaveFrom,
      leaveTo,
      workingDays: parseInt(workingDays) || 1,
      managerEmail,
      hrManagerEmail,
      reason: reason || undefined,
    };
    startTransition(async () => {
      const res = await submitLeaveAction(payload);
      if (res.ok) setState("sent");
      else setError(res.error);
    });
  };

  const reset = () => {
    setState("idle");
    setEmployeeName(""); setEmployeeId("");
    setLeaveFrom(today()); setLeaveTo(today());
    setWorkingDays("1");
    setManagerEmail(""); setHrManagerEmail("");
    setReason(""); setError(null);
  };

  if (state === "sent") {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-10 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Request Submitted</h2>
          <p className="text-sm text-gray-500 mb-6">
            Your leave request has been recorded and your manager has been notified.
          </p>
          <button onClick={reset} className="px-6 py-2 bg-gray-900 text-white text-sm rounded-lg hover:bg-gray-700 transition-colors">
            Submit another
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-2xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 bg-gray-900 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-semibold text-gray-900">Leave Request</h1>
              <p className="text-xs text-gray-500">UAE Controls & Solutions</p>
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-3">
            Fill in the form below. Your leave will be recorded in the shared tracker and your manager will be notified automatically.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 divide-y divide-gray-100">

          {/* Employee Details */}
          <Section title="Employee Details">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Full Name *">
                <Input placeholder="John Smith" value={employeeName} onChange={e => setEmployeeName(e.target.value)} />
              </Field>
              <Field label="Employee ID *">
                <Input placeholder="EMP001" value={employeeId} onChange={e => setEmployeeId(e.target.value)} />
              </Field>
            </div>
          </Section>

          {/* Leave Period */}
          <Section title="Leave Period">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Field label="From *">
                <Input type="date" value={leaveFrom} onChange={e => setLeaveFrom(e.target.value)} />
              </Field>
              <Field label="To *">
                <Input type="date" value={leaveTo} onChange={e => setLeaveTo(e.target.value)} />
              </Field>
              <Field label="Working Days *">
                <Input type="number" min="1" value={workingDays} onChange={e => setWorkingDays(e.target.value)} />
              </Field>
            </div>
          </Section>

          {/* Notify */}
          <Section title="Notify">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Manager Email *">
                <Input type="email" placeholder="manager@company.com" value={managerEmail} onChange={e => setManagerEmail(e.target.value)} />
              </Field>
              <Field label="HR Manager Email *">
                <Input type="email" placeholder="hr@company.com" value={hrManagerEmail} onChange={e => setHrManagerEmail(e.target.value)} />
              </Field>
            </div>
          </Section>

          {/* Reason */}
          <Section title="Reason (Optional)">
            <textarea
              rows={3}
              placeholder="Annual leave, medical, personal…"
              value={reason}
              onChange={e => setReason(e.target.value)}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 resize-none"
            />
          </Section>

          {/* Submit */}
          <div className="px-6 py-5 flex flex-col gap-3">
            {error && (
              <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3">
                <svg className="w-4 h-4 text-red-500 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}
            <button
              onClick={handleSubmit}
              disabled={isPending}
              className="w-full flex items-center justify-center gap-2 rounded-lg bg-gray-900 px-5 py-3 text-sm font-medium text-white hover:bg-gray-700 transition-colors disabled:opacity-50"
            >
              {isPending ? (
                <>
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>
                  Submitting…
                </>
              ) : "Submit Leave Request"}
            </button>
          </div>

        </div>
      </div>
    </main>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="px-6 py-5">
      <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">{title}</h2>
      {children}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium text-gray-600">{label}</label>
      {children}
    </div>
  );
}

function Input({ className = "", ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={`w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 ${className}`}
      {...props}
    />
  );
}
