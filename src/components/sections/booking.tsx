"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, User, Clock, ArrowRight, ShieldCheck, Check } from "lucide-react";
import Magnetic from "../magnetic";

interface Package {
  id: string;
  name: string;
  price: string;
  duration: string;
  description: string;
  features: string[];
}

interface Physician {
  id: string;
  name: string;
  role: string;
  avatarUrl: string;
}

export default function Booking() {
  const [activeTab, setActiveTab] = useState("audit");
  const [selectedPhysician, setSelectedPhysician] = useState("dr-adams");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const packages: Record<string, Package> = {
    audit: {
      id: "audit",
      name: "Biological Audit & Mapping",
      price: "$350.00",
      duration: "90 min initial run",
      description: "Our core entry point. A comprehensive mapping of your cellular health, biomarkers, DNA structure, and metabolic baseline.",
      features: [
        "140+ biomarkers blood screen",
        "Mitochondrial efficiency assay",
        "90-min specialist consultation",
        "Initial metabolic mapping blueprint",
      ],
    },
    balance: {
      id: "balance",
      name: "Endocrine & Metabolic Balance",
      price: "$1,850.00",
      duration: "3-Month active program",
      description: "A restorative cycle designed to realign natural hormone pathways, thyroid functions, and cortisol production limits.",
      features: [
        "Custom bioidentical hormone therapy",
        "Bi-weekly IV cellular nutrient infusions",
        "Gut barrier restoration cycle",
        "Ongoing biomarker tracking & adjustments",
      ],
    },
    longevity: {
      id: "longevity",
      name: "Cellular Longevity Architecture",
      price: "$4,500.00",
      duration: "6-Month high-frequency cycle",
      description: "Our signature age-reversal program. Uniting cellular medicine, telomere support, and organ-level functional enhancement.",
      features: [
        "Epigenetic methylation DNA mapping",
        "High-density NAD+ cellular protocols",
        "Unlimited clinical concierge messaging",
        "Comprehensive cellular detox & repair",
      ],
    },
  };

  const physicians: Physician[] = [
    {
      id: "dr-adams",
      name: "Dr. Evelyn Adams, MD",
      role: "Lead Endocrinologist & Longevity Specialist",
      avatarUrl: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=200",
    },
    {
      id: "dr-marcus",
      name: "Dr. Julian Marcus, PhD",
      role: "Mitochondrial Biology & Cellular Diagnostics Specialist",
      avatarUrl: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=200",
    },
  ];

  const times = ["09:00 AM", "11:30 AM", "02:00 PM", "04:30 PM"];

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDate || !selectedTime) return;
    setBookingConfirmed(true);
  };

  return (
    <section id="booking" className="relative py-24 md:py-32 bg-luxury-bg border-t border-luxury-primary/10">
      {/* Background glow effects */}
      <div className="absolute top-[20%] right-[-15%] w-[450px] h-[450px] bg-luxury-primary/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-15%] w-[450px] h-[450px] bg-luxury-glow/3 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Title */}
        <div className="max-w-3xl mb-16 md:mb-20 space-y-4">
          <span className="text-[10px] tracking-[0.3em] font-sans font-bold uppercase text-luxury-glow">
            CONCIERGE RESERVATIONS
          </span>
          <h2 className="font-serif-luxury text-4xl sm:text-5xl md:text-6xl font-light leading-tight text-luxury-text text-glow">
            Begin your cellular{" "}
            <span className="italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-luxury-glow via-luxury-text to-luxury-muted">
              transformation
            </span>
          </h2>
        </div>

        {/* Outer Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Plan Select Tabs & Details */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Tab Select Header */}
            <div className="flex border-b border-luxury-primary/20 pb-1.5 space-x-6 sm:space-x-8 overflow-x-auto scrollbar-hide">
              {Object.values(packages).map((pkg) => (
                <button
                  key={pkg.id}
                  onClick={() => setActiveTab(pkg.id)}
                  className={`text-[12px] md:text-[13px] font-sans font-bold tracking-widest uppercase transition-all duration-300 pb-3 relative whitespace-nowrap ${
                    activeTab === pkg.id ? "text-luxury-glow" : "text-luxury-muted hover:text-luxury-text"
                  }`}
                >
                  {pkg.id === "audit" && "Diagnostics"}
                  {pkg.id === "balance" && "Therapy Programs"}
                  {pkg.id === "longevity" && "Longevity Blueprints"}
                  
                  {activeTab === pkg.id && (
                    <motion.div
                      layoutId="activeTabUnderline"
                      className="absolute bottom-0 left-0 w-full h-[2px] bg-luxury-glow"
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Display Package Details */}
            <div className="glassmorphism p-8 rounded-3xl relative overflow-hidden shadow-xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <h3 className="font-serif-luxury text-2xl sm:text-3xl text-luxury-text">
                      {packages[activeTab].name}
                    </h3>
                    <div className="text-right sm:text-right">
                      <span className="font-serif-luxury text-2xl sm:text-3xl text-luxury-glow block">
                        {packages[activeTab].price}
                      </span>
                      <span className="font-sans text-[10px] tracking-wider uppercase text-luxury-muted block">
                        {packages[activeTab].duration}
                      </span>
                    </div>
                  </div>

                  <p className="font-sans text-[13px] leading-relaxed text-luxury-muted">
                    {packages[activeTab].description}
                  </p>

                  <div className="pt-6 border-t border-luxury-primary/20 space-y-4">
                    <span className="text-[10px] tracking-wider font-sans font-bold text-luxury-text uppercase block">
                      Program inclusions:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {packages[activeTab].features.map((feature, idx) => (
                        <div key={idx} className="flex items-start space-x-2.5">
                          <div className="p-1 rounded bg-luxury-primary/30 border border-luxury-glow/20 text-luxury-glow mt-0.5">
                            <ShieldCheck className="w-3.5 h-3.5" />
                          </div>
                          <span className="font-sans text-[12px] text-luxury-muted">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                </motion.div>
              </AnimatePresence>
            </div>

            {/* Clinician selection panel */}
            <div className="space-y-4">
              <span className="text-[10px] tracking-widest font-sans font-bold text-luxury-glow uppercase block">
                Select Longevity Practitioner:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {physicians.map((doc) => {
                  const isSelected = selectedPhysician === doc.id;

                  return (
                    <div
                      key={doc.id}
                      onClick={() => setSelectedPhysician(doc.id)}
                      className={`glassmorphism p-4 rounded-2xl flex items-center space-x-4 cursor-pointer border transition-all duration-300 ${
                        isSelected
                          ? "border-luxury-glow/40 bg-luxury-primary/20"
                          : "border-luxury-glow/10 hover:border-luxury-glow/20"
                      }`}
                    >
                      <div
                        className="w-12 h-12 rounded-xl bg-cover bg-center border border-luxury-glow/15 flex-shrink-0"
                        style={{ backgroundImage: `url('${doc.avatarUrl}')` }}
                      />
                      <div>
                        <h4 className="font-sans text-[13px] font-bold text-luxury-text">
                          {doc.name}
                        </h4>
                        <p className="font-sans text-[10px] text-luxury-muted leading-tight mt-0.5">
                          {doc.role}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right Column: Reservation form / checkout summary panel */}
          <div className="lg:col-span-5">
            <div className="glassmorphism p-8 rounded-3xl shadow-xl relative border-luxury-glow/15">
              <div className="absolute top-0 right-0 w-[150px] h-[150px] bg-luxury-glow/5 blur-[50px] pointer-events-none rounded-full" />
              
              <AnimatePresence mode="wait">
                {!bookingConfirmed ? (
                  <motion.form
                    key="booking-form"
                    onSubmit={handleBooking}
                    className="space-y-6 relative z-10"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="space-y-2 pb-4 border-b border-luxury-primary/20">
                      <span className="text-[10px] tracking-widest font-sans font-bold text-luxury-muted uppercase">
                        RESERVATION DETAILS
                      </span>
                      <h3 className="font-serif-luxury text-xl text-luxury-text">
                        Booking Summary
                      </h3>
                    </div>

                    {/* Form Fields */}
                    <div className="space-y-4">
                      {/* Date Select */}
                      <div className="space-y-2">
                        <label className="text-[10px] tracking-wider font-sans font-bold text-luxury-muted uppercase flex items-center space-x-1.5">
                          <Calendar className="w-3.5 h-3.5 text-luxury-glow" />
                          <span>Select consultation date:</span>
                        </label>
                        <input
                          type="date"
                          required
                          min="2026-05-26"
                          value={selectedDate}
                          onChange={(e) => setSelectedDate(e.target.value)}
                          className="w-full bg-[#080d0c]/70 border border-luxury-glow/10 focus:border-luxury-glow/40 rounded-xl px-4 py-3 font-sans text-xs text-luxury-text focus:outline-none placeholder-luxury-muted/30"
                        />
                      </div>

                      {/* Time Select */}
                      <div className="space-y-2">
                        <label className="text-[10px] tracking-wider font-sans font-bold text-luxury-muted uppercase flex items-center space-x-1.5">
                          <Clock className="w-3.5 h-3.5 text-luxury-glow" />
                          <span>Available hours (EST):</span>
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                          {times.map((time) => {
                            const isTimeSelected = selectedTime === time;

                            return (
                              <button
                                key={time}
                                type="button"
                                onClick={() => setSelectedTime(time)}
                                className={`py-2.5 px-3 border rounded-xl text-center text-[11px] font-sans font-bold transition-all duration-300 ${
                                  isTimeSelected
                                    ? "bg-luxury-glow border-luxury-glow text-luxury-bg"
                                    : "bg-[#080d0c]/70 border-luxury-glow/10 hover:border-luxury-glow/30 text-luxury-text"
                                }`}
                              >
                                {time}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Billing summary card block */}
                    <div className="bg-[#080D0C]/80 border border-luxury-glow/10 p-5 rounded-2xl space-y-3">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-luxury-muted">Selected Treatment:</span>
                        <span className="text-luxury-text font-bold max-w-[150px] text-right truncate">
                          {packages[activeTab].name}
                        </span>
                      </div>
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-luxury-muted">Practitioner:</span>
                        <span className="text-luxury-text font-bold">
                          {physicians.find((doc) => doc.id === selectedPhysician)?.name.split(",")[0]}
                        </span>
                      </div>
                      <div className="border-t border-luxury-primary/20 pt-3 flex justify-between items-center">
                        <span className="text-[10px] tracking-wider font-bold text-luxury-glow uppercase">Total cost:</span>
                        <span className="font-serif-luxury text-xl text-luxury-glow font-bold">
                          {packages[activeTab].price}
                        </span>
                      </div>
                    </div>

                    {/* Submit Button */}
                    <Magnetic>
                      <button
                        type="submit"
                        className="w-full py-4 bg-luxury-glow hover:bg-emerald-300 text-luxury-bg font-sans font-bold text-[11px] tracking-widest uppercase rounded-full shadow-[0_15px_30px_rgba(110,231,183,0.2)] transition-colors duration-300 flex items-center justify-center space-x-2"
                      >
                        <span>Reserve My Blueprint</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </Magnetic>
                  </motion.form>
                ) : (
                  // Success Panel
                  <motion.div
                    key="booking-success"
                    className="space-y-6 text-center py-8 relative z-10"
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                  >
                    <div className="w-16 h-16 bg-luxury-glow/10 border border-luxury-glow/30 text-luxury-glow rounded-full flex items-center justify-center mx-auto mb-4">
                      <Check className="w-8 h-8" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-serif-luxury text-2xl text-luxury-text text-glow">
                        Reservation Requested
                      </h3>
                      <p className="font-sans text-[13px] leading-relaxed text-luxury-muted">
                        A private concierge agent will contact you within 2 hours to confirm your biomarkers package run and finalize details.
                      </p>
                    </div>

                    {/* Appointment Details summary */}
                    <div className="bg-[#080D0C]/80 border border-luxury-glow/15 p-5 rounded-2xl text-left space-y-2.5">
                      <div className="text-[11px] font-bold text-luxury-glow font-sans uppercase tracking-widest pb-1.5 border-b border-luxury-primary/20">
                        Requested schedule
                      </div>
                      <div className="text-xs text-luxury-muted flex justify-between">
                        <span>Date:</span>
                        <span className="text-luxury-text font-bold">{selectedDate}</span>
                      </div>
                      <div className="text-xs text-luxury-muted flex justify-between">
                        <span>Time:</span>
                        <span className="text-luxury-text font-bold">{selectedTime} EST</span>
                      </div>
                      <div className="text-xs text-luxury-muted flex justify-between">
                        <span>Practitioner:</span>
                        <span className="text-luxury-text font-bold">
                          {physicians.find((doc) => doc.id === selectedPhysician)?.name}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => setBookingConfirmed(false)}
                      className="text-[10px] tracking-widest font-bold text-luxury-glow hover:underline uppercase"
                    >
                      Make another request
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
