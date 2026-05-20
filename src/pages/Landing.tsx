import { Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { Store, ShieldCheck, TrendingUp, Users, ArrowLeft } from 'lucide-react';

export function Landing() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 py-4 z-10 sticky top-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-2 text-primary-600 font-bold text-2xl">
            <Store className="w-8 h-8" />
            <span>استاف مارکت</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/register" className="text-slate-600 hover:text-slate-900 text-sm font-medium">ورود حساب پیشین</Link>
            <Link to="/register">
              <Button>شروع فروش</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-8 text-center md:text-start">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 leading-tight">
              تجارت B2B خود را<br />
              <span className="text-primary-600">گسترش دهید</span>
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto md:mx-0 leading-relaxed">
              استاف مارکت بزرگترین پلتفرم اتصال تامین‌کنندگان به خریداران عمده است. 
              محصولات خود را به هزاران سازمان و فروشگاه محلی نمایش دهید و مستقیماً و با امنیت کامل بفروشید.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
              <Link to="/register">
                <Button size="lg" className="w-full sm:w-auto text-lg gap-2">
                  شروع فروشندگی
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/plans">
                <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg bg-white">
                  مشاهده طرح‌ها
                </Button>
              </Link>
            </div>
            
            <div className="pt-8 flex items-center gap-8 justify-center md:justify-start">
              <div className="text-center md:text-start">
                <div className="text-3xl font-bold text-slate-900">+۵,۰۰۰</div>
                <div className="text-sm text-slate-500 mt-1">تامین‌کننده فعال</div>
              </div>
              <div className="w-px h-12 bg-slate-200"></div>
              <div className="text-center md:text-start">
                <div className="text-3xl font-bold text-slate-900">+۱۲۰k</div>
                <div className="text-sm text-slate-500 mt-1">خریدار سازمانی</div>
              </div>
            </div>
          </div>
          <div className="flex-1 w-full max-w-lg">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-slate-100 aspect-square flex items-center justify-center p-8 border border-slate-200">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-50 to-primary-100 opacity-50"></div>
              <div className="relative z-10 w-full">
                <div className="bg-white rounded-xl shadow-lg p-6 mb-4 transform -rotate-3 transition-transform hover:rotate-0 duration-300 border border-slate-100">
                   <div className="flex items-center gap-4 mb-4">
                     <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                        <TrendingUp />
                     </div>
                     <div>
                       <div className="font-bold text-slate-900">سفارش جدید #8942</div>
                       <div className="text-sm text-slate-500">۱۰ عدد لپ‌تاپ لنوو</div>
                     </div>
                   </div>
                   <div className="text-left font-mono font-bold text-green-600">
                      ۳۵۰,۰۰۰,۰۰۰ ﷼
                   </div>
                </div>
                
                <div className="bg-white rounded-xl shadow-lg p-6 transform translate-x-8 rotate-2 transition-transform hover:rotate-0 duration-300 border border-slate-100">
                   <div className="flex items-center gap-4 mb-4">
                     <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                        <ShieldCheck />
                     </div>
                     <div>
                       <div className="font-bold text-slate-900">پرداخت تضمین شده</div>
                       <div className="text-sm text-slate-500">تسویه حساب موفق ۴۸ ساعته</div>
                     </div>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">چرا در استاف مارکت بفروشیم؟</h2>
            <p className="text-lg text-slate-600">همه ابزارهایی که برای فروش عمده و مدیریت مشتریان نیاز دارید.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Users,
                title: 'دسترسی به هزاران خریدار',
                desc: 'شبکه‌ای گسترده از سازمان‌ها، هتل‌ها، رستوران‌ها و خرده‌فروشان منتظر محصولات شما هستند.'
              },
              {
                icon: ShieldCheck,
                title: 'تسویه حساب تضمینی و سریع',
                desc: 'نگران چک‌های برگشتی نباشید. استاف مارکت تسویه تمامی پرداخت‌ها را تضمین می‌کند.'
              },
              {
                icon: Store,
                title: 'پنل مدیریت قدرتمند',
                desc: 'موجودی، قیمت‌گذاری و سفارشات را به سادگی و در لحظه مدیریت کنید.'
              }
            ].map((feat, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
                <div className="w-14 h-14 bg-primary-50 rounded-xl flex items-center justify-center text-primary-600 mb-6">
                  <feat.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feat.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-slate-900 py-12 text-center text-slate-400">
         <div className="flex items-center justify-center gap-2 text-white font-bold text-xl mb-4">
            <Store className="w-6 h-6" />
            <span>استاف مارکت</span>
          </div>
          <p>پلتفرم جامع بازار عمده B2B</p>
      </footer>
    </div>
  );
}
