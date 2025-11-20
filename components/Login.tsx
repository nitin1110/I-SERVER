import React, { useState } from 'react';
import { User } from '../types';
import { 
  Shield, 
  Lock, 
  Mail, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  AlertCircle, 
  HelpCircle,
  User as UserIcon,
  Briefcase,
  Wrench,
  CheckCircle2
} from 'lucide-react';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  
  // Login State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // Register State
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regRole, setRegRole] = useState<'customer' | 'technician' | 'admin'>('customer');
  const [regDept, setRegDept] = useState('');

  // Common State
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [showHint, setShowHint] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    
    // Simulate network request & validation
    setTimeout(() => {
      let userData: User | null = null;
      
      // Mock Authentication Database
      if (email === 'admin@ms.com' && password === 'admin123') {
        userData = {
            id: 'admin1',
            name: 'Vikram Malhotra',
            email: 'admin@ms.com',
            role: 'admin',
            department: 'System Administration',
            avatarUrl: 'https://i.pravatar.cc/150?u=admin'
        };
      } else if (email === 'tech@ms.com' && password === 'tech123') {
        userData = {
            id: 'tech1',
            name: 'Suresh Patel',
            email: 'tech@ms.com',
            role: 'technician',
            department: 'Maintenance',
            avatarUrl: 'https://i.pravatar.cc/150?u=tech'
        };
      } else if (email === 'user@ms.com' && password === 'user123') {
         userData = {
            id: 'u1',
            name: 'Rajesh Kumar',
            email: 'user@ms.com',
            role: 'customer',
            department: 'Sales Operations',
            avatarUrl: 'https://i.pravatar.cc/150?u=user'
        };
      } else {
         // Allow "simulated" login for random emails for demo purposes if they follow format
         // In a real app, this block wouldn't exist without backend verification
         if (email.includes('@') && password.length > 3) {
             // Fail strictly for demo credentials mismatches, but allow custom inputs for testing
             // if they aren't the hardcoded ones.
             // Actually, let's keep it strict to the hint or fail.
             // BUT, if someone registered, they are in memory? No, local state resets on refresh.
             // So we strictly check the mocks OR fail.
         }
      }

      if (userData) {
        onLogin(userData);
      } else {
        setError('Invalid credentials. Please check the demo hints below.');
        setIsLoading(false);
      }
    }, 1000);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!regName || !regEmail || !regPassword || !regDept) {
        setError('All fields are required.');
        return;
    }

    setIsLoading(true);

    // Simulate API Call for Registration
    setTimeout(() => {
        const newUser: User = {
            id: `new_${Date.now()}`,
            name: regName,
            email: regEmail,
            role: regRole,
            department: regDept,
            avatarUrl: ''
        };
        onLogin(newUser);
    }, 1000);
  };

  const fillCredentials = (role: 'admin' | 'tech' | 'user') => {
    setIsRegistering(false);
    if (role === 'admin') {
        setEmail('admin@ms.com');
        setPassword('admin123');
    } else if (role === 'tech') {
        setEmail('tech@ms.com');
        setPassword('tech123');
    } else {
        setEmail('user@ms.com');
        setPassword('user123');
    }
    setError('');
  };

  const RoleCard = ({ role, icon: Icon, label, desc }: { role: 'customer' | 'technician' | 'admin', icon: any, label: string, desc: string }) => (
    <div 
        onClick={() => setRegRole(role)}
        className={`
            cursor-pointer border-2 rounded-xl p-3 flex flex-col items-center text-center transition-all duration-200
            ${regRole === role 
                ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/30 dark:border-blue-500' 
                : 'border-gray-100 dark:border-slate-700 hover:border-blue-300 dark:hover:border-slate-500 bg-white dark:bg-slate-800'}
        `}
    >
        <div className={`p-2 rounded-full mb-2 ${regRole === role ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-slate-700 text-gray-500 dark:text-gray-400'}`}>
            <Icon size={20} />
        </div>
        <span className={`text-sm font-semibold ${regRole === role ? 'text-blue-900 dark:text-blue-100' : 'text-gray-700 dark:text-gray-300'}`}>{label}</span>
        <span className="text-[10px] text-gray-500 dark:text-gray-400 mt-1 leading-tight">{desc}</span>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 flex items-center justify-center p-4 relative overflow-hidden transition-colors duration-200">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-ms-primary z-0 skew-y-3 transform -translate-y-1/4"></div>
      
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-5xl z-10 overflow-hidden flex flex-col md:flex-row transition-colors duration-200 min-h-[600px]">
        
        {/* Left Side - Branding */}
        <div className="bg-ms-primary p-8 md:p-12 flex flex-col justify-between md:w-5/12 text-white relative">
          <div className="absolute inset-0 bg-blue-900/30 z-0"></div>
          <div className="relative z-10">
            <div className="bg-white/10 w-16 h-16 rounded-xl flex items-center justify-center mb-6 backdrop-blur-sm border border-white/20">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
               </svg>
            </div>
            <h1 className="text-3xl font-bold mb-2">i-Serve</h1>
            <p className="text-blue-200 text-sm leading-relaxed">
                {isRegistering 
                    ? "Join the enterprise platform for seamless ticket management and support resolution."
                    : "Enterprise Service & Maintenance Portal. Streamline your support workflow with AI-assisted ticketing."
                }
            </p>
          </div>
          
          <div className="relative z-10 space-y-4 mt-12 hidden md:block">
            <div className="flex items-center gap-3 text-blue-100 text-sm">
              <Shield className="w-4 h-4" />
              <span>Secure Role-Based Access</span>
            </div>
            <div className="flex items-center gap-3 text-blue-100 text-sm">
              <Lock className="w-4 h-4" />
              <span>End-to-End Encrypted</span>
            </div>
            <div className="flex items-center gap-3 text-blue-100 text-sm">
              <CheckCircle2 className="w-4 h-4" />
              <span>AI-Powered Triage</span>
            </div>
          </div>
        </div>
        
        {/* Right Side - Form */}
        <div className="p-8 md:p-12 md:w-7/12 bg-white dark:bg-slate-800 flex flex-col justify-center transition-colors duration-200 relative">
          
          <div className="mb-6">
             <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                 {isRegistering ? 'Create Account' : 'Sign In'}
             </h2>
             <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                {isRegistering ? 'Enter your details to get started.' : 'Access your dashboard using your company credentials.'}
             </p>
          </div>

          {error && (
            <div className="mb-6 p-3 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800 rounded-lg flex items-center gap-2 text-sm text-red-600 dark:text-red-400 animate-fade-in">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              {error}
            </div>
          )}

          {isRegistering ? (
            /* --- REGISTRATION FORM --- */
            <form onSubmit={handleRegister} className="space-y-4 animate-slide-in">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">Full Name</label>
                        <input 
                            type="text" 
                            required
                            value={regName}
                            onChange={(e) => setRegName(e.target.value)}
                            className="w-full px-4 py-2.5 border border-gray-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-gray-50 dark:bg-slate-700 dark:text-white"
                            placeholder="John Doe"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">Department</label>
                        <input 
                            type="text" 
                            required
                            value={regDept}
                            onChange={(e) => setRegDept(e.target.value)}
                            className="w-full px-4 py-2.5 border border-gray-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-gray-50 dark:bg-slate-700 dark:text-white"
                            placeholder="e.g. Sales"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">Email Address</label>
                    <input 
                        type="email" 
                        required
                        value={regEmail}
                        onChange={(e) => setRegEmail(e.target.value)}
                        className="w-full px-4 py-2.5 border border-gray-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-gray-50 dark:bg-slate-700 dark:text-white"
                        placeholder="name@company.com"
                    />
                </div>

                <div>
                    <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">Password</label>
                    <input 
                        type="password" 
                        required
                        value={regPassword}
                        onChange={(e) => setRegPassword(e.target.value)}
                        className="w-full px-4 py-2.5 border border-gray-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-gray-50 dark:bg-slate-700 dark:text-white"
                        placeholder="Create a strong password"
                    />
                </div>

                <div>
                    <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-2">Select Role</label>
                    <div className="grid grid-cols-3 gap-3">
                        <RoleCard 
                            role="customer" 
                            icon={UserIcon} 
                            label="Customer" 
                            desc="Raise tickets" 
                        />
                        <RoleCard 
                            role="technician" 
                            icon={Wrench} 
                            label="Technician" 
                            desc="Fix issues" 
                        />
                        <RoleCard 
                            role="admin" 
                            icon={Shield} 
                            label="Admin" 
                            desc="Full control" 
                        />
                    </div>
                </div>

                <button 
                    type="submit"
                    disabled={isLoading}
                    className="w-full mt-2 bg-ms-primary hover:bg-blue-800 text-white font-semibold py-3 rounded-xl transition-all shadow-lg shadow-blue-900/20 flex items-center justify-center gap-2"
                >
                    {isLoading ? 'Creating Account...' : 'Register & Login'}
                </button>

                <div className="text-center mt-4">
                    <span className="text-sm text-gray-500 dark:text-gray-400">Already have an account? </span>
                    <button 
                        type="button"
                        onClick={() => setIsRegistering(false)} 
                        className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                    >
                        Sign In
                    </button>
                </div>
            </form>
          ) : (
            /* --- LOGIN FORM --- */
            <form onSubmit={handleLogin} className="space-y-5 animate-slide-in">
             <div>
               <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email Address</label>
               <div className="relative group">
                 <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 w-5 h-5 group-focus-within:text-blue-600 transition-colors" />
                 <input 
                   type="email" 
                   required
                   value={email}
                   onChange={(e) => setEmail(e.target.value)}
                   className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition bg-gray-50 dark:bg-slate-700 focus:bg-white dark:focus:bg-slate-600 dark:text-white dark:placeholder-gray-400"
                   placeholder="name@company.com"
                 />
               </div>
             </div>
             
             <div>
               <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Password</label>
               <div className="relative group">
                 <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 w-5 h-5 group-focus-within:text-blue-600 transition-colors" />
                 <input 
                   type={showPassword ? "text" : "password"} 
                   required
                   value={password}
                   onChange={(e) => setPassword(e.target.value)}
                   className="w-full pl-10 pr-12 py-3 border border-gray-200 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition bg-gray-50 dark:bg-slate-700 focus:bg-white dark:focus:bg-slate-600 dark:text-white dark:placeholder-gray-400"
                   placeholder="Enter your password"
                 />
                 <button 
                   type="button"
                   onClick={() => setShowPassword(!showPassword)}
                   className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 p-1"
                 >
                   {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                 </button>
               </div>
             </div>

             <div className="flex items-center justify-between text-sm">
                <label className="flex items-center text-gray-500 dark:text-gray-400 cursor-pointer select-none">
                   <input type="checkbox" className="mr-2 rounded text-blue-600 focus:ring-blue-500 border-gray-300 dark:border-slate-600 dark:bg-slate-700" />
                   Remember me
                </label>
                <a href="#" className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-medium">Forgot Password?</a>
             </div>

             <button 
               type="submit"
               disabled={isLoading}
               className="w-full bg-ms-primary hover:bg-blue-800 text-white font-semibold py-3.5 rounded-xl transition-all duration-200 shadow-lg shadow-blue-900/20 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
             >
               {isLoading ? (
                 <>
                   <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                   Signing In...
                 </>
               ) : (
                 <>
                   Sign In <ArrowRight className="w-5 h-5" />
                 </>
               )}
             </button>

             <div className="text-center mt-4">
                <span className="text-sm text-gray-500 dark:text-gray-400">Don't have an account? </span>
                <button 
                    type="button"
                    onClick={() => setIsRegistering(true)} 
                    className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                >
                    Sign Up
                </button>
             </div>
            </form>
          )}
          
          {/* Demo Credentials Footer (Only on Login) */}
          {!isRegistering && (
             <div className="mt-8 pt-6 border-t border-gray-100 dark:border-slate-700">
               <button 
                 onClick={() => setShowHint(!showHint)}
                 className="flex items-center gap-1 text-xs text-gray-400 dark:text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 transition mb-3 mx-auto"
               >
                 <HelpCircle size={14} />
                 {showHint ? 'Hide Demo Credentials' : 'Show Demo Credentials'}
               </button>
               
               {showHint && (
                 <div className="bg-slate-50 dark:bg-slate-700 p-3 rounded-lg text-xs text-slate-600 dark:text-slate-300 space-y-2 animate-fade-in">
                    <div onClick={() => fillCredentials('admin')} className="cursor-pointer hover:text-blue-600 dark:hover:text-blue-400 flex justify-between items-center p-1 hover:bg-slate-100 dark:hover:bg-slate-600 rounded">
                       <span className="flex items-center gap-2"><Shield size={12}/> Admin</span>
                       <span className="font-mono opacity-70">admin@ms.com / admin123</span>
                    </div>
                    <div onClick={() => fillCredentials('tech')} className="cursor-pointer hover:text-blue-600 dark:hover:text-blue-400 flex justify-between items-center p-1 hover:bg-slate-100 dark:hover:bg-slate-600 rounded">
                       <span className="flex items-center gap-2"><Wrench size={12}/> Tech</span>
                       <span className="font-mono opacity-70">tech@ms.com / tech123</span>
                    </div>
                    <div onClick={() => fillCredentials('user')} className="cursor-pointer hover:text-blue-600 dark:hover:text-blue-400 flex justify-between items-center p-1 hover:bg-slate-100 dark:hover:bg-slate-600 rounded">
                       <span className="flex items-center gap-2"><UserIcon size={12}/> User</span>
                       <span className="font-mono opacity-70">user@ms.com / user123</span>
                    </div>
                    <p className="text-[10px] text-center text-gray-400 dark:text-gray-500 mt-1">Click any row to autofill</p>
                 </div>
               )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;