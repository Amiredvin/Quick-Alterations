import React, { useState } from "react";
import { X, Calendar as CalIcon, Clock, CheckCircle2, ChevronRight, User, Phone, Mail, Award, MessageSquare } from "lucide-react";
import { SERVICES } from "../data";
import { BookingState } from "../types";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preSelectedServiceId?: string;
}

export default function BookingModal({
  isOpen,
  onClose,
  preSelectedServiceId
}: BookingModalProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [form, setForm] = useState<BookingState>({
    serviceId: preSelectedServiceId || SERVICES[0].id,
    date: "",
    timeSlot: "",
    name: "",
    email: "",
    phone: "",
    notes: "",
    completed: false,
  });

  if (!isOpen) return null;

  const currentYear = 2026;
  const daysInMonth = [
    { day: "Mon", date: "22", fullDate: `2026-06-22` },
    { day: "Tue", date: "23", fullDate: `2026-06-23` },
    { day: "Wed", date: "24", fullDate: `2026-06-24` },
    { day: "Thu", date: "25", fullDate: `2026-06-25` },
    { day: "Fri", date: "26", fullDate: `2026-06-26` },
    { day: "Sat", date: "27", fullDate: `2026-06-27` },
    { day: "Mon", date: "29", fullDate: `2026-06-29` },
    { day: "Tue", date: "30", fullDate: `2026-06-30` },
  ];

  const timeSlots = ["09:00 AM", "10:30 AM", "12:00 PM", "2:00 PM", "3:30 PM", "5:00 PM"];

  const handleServiceSelect = (id: string) => {
    setForm({ ...form, serviceId: id });
    setStep(2);
  };

  const handleDateTimeConfirm = () => {
    if (form.date && form.timeSlot) {
      setStep(3);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.name && form.email && form.phone) {
      const generatedToken = "AUR-" + Math.floor(Math.random() * 90000 + 10000);
      setForm({
         ...form,
         completed: true,
         appointmentId: generatedToken
      });
      setStep(4);
    }
  };

  const selectedServiceObj = SERVICES.find(s => s.id === form.serviceId);

  return (
    <div id="booking-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
      <div id="booking-modal-container" className="relative w-full max-w-2xl bg-[#0A0A0A] border border-[#F5F5F4]/10 text-[#F5F5F4] shadow-2xl overflow-hidden rounded-none my-auto">
        
        {/* Header bar */}
        <div className="flex items-center justify-between p-6 border-b border-[#F5F5F4]/10">
          <div>
            <h3 className="font-sans font-bold uppercase text-[#F5F5F4] text-xs tracking-[0.25em]">
              Fitting Commission Studio
            </h3>
            <p className="font-sans text-[11px] text-[#F5F5F4]/55 mt-1.5 font-light">
              {step === 1 && "Select bespoke service pattern"}
              {step === 2 && "Coordinate measurement calendar date"}
              {step === 3 && "Submit custom measurements dossier"}
              {step === 4 && "Commission record established"}
            </p>
          </div>
          <button
            id="close-booking-modal-btn"
            onClick={onClose}
            className="text-[#F5F5F4]/50 hover:text-white transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Step Progress Tracker */}
        <div className="bg-[#111111] px-6 py-3 flex justify-between border-b border-[#F5F5F4]/10 font-mono text-[9px] tracking-widest text-[#F5F5F4]/30 select-none">
          <span className={step >= 1 ? "text-white font-bold" : ""}>1. SERVICE</span>
          <ChevronRight size={10} className="text-[#F5F5F4]/20" />
          <span className={step >= 2 ? "text-white font-bold" : ""}>2. SCHEDULE</span>
          <ChevronRight size={10} className="text-[#F5F5F4]/20" />
          <span className={step >= 3 ? "text-white font-bold" : ""}>3. DOSSIER</span>
          <ChevronRight size={10} className="text-[#F5F5F4]/20" />
          <span className={step >= 4 ? "text-white font-bold" : ""}>4. ASSURED</span>
        </div>

        <div className="p-6 overflow-y-auto max-h-[70vh]">
          {/* STEP 1: SERVICE CHOICE */}
          {step === 1 && (
            <div className="grid grid-cols-1 gap-3">
              {SERVICES.map((s) => (
                <button
                  id={`booking-service-choice-${s.id}`}
                  key={s.id}
                  onClick={() => handleServiceSelect(s.id)}
                  className={`group text-left p-4.5 border transition-all duration-300 flex items-center justify-between cursor-pointer rounded-none outline-none ${
                    form.serviceId === s.id
                      ? "border-[#F5F5F4] bg-[#111111]"
                      : "border-[#F5F5F4]/10 hover:border-[#F5F5F4]/30 hover:bg-[#111111]/30"
                  }`}
                >
                  <div>
                    <h4 className="font-sans text-xs tracking-widest font-bold text-white group-hover:text-white transition-colors uppercase">
                      {s.name}
                    </h4>
                    <p className="font-sans text-[11px] text-[#F5F5F4]/60 mt-1 font-light">
                      {s.subtitle}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="font-mono text-xs text-white font-bold block">
                      £{s.price}+
                    </span>
                    <p className="font-mono text-[8px] text-[#F5F5F4]/40 uppercase mt-1 tracking-wider">
                      {s.id === "alterations" ? "1-week" : `${s.deliveryWeeks}-weeks`}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* STEP 2: DATE & TIME SELECTOR */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <label className="block text-[9px] uppercase tracking-[0.25em] text-[#F5F5F4]/40 mb-3 font-mono">
                  Select Fitting Date (June 2026)
                </label>
                <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                  {daysInMonth.map((dayObj) => (
                    <button
                      id={`calendar-date-${dayObj.date}`}
                      key={dayObj.date}
                      type="button"
                      onClick={() => setForm({ ...form, date: dayObj.fullDate })}
                      className={`p-3 text-center border transition-all cursor-pointer rounded-none outline-none ${
                        form.date === dayObj.fullDate
                          ? "border-[#F5F5F4] bg-[#F5F5F4] text-[#0A0A0A] font-bold"
                          : "border-[#F5F5F4]/10 text-[#F5F5F4]/60 hover:border-[#F5F5F4]/30 hover:bg-[#111111]"
                      }`}
                    >
                      <p className="text-[9px] uppercase font-mono tracking-wider opacity-65">{dayObj.day}</p>
                      <p className="text-xs font-bold font-sans mt-1">{dayObj.date}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[9px] uppercase tracking-[0.25em] text-[#F5F5F4]/40 mb-3 font-mono">
                  Select Fitting Time Slot
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {timeSlots.map((slot) => (
                    <button
                      id={`calendar-slot-${slot.replace(/\s/g, '-')}`}
                      key={slot}
                      type="button"
                      onClick={() => setForm({ ...form, timeSlot: slot })}
                      className={`p-2 w-full text-center border text-[10px] font-mono transition-all cursor-pointer rounded-none ${
                        form.timeSlot === slot
                          ? "border-[#F5F5F4] bg-[#111111] text-white font-bold"
                          : "border-[#F5F5F4]/10 text-[#F5F5F4]/60 hover:border-[#F5F5F4]/30 hover:bg-[#111111]"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex justify-between items-center pt-5 border-t border-[#F5F5F4]/10">
                <button
                  id="date-step-back-btn"
                  onClick={() => setStep(1)}
                  className="text-[#F5F5F4]/50 hover:text-white uppercase font-mono text-[9px] tracking-wider cursor-pointer transition-colors duration-150"
                >
                  &larr; Back to Services
                </button>
                <button
                  id="date-step-forward-btn"
                  onClick={handleDateTimeConfirm}
                  disabled={!form.date || !form.timeSlot}
                  className={`px-6 py-3 font-sans text-[10px] uppercase tracking-widest font-bold rounded-none ${
                    form.date && form.timeSlot
                      ? "bg-[#F5F5F4] text-[#0A0A0A] hover:bg-[#F5F5F4]/90 cursor-pointer"
                      : "bg-[#111111] text-[#F5F5F4]/35 border border-[#F5F5F4]/10 cursor-not-allowed"
                  }`}
                >
                  Continue to Dossier
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: DOSSIER DETAIL INPUTS */}
          {step === 3 && (
            <form id="booking-dossier-form" onSubmit={handleSubmit} className="space-y-4">
              <div className="bg-[#111111] p-3.5 border border-[#F5F5F4]/10 flex gap-4 items-center rounded-none">
                <CalIcon className="text-[#F5F5F4]/60" size={16} />
                <div className="text-[11px] font-mono text-[#F5F5F4]/70">
                  <p className="font-bold text-white">Target Session Summary</p>
                  <p className="mt-0.5">Service: {selectedServiceObj?.name}</p>
                  <p>Date: {form.date} &bull; Time: {form.timeSlot}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="customer-name" className="block text-[9px] uppercase tracking-wider text-[#F5F5F4]/50 mb-1.5 font-mono">
                    Representative Name *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 text-[#F5F5F4]/30" size={13} />
                    <input
                      id="customer-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. Julian Thorne"
                      className="w-full bg-[#111111] border border-[#F5F5F4]/10 pl-9 pr-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#F5F5F4] transition-colors rounded-none placeholder:text-[#F5F5F4]/20"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="customer-email" className="block text-[9px] uppercase tracking-wider text-[#F5F5F4]/50 mb-1.5 font-mono">
                    Secure Email *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 text-[#F5F5F4]/30" size={13} />
                    <input
                      id="customer-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="e.g. julian@chambers.com"
                      className="w-full bg-[#111111] border border-[#F5F5F4]/10 pl-9 pr-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#F5F5F4] transition-colors rounded-none placeholder:text-[#F5F5F4]/20"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="customer-phone" className="block text-[9px] uppercase tracking-wider text-[#F5F5F4]/50 mb-1.5 font-mono">
                  Direct Line Phone *
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 text-[#F5F5F4]/30" size={13} />
                  <input
                    id="customer-phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="e.g. +44 7911 123456"
                    className="w-full bg-[#111111] border border-[#F5F5F4]/10 pl-9 pr-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#F5F5F4] transition-colors rounded-none placeholder:text-[#F5F5F4]/20"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="customer-notes" className="block text-[9px] uppercase tracking-wider text-[#F5F5F4]/50 mb-1.5 font-mono">
                  Skeletomap Notes / Posture or Fabric Requests
                </label>
                <div className="relative">
                  <MessageSquare className="absolute left-3 top-3 text-[#F5F5F4]/30" size={13} />
                  <textarea
                    id="customer-notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="E.g. Seeking high-density charcoal flannel double-breasted. Sloped left shoulder posture."
                    className="w-full bg-[#111111] border border-[#F5F5F4]/10 pl-9 pr-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#F5F5F4] transition-colors rounded-none placeholder:text-[#F5F5F4]/20 resize-none font-light"
                  />
                </div>
              </div>

              {/* Guarantee badge */}
              <div className="bg-[#111111] p-3.5 flex gap-2 border border-[#F5F5F4]/10 mt-2 rounded-none">
                <Award className="text-[#F5F5F4]/60 shrink-0" size={16} />
                <p className="text-[10px] text-[#F5F5F4]/50 font-sans leading-relaxed font-light">
                  <strong>Aurelius Guarantee:</strong> Your initial physical assessment maps out a permanent paper profile, saving sizing requirements for quick modular commissions in future years.
                </p>
              </div>

              {/* Action buttons */}
              <div className="flex justify-between items-center pt-5 border-t border-[#F5F5F4]/10">
                <button
                  id="dossier-step-back-btn"
                  type="button"
                  onClick={() => setStep(2)}
                  className="text-[#F5F5F4]/50 hover:text-white uppercase font-mono text-[9px] tracking-wider cursor-pointer transition-colors duration-150"
                >
                  &larr; Back to Schedule
                </button>
                <button
                  id="dossier-submit-btn"
                  type="submit"
                  className="bg-[#F5F5F4] text-[#0A0A0A] hover:bg-[#F5F5F4]/90 font-sans text-[10px] uppercase tracking-widest font-bold px-6 py-3.5 rounded-none cursor-pointer transition-colors duration-200"
                >
                  Commission Fitting Profile
                </button>
              </div>
            </form>
          )}

          {/* STEP 4: ASSURED CONFIRMATION STATE */}
          {step === 4 && (
            <div id="booking-success-view" className="text-center py-8 space-y-6">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-white/10 border border-[#F5F5F4]/30 text-white mb-2">
                <CheckCircle2 size={24} />
              </div>

              <div className="space-y-2">
                <h4 className="font-sans text-sm tracking-widest font-bold text-white uppercase">
                  Bespoke Commission Assured
                </h4>
                <p className="text-[#F5F5F4]/60 text-xs sm:text-[13px] max-w-sm mx-auto font-light leading-relaxed">
                  We have secured your exclusive master tailor appointment. A formal welcome dossier and travel itinerary has been registered.
                </p>
              </div>

              {/* Summary card */}
              <div className="bg-[#111111] border border-[#F5F5F4]/10 p-5 rounded-none max-w-sm mx-auto text-left space-y-2.5 font-mono text-[10px] text-[#F5F5F4]/70">
                <div className="flex justify-between border-b border-[#F5F5F4]/10 pb-2">
                  <span className="text-[#F5F5F4]/40">APPOINTMENT TOKEN</span>
                  <span className="text-white font-bold">{form.appointmentId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#F5F5F4]/40">Service Assigned</span>
                  <span className="text-[#F5F5F4]/80">{selectedServiceObj?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#F5F5F4]/40">Scheduled Fitting</span>
                  <span className="text-white">{form.date} &bull; {form.timeSlot}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#F5F5F4]/40">Registered Client</span>
                  <span className="text-white">{form.name}</span>
                </div>
                <div className="flex justify-between border-t border-[#F5F5F4]/5 pt-2 text-[9px]">
                  <span className="text-[#F5F5F4]/40">Expected Draft Date</span>
                  <span className="text-[#F5F5F4]/60">
                    {form.serviceId === "alterations" 
                      ? "Ready on arrival" 
                      : `~4 weeks from fitting`}
                  </span>
                </div>
              </div>

              <p className="text-[9px] text-[#F5F5F4]/35 font-mono uppercase tracking-wider">
                Address: 48 Bruton Place, Mayfair, London W1J 6NP &bull; Tel: +44 20 7493 2595
              </p>

              <button
                id="success-dismiss-btn"
                onClick={onClose}
                className="bg-[#F5F5F4] text-[#0A0A0A] hover:bg-[#F5F5F4]/90 font-sans text-[10px] uppercase tracking-widest font-bold px-8 py-4 rounded-none cursor-pointer transition-colors duration-200"
              >
                Return to Showroom
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
