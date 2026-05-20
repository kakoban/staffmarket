import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { toast } from '../components/Toaster';
import { CreditCard, Building, ShieldCheck } from 'lucide-react';

export function Payment() {
  const [step, setStep] = useState<1 | 2>(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const navigate = useNavigate();

  const handleBankSelect = () => {
    setStep(2);
  };

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate payment processing delay
    setTimeout(() => {
      setIsProcessing(false);
      toast.success('پرداخت با موفقیت انجام شد');
      navigate('/dashboard', { state: { paymentSuccess: true } });
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans">
      <div className="max-w-xl w-full bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-200">
        <div className="bg-slate-900 p-6 text-center">
          <div className="flex justify-center text-white mb-2">
            <ShieldCheck className="w-10 h-10 text-green-400" />
          </div>
          <h2 className="text-white text-xl font-bold mb-1">درگاه پرداخت امن شاپرک</h2>
          <p className="text-slate-400 text-sm">پذیرنده: استاف مارکت - StaffMarket</p>
          <div className="mt-4 inline-block bg-slate-800 text-green-400 font-mono font-bold text-2xl py-2 px-6 rounded-xl border border-slate-700">
            ۹,۹۰۰,۰۰۰ ﷼
          </div>
        </div>

        <div className="p-8">
          {step === 1 ? (
            <div className="space-y-6">
              <h3 className="text-slate-800 font-bold mb-4 text-center">با کدام درگاه پرداخت می کنید؟</h3>
              <div className="grid grid-cols-2 gap-4">
                {['پاسارگاد', 'ملت', 'سامان', 'پارسیان'].map((bank) => (
                   <button 
                     key={bank}
                     onClick={handleBankSelect}
                     className="flex flex-col items-center justify-center gap-3 p-6 rounded-2xl border-2 border-slate-100 bg-slate-50 hover:bg-white hover:border-primary-500 hover:shadow-md transition-all group"
                   >
                     <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-slate-400 group-hover:text-primary-500 transition-colors">
                        <Building className="w-6 h-6" />
                     </div>
                     <span className="font-bold text-slate-700">درگاه {bank}</span>
                   </button>
                ))}
              </div>
              <Button variant="ghost" className="w-full mt-4" onClick={() => navigate('/plans')}>انصراف و بازگشت</Button>
            </div>
          ) : (
            <form onSubmit={handlePay} className="space-y-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">شماره کارت</label>
                  <Input 
                    type="tel" 
                    dir="ltr" 
                    placeholder="xxxx-xxxx-xxxx-xxxx" 
                    className="font-mono text-center tracking-widest text-lg h-12"
                    required
                    maxLength={19}
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">CVV2</label>
                    <Input 
                      type="password" 
                      dir="ltr" 
                      placeholder="***" 
                      className="font-mono text-center tracking-widest text-lg h-12"
                      required
                      maxLength={4}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">تاریخ انقضا</label>
                    <div className="flex items-center gap-2">
                       <Input type="tel" dir="ltr" placeholder="سال" className="font-mono text-center h-12" maxLength={2} required />
                       <span className="text-slate-400 text-xl">/</span>
                       <Input type="tel" dir="ltr" placeholder="ماه" className="font-mono text-center h-12" maxLength={2} required />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">رمز پویا (دوم)</label>
                  <div className="flex gap-2">
                    <Input 
                      type="password" 
                      dir="ltr" 
                      placeholder="******" 
                      className="font-mono text-center tracking-widest text-lg h-12 flex-1"
                      required
                    />
                    <Button type="button" variant="outline" className="h-12 px-6 flex-shrink-0">
                      دریافت رمز
                    </Button>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 pt-4 border-t border-slate-100">
                <Button 
                  type="submit" 
                  className="w-full h-14 text-lg font-bold bg-green-600 hover:bg-green-700"
                  disabled={isProcessing}
                >
                  {isProcessing ? 'در حال پرداخت...' : 'پرداخت'}
                </Button>
                <Button 
                  type="button" 
                  variant="outline" 
                  className="h-14 px-8 text-red-500 border-red-200 hover:bg-red-50"
                  onClick={() => navigate('/plans')}
                  disabled={isProcessing}
                >
                  انصراف
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
