import ReactDOM from "react-dom";
import React, { useState, useEffect } from "react";
import { X, CheckCircle2, Send, Package, Building2, User, Mail, Phone, MessageSquare } from "lucide-react";

type EnquiryModalProps = {
  isOpen: boolean;
  onClose: () => void;
  productName: string;
  productCategory?: string;
  price?: string;
};

export function EnquiryModal({ isOpen, onClose, productName, productCategory, price }: EnquiryModalProps) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(productName || "");
  const [message, setMessage] = useState(
    productName
      ? `I am interested in acquiring a quotation, price details and technical specifications for : ${productName}.`
      : "I am interested in acquiring a quotation, price details and technical specifications."
  );
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // For hydration mismatch prevention
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    const activeProd = productName || selectedProduct || "";
    if (activeProd) {
      setSelectedProduct(activeProd);
      setMessage(
        `I am interested in acquiring a quotation, price details and technical specifications for : ${activeProd}.`
      );
    }
    setSubmitted(false);
  }, [productName, isOpen]);

  const handleProductChange = (val: string) => {
    setSelectedProduct(val);
    setMessage(
      val
        ? `I am interested in acquiring a quotation, price details and technical specifications for : ${val}.`
        : "I am interested in acquiring a quotation, price details and technical specifications."
    );
  };

  if (!isOpen || !isMounted) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    const newEnquiry = {
      id: Date.now(),
      name,
      email,
      phone,
      company,
      service_or_product: selectedProduct || productName,
      productCategory: productCategory || "",
      message,
      source_url: typeof window !== "undefined" ? window.location.href : "",
      status: "new",
      created_at: new Date().toISOString()
    };

    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newEnquiry),
      });
    } catch (err) {
      console.error("Failed to submit enquiry via network:", err);
    }

    // Always store inquiry locally so admin portal can display it immediately
    try {
      const stored = JSON.parse(localStorage.getItem("client_inquiries") || "[]");
      stored.unshift(newEnquiry);
      localStorage.setItem("client_inquiries", JSON.stringify(stored));
    } catch {}

    setSubmitted(true);
    setLoading(false);
  };

  const modalContent = (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-md max-h-[90vh] flex flex-col bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden my-4">
        {/* Header */}
        <div className="bg-[#06265A] px-5 py-4 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
              <Package className="w-4 h-4 text-amber-400" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-white">Product Enquiry</h3>
              <p className="text-[10px] text-slate-300">Request pricing & specs</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-5 overflow-y-auto">
          {submitted ? (
            <div className="py-6 text-center space-y-3">
              <div className="w-14 h-14 bg-emerald-100 border border-emerald-300 rounded-full flex items-center justify-center mx-auto text-emerald-600">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="font-bold text-slate-900 text-base">Enquiry Received!</h4>
              <p className="text-xs text-slate-600 max-w-xs mx-auto leading-relaxed">
                Thank you <strong className="text-slate-900">{name}</strong>. Your enquiry for{" "}
                <strong className="text-amber-700">{selectedProduct || productName}</strong> has been sent to our engineers.
              </p>
              <button
                onClick={onClose}
                className="mt-4 px-5 py-2.5 bg-[#06265A] hover:bg-[#E30620] text-white font-bold rounded-xl text-xs shadow-md transition-all cursor-pointer"
              >
                Close Window
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
              {/* PRE-FILLED PRODUCT NAME & PRICE FIELD */}
              <div className="p-3 bg-amber-50/90 border border-amber-200 rounded-xl space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="block text-[10px] font-extrabold uppercase tracking-wider text-amber-900 flex items-center gap-1">
                    <Package className="w-3 h-3 text-amber-600" /> Selected Product
                  </label>
                  {price && (
                    <span className="inline-flex items-center gap-1 rounded-md bg-amber-200/80 px-1.5 py-0.5 text-[9px] font-extrabold text-amber-900 border border-amber-300">
                      <span>Price:</span>
                      <span className="text-[#E30620]">{price}</span>
                    </span>
                  )}
                </div>
                <input
                  type="text"
                  required
                  value={selectedProduct}
                  onChange={(e) => handleProductChange(e.target.value)}
                  className="w-full p-1.5 bg-white border border-amber-300 rounded-lg text-slate-900 font-bold text-[13px] focus:ring-2 focus:ring-amber-500 focus:outline-none"
                  placeholder="Product name"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1 flex items-center gap-1">
                    <User className="w-3 h-3 text-slate-400" /> Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full p-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white focus:ring-1 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1 flex items-center gap-1">
                    <Building2 className="w-3 h-3 text-slate-400" /> Company *
                  </label>
                  <input
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full p-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white focus:ring-1 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1 flex items-center gap-1">
                    <Mail className="w-3 h-3 text-slate-400" /> Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white focus:ring-1 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1 flex items-center gap-1">
                    <Phone className="w-3 h-3 text-slate-400" /> Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full p-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white focus:ring-1 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1 flex items-center gap-1">
                  <MessageSquare className="w-3 h-3 text-slate-400" /> Requirements
                </label>
                <textarea
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full p-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white focus:ring-1 focus:ring-blue-500 focus:outline-none resize-none"
                />
              </div>

              <div className="pt-2 mt-2 flex justify-end gap-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg text-xs transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-5 py-2 bg-[#06265A] hover:bg-[#E30620] text-white font-bold rounded-lg text-xs shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Send className="w-3 h-3" />
                  {loading ? "Sending..." : "Submit Enquiry"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );

  return ReactDOM.createPortal(modalContent, document.body);
}
