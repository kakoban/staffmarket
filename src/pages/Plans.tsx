import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { Check } from 'lucide-react';
import { toast } from '../components/Toaster';

type PlanTier = 'bronze' | 'silver' | 'gold';
type Period = 'monthly' | 'seasonal' | 'yearly';

const plansData = [
  {
    id: 'bronze',
    name: 'برنزی',
    desc: 'مناسب برای فروشگاه‌های نوپا',
    prices: {
      monthly: 490000,
      seasonal: 1300000,
      yearly: 4500000
    },
    features: [
      'ثبت تا ۵۰ محصول فعال',
      'امکان چت با خریداران',
      'پشتیبانی تایم کاری',
      'گزارشات پایه فروش'
    ],
    color: 'bg-amber-700',
    borderColor: 'border-amber-700',
    textColor: 'text-amber-700',
    lightBg: 'bg-amber-50'
  },
  {
    id: 'silver',
    name: 'نقره‌ای',
    desc: 'محبوب‌ترین، مناسب فروشگاه‌های در حال رشد',
    popular: true,
    prices: {
      monthly: 990000,
      seasonal: 2600000,
      yearly: 9500000
    },
    features: [
      'ثبت نامحدود محصول',
      'نمایش در صدر دسته بندی ها',
      'پشتیبانی ویژه تیکت',
      'گزارشات پیشرفته و نمودارها',
      'نشان فروشنده معتبر'
    ],
    color: 'bg-slate-400',
    borderColor: 'border-slate-400',
    textColor: 'text-slate-600',
    lightBg: 'bg-slate-100'
  },
  {
    id: 'gold',
    name: 'طلایی',
    desc: 'انتخاب حرفه‌ای‌ها و تولیدکنندگان بزرگ',
    prices: {
      monthly: 1990000,
      seasonal: 5500000,
      yearly: 19500000
    },
    features: [
      'همه امکانات نقره‌ای',
      'ویترین صفحه اصلی پلتفرم',
      'مدیر حساب اختصاصی قطعی',
      'خروجی اکسل کامل سیستم',
      'معرفی در خبرنامه سازمان‌ها'
    ],
    color: 'bg-yellow-500',
    borderColor: 'border-yellow-500',
    textColor: 'text-yellow-600',
    lightBg: 'bg-yellow-50'
  }
];

export function Plans() {
  const [period, setPeriod] = useState<Period>('monthly');
  const navigate = useNavigate();

  const handleSelectPlan = (planId: string) => {
    toast.info(`هدایت به درگاه پرداخت طرح ${planId}...`);
    navigate('/payment');
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fa-IR').format(price);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-16 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">طرح اشتراک خود را انتخاب کنید</h2>
          <p className="text-lg text-slate-600">
            برای شروع فروش و دسترسی به امکانات پیشرفته استاف مارکت، یکی از بسته‌های زیر را انتخاب نمایید.
          </p>
          
          <div className="mt-8 flex justify-center">
            <div className="bg-slate-200 p-1 rounded-xl inline-flex">
              <button 
                onClick={() => setPeriod('monthly')}
                className={`px-6 py-2 rounded-lg text-sm font-bold transition-colors ${period === 'monthly' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
              >
                ماهانه
              </button>
              <button 
                onClick={() => setPeriod('seasonal')}
                className={`px-6 py-2 rounded-lg text-sm font-bold transition-colors ${period === 'seasonal' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
              >
                ۳ ماهه <span className="text-primary-600 text-xs mr-1">(٪۱۰ تخفیف)</span>
              </button>
              <button 
                onClick={() => setPeriod('yearly')}
                className={`px-6 py-2 rounded-lg text-sm font-bold transition-colors ${period === 'yearly' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
              >
                سالانه <span className="text-primary-600 text-xs mr-1">(٪۲۰ تخفیف)</span>
              </button>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plansData.map((plan) => (
            <div 
              key={plan.id}
              className={`bg-white rounded-3xl p-8 border ${plan.popular ? `border-2 ${plan.borderColor} shadow-xl relative scale-105 z-10 block` : 'border-slate-200 shadow-sm'} flex flex-col`}
            >
              {plan.popular && (
                <div className={`absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 ${plan.color} text-white px-4 py-1 rounded-full text-sm font-bold shadow-sm`}>
                  محبوب‌ترین
                </div>
              )}
              
              <div className="mb-6">
                <div className={`inline-block px-4 py-1 rounded-lg ${plan.lightBg} ${plan.textColor} font-bold mb-4`}>
                  {plan.name}
                </div>
                <h3 className="text-slate-600 text-sm mb-4">{plan.desc}</h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-black text-slate-900">
                    {formatPrice(plan.prices[period])}
                  </span>
                  <span className="text-slate-500 font-medium whitespace-nowrap">تومان / {
                    period === 'monthly' ? 'ماه' : period === 'seasonal' ? '۳ ماه' : 'سال'
                  }</span>
                </div>
              </div>

              <div className="flex-1">
                <div className="h-px w-full bg-slate-100 mb-6"></div>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className={`mt-1 rounded-full p-0.5 ${plan.lightBg} ${plan.textColor}`}>
                        <Check className="w-4 h-4" />
                      </div>
                      <span className="text-slate-700 text-sm leading-tight">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button 
                onClick={() => handleSelectPlan(plan.id)}
                size="lg" 
                className={`w-full mt-auto ${plan.popular ? plan.color + ' hover:opacity-90 border-0' : ''}`}
                variant={plan.popular ? 'default' : 'outline'}
              >
                پرداخت و فعالسازی
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
