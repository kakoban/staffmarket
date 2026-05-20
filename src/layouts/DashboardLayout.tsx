import * as React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Store, 
  Package, 
  FileText, 
  LogOut,
  Bell,
  Menu,
  Briefcase
} from 'lucide-react';

const navItems = [
  { name: 'داشبورد', href: '/dashboard', icon: LayoutDashboard },
  { name: 'پروفایل فروشگاه', href: '/profile-setup', icon: Store },
  { name: 'مدیریت محصولات', href: '/products', icon: Package },
  { name: 'سفارشات', href: '/orders', icon: FileText },
];

export function DashboardLayout() {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 bg-white border-b border-slate-200">
        <div className="flex items-center gap-2 text-primary-600 font-bold text-xl">
          <Briefcase className="w-6 h-6" />
          استاف مارکت
        </div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2">
          <Menu className="w-6 h-6 text-slate-600" />
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`
        fixed md:sticky top-0 z-40 w-64 h-screen bg-white border-e border-slate-200 flex-col transition-transform duration-300
        ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-[100%] md:translate-x-0'}
      `}>
        <div className="p-6 hidden md:flex items-center gap-2 text-primary-600 font-bold text-2xl border-b border-slate-100">
          <Briefcase className="w-8 h-8" />
          <span>استاف مارکت</span>
        </div>
        
        <div className="p-4 flex-1 overflow-y-auto">
          <div className="text-xs font-semibold text-slate-400 mb-4 px-2 tracking-wider">منوی اصلی</div>
          <nav className="space-y-1">
            {navItems.map((item) => {
              const isActive = location.pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                    isActive 
                      ? 'bg-primary-50 text-primary-700 font-medium' 
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <item.icon className={`w-5 h-5 ${isActive ? 'text-primary-600' : 'text-slate-400'}`} />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-slate-200">
          <button className="flex w-full items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors">
            <LogOut className="w-5 h-5 text-slate-400" />
            خروج از حساب
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-h-screen">
        <header className="h-16 bg-white border-b border-slate-200 hidden md:flex items-center justify-between px-8">
          <h1 className="text-xl font-bold text-slate-800">
            {navItems.find(item => location.pathname.startsWith(item.href))?.name || 'پنل فروشندگان'}
          </h1>
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors">
              <Bell className="w-6 h-6" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="flex items-center gap-3 ps-4 border-s border-slate-200">
              <div className="w-9 h-9 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-bold">
                مح
              </div>
              <div className="text-sm">
                <p className="font-medium text-slate-700">محمد رضایی</p>
                <p className="text-xs text-slate-500">فروشگاه دیجی کام</p>
              </div>
            </div>
          </div>
        </header>
        
        <div className="p-4 md:p-8 flex-1 overflow-y-auto">
          <Outlet />
        </div>
      </main>

      {/* Mobile Layout Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 z-30 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </div>
  );
}
