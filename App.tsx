import { useEffect, useState } from 'react';
import { ShieldAlert, ArrowRight } from 'lucide-react';
import { AppProvider, useApp } from './context/AppContext';
import { AmbientBackground } from './components/AmbientBackground';
import { ToastContainer } from './components/ToastContainer';
import { SafeImage } from './components/SafeImage';
import { IMAGES } from './data/mockData';
import { LandingPage } from './pages/LandingPage';
import { SplashPage } from './pages/SplashPage';
import { LoginPage } from './pages/LoginPage';
import { DiscoverPage } from './pages/DiscoverPage';
import { DiscoverPreviewPage } from './pages/DiscoverPreviewPage';
import { MatchesPage } from './pages/MatchesPage';
import { ChatPage } from './pages/ChatPage';
import { NotificationsPage } from './pages/NotificationsPage';
import { SafetyCenterPage } from './pages/SafetyCenterPage';
import { ProfilePage } from './pages/ProfilePage';
import { MembershipPage } from './pages/MembershipPage';
import { AdminLoginPage } from './pages/AdminLoginPage';
import { AdminPortalPage } from './pages/AdminPortalPage';
import { AdminPaymentsPage } from './pages/AdminPaymentsPage';

function HitchRouter() {
  const { route, routeSub, siteControls, navigate } = useApp();

  const isAdminRoute = route === 'admin-login' || route === 'admin' || route === 'admin-payments';

  if (siteControls.maintenanceMode && !isAdminRoute) {
    return (
      <main className="min-h-screen w-full flex items-center justify-center p-6">
        <div className="glass-tier-1 max-w-lg w-full rounded-[2.25rem] p-8 sm:p-10 text-center flex flex-col items-center gap-5 animate-fade-up">
          <div className="h-16 w-16 rounded-2xl glass-tier-2 p-2.5 flex items-center justify-center">
            <SafeImage src={IMAGES.logo} alt={siteControls.siteName} className="h-full w-full object-contain" />
          </div>
          <span className="pill-porondam inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider">
            <ShieldAlert className="h-3.5 w-3.5" />
            <span>Scheduled Maintenance</span>
          </span>
          <h1 className="font-serif text-4xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
            {siteControls.siteName.toUpperCase()} is resting briefly
          </h1>
          <p className="text-sm leading-relaxed text-[#5E524C] dark:text-[#C7BDB7]">
            {siteControls.maintenanceMessage}
          </p>
          <button
            type="button"
            onClick={() => navigate('admin-login')}
            className="btn-obsidian inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-semibold cursor-pointer mt-2"
          >
            <span>Admin Sign In</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </main>
    );
  }

  switch (route) {
    case 'landing':
      return <LandingPage />;
    case 'splash':
      return <SplashPage />;
    case 'login':
      return <LoginPage />;
    case 'discover':
      return routeSub === 'preview' ? <DiscoverPreviewPage /> : <DiscoverPage />;
    case 'matches':
      return <MatchesPage />;
    case 'chat':
      return <ChatPage />;
    case 'notifications':
      return <NotificationsPage />;
    case 'safety':
      return <SafetyCenterPage />;
    case 'profile':
      return <ProfilePage />;
    case 'membership':
      return <MembershipPage />;
    case 'admin-login':
      return <AdminLoginPage />;
    case 'admin':
      return <AdminPortalPage />;
    case 'admin-payments':
      return <AdminPaymentsPage />;
    default:
      return <LandingPage />;
  }
}

export default function App() {
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  return (
    <AppProvider>
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}
      <AmbientBackground />
      <ToastContainer />
      <HitchRouter />
    </AppProvider>
  );
}
