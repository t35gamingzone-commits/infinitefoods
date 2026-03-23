import { ArrowRight, Flame, MapPin, Phone, RefreshCw } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { detectCityFromCoords, useAuth } from "../contexts/AuthContext";

interface LoginPageProps {
  onLogin: () => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const { login, setLocation } = useAuth();
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);
  const [locating, setLocating] = useState(false);

  useEffect(() => {
    if (resendTimer > 0) {
      const t = setTimeout(() => setResendTimer((r) => r - 1), 1000);
      return () => clearTimeout(t);
    }
  }, [resendTimer]);

  const handleSendOtp = () => {
    const digits = phone.replace(/\D/g, "");
    if (digits.length !== 10) {
      toast.error("Sahi 10 digit ka phone number dalo");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep("otp");
      setResendTimer(30);
      toast.success("OTP bhej diya! (use 1234)", { duration: 4000 });
    }, 1200);
  };

  const handleVerifyOtp = () => {
    if (otp !== "1234") {
      toast.error("Galat OTP! 1234 try karo");
      return;
    }
    setLoading(true);
    setLocating(true);
    navigator.geolocation?.getCurrentPosition(
      (pos) => {
        const city = detectCityFromCoords(
          pos.coords.latitude,
          pos.coords.longitude,
        );
        setLocation(city);
        finishLogin();
      },
      () => {
        setLocation("Delhi");
        finishLogin();
      },
      { timeout: 5000 },
    );
  };

  const finishLogin = () => {
    const digits = phone.replace(/\D/g, "");
    login(`+91 ${digits}`);
    setLocating(false);
    setLoading(false);
    toast.success("Login ho gaye! 🎉");
    onLogin();
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden"
      style={{
        background:
          "linear-gradient(160deg, #06000f 0%, #0f0020 50%, #150030 100%)",
      }}
    >
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 -left-20 w-80 h-80 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(249,115,22,0.15) 0%, transparent 70%)",
            filter: "blur(50px)",
          }}
        />
        <div
          className="absolute bottom-1/4 -right-20 w-80 h-80 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)",
            filter: "blur(50px)",
          }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-sm mx-4"
      >
        <div className="text-center mb-10">
          <motion.div
            animate={{ rotate: [0, -5, 5, 0] }}
            transition={{
              repeat: Number.POSITIVE_INFINITY,
              duration: 3,
              ease: "easeInOut",
            }}
            className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, #f97316, #ef4444)",
              boxShadow: "0 0 30px rgba(249,115,22,0.5)",
            }}
          >
            <Flame className="w-8 h-8 text-white" />
          </motion.div>
          <h1 className="text-3xl font-extrabold text-white mb-1">
            InfiniteFoods
          </h1>
          <p className="text-white/40 text-sm">
            India ka best food delivery app 🔥
          </p>
        </div>

        <div
          className="rounded-3xl p-6"
          style={{
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)",
            backdropFilter: "blur(20px)",
          }}
        >
          <AnimatePresence mode="wait">
            {step === "phone" ? (
              <motion.div
                key="phone"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-5"
              >
                <div>
                  <h2 className="text-white font-bold text-xl mb-1">
                    Phone se login karo
                  </h2>
                  <p className="text-white/40 text-sm">
                    OTP aapke number pe bheja jayega
                  </p>
                </div>
                <div>
                  <p className="text-white/60 text-sm font-medium mb-2">
                    Mobile Number
                  </p>
                  <div className="flex items-center gap-2">
                    <div
                      className="flex items-center gap-1.5 px-3 h-12 rounded-xl shrink-0"
                      style={{
                        background: "rgba(255,255,255,0.08)",
                        border: "1px solid rgba(255,255,255,0.12)",
                      }}
                    >
                      <span className="text-white/80 font-bold text-sm">
                        🇮🇳 +91
                      </span>
                    </div>
                    <input
                      id="phone-input"
                      type="tel"
                      maxLength={10}
                      value={phone}
                      onChange={(e) =>
                        setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                      }
                      placeholder="9876543210"
                      className="flex-1 h-12 rounded-xl px-4 text-white placeholder:text-white/25 text-base font-semibold outline-none focus:ring-2 focus:ring-orange-500/50"
                      style={{
                        background: "rgba(255,255,255,0.08)",
                        border: "1px solid rgba(255,255,255,0.12)",
                      }}
                      onKeyDown={(e) => e.key === "Enter" && handleSendOtp()}
                      data-ocid="login.phone_input"
                    />
                  </div>
                </div>
                <div
                  className="flex items-center gap-2 p-3 rounded-xl text-sm"
                  style={{
                    background: "rgba(249,115,22,0.08)",
                    border: "1px solid rgba(249,115,22,0.15)",
                  }}
                >
                  <MapPin className="w-4 h-4 text-orange-400 shrink-0" />
                  <span className="text-white/60">
                    Login ke baad location automatically detect hogi
                  </span>
                </div>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleSendOtp}
                  disabled={loading}
                  className="w-full rounded-2xl text-white font-bold text-base flex items-center justify-center gap-2"
                  style={{
                    background: "linear-gradient(135deg, #f97316, #ef4444)",
                    height: "52px",
                    boxShadow: "0 0 20px rgba(249,115,22,0.4)",
                  }}
                  data-ocid="login.primary_button"
                >
                  {loading ? (
                    <RefreshCw className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      <Phone className="w-5 h-5" />
                      OTP Bhejo
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </motion.button>
              </motion.div>
            ) : (
              <motion.div
                key="otp"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-5"
              >
                <div>
                  <h2 className="text-white font-bold text-xl mb-1">
                    OTP verify karo
                  </h2>
                  <p className="text-white/40 text-sm">
                    +91 {phone} pe OTP bheja gaya
                  </p>
                </div>
                <div>
                  <p className="text-white/60 text-sm font-medium mb-2">
                    4-Digit OTP
                  </p>
                  <input
                    id="otp-input"
                    type="tel"
                    maxLength={4}
                    value={otp}
                    onChange={(e) =>
                      setOtp(e.target.value.replace(/\D/g, "").slice(0, 4))
                    }
                    placeholder="• • • •"
                    className="w-full h-14 rounded-xl px-4 text-white text-center text-2xl font-extrabold tracking-[0.5em] placeholder:text-white/20 outline-none focus:ring-2 focus:ring-orange-500/50"
                    style={{
                      background: "rgba(255,255,255,0.08)",
                      border: "1px solid rgba(255,255,255,0.12)",
                    }}
                    onKeyDown={(e) => e.key === "Enter" && handleVerifyOtp()}
                    data-ocid="login.otp_input"
                  />
                  <p className="text-white/25 text-xs text-center mt-2">
                    Demo ke liye: 1234 use karo
                  </p>
                </div>
                {locating && (
                  <div className="flex items-center gap-2 text-sm text-orange-300">
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    Location detect ho rahi hai...
                  </div>
                )}
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleVerifyOtp}
                  disabled={loading || otp.length < 4}
                  className="w-full rounded-2xl text-white font-bold text-base flex items-center justify-center gap-2 disabled:opacity-50"
                  style={{
                    background: "linear-gradient(135deg, #f97316, #ef4444)",
                    height: "52px",
                    boxShadow: "0 0 20px rgba(249,115,22,0.4)",
                  }}
                  data-ocid="login.verify_button"
                >
                  {loading ? (
                    <RefreshCw className="w-5 h-5 animate-spin" />
                  ) : (
                    "Verify & Login 🚀"
                  )}
                </motion.button>
                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => {
                      setStep("phone");
                      setOtp("");
                    }}
                    className="text-white/40 text-sm hover:text-white/70 bg-transparent border-0"
                    data-ocid="login.secondary_button"
                  >
                    ← Number badlo
                  </button>
                  {resendTimer > 0 ? (
                    <span className="text-white/30 text-sm">
                      {resendTimer}s mein resend
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={handleSendOtp}
                      className="text-orange-400 text-sm font-semibold bg-transparent border-0"
                      data-ocid="login.resend_button"
                    >
                      Resend OTP
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <p className="text-center text-white/20 text-xs mt-6">
          Login karke aap hamare Terms & Privacy Policy se agree karte hain
        </p>
      </motion.div>
    </div>
  );
}
