import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Store, ArrowRight, CheckCircle2 } from 'lucide-react';
import { toast } from '../components/Toaster';
import { supabase } from '../lib/supabase';

export function Register() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [name, setName] = useState('فروشنده'); // Mocked profile name
  const [isLoading, setIsLoading] = useState(false);
  
  const navigate = useNavigate();

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length !== 11 || !phone.startsWith('09')) {
      toast.error('شماره موبایل نامعتبر است. ساختار صحیح: 09123456789');
      return;
    }
    
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep(2);
      toast.info('کد تایید تستی شما: 12345');
    }, 1000);
  };

  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otp !== '12345') {
      toast.error('کد تایید اشتباه است');
      return;
    }
    
    setIsLoading(true);
    try {
      if (!supabase) {
        toast.error('سرویس دیتابیس تنظیم نشده است.');
        return;
      }

      const email = `${phone}@demo.staffmarket.ir`;
      const password = `StaffMarket@${phone}`;

      let authError = null;
      let authData = null;

      const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (signInError) {
        // Fallback to sign up
        const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { phone } },
        });

        if (signUpError) {
          authError = signUpError;
        } else {
          authData = signUpData;
        }
      } else {
        authData = signInData;
      }

      if (authError) {
        console.error('Supabase Auth Error:', authError.message);
        toast.error(`خطای احراز هویت: ${authError.message}`);
        return;
      }

      if (authData && (authData.user || authData.session)) {
        toast.success('ورود با موفقیت انجام شد');
        navigate('/dashboard');
      } else {
        toast.error('خطای نامشخص: کاربر دریافت نشد.');
      }
      
    } catch (err: any) {
      console.error('Unexpected error:', err.message);
      toast.error(err.message || 'خطای سرور استثنایی');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFinish = () => {
    navigate('/plans');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center text-primary-600 mb-6">
          <Store className="w-12 h-12" />
        </div>
        <h2 className="text-center text-3xl font-black text-slate-900 tracking-tight">
          ثبت نام فروشندگان
        </h2>
        <p className="mt-2 text-center text-sm text-slate-600">
          به استاف مارکت بپیوندید و تجارت خود را گسترش دهید
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        {/* Progress indicator */}
        <div className="mb-8 px-4 flex items-center justify-between relative">
          <div className="absolute left-8 right-8 top-1/2 h-0.5 bg-slate-200 -z-10 -translate-y-1/2"></div>
          <div className="absolute left-8 right-8 top-1/2 h-0.5 bg-primary-500 -z-10 -translate-y-1/2 transition-all duration-500" style={{ width: step === 1 ? '0%' : step === 2 ? '50%' : '100%' }}></div>
          
          {[1, 2, 3].map((i) => (
             <div key={i} className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors duration-300 ${
               step >= i ? 'bg-primary-600 text-white shadow-md shadow-primary-500/30' : 'bg-white text-slate-400 border border-slate-200'
             }`}>
               {i}
             </div>
          ))}
        </div>

        <div className="bg-white py-8 px-4 shadow-xl shadow-slate-200/50 sm:rounded-2xl sm:px-10 border border-slate-100">
          
          {step === 1 && (
            <form className="space-y-6" onSubmit={handlePhoneSubmit}>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-2">
                  شماره موبایل
                </label>
                <div className="mt-1">
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder="0912XXXXXXX"
                    dir="ltr"
                    className="text-left font-mono tracking-wider text-lg"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
              </div>

              <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
                {isLoading ? 'درحال ارسال...' : 'دریافت کد تایید'}
              </Button>
            </form>
          )}

          {step === 2 && (
            <form className="space-y-6" onSubmit={handleOtpSubmit}>
              <div className="flex items-center gap-2 text-primary-600 mb-4 cursor-pointer hover:underline text-sm" onClick={() => setStep(1)}>
                <ArrowRight className="w-4 h-4" />
                تغییر شماره ({phone})
              </div>
              
              <div>
                <label htmlFor="otp" className="block text-sm font-medium text-slate-700 mb-2 text-center">
                  کد تایید ۵ رقمی پیامک شده را وارد کنید
                </label>
                <div className="mt-2">
                  <Input
                    id="otp"
                    name="otp"
                    type="text"
                    required
                    maxLength={5}
                    placeholder="-----"
                    dir="ltr"
                    className="text-center font-mono tracking-[0.5em] text-2xl h-14"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                  />
                </div>
              </div>

              <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
                {isLoading ? 'درحال بررسی...' : 'بررسی کد تایید'}
              </Button>
            </form>
          )}

          {step === 3 && (
            <div className="text-center space-y-6 py-4">
              <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-4">
                 <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                خوش آمدید، {name} عزیز!
              </h3>
              <p className="text-slate-600 text-sm">
                احراز هویت شما با موفقیت انجام شد. برای شروع فعالیت در پلتفرم، لطفا طرح اشتراک خود را انتخاب کنید.
              </p>
              
              <Button onClick={handleFinish} className="w-full mt-4" size="lg">
                انتخاب طرح اشتراک
              </Button>
            </div>
          )}
          
        </div>
      </div>
    </div>
  );
}
