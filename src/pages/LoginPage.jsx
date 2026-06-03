import LoginForm from "../features/auth/loginForm";
import logo from "../assets/logo.ico";

export default function LoginPage() {
  return (
    <div className="flex flex-col lg:flex-row min-h-screen">
      {/* Left Panel */}
      <div className="hidden lg:flex w-full lg:w-1/2 flex-col justify-between p-12 bg-gradient-to-br from-slate-900 via-blue-950 to-blue-700 relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white/5 pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-60 h-60 rounded-full bg-white/5 pointer-events-none" />

        {/* Logo */}
        <div className="flex items-center gap-3 z-10">
          <div className="w-9 h-9 rounded-xl bg-blue-500 flex items-center justify-center">
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill="white" />
            </svg>
          </div>
          <span className="text-white font-semibold text-lg tracking-tight">AdminPanel</span>
        </div>

        {/* Center text */}
        <div className="z-10">
          <h1 className="text-white text-3xl lg:text-5xl font-bold leading-tight tracking-tight mb-4">
            Manage everything<br />in one place.
          </h1>
          <p className="text-white/60 text-base leading-relaxed">
            A powerful dashboard to manage users, tasks, and operations — all from a single, unified interface.
          </p>
        </div>

        {/* Stats */}
        <div className="flex gap-10 z-10">
          {[["98%", "Uptime"], ["24/7", "Support"]].map(([val, label]) => (
            <div key={label}>
              <div className="text-white text-2xl font-bold">{val}</div>
              <div className="text-white/50 text-sm mt-0.5">{label}</div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Right Panel */}
      <div className="flex flex-1 items-center justify-center bg-gray-50 p-6">
        <div className="w-full max-w-sm">
          {/* Top Logo Image */}
          <div className="flex justify-center mb-6">
            <img
              src={logo}
              alt="Logo"
              className="w-45 h-45 object-contain mx-auto"
            />  
          </div>
          {/* Mobile logo */}
          <div className="flex lg:hidden items-center justify-center gap-2 mb-8">
            <div className="w-8 h-8 rounded-lg bg-blue-700 flex items-center justify-center">
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill="white" />
              </svg>
            </div>
            <span className="font-semibold text-lg text-slate-800">AdminPanel</span>
          </div>

          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-700 tracking-tight mb-1">
              Welcome back
            </h2>

            <p className="text-slate-500 text-sm mb-8">
              Sign in to your account to continue
            </p>
          </div>

          <LoginForm />

          <p className="text-center text-slate-400 text-xs mt-8">
            © 2026 AdminPanel. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}