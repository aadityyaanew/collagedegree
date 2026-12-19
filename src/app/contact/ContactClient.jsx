"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Clock,
  CheckCircle2,
  Loader2,
  ShieldCheck,
  Headphones,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { submitCounsellingData } from "@/lib/leadService";

const WHATSAPP_URL =
  "https://wa.me/918377959878?text=Hi%2C%20I%20would%20like%20free%20counselling%20from%20Compare%20Degree.";

export default function ContactClient() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    const formData = new FormData(e.target);
    const data = {
      name: formData.get("name"),
      phone: formData.get("phone"),
      email: formData.get("email"),
      preferredCourse: formData.get("course") || "General Counselling",
      message: formData.get("message"),
      source: "Contact Us Page",
      answersSummary: { message: formData.get("message") },
    };

    try {
      await submitCounsellingData(data);
      setSubmitted(true);
      e.target.reset();
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again or call us directly.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-slate-50">
        {/* Hero Band */}
        <section className="bg-[#441014] text-white pt-14 sm:pt-20 pb-20 sm:pb-24">
          <div className="container-main text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-rose-100 text-xs font-semibold uppercase tracking-wider mb-4">
              <Headphones className="h-3.5 w-3.5" />
              100% Free Counselling
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
              Get in Touch
            </h1>
            <p className="text-sm sm:text-lg text-rose-100/85 leading-relaxed max-w-2xl mx-auto">
              Have questions about an online degree, fees, scholarships, or
              choosing the right university? Our advisors are ready to help.
            </p>
          </div>
        </section>

        {/* Overlapping Quick Contact Cards */}
        <section className="container-main -mt-10 sm:-mt-12 relative z-10 mb-10 sm:mb-14">
          <div className="grid sm:grid-cols-3 gap-4">
            <a
              href="tel:+918377959878"
              className="group bg-white rounded-2xl border border-slate-200 hover:border-crimson/40 p-5 shadow-sm hover:shadow-md transition-all flex items-center gap-4"
            >
              <div className="h-12 w-12 rounded-xl bg-crimson-50 text-crimson group-hover:bg-crimson group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                <Phone className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Call Us
                </p>
                <p className="text-sm sm:text-base font-bold text-navy truncate">
                  +91 8377959878
                </p>
              </div>
            </a>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white rounded-2xl border border-slate-200 hover:border-emerald-300 p-5 shadow-sm hover:shadow-md transition-all flex items-center gap-4"
            >
              <div className="h-12 w-12 rounded-xl bg-emerald-50 group-hover:bg-[#25D366] flex items-center justify-center shrink-0 transition-colors">
                <svg
                  className="h-5 w-5 fill-emerald-600 group-hover:fill-white transition-colors"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  WhatsApp Chat
                </p>
                <p className="text-sm sm:text-base font-bold text-navy truncate">
                  Chat with Advisor
                </p>
              </div>
            </a>

            <a
              href="mailto:info@comparedegree.com"
              className="group bg-white rounded-2xl border border-slate-200 hover:border-crimson/40 p-5 shadow-sm hover:shadow-md transition-all flex items-center gap-4"
            >
              <div className="h-12 w-12 rounded-xl bg-crimson-50 text-crimson group-hover:bg-crimson group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                <Mail className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Email Us
                </p>
                <p className="text-sm sm:text-base font-bold text-navy truncate">
                  info@comparedegree.com
                </p>
              </div>
            </a>
          </div>
        </section>

        {/* Main Content Grid */}
        <section className="container-main pb-16 sm:pb-24">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left Office Info */}
            <div className="lg:col-span-5 space-y-5">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-crimson mb-1.5">
                    Our Office
                  </p>
                  <h2 className="text-2xl font-extrabold text-navy">
                    Visit or Reach Out
                  </h2>
                </div>

                <div className="space-y-5">
                  <div className="flex items-start gap-3.5">
                    <div className="h-10 w-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-crimson shrink-0">
                      <MapPin className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-navy">Head Office</p>
                      <p className="text-sm text-slate-600 leading-relaxed mt-0.5">
                        Spectrum@Metro, Plot C &amp; D Gardenia Gateway, Sector
                        75, Noida - 201316
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="h-10 w-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-crimson shrink-0">
                      <Clock className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-navy">
                        Counselling Hours
                      </p>
                      <p className="text-sm text-slate-600 mt-0.5">
                        Monday – Sunday &middot; 9:00 AM – 8:00 PM IST
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-5 border-t border-slate-100 space-y-2.5">
                  {[
                    "Average callback time under 15 minutes",
                    "Unbiased guidance across UGC-approved universities",
                    "Zero hidden fees & no spam calls",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Contact Form */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-9">
                {submitted ? (
                  <div className="py-12 text-center space-y-3">
                    <div className="h-14 w-14 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="h-7 w-7 text-emerald-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-navy">
                      Message Received!
                    </h3>
                    <p className="text-sm text-slate-600 max-w-md mx-auto">
                      Thank you for reaching out. Our senior career advisor will
                      contact you shortly.
                    </p>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setSubmitted(false)}
                      className="mt-2 rounded-xl"
                    >
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <>
                    <div className="mb-6">
                      <h2 className="text-2xl font-extrabold text-navy mb-1">
                        Send us a message
                      </h2>
                      <p className="text-sm text-slate-500">
                        Share your query and our team will get back to you
                        shortly.
                      </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                      {error && (
                        <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                          {error}
                        </p>
                      )}

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Full Name *
                          </label>
                          <input
                            required
                            name="name"
                            type="text"
                            placeholder="Enter your full name"
                            className="w-full h-11 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:bg-white focus:border-crimson focus:ring-2 focus:ring-crimson/15 transition-all"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Phone Number *
                          </label>
                          <input
                            required
                            name="phone"
                            type="tel"
                            placeholder="+91 10-digit number"
                            className="w-full h-11 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:bg-white focus:border-crimson focus:ring-2 focus:ring-crimson/15 transition-all"
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Email Address *
                          </label>
                          <input
                            required
                            name="email"
                            type="email"
                            placeholder="you@example.com"
                            className="w-full h-11 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:bg-white focus:border-crimson focus:ring-2 focus:ring-crimson/15 transition-all"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Course Interested In
                          </label>
                          <select
                            name="course"
                            defaultValue="General Counselling"
                            className="w-full h-11 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:bg-white focus:border-crimson focus:ring-2 focus:ring-crimson/15 transition-all"
                          >
                            {[
                              "General Counselling",
                              "MBA",
                              "MCA",
                              "BBA",
                              "BCA",
                              "B.Com",
                              "M.Com",
                              "BA",
                              "MA",
                              "Executive Program",
                            ].map((c) => (
                              <option key={c} value={c}>
                                {c}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Your Message *
                        </label>
                        <textarea
                          required
                          name="message"
                          rows={4}
                          placeholder="Tell us which universities, courses, or scholarship options you'd like help with..."
                          className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:bg-white focus:border-crimson focus:ring-2 focus:ring-crimson/15 transition-all resize-none"
                        />
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                        <Button
                          type="submit"
                          disabled={submitting}
                          className="bg-crimson hover:bg-crimson-dark text-white font-semibold rounded-xl px-8 h-12 w-full sm:w-auto cursor-pointer"
                        >
                          {submitting ? (
                            <>
                              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                              Sending...
                            </>
                          ) : (
                            <>
                              <Send className="w-4 h-4 mr-2" />
                              Send Message
                            </>
                          )}
                        </Button>
                        <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 justify-center">
                          <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
                          Your details are kept private
                        </span>
                      </div>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
