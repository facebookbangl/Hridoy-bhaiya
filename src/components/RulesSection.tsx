import React from 'react';
import { CheckCircle2, ShieldAlert, Zap, Clock, Lock, Sparkles } from 'lucide-react';

export const RulesSection: React.FC = () => {
  const steps = [
    {
      step: '১',
      title: 'পছন্দের আইডি সিলেক্ট করুন',
      desc: 'উপরে থাকা আইডিসমূহের মধ্য থেকে আপনার বাজেট ও পছন্দের গান স্কিন অনুযায়ী আইডি নির্বাচন করুন।'
    },
    {
      step: '২',
      title: 'bKash Personal-এ Send Money করুন',
      desc: 'আমাদের অফিসিয়াল bKash Personal নম্বরে নির্ধারিত মূল্য শুধুমাত্র Send Money করুন (অন্য কোনো মাধ্যমে পেমেন্ট গ্রহণ করা হয় না)।'
    },
    {
      step: '৩',
      title: 'Transaction ID সাবমিট করুন',
      desc: 'ওয়েবসাইটে ফিরে আপনার bKash Transaction ID (TrxID) লিখে সাবমিট করুন এবং কাউন্টডাউন টাইমার শেষ হওয়া পর্যন্ত অপেক্ষা করুন।'
    },
    {
      step: '৪',
      title: 'WhatsApp-এ যাচাই ও ডেলিভারি',
      desc: 'টাইমার শেষে স্বয়ংক্রিয়ভাবে WhatsApp ওপেন হবে। অ্যাডমিন আপনার TrxID ও অর্ডার যাচাই সম্পন্ন করার পরই অ্যাকাউন্ট হস্তান্তর করবেন।'
    }
  ];

  return (
    <section id="rules-section" className="scroll-mt-20 my-10">
      <div className="glass-panel p-5 sm:p-7 rounded-3xl relative overflow-hidden">
        <div className="flex items-center gap-1.5 mb-1.5 text-[#ff2a85]">
          <Sparkles className="w-4 h-4" />
          <span className="text-xs font-semibold">
            সহজ ও নিরাপদ কেনাকাটা
          </span>
        </div>
        <h3 className="text-xl sm:text-2xl font-black text-white mb-2">
          আইডি কেনার সহজ ৪টি ধাপ
        </h3>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <p className="text-xs sm:text-sm text-[#d8b4d8]">
            কোনো প্রকার প্রতারণা ছাড়া ১০০% বিশ্বস্ততার সাথে ফ্রি ফায়ার আইডি কিনুন
          </p>
          <a
            href="#tutorial-video-section"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-500/20 to-yellow-500/20 hover:from-amber-500/30 hover:to-yellow-500/30 border border-amber-400/40 hover:border-amber-400 text-amber-300 hover:text-white font-bold text-xs transition-all cursor-pointer shadow-sm w-fit shrink-0"
          >
            <span>📹 ফুল ভিডিও টিউটোরিয়াল দেখুন</span>
          </a>
        </div>

        {/* 4 Steps Grid in Frosted Glass */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((st) => (
            <div
              key={st.step}
              className="glass-panel-subtle hover:border-[#ff2a85]/40 hover:bg-white/[0.06] transition-all p-4 rounded-2xl relative flex flex-col justify-between group"
            >
              <div>
                <div className="w-8 h-8 rounded-xl glass-badge-pink text-[#ff2a85] font-black text-sm flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                  {st.step}
                </div>
                <h4 className="font-bold text-sm text-white mb-1.5 group-hover:text-pink-200 transition-colors">{st.title}</h4>
                <p className="text-xs text-[#d8b4d8] leading-relaxed">{st.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Notice Disclaimer */}
        <div className="mt-6 p-3.5 rounded-xl bg-amber-950/30 border border-amber-500/20 flex items-start gap-3 text-xs text-amber-200">
          <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div className="leading-relaxed">
            <strong className="text-white block mb-0.5">সতর্কবার্তা:</strong>
            আমাদের শুধুমাত্র এই ওয়েবসাইটে দেওয়া অফিসিয়াল bKash Personal নম্বর ছাড়া অন্য কোথাও কোনো লেনদেন করবেন না। জিরো পয়েন্ট এফএফ ব্যতীত অন্য কোনো ফেক গ্রুপ বা পেজের সাথে কোনো ডিল করবেন না।
          </div>
        </div>
      </div>
    </section>
  );
};
