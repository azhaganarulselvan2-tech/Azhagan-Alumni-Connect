// Payments.jsx - Clean Minimal Donation Page
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { db } from "../../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { showSuccess, showError } from "../../utils/notifications";
import { DonationHeader, ProgressSteps, DonationSummary } from "./components";
import { AmountStep, DetailsStep, PaymentStep, SuccessStep } from "./steps";

export default function Payments() {
  const { user } = useAuth();
  const [donationAmount, setDonationAmount] = useState("");
  const [customAmount, setCustomAmount] = useState("");
  const [donationType, setDonationType] = useState("one-time");
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [donorInfo, setDonorInfo] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    anonymous: false
  });
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isValidAmount, setIsValidAmount] = useState(true);

  const presetAmounts = [500, 1000, 2500, 5000, 7500, 10000];
  const steps = [
    { num: 1, label: "Amount" },
    { num: 2, label: "Details" },
    { num: 3, label: "Payment" },
    { num: 4, label: "Done" },
  ];

  useEffect(() => {
    if (user) {
      setDonorInfo(prev => ({
        ...prev,
        name: user.displayName || "",
        email: user.email || ""
      }));
    }
  }, [user]);

  const handleAmountSelect = (amount) => {
    setDonationAmount(amount.toString());
    setCustomAmount("");
    setIsValidAmount(true);
  };

  const handleCustomAmountChange = (value) => {
    setCustomAmount(value);
    setDonationAmount("");
    const amount = parseFloat(value);
    setIsValidAmount(value === "" || (amount > 0 && amount <= 100000));
  };

  const handleDonorInfoChange = (field, value) => {
    setDonorInfo(prev => ({ ...prev, [field]: value }));
  };

  const validateStep1 = () => {
    const amount = customAmount || donationAmount;
    if (!amount || parseFloat(amount) <= 0) {
      setError("Please select or enter a donation amount");
      setIsValidAmount(false);
      return false;
    }
    setError("");
    setIsValidAmount(true);
    return true;
  };

  const validateStep2 = () => {
    if (!donorInfo.anonymous) {
      if (!donorInfo.name.trim()) {
        setError("Please enter your name");
        return false;
      }
      if (!donorInfo.email.trim()) {
        setError("Please enter your email");
        return false;
      }
    }
    setError("");
    return true;
  };

  const handleNext = () => {
    if (step === 1 && !validateStep1()) return;
    if (step === 2 && !validateStep2()) return;
    setStep(step + 1);
  };

  const handleBack = () => {
    setStep(step - 1);
    setError("");
  };

  const processDonation = async () => {
    setLoading(true);
    setError("");
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      const isSuccess = Math.random() > 0.1;
      if (!isSuccess) throw new Error("Payment failed. Please try again.");

      await addDoc(collection(db, "donations"), {
        amount: parseFloat(customAmount || donationAmount),
        type: donationType,
        paymentMethod,
        donorInfo: { ...donorInfo, userId: user?.uid || null },
        status: "completed",
        createdAt: serverTimestamp(),
        anonymous: donorInfo.anonymous,
        isDemo: true
      });
      showSuccess("Thank you for your donation! 🎉");
      setStep(4);
    } catch (err) {
      showError(err.message || "Payment failed. Please try again.");
      setError(err.message || "Payment failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setDonationAmount("");
    setCustomAmount("");
    setDonationType("one-time");
    setPaymentMethod("card");
    setDonorInfo({ name: "", email: "", phone: "", address: "", anonymous: false });
    setStep(1);
    setError("");
    setIsValidAmount(true);
  };

  const getCurrentAmount = () => parseFloat(customAmount || donationAmount || 0);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-base-200">
      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Header */}
        <DonationHeader />

        {/* Progress Steps */}
        <ProgressSteps currentStep={step} steps={steps} />

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Form */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="bg-base-100 rounded-2xl border border-base-300 overflow-hidden">
              <div className="p-6 lg:p-8">
                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <AmountStep
                      donationType={donationType}
                      setDonationType={setDonationType}
                      donationAmount={donationAmount}
                      customAmount={customAmount}
                      isValidAmount={isValidAmount}
                      presetAmounts={presetAmounts}
                      formatCurrency={formatCurrency}
                      onAmountSelect={handleAmountSelect}
                      onCustomAmountChange={handleCustomAmountChange}
                      error={error}
                    />
                  )}

                  {step === 2 && (
                    <DetailsStep
                      donorInfo={donorInfo}
                      onDonorInfoChange={handleDonorInfoChange}
                      error={error}
                    />
                  )}

                  {step === 3 && (
                    <PaymentStep
                      paymentMethod={paymentMethod}
                      setPaymentMethod={setPaymentMethod}
                      error={error}
                    />
                  )}

                  {step === 4 && (
                    <SuccessStep
                      amount={getCurrentAmount()}
                      formatCurrency={formatCurrency}
                      onReset={resetForm}
                    />
                  )}
                </AnimatePresence>

                {/* Navigation */}
                {step < 4 && (
                  <div className="flex justify-between pt-6 mt-6 border-t border-base-200">
                    <button
                      onClick={handleBack}
                      disabled={step === 1}
                      className="btn btn-ghost gap-2"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Back
                    </button>
                    <button
                      onClick={step === 3 ? processDonation : handleNext}
                      disabled={loading}
                      className="btn btn-neutral gap-2"
                    >
                      {loading ? (
                        <span className="loading loading-spinner loading-sm"></span>
                      ) : step === 3 ? (
                        <>Complete</>
                      ) : (
                        <>
                          Continue
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Summary Sidebar */}
          <DonationSummary
            amount={getCurrentAmount()}
            donationType={donationType}
            formatCurrency={formatCurrency}
          />
        </div>
      </div>
    </div>
  );
}
