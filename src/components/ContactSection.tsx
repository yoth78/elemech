import React, { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";
import { COMPANY_INFO } from "@/data/companyData";

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    organization: "",
    email: "",
    phone: "",
    discipline: "Water Pumps & Pressure Boosting",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClasses = "w-full px-4 py-3 rounded-lg border border-[#e0e0da] dark:border-[#2a2f38] bg-white dark:bg-[#0d1117] text-[#1a1a1a] dark:text-white text-sm focus:border-[#267365] dark:focus:border-[#38b29b] focus:ring-1 focus:ring-[#267365]/20 dark:focus:ring-[#38b29b]/20 outline-none transition-colors";

  return (
    <section id="contact" className="py-28 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-[#267365] dark:bg-[#38b29b]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#267365] dark:text-[#38b29b]">
              Get in Touch
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1a1a1a] dark:text-white tracking-tight leading-tight">
            Consult with Our
            <br />Engineering Team
          </h2>
          <p className="mt-4 text-[#666] dark:text-[#999] leading-relaxed">
            Request a hydraulic survey, discuss specifications, or submit a formal tender.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Contact Info */}
          <div className="lg:col-span-5">
            <div className="rounded-lg border border-[#e8e8e2] dark:border-[#1e2530] bg-[#1a1a1a] dark:bg-[#111820] p-8 space-y-6 text-white">
              <h3 className="text-xl font-bold">Headquarters</h3>
              <p className="text-xs text-[#999] leading-relaxed">
                Operating nationwide. Our Addis Ababa desk coordinates technical surveys, procurement, and installations.
              </p>

              <div className="space-y-5 pt-2">
                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-lg bg-[#267365]/15 text-[#38b29b] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-semibold uppercase tracking-wider text-[#666] mb-1">Office</h4>
                    <p className="text-sm font-medium">{COMPANY_INFO.headquarters}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-lg bg-[#267365]/15 text-[#38b29b] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-semibold uppercase tracking-wider text-[#666] mb-1">Phone</h4>
                    <a href={`tel:${COMPANY_INFO.phones[0].replace(/\s+/g, '')}`} className="block text-sm font-medium hover:text-[#38b29b] transition-colors">
                      {COMPANY_INFO.phones[0]}
                    </a>
                    <a href={`tel:${COMPANY_INFO.phones[1].replace(/\s+/g, '')}`} className="block text-sm font-medium hover:text-[#38b29b] transition-colors">
                      {COMPANY_INFO.phones[1]}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-lg bg-[#267365]/15 text-[#38b29b] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-semibold uppercase tracking-wider text-[#666] mb-1">Email</h4>
                    <a href={`mailto:${COMPANY_INFO.emails[0]}`} className="block text-sm text-[#38b29b] hover:underline">
                      {COMPANY_INFO.emails[0]}
                    </a>
                    <a href={`mailto:${COMPANY_INFO.emails[1]}`} className="block text-xs text-[#888] hover:underline">
                      {COMPANY_INFO.emails[1]}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-lg bg-[#267365]/15 text-[#38b29b] flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-semibold uppercase tracking-wider text-[#666] mb-1">Hours</h4>
                    <p className="text-xs text-[#ccc]">{COMPANY_INFO.hours}</p>
                    <p className="text-xs text-[#38b29b] font-medium mt-0.5">{COMPANY_INFO.emergency}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-lg bg-white dark:bg-[#111820] border border-[#e8e8e2] dark:border-[#1e2530]">
              <h3 className="text-xl font-bold text-[#1a1a1a] dark:text-white mb-1">
                Engineering Inquiry
              </h3>
              <p className="text-xs text-[#999] mb-6">
                Provide your project parameters. An engineer will respond within 24 hours.
              </p>

              {submitted ? (
                <div className="p-6 rounded-lg bg-[#267365]/5 dark:bg-[#38b29b]/5 border border-[#267365]/20 dark:border-[#38b29b]/20 text-center space-y-3 animate-fade-in-up">
                  <div className="w-12 h-12 rounded-full bg-[#267365] dark:bg-[#38b29b] text-white dark:text-[#0d1117] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-bold text-[#1a1a1a] dark:text-white">
                    Inquiry Received
                  </h4>
                  <p className="text-sm text-[#666] dark:text-[#999] max-w-md mx-auto">
                    Thank you, <strong>{formData.name}</strong>. We'll contact you at <strong>{formData.email}</strong> regarding <strong>{formData.discipline}</strong>.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: "",
                        organization: "",
                        email: "",
                        phone: "",
                        discipline: "Water Pumps & Pressure Boosting",
                        message: "",
                      });
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-[#267365] dark:bg-[#38b29b] text-white dark:text-[#0d1117] text-xs font-semibold hover:opacity-90"
                  >
                    New Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold uppercase tracking-wider text-[#555] dark:text-[#999]">
                        Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Eng. Dawit Alemu"
                        className={inputClasses}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold uppercase tracking-wider text-[#555] dark:text-[#999]">
                        Organization
                      </label>
                      <input
                        type="text"
                        value={formData.organization}
                        onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                        placeholder="e.g. International NGO Mission"
                        className={inputClasses}
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold uppercase tracking-wider text-[#555] dark:text-[#999]">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@organization.com"
                        className={inputClasses}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold uppercase tracking-wider text-[#555] dark:text-[#999]">
                        Phone *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+251 9..."
                        className={inputClasses}
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-[#555] dark:text-[#999]">
                      Discipline *
                    </label>
                    <select
                      value={formData.discipline}
                      onChange={(e) => setFormData({ ...formData, discipline: e.target.value })}
                      className={inputClasses}
                    >
                      <option>Water Pumps & Pressure Boosting</option>
                      <option>Solar Water Pumping & Renewable Energy</option>
                      <option>Water Treatment & RO Membrane Plants</option>
                      <option>Fire Protection & Wet Sprinkler Systems</option>
                      <option>HVAC & Mechanical Climate Ventilation</option>
                      <option>Diesel Generators & ATS Automatic Transfer</option>
                      <option>Full Turnkey Electro-Mechanical Contracting</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-[#555] dark:text-[#999]">
                      Project Details *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Specify capacity, flow rate, borehole depth, kVA rating, location, or deadline..."
                      className={inputClasses}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-lg bg-[#267365] dark:bg-[#38b29b] text-white dark:text-[#0d1117] text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Inquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
