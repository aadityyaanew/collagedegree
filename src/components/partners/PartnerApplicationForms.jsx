"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Loader2,
  Upload,
  FileText,
  X,
  AlertCircle,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const MODELS = [
  { id: "LOM", label: "LOM Partner", subtitle: "Lead Only Model" },
  { id: "LAM", label: "LAM Partner", subtitle: "Lead to Admission" },
  { id: "EDUPRENEUR", label: "Edupreneur", subtitle: "Independent Counselor" },
];

const INITIAL_FORM = {
  fullName: "",
  organizationName: "",
  email: "",
  phone: "",
  whatsapp: "",
  city: "",
  state: "",
  country: "India",
  businessAddress: "",
  typeOfBusiness: "",
  marketingExperience: "",
  leadGenExperience: "",
  monthlyLeadVolume: "",
  marketingChannels: "",
  preferredWorkingModel: "",
  yearsOfExperience: "",
  counselingExperience: "",
  numberOfCounselors: "",
  studentNetwork: "",
  monthlyExpectedAdmissions: "",
  universityPartnershipExp: "",
  marketingCapabilities: "",
  existingEducationBusiness: "No",
  currentProfession: "",
  professionalBackground: "",
  educationQualification: "",
  isCurrentCounselor: "No",
  preferredDegreeCategories: "",
  preferredUniversities: "",
  heardAboutUs: "",
  linkedinUrl: "",
  websiteUrl: "",
  additionalInfo: "",
  documentUrl: "",
  documentName: "",
  consentAccepted: true,
  contactAuthorized: true,
  websiteTrap: "", // honeypot
};

const inputCls =
  "w-full h-10 px-3 rounded-lg border border-slate-200 bg-white text-sm outline-none focus:border-navy focus:ring-2 focus:ring-navy/10";
const labelCls = "block text-xs font-medium text-slate-700 mb-1";

export default function PartnerApplicationForms({ selectedModel, onModelChange }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submittedRef, setSubmittedRef] = useState("");

  const activeModel = selectedModel || "LOM";

  const update = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (error) setError("");
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = "";
    setUploading(true);
    setError("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/partners/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Upload failed. You can submit without attaching.");
        return;
      }
      setForm((prev) => ({
        ...prev,
        documentUrl: data.url || "",
        documentName: data.fileName || file.name,
      }));
    } catch {
      setError("Upload failed. You can still submit your application.");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.fullName.trim() || !form.email.trim() || !form.phone.trim()) {
      setError("Please fill in your full name, email address, and mobile number.");
      return;
    }
    if (!form.consentAccepted) {
      setError("Please accept the privacy policy and partner terms.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/partners/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, model: activeModel }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not submit your application.");
        return;
      }
      setSubmittedRef(data.referenceNumber);
      setForm(INITIAL_FORM);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="partner-apply" className="scroll-mt-20 py-14 sm:py-20 bg-[#f8f9fb] border-t border-slate-200">
      <div className="container-main">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-crimson mb-2">
            Apply Now
          </p>
          <h2 className="heading-2 mb-2.5">Start Your Partnership Application</h2>
          <p className="text-body">
            Choose the model that fits your network and submit your application.
            Our Authorised Relationship Manager will connect with you shortly.
          </p>
        </div>

        {/* Model Selector Tabs */}
        <div className="grid sm:grid-cols-3 gap-3 max-w-3xl mx-auto mb-6">
          {MODELS.map((m) => {
            const active = activeModel === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  onModelChange(m.id);
                  setSubmittedRef("");
                  setError("");
                }}
                className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                  active
                    ? "bg-[#441014] text-white border-[#441014] shadow-sm"
                    : "bg-white text-navy border-slate-200 hover:border-crimson/40"
                }`}
              >
                <p className="text-sm font-bold">{m.label}</p>
                <p className={`text-xs mt-0.5 ${active ? "text-slate-300" : "text-slate-500"}`}>
                  {m.subtitle}
                </p>
              </button>
            );
          })}
        </div>

        <div className="max-w-3xl mx-auto bg-white border border-slate-200 rounded-2xl p-5 sm:p-8 shadow-xs">
          {submittedRef ? (
            <div className="text-center py-8 space-y-3">
              <div className="h-14 w-14 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto">
                <CheckCircle2 className="h-7 w-7 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-navy">Application Submitted!</h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                We&apos;ve sent a confirmation email with your reference ID. An Authorised
                Relationship Manager will reach out to guide your onboarding.
              </p>
              <div className="inline-block px-5 py-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-[11px] uppercase tracking-wider text-slate-500">Reference ID</p>
                <p className="text-lg font-extrabold text-crimson mt-0.5">{submittedRef}</p>
              </div>
              <div className="pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setSubmittedRef("")}
                  className="rounded-lg"
                >
                  Submit Another Application
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="pb-3 border-b border-slate-100">
                <h3 className="text-lg font-bold text-navy">
                  {activeModel === "LOM"
                    ? "Apply for Lead Only Model Partnership"
                    : activeModel === "LAM"
                    ? "Apply for Lead to Admission Model Partnership"
                    : "Become an Edupreneur. Build Your Independent Education Business."}
                </h3>
                {activeModel === "EDUPRENEUR" && (
                  <p className="text-xs text-slate-500 mt-1">
                    Join the Compare Degree Edupreneur Network and get the support,
                    technology and admission infrastructure required to work as an
                    independent education counselor.
                  </p>
                )}
              </div>

              {error && (
                <div className="flex items-center gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Honeypot anti-spam */}
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.websiteTrap}
                onChange={(e) => update("websiteTrap", e.target.value)}
                className="hidden"
                aria-hidden="true"
              />

              {/* Common Contact Info */}
              <div className="grid sm:grid-cols-2 gap-3.5">
                <div>
                  <label className={labelCls}>Full Name *</label>
                  <input required type="text" value={form.fullName} onChange={(e) => update("fullName", e.target.value)} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>
                    {activeModel === "EDUPRENEUR"
                      ? "Current Organization (optional)"
                      : activeModel === "LAM"
                      ? "Business / Organization Name *"
                      : "Business / Organization Name (optional)"}
                  </label>
                  <input
                    required={activeModel === "LAM"}
                    type="text"
                    value={form.organizationName}
                    onChange={(e) => update("organizationName", e.target.value)}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Email Address *</label>
                  <input required type="email" value={form.email} onChange={(e) => update("email", e.target.value)} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Mobile Number *</label>
                  <input required type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>WhatsApp Number</label>
                  <input type="tel" value={form.whatsapp} onChange={(e) => update("whatsapp", e.target.value)} className={inputCls} />
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className={labelCls}>City *</label>
                    <input required type="text" value={form.city} onChange={(e) => update("city", e.target.value)} className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>State *</label>
                    <input required type="text" value={form.state} onChange={(e) => update("state", e.target.value)} className={inputCls} />
                  </div>
                </div>
              </div>

              {/* LOM-specific fields */}
              {activeModel === "LOM" && (
                <div className="grid sm:grid-cols-2 gap-3.5 pt-2 border-t border-slate-100">
                  <div>
                    <label className={labelCls}>Country</label>
                    <input type="text" value={form.country} onChange={(e) => update("country", e.target.value)} className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>Type of Business</label>
                    <input type="text" placeholder="Agency, Freelancer, Portal..." value={form.typeOfBusiness} onChange={(e) => update("typeOfBusiness", e.target.value)} className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>Marketing Experience</label>
                    <input type="text" placeholder="e.g. 2+ Years in Meta/Google Ads" value={form.marketingExperience} onChange={(e) => update("marketingExperience", e.target.value)} className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>Lead Generation Experience</label>
                    <input type="text" value={form.leadGenExperience} onChange={(e) => update("leadGenExperience", e.target.value)} className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>Monthly Expected Lead Volume</label>
                    <input type="text" placeholder="e.g. 100 – 500 leads" value={form.monthlyLeadVolume} onChange={(e) => update("monthlyLeadVolume", e.target.value)} className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>Existing Marketing Channels</label>
                    <input type="text" placeholder="SEO, Paid Ads, Social Media..." value={form.marketingChannels} onChange={(e) => update("marketingChannels", e.target.value)} className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>Website / Portfolio (optional)</label>
                    <input type="url" value={form.websiteUrl} onChange={(e) => update("websiteUrl", e.target.value)} className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>Preferred Working Model</label>
                    <input type="text" placeholder="CPL / Hybrid / API Integration" value={form.preferredWorkingModel} onChange={(e) => update("preferredWorkingModel", e.target.value)} className={inputCls} />
                  </div>
                </div>
              )}

              {/* LAM-specific fields */}
              {activeModel === "LAM" && (
                <div className="grid sm:grid-cols-2 gap-3.5 pt-2 border-t border-slate-100">
                  <div className="sm:col-span-2">
                    <label className={labelCls}>Business Address (optional)</label>
                    <input type="text" value={form.businessAddress} onChange={(e) => update("businessAddress", e.target.value)} className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>Years of Experience</label>
                    <input type="text" value={form.yearsOfExperience} onChange={(e) => update("yearsOfExperience", e.target.value)} className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>Number of Counselors</label>
                    <input type="text" value={form.numberOfCounselors} onChange={(e) => update("numberOfCounselors", e.target.value)} className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>Education Counseling Experience</label>
                    <input type="text" value={form.counselingExperience} onChange={(e) => update("counselingExperience", e.target.value)} className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>Monthly Expected Admissions</label>
                    <input type="text" placeholder="e.g. 10 – 50 admissions" value={form.monthlyExpectedAdmissions} onChange={(e) => update("monthlyExpectedAdmissions", e.target.value)} className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>Current Student Network</label>
                    <input type="text" value={form.studentNetwork} onChange={(e) => update("studentNetwork", e.target.value)} className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>University Partnership Experience</label>
                    <input type="text" value={form.universityPartnershipExp} onChange={(e) => update("universityPartnershipExp", e.target.value)} className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>Marketing Capabilities</label>
                    <input type="text" value={form.marketingCapabilities} onChange={(e) => update("marketingCapabilities", e.target.value)} className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>Existing Education Business?</label>
                    <select value={form.existingEducationBusiness} onChange={(e) => update("existingEducationBusiness", e.target.value)} className={inputCls}>
                      <option>Yes</option>
                      <option>No</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelCls}>Website (optional)</label>
                    <input type="url" value={form.websiteUrl} onChange={(e) => update("websiteUrl", e.target.value)} className={inputCls} />
                  </div>
                </div>
              )}

              {/* Edupreneur-specific fields */}
              {activeModel === "EDUPRENEUR" && (
                <div className="grid sm:grid-cols-2 gap-3.5 pt-2 border-t border-slate-100">
                  <div>
                    <label className={labelCls}>Country</label>
                    <input type="text" value={form.country} onChange={(e) => update("country", e.target.value)} className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>Current Profession</label>
                    <input type="text" placeholder="Counselor, Educator, Marketer..." value={form.currentProfession} onChange={(e) => update("currentProfession", e.target.value)} className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>Professional Background</label>
                    <input type="text" value={form.professionalBackground} onChange={(e) => update("professionalBackground", e.target.value)} className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>Education Qualification</label>
                    <input type="text" value={form.educationQualification} onChange={(e) => update("educationQualification", e.target.value)} className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>Years of Experience</label>
                    <input type="text" value={form.yearsOfExperience} onChange={(e) => update("yearsOfExperience", e.target.value)} className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>Currently an Education Counselor?</label>
                    <select value={form.isCurrentCounselor} onChange={(e) => update("isCurrentCounselor", e.target.value)} className={inputCls}>
                      <option>Yes</option>
                      <option>No</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelCls}>Existing Student Network</label>
                    <input type="text" value={form.studentNetwork} onChange={(e) => update("studentNetwork", e.target.value)} className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>Expected Monthly Inquiries</label>
                    <input type="text" value={form.monthlyLeadVolume} onChange={(e) => update("monthlyLeadVolume", e.target.value)} className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>Preferred Degree Categories</label>
                    <input type="text" placeholder="Online MBA, MCA, BBA, BCA..." value={form.preferredDegreeCategories} onChange={(e) => update("preferredDegreeCategories", e.target.value)} className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>How Did You Hear About Us?</label>
                    <input type="text" value={form.heardAboutUs} onChange={(e) => update("heardAboutUs", e.target.value)} className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>LinkedIn Profile (optional)</label>
                    <input type="url" value={form.linkedinUrl} onChange={(e) => update("linkedinUrl", e.target.value)} className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>Website / Social Media (optional)</label>
                    <input type="url" value={form.websiteUrl} onChange={(e) => update("websiteUrl", e.target.value)} className={inputCls} />
                  </div>
                </div>
              )}

              {/* Additional Info */}
              <div>
                <label className={labelCls}>Additional Information / Message</label>
                <textarea
                  rows={3}
                  value={form.additionalInfo}
                  onChange={(e) => update("additionalInfo", e.target.value)}
                  placeholder="Share any relevant details about your network or goals..."
                  className="w-full p-3 rounded-lg border border-slate-200 bg-white text-sm outline-none focus:border-navy resize-none"
                />
              </div>

              {/* Document Upload */}
              <div>
                <label className={labelCls}>
                  {activeModel === "EDUPRENEUR"
                    ? "Upload Identity / Professional Documents (optional)"
                    : "Upload Business Documents (optional)"}
                </label>
                {form.documentName ? (
                  <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs">
                    <span className="inline-flex items-center gap-2 text-navy font-medium truncate">
                      <FileText className="h-4 w-4 text-crimson shrink-0" />
                      {form.documentName}
                    </span>
                    <button
                      type="button"
                      onClick={() => setForm((p) => ({ ...p, documentName: "", documentUrl: "" }))}
                      className="text-slate-400 hover:text-red-500 ml-2"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <label className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-dashed border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-600 cursor-pointer">
                    {uploading ? <Loader2 className="h-4 w-4 animate-spin text-crimson" /> : <Upload className="h-4 w-4 text-slate-500" />}
                    {uploading ? "Uploading..." : "Attach PDF, JPG, or PNG (max 5 MB)"}
                    <input type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={handleFileUpload} className="hidden" />
                  </label>
                )}
              </div>

              {/* Consents */}
              <div className="space-y-2 pt-1">
                <label className="flex items-start gap-2 text-xs text-slate-600">
                  <input
                    required
                    type="checkbox"
                    checked={form.consentAccepted}
                    onChange={(e) => update("consentAccepted", e.target.checked)}
                    className="mt-0.5 accent-crimson"
                  />
                  <span>
                    I agree to the Compare Degree privacy policy and applicable partner terms.
                  </span>
                </label>
                <label className="flex items-start gap-2 text-xs text-slate-600">
                  <input
                    required
                    type="checkbox"
                    checked={form.contactAuthorized}
                    onChange={(e) => update("contactAuthorized", e.target.checked)}
                    className="mt-0.5 accent-crimson"
                  />
                  <span>
                    I authorize Compare Degree to contact me regarding my partnership application.
                  </span>
                </label>
              </div>

              <Button
                type="submit"
                disabled={submitting}
                className="w-full h-11 rounded-xl bg-crimson hover:bg-crimson-dark text-white font-semibold text-sm cursor-pointer"
              >
                {submitting && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
                {activeModel === "LOM"
                  ? "Submit LOM Application"
                  : activeModel === "LAM"
                  ? "Submit LAM Application"
                  : "Join as an Edupreneur"}
                {!submitting && <ArrowRight className="ml-2 h-4 w-4" />}
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
