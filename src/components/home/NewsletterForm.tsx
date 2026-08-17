import React, { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

export const NewsletterForm: React.FC = () => {
  const [email, setEmail] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setError('Vui lòng nhập địa chỉ e-mail hợp lệ');
      return;
    }
    if (!agreed) {
      setError('Vui lòng tích vào ô đồng ý đăng ký nhận bản tin');
      return;
    }

    setError('');
    setSubmitted(true);

    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.85 },
        colors: ['#ffffff', '#f0ece3', '#dab1ad']
      });
    } catch {
      // ignore
    }
  };

  return (
    <div className="w-full text-[#f0ece3]">
      <h3 className="font-cinzel text-lg sm:text-xl font-normal uppercase tracking-[0.08em] text-[#f0ece3] mb-2">
        Vẻ Đẹp Nữ Tính Trên Hết
      </h3>
      <p className="text-xs sm:text-[13px] text-[#f0ece3]/90 mb-5 font-light">
        Hãy là người đầu tiên nhận các thông tin mới nhất từ chúng tôi
      </p>

      {submitted ? (
        <div className="bg-white/20 border border-white/40 p-3.5 rounded-xs text-white flex items-center space-x-2.5 animate-fade-in">
          <CheckCircle2 size={18} className="text-white flex-shrink-0" />
          <p className="text-xs font-medium">
            Cảm ơn bạn! Bạn đã đăng ký nhận bản tin thành công.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="block text-[11px] font-medium uppercase tracking-wider text-[#f0ece3] mb-1">
              Địa chỉ e-mail*
            </label>
            <div className="flex">
              <input
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError(''); }}
                placeholder="email-cua-ban@vi-du.com"
                required
                className="flex-1 bg-white border border-white/60 rounded-l-xs px-3.5 py-2 text-xs text-[#151414] focus:outline-hidden placeholder:text-zinc-400"
              />
              <button
                type="submit"
                className="bg-[#151414] hover:bg-[#383838] text-white text-xs font-medium uppercase tracking-widest px-5 py-2 rounded-r-xs transition-colors flex items-center space-x-1.5"
              >
                <span>Gửi</span>
                <Send size={11} />
              </button>
            </div>
          </div>

          {/* Checkbox Consent */}
          <div className="flex items-start space-x-2 pt-0.5">
            <input
              type="checkbox"
              id="newsletter-consent"
              checked={agreed}
              onChange={(e) => { setAgreed(e.target.checked); setError(''); }}
              className="mt-0.5 h-3.5 w-3.5 rounded border-white/60 text-[#c47677] cursor-pointer"
            />
            <label
              htmlFor="newsletter-consent"
              className="text-[11px] text-[#f0ece3]/90 cursor-pointer select-none leading-tight font-light"
            >
              Đăng ký nhận Bản tin từ La Bêtise
            </label>
          </div>

          {error && (
            <p className="text-[11px] text-white font-medium bg-red-800/60 p-1.5 rounded animate-fade-in">
              {error}
            </p>
          )}
        </form>
      )}
    </div>
  );
};
