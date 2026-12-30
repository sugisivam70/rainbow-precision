"use client";

import { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Paperclip,
  Phone,
  Send,
  User,
} from "lucide-react";
import { COMPANY } from "@/data/company";
import { PageHeader } from "@/components/PageHeader";
import { ImageSlot } from "@/components/ImageSlot";

interface FormState {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  industry: string;
  service: string;
  requirements: string;
}

const INITIAL_FORM: FormState = {
  fullName: "",
  companyName: "",
  email: "",
  phone: "",
  industry: "Aerospace",
  service: "5-Axis CNC Machining",
  requirements: "",
};

export function ContactClient() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [file, setFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState | "file", string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "idle" | "submitted" | "fallback";
    message: string;
  }>({ type: "idle", message: "" });

  const validate = () => {
    const next: Partial<Record<keyof FormState | "file", string>> = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = "Please enter your full name.";
    }
    if (!form.companyName.trim()) {
      next.companyName = "Please enter your company name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid business email address.";
    }
    if (!/^[+\d\s()-]{8,18}$/.test(form.phone.trim())) {
      next.phone = "Please enter a valid contact phone number.";
    }
    if (!form.requirements.trim() || form.requirements.trim().length < 10) {
      next.requirements = "Please describe your project requirements (min 10 characters).";
    }
    if (file && file.size > 10 * 1024 * 1024) {
      next.file = "Attachment exceeds 10 MB limit.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const picked = e.target.files?.[0] ?? null;
    setFile(picked);
    if (picked && picked.size > 10 * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, file: "Attachment exceeds 10 MB limit." }));
    } else {
      setErrors((prev) => ({ ...prev, file: undefined }));
    }
  };

  const buildSummaryText = () =>
    [
      `RFQ Enquiry — RAINBOW PRECISION`,
      `Name: ${form.fullName}`,
      `Company: ${form.companyName}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `Industry: ${form.industry}`,
      `Service: ${form.service}`,
      `Attachment Selected: ${file ? `${file.name} (${(file.size / 1024).toFixed(0)} KB)` : "None"}`,
      ``,
      `Requirements:`,
      form.requirements,
    ].join("\n");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setStatus({ type: "idle", message: "" });

    try {
      const payload = new FormData();
      payload.append("form-name", "rfq-enquiry");
      payload.append("fullName", form.fullName.trim());
      payload.append("companyName", form.companyName.trim());
      payload.append("email", form.email.trim());
      payload.append("phone", form.phone.trim());
      payload.append("industry", form.industry);
      payload.append("service", form.service);
      payload.append("requirements", form.requirements.trim());
      if (file) payload.append("attachment", file);

      const customEndpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
      if (customEndpoint) {
        const res = await fetch(customEndpoint, {
          method: "POST",
          body: payload,
          headers: { Accept: "application/json" },
        });
        if (res.ok) {
          setStatus({
            type: "submitted",
            message: "Your RFQ enquiry has been transmitted and acknowledged by the server.",
          });
          setForm(INITIAL_FORM);
          setFile(null);
          return;
        }
      }

      try {
        const phpRes = await fetch("/api/enquiry.php", { method: "POST", body: payload });
        const contentType = phpRes.headers.get("content-type") || "";
        if (phpRes.ok && contentType.includes("application/json")) {
          const data = await phpRes.json();
          if (data?.ok) {
            setStatus({
              type: "submitted",
              message: "Your enquiry and drawing details have been sent to Rainbow Precision.",
            });
            setForm(INITIAL_FORM);
            setFile(null);
            return;
          }
        }
      } catch {
        // Static preview fallback
      }

      const isNetlifyHost =
        typeof window !== "undefined" &&
        (window.location.hostname.endsWith("netlify.app") ||
          window.location.hostname.endsWith("netlify.com"));

      if (isNetlifyHost) {
        const nfRes = await fetch("/__forms.html", { method: "POST", body: payload });
        if (nfRes.ok) {
          setStatus({
            type: "submitted",
            message: "Your RFQ enquiry has been received via Netlify Forms.",
          });
          setForm(INITIAL_FORM);
          setFile(null);
          return;
        }
      }

      setStatus({
        type: "fallback",
        message:
          "Your enquiry details are validated, but no backend mail server is active in this static preview. Dispatch directly via Email or WhatsApp below.",
      });
    } catch {
      setStatus({
        type: "fallback",
        message:
          "Could not reach a live form submission endpoint. Please use Email or WhatsApp below to send your enquiry directly.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoDispatchHref = `mailto:${COMPANY.email}?subject=${encodeURIComponent(
    `RFQ Enquiry: ${form.service || "CNC Machining"} — ${form.companyName || form.fullName}`
  )}&body=${encodeURIComponent(buildSummaryText())}`;

  const whatsappDispatchHref = `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
    buildSummaryText()
  )}`;

  const inputBase =
    "w-full border-b border-[#101C35]/20 bg-transparent px-0 py-3 text-sm text-[#101C35] placeholder:text-[#526071]/60 focus:outline-none focus:border-[#3869E8] transition-colors";

  return (
    <>
      <PageHeader
        eyebrow="Start a Project"
        breadcrumb="Contact"
        titleLines={["ENGINEERING DESK.", "DIRECT ACCESS."]}
        description="Connect with Rainbow Precision in Peenya 2nd Stage, Bengaluru for CNC machining quotations, DFM discussions, and customer-drawing manufacturing."
        slotId="contact-facility-exterior"
      />

      {/* Split-Screen Minimal Contact & Form */}
      <section className="py-24 bg-white border-b border-[#101C35]/10">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Verified Contact Column */}
            <div className="lg:col-span-5 space-y-8">
              <div className="bg-[#101C35] text-white p-8 space-y-6">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F07835]">
                    Manufacturing Headquarters
                  </span>
                  <h2 className="text-2xl font-extrabold mt-1">{COMPANY.name}</h2>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3.5">
                    <User className="w-4 h-4 text-[#F07835] shrink-0 mt-1" />
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#B7C1CF] block">
                        {COMPANY.founderRole}
                      </span>
                      <span className="font-bold text-white">{COMPANY.founder}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3.5">
                    <Phone className="w-4 h-4 text-[#F07835] shrink-0 mt-1" />
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#B7C1CF] block">
                        Phone
                      </span>
                      <a href={COMPANY.phoneHref} className="font-bold text-white hover:text-[#F07835]">
                        {COMPANY.phone}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3.5">
                    <Mail className="w-4 h-4 text-[#F07835] shrink-0 mt-1" />
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#B7C1CF] block">
                        Email
                      </span>
                      <a
                        href={COMPANY.emailHref}
                        className="font-bold text-white hover:text-[#F07835] break-all"
                      >
                        {COMPANY.email}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3.5">
                    <MapPin className="w-4 h-4 text-[#F07835] shrink-0 mt-1" />
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#B7C1CF] block">
                        Address
                      </span>
                      <p className="text-[#B7C1CF] leading-relaxed mt-0.5">
                        {COMPANY.addressLines.map((line, i) => (
                          <span key={i} className="block">
                            {line}
                          </span>
                        ))}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <a
                    href={COMPANY.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#B7C1CF]/30 hover:border-white py-3 px-4 text-xs font-bold uppercase tracking-wider text-white transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#F07835]" />
                    <span>Call Direct</span>
                  </a>
                  <a
                    href={`https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
                      "Hello Rainbow Precision, I would like to discuss a CNC machining requirement."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1fb857] py-3 px-4 text-xs font-bold uppercase tracking-wider text-white transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              <ImageSlot
                slotId="contact-engineering-env"
                aspectClass="aspect-[4/3]"
                theme="light"
              />
            </div>

            {/* Right Minimal Architectural Form */}
            <div className="lg:col-span-7 bg-[#F7F8FA] border border-[#101C35]/12 p-7 sm:p-10">
              <div className="mb-8">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#F07835]">
                  Project Enquiry Form
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#101C35] mt-1.5">
                  Request a Quotation
                </h2>
              </div>

              <form
                name="rfq-enquiry"
                method="POST"
                encType="multipart/form-data"
                onSubmit={handleSubmit}
                noValidate
                className="space-y-6"
              >
                <input type="hidden" name="form-name" value="rfq-enquiry" />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="font-mono text-[11px] uppercase tracking-wider text-[#244D85] block"
                    >
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="Your full name"
                      className={inputBase}
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="companyName"
                      className="font-mono text-[11px] uppercase tracking-wider text-[#244D85] block"
                    >
                      Company Name *
                    </label>
                    <input
                      id="companyName"
                      name="companyName"
                      type="text"
                      value={form.companyName}
                      onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                      placeholder="Organization name"
                      className={inputBase}
                    />
                    {errors.companyName && (
                      <p className="mt-1 text-xs text-red-600">{errors.companyName}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="email"
                      className="font-mono text-[11px] uppercase tracking-wider text-[#244D85] block"
                    >
                      Email Address *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="name@company.com"
                      className={inputBase}
                    />
                    {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="font-mono text-[11px] uppercase tracking-wider text-[#244D85] block"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98XXX XXXXX"
                      className={inputBase}
                    />
                    {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="industry"
                      className="font-mono text-[11px] uppercase tracking-wider text-[#244D85] block"
                    >
                      Industry
                    </label>
                    <select
                      id="industry"
                      name="industry"
                      value={form.industry}
                      onChange={(e) => setForm({ ...form, industry: e.target.value })}
                      className={inputBase}
                    >
                      <option>Aerospace</option>
                      <option>Automobile</option>
                      <option>Automation</option>
                      <option>Defence</option>
                      <option>Electronics</option>
                      <option>Hydraulics</option>
                      <option>Other Industrial</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="service"
                      className="font-mono text-[11px] uppercase tracking-wider text-[#244D85] block"
                    >
                      Required Service
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className={inputBase}
                    >
                      <option>5-Axis CNC Machining</option>
                      <option>4-Axis CNC Machining</option>
                      <option>3-Axis CNC Machining</option>
                      <option>CNC Turning</option>
                      <option>Engraving</option>
                      <option>Outsourced EDM Support</option>
                      <option>CAM & DFM Engineering</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="requirements"
                    className="font-mono text-[11px] uppercase tracking-wider text-[#244D85] block"
                  >
                    Project Requirements *
                  </label>
                  <textarea
                    id="requirements"
                    name="requirements"
                    rows={4}
                    value={form.requirements}
                    onChange={(e) => setForm({ ...form, requirements: e.target.value })}
                    placeholder="Specify quantities, inspection needs (CMM/VMM), or delivery Incoterms..."
                    className={inputBase}
                  />
                  {errors.requirements && (
                    <p className="mt-1 text-xs text-red-600">{errors.requirements}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="attachment"
                    className="font-mono text-[11px] uppercase tracking-wider text-[#244D85] block mb-2"
                  >
                    Drawing / Technical File Attachment (PDF, DWG, DXF, STEP, IGES, ZIP)
                  </label>
                  <label
                    htmlFor="attachment"
                    className="flex items-center justify-between gap-3 border border-dashed border-[#101C35]/25 bg-white px-4 py-3.5 text-sm text-[#526071] hover:border-[#3869E8] cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-2 truncate">
                      <Paperclip className="w-4 h-4 text-[#F07835] shrink-0" />
                      <span className="truncate">
                        {file
                          ? `${file.name} (${(file.size / 1024).toFixed(0)} KB)`
                          : "Attach drawing or CAD file..."}
                      </span>
                    </span>
                    <span className="font-mono text-xs font-bold text-[#101C35]">BROWSE</span>
                    <input
                      id="attachment"
                      name="attachment"
                      type="file"
                      accept=".pdf,.dwg,.dxf,.step,.stp,.iges,.igs,.zip,.png,.jpg,.jpeg"
                      onChange={handleFileChange}
                      className="sr-only"
                    />
                  </label>
                  {errors.file && <p className="mt-1 text-xs text-red-600">{errors.file}</p>}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-[#F07835] hover:bg-[#D96220] disabled:opacity-60 text-white font-bold text-xs uppercase tracking-wider py-4 px-6 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? "Submitting..." : "Submit Enquiry"}</span>
                </button>
              </form>

              {status.type === "submitted" && (
                <div
                  role="status"
                  className="mt-5 border border-emerald-300 bg-emerald-50 p-4 flex items-start gap-3 text-emerald-950"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <p className="text-sm font-medium">{status.message}</p>
                </div>
              )}

              {status.type === "fallback" && (
                <div
                  role="alert"
                  className="mt-5 border border-[#F07835]/40 bg-white p-5 space-y-3 text-[#101C35]"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-[#F07835] shrink-0 mt-0.5" />
                    <div className="text-sm">
                      <p className="font-bold">Direct Dispatch Required</p>
                      <p className="mt-1 text-[#526071]">{status.message}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <a
                      href={mailtoDispatchHref}
                      className="inline-flex items-center gap-2 rounded-full bg-[#101C35] hover:bg-[#244D85] text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#F07835]" />
                      <span>Send via Email</span>
                    </a>
                    <a
                      href={whatsappDispatchHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1fb857] text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Send via WhatsApp</span>
                    </a>
                  </div>
                </div>
              )}

              {/* Embedded Map */}
              <div className="mt-10 border border-[#101C35]/15 bg-white">
                <div className="px-5 py-3 border-b border-[#101C35]/10 flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#101C35]">
                    Peenya 2nd Stage Location Map
                  </span>
                  <a
                    href={COMPANY.mapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs font-bold text-[#F07835] hover:underline"
                  >
                    <span>Open Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
                <iframe
                  title="Rainbow Precision Manufacturing Facility Location Map"
                  src={COMPANY.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-64 border-0"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
