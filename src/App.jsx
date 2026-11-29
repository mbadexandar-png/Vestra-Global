
import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  ShieldCheck, TrendingUp, Wallet, Clock, CheckCircle2, AlertCircle, Lock,
  ArrowUpRight, ArrowDownLeft, Award, Sparkles, Copy, Eye, EyeOff, GitCompare,
  X, Plus, Users, Globe, KeyRound, FileText, Printer, Send, MessageCircle,
  Headphones, ExternalLink, ChevronRight, SlidersHorizontal, Bell, LogOut,
  LogIn, UserPlus, Layers, Search, ChevronDown, Menu, Home, User, Sun, Moon
} from 'lucide-react';
import { BackendAPI } from './apiClient';

const SUPPORTED_COUNTRIES = [
  { code: 'US', name: 'United States', flag: '🇺🇸', currency: 'USD', symbol: '$', defaultFxRate: 1.0, bankRailLabel: 'ACH / Domestic Wire Transfer', bankInstitution: 'Community Federal Savings Bank (Vestra Treasury)', accountLabel: 'Routing & Account Number', accountIdentifier: '026073150 • 8849201742', idDocLabel: 'SSN / State ID / Passport', beneficiaryPlaceholder: 'Account Number / Routing' },
  { code: 'NG', name: 'Nigeria', flag: '🇳🇬', currency: 'NGN', symbol: '₦', defaultFxRate: 1356.75, bankRailLabel: 'NIP / Virtual NUBAN Transfer', bankInstitution: 'Providus Bank (Vestra Virtual Settlement)', accountLabel: '10-Digit Virtual NUBAN', accountIdentifier: '9940281745', idDocLabel: 'NIN / BVN / Passport', beneficiaryPlaceholder: '10-Digit NUBAN Account Number' },
  { code: 'GB', name: 'United Kingdom', flag: '🇬🇧', currency: 'GBP', symbol: '£', defaultFxRate: 0.79, bankRailLabel: 'Faster Payments / CHAPS', bankInstitution: 'ClearBank UK (Vestra Custody)', accountLabel: 'Sort Code & Account Number', accountIdentifier: '04-00-75 • 49201834', idDocLabel: 'UK Passport / Driving Licence', beneficiaryPlaceholder: 'Sort Code & 8-Digit Account' },
  { code: 'EU', name: 'European Union', flag: '🇪🇺', currency: 'EUR', symbol: '€', defaultFxRate: 0.92, bankRailLabel: 'SEPA Instant Credit Transfer', bankInstitution: 'Banking Circle S.A. (Vestra Europe)', accountLabel: 'IBAN / BIC', accountIdentifier: 'LU28 4080 0000 4129 8810', idDocLabel: 'EU National ID / Passport', beneficiaryPlaceholder: 'IBAN Number' },
  { code: 'GH', name: 'Ghana', flag: '🇬🇭', currency: 'GHS', symbol: '₵', defaultFxRate: 15.4, bankRailLabel: 'GhIPSS Instant Pay / MoMo', bankInstitution: 'Ecobank Ghana (Vestra Settlement)', accountLabel: 'Account / Merchant ID', accountIdentifier: '1441002894021', idDocLabel: 'Ghana Card / Passport', beneficiaryPlaceholder: 'Bank Account or MoMo Number' },
  { code: 'KE', name: 'Kenya', flag: '🇰🇪', currency: 'KES', symbol: 'KSh', defaultFxRate: 129.5, bankRailLabel: 'PesaLink / M-Pesa Paybill', bankInstitution: 'KCB Bank Kenya (Vestra Settlement)', accountLabel: 'Account / Paybill Number', accountIdentifier: '1289402175', idDocLabel: 'Kenya National ID / Passport', beneficiaryPlaceholder: 'Bank Account or M-Pesa Number' },
  { code: 'ZA', name: 'South Africa', flag: '🇿🇦', currency: 'ZAR', symbol: 'R', defaultFxRate: 18.1, bankRailLabel: 'EFT / PayShap Instant Clearing', bankInstitution: 'Standard Bank SA (Vestra Custody)', accountLabel: 'Account & Branch Code', accountIdentifier: '002849104 • 051001', idDocLabel: 'SA Smart ID / Passport', beneficiaryPlaceholder: 'Bank Account Number' },
  { code: 'CA', name: 'Canada', flag: '🇨🇦', currency: 'CAD', symbol: 'C$', defaultFxRate: 1.38, bankRailLabel: 'Interac e-Transfer / EFT', bankInstitution: 'Peoples Trust Canada (Vestra Custody)', accountLabel: 'Transit & Account Number', accountIdentifier: '00102-621 • 8940217', idDocLabel: 'Canadian Passport / Driver Licence', beneficiaryPlaceholder: 'Transit & Account Number' },
  { code: 'AE', name: 'United Arab Emirates', flag: '🇦🇪', currency: 'AED', symbol: 'AED ', defaultFxRate: 3.67, bankRailLabel: 'UAEFTS / Aani Instant Transfer', bankInstitution: 'Emirates NBD (Vestra MENA Custody)', accountLabel: 'UAE IBAN', accountIdentifier: 'AE07 0260 0010 1589 4021 701', idDocLabel: 'Emirates ID / Passport', beneficiaryPlaceholder: 'UAE IBAN (AE...)' }
];

const OFFICIAL_TRANCHES = [
  { id: 'seed', code: 'VG-01', name: 'Seed', tierGroup: 'Entry', minAmountUsd: 10, durationDays: 6, serviceFeePct: 1.0, performanceFeePct: 2.0, benchmarkYieldPct: 4.8, summary: 'Short-horizon liquidity cycle designed for disciplined capital entry and rapid settlement.' },
  { id: 'reserve', code: 'VG-02', name: 'Reserve', tierGroup: 'Entry', minAmountUsd: 35, durationDays: 7, serviceFeePct: 1.0, performanceFeePct: 2.0, benchmarkYieldPct: 5.9, summary: 'Weekly structured allocation cycle for consistent compounding across short durations.' },
  { id: 'core', code: 'VG-03', name: 'Core', tierGroup: 'Entry', minAmountUsd: 70, durationDays: 8, serviceFeePct: 1.0, performanceFeePct: 2.0, benchmarkYieldPct: 6.9, summary: 'Balanced 8-day core tranche combining accessible entry with elevated benchmark allocation.' },
  { id: 'horizon', code: 'VG-04', name: 'Horizon', tierGroup: 'Mid', minAmountUsd: 180, durationDays: 15, serviceFeePct: 0.9, performanceFeePct: 2.0, benchmarkYieldPct: 11.4, summary: 'Bi-weekly structured position featuring reduced upfront service fees.' },
  { id: 'meridian', code: 'VG-05', name: 'Meridian', tierGroup: 'Mid', minAmountUsd: 500, durationDays: 21, serviceFeePct: 0.85, performanceFeePct: 2.0, benchmarkYieldPct: 16.2, summary: 'Three-week active portfolio tranche engineered for intermediate capital growth.' },
  { id: 'summit', code: 'VG-06', name: 'Summit', tierGroup: 'Mid', minAmountUsd: 900, durationDays: 27, serviceFeePct: 0.8, performanceFeePct: 2.0, benchmarkYieldPct: 21.5, summary: '27-day high-efficiency allocation with preferential fee tiering.' },
  { id: 'prestige', code: 'VG-07', name: 'Prestige', tierGroup: 'Institutional', minAmountUsd: 3000, durationDays: 30, serviceFeePct: 0.7, performanceFeePct: 1.8, benchmarkYieldPct: 25.0, summary: 'Full 30-day cycle with discounted performance carry and priority settlement.' },
  { id: 'executive', code: 'VG-08', name: 'Executive', tierGroup: 'Institutional', minAmountUsd: 9000, durationDays: 30, serviceFeePct: 0.6, performanceFeePct: 1.5, benchmarkYieldPct: 27.5, summary: '30-day private wealth tier tailored for substantial capital preservation and yield.' },
  { id: 'corporate', code: 'VG-09', name: 'Corporate', tierGroup: 'Institutional', minAmountUsd: 25000, durationDays: 30, serviceFeePct: 0.5, performanceFeePct: 1.25, benchmarkYieldPct: 30.0, summary: 'Treasury-grade 30-day tranche for corporate reserves and high-net-worth desks.' },
  { id: 'institutional', code: 'VG-10', name: 'Institutional', tierGroup: 'Institutional', minAmountUsd: 50000, durationDays: 30, serviceFeePct: 0.4, performanceFeePct: 1.0, benchmarkYieldPct: 32.5, summary: 'Dedicated institutional mandate with compressed 0.40% service and 1.00% carry.' },
  { id: 'elite', code: 'VG-11', name: 'Elite', tierGroup: 'Institutional', minAmountUsd: 150000, durationDays: 30, serviceFeePct: 0.25, performanceFeePct: 0.8, benchmarkYieldPct: 36.0, summary: 'Flagship 30-day private desk tranche with lowest platform fee schedule.' }
];

const DEFAULT_SUPPORT_CHANNELS = {
  telegramChannelUrl: 'https://t.me/vestraglobal',
  whatsappNumber: '2250719602630',
  whatsappPrefilledText: 'Hello Vestra Support. I need help with my account',
  telegramSupportHandle: '+2349167935627',
  telegramSupportPrefilledText: 'Hello Vestra Support. I need help with my account'
};

const CRYPTO_DEPOSIT_RAILS = [
  { id: 'USDT_TRC20', label: 'USDT (TRC20)', network: 'Tron (TRC20)', asset: 'USDT', address: 'TVK8qCD3js1YTRBCwbLKTDbFH3m4XXJHQY' },
  { id: 'USDT_BEP20', label: 'USDT (BEP20)', network: 'BNB Smart Chain (BEP20)', asset: 'USDT', address: '0xcf39c0058c1a0e1a3fb8312593efc2035b24cb91' },
  { id: 'USDT_ERC20', label: 'USDT (ERC20)', network: 'Ethereum (ERC20)', asset: 'USDT', address: '0xcf39c0058c1a0e1a3fb8312593efc2035b24cb91' },
  { id: 'BTC_MAIN', label: 'Bitcoin (BTC)', network: 'Bitcoin Network', asset: 'BTC', address: '1EYAqin3aB5cp8B3qqwVRhNafv2a5WTNBj' },
  { id: 'BNB_BEP20', label: 'BNB (BEP20)', network: 'BNB Smart Chain (BEP20)', asset: 'BNB', address: '0xcf39c0058c1a0e1a3fb8312593efc2035b24cb91' },
  { id: 'TRX_TRC20', label: 'Tron (TRX)', network: 'Tron (TRC20)', asset: 'TRX', address: 'TVK8qCD3js1YTRBCwbLKTDbFH3m4XXJHQY' },
  { id: 'DOGE_BEP20', label: 'DOGE (BEP20)', network: 'BNB Smart Chain (BEP20)', asset: 'DOGE', address: '0xcf39c0058c1a0e1a3fb8312593efc2035b24cb91' }
];

const STORAGE_KEYS = {
  ONBOARDING: 'vestra_onboarding_seen_v3',
  SESSION: 'vestra_prod_session_v3',
  WORKSPACE_PREFIX: 'vestra_prod_state_v3_',
  PREF_COUNTRY: 'vestra_pref_country_v3',
  PREF_THEME: 'vestra_pref_theme_v3'
};

const VestraAPI = {
  getSession() { try { const r = localStorage.getItem(STORAGE_KEYS.SESSION); return r ? JSON.parse(r) : null; } catch { return null; } },
  saveSession(s) { try { if (s) localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(s)); else localStorage.removeItem(STORAGE_KEYS.SESSION); } catch {} },
  loadUserState(id) { try { const r = localStorage.getItem(`${STORAGE_KEYS.WORKSPACE_PREFIX}${id}`); return r ? JSON.parse(r) : null; } catch { return null; } },
  saveUserState(id, st) { try { localStorage.setItem(`${STORAGE_KEYS.WORKSPACE_PREFIX}${id}`, JSON.stringify(st)); } catch {} },
  async syncAuth(payload) { return BackendAPI.auth(payload); },
  async fetchRemoteState(token) { return BackendAPI.getState(token); },
  async autoVerifyDeposit(token, payload) { return BackendAPI.autoVerifyDeposit(token, payload); }
};

function VestraBrandMark({ size = 'md', isDark = true }) {
  const boxClass = size === 'lg' ? 'w-10 h-10 rounded-[11px]' : 'w-8 h-8 rounded-[9px]';
  const svgClass = size === 'lg' ? 'w-6 h-6' : 'w-5 h-5';
  const textClass = size === 'lg' ? 'text-lg sm:text-xl' : 'text-xs sm:text-sm';
  return (
    <div className="flex items-center gap-2 select-none whitespace-nowrap">
      <div className={`${boxClass} ${isDark ? 'bg-[#0a1728] border-[#273749]' : 'bg-[#07111d] border-[#1e293b]'} border flex items-center justify-center shrink-0`}>
        <svg viewBox="0 0 64 64" className={svgClass} fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Vestra Global Emblem">
          <polygon points="10,14 23,14 33,44 27,50" fill="#13b98a" />
          <polygon points="27,50 37,50 51,21 43,25" fill="#0ea378" />
          <polygon points="41,14 52,14 48,20 39,23" fill="#13b98a" />
          <polygon points="23,41 26,46 56,12 52,12" fill="#d4af37" />
        </svg>
      </div>
      <div className={`font-sora font-bold ${textClass} tracking-wider uppercase leading-none ${isDark ? 'text-[#f2f5f7]' : 'text-[#0f172a]'}`}>
        VESTRA <span className="text-[#13b98a]">GLOBAL</span>
      </div>
    </div>
  );
}

export default function App() {
  const [themeMode, setThemeMode] = useState(() => {
    try { return localStorage.getItem(STORAGE_KEYS.PREF_THEME) || 'dark'; } catch { return 'dark'; }
  });
  const isDark = themeMode === 'dark';

  const toggleTheme = () => {
    setThemeMode((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(STORAGE_KEYS.PREF_THEME, next); } catch {}
      return next;
    });
  };

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', isDark);
      document.body.style.backgroundColor = isDark ? '#07111d' : '#f4f7fb';
      document.body.style.color = isDark ? '#f8fafc' : '#0f172a';
    }
  }, [isDark]);

  const [showWelcomeGuide, setShowWelcomeGuide] = useState(() => {
    try { return localStorage.getItem(STORAGE_KEYS.ONBOARDING) !== 'true'; } catch { return true; }
  });
  const [selectedCountryCode, setSelectedCountryCode] = useState(() => {
    try { return localStorage.getItem(STORAGE_KEYS.PREF_COUNTRY) || 'US'; } catch { return 'US'; }
  });
  const [fxRates, setFxRates] = useState(() => {
    const map = {};
    SUPPORTED_COUNTRIES.forEach((c) => { map[c.currency] = c.defaultFxRate; });
    return map;
  });

  const activeCountry = useMemo(() => SUPPORTED_COUNTRIES.find((c) => c.code === selectedCountryCode) || SUPPORTED_COUNTRIES[0], [selectedCountryCode]);
  const activeFxRate = fxRates[activeCountry.currency] || activeCountry.defaultFxRate;

  const handleSelectCountry = (code) => {
    setSelectedCountryCode(code);
    try { localStorage.setItem(STORAGE_KEYS.PREF_COUNTRY, code); } catch {}
    setAuthForm((prev) => ({ ...prev, countryCode: code }));
  };

  const dismissWelcomeGuide = () => {
    setShowWelcomeGuide(false);
    try { localStorage.setItem(STORAGE_KEYS.ONBOARDING, 'true'); } catch {}
  };

  const [currentUser, setCurrentUser] = useState(() => VestraAPI.getSession());
  const [authMode, setAuthMode] = useState('LOGIN');
  const [authForm, setAuthForm] = useState(() => {
    let urlRef = '';
    if (typeof window !== 'undefined') urlRef = new URLSearchParams(window.location.search).get('ref') || '';
    return { fullName: '', email: '', password: '', countryCode: selectedCountryCode, referralCode: urlRef, initialPin: '1234' };
  });
  const [authError, setAuthError] = useState('');
  const [authSuccessMsg, setAuthSuccessMsg] = useState('');

  const [activeTab, setActiveTab] = useState('home');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [hideBalances, setHideBalances] = useState(false);
  const [countryDropdownOpen, setCountryDropdownOpen] = useState(false);

  const [ledgerEntries, setLedgerEntries] = useState([]);
  const [tranches, setTranches] = useState(OFFICIAL_TRANCHES);
  const [participations, setParticipations] = useState([]);
  const [deposits, setDeposits] = useState([]);
  const [withdrawals, setWithdrawals] = useState([]);

  const [kycStatus, setKycStatus] = useState('UNVERIFIED');
  const [kycForm, setKycForm] = useState({ idType: 'NATIONAL_ID', idNumber: '', legalName: '' });
  const [beneficiaries, setBeneficiaries] = useState([]);
  const [transactionPin, setTransactionPin] = useState('1234');
  const [antiPhishingPhrase, setAntiPhishingPhrase] = useState('EMERALD-SHIELD-26');

  const [auditLogs, setAuditLogs] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [notifOpen, setNotifOpen] = useState(false);
  const [supportChannels, setSupportChannels] = useState(DEFAULT_SUPPORT_CHANNELS);

  const [toast, setToast] = useState(null);
  const [nowTick, setNowTick] = useState(Date.now());
  const [tierFilter, setTierFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [pinnedIds, setPinnedIds] = useState([]);
  const [compareOpen, setCompareOpen] = useState(false);

  const [depositModalOpen, setDepositModalOpen] = useState(false);
  const [depositRailTab, setDepositRailTab] = useState('LOCAL_BANK');
  const [usdtNetwork, setUsdtNetwork] = useState('TRC20');
  const [depositInputAmount, setDepositInputAmount] = useState('');
  const [depositReference, setDepositReference] = useState('');

  const [allocateModalTranche, setAllocateModalTranche] = useState(null);
  const [allocateAmountUsd, setAllocateAmountUsd] = useState('');
  const [certificateModalItem, setCertificateModalItem] = useState(null);

  const [pinGate, setPinGate] = useState(null);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [oneTimeKeyModal, setOneTimeKeyModal] = useState(null);
  const [oneTimeKeyAck, setOneTimeKeyAck] = useState(false);
  const [signOutModalOpen, setSignOutModalOpen] = useState(false);
  const [signOutKeyInput, setSignOutKeyInput] = useState('');
  const [signOutKeyError, setSignOutKeyError] = useState('');

  const [supportOpen, setSupportOpen] = useState(false);
  const [supportPos, setSupportPos] = useState({ x: null, y: null });
  const [supportDragging, setSupportDragging] = useState(false);
  const dragStateRef = useRef({ active: false, startX: 0, startY: 0, origX: 0, origY: 0, moved: false });
  const supportBtnRef = useRef(null);

  const [editingTrancheId, setEditingTrancheId] = useState('seed');
  const [editingFxCurrency, setEditingFxCurrency] = useState('NGN');
  const [withdrawAmountUsd, setWithdrawAmountUsd] = useState('');
  const [selectedBeneficiaryId, setSelectedBeneficiaryId] = useState('');
  const [benForm, setBenForm] = useState({ railType: 'LOCAL_BANK', institution: '', accountNumber: '', accountName: '' });

  useEffect(() => {
    if (!currentUser) return;
    if (currentUser.countryCode) setSelectedCountryCode(currentUser.countryCode);
    const saved = VestraAPI.loadUserState(currentUser.id);
    if (saved) {
      setLedgerEntries(saved.ledgerEntries || []);
      setTranches(saved.tranches || OFFICIAL_TRANCHES);
      setParticipations(saved.participations || []);
      setDeposits(saved.deposits || []);
      setWithdrawals(saved.withdrawals || []);
      setKycStatus(saved.kycStatus || 'UNVERIFIED');
      setBeneficiaries(saved.beneficiaries || []);
      setTransactionPin(saved.transactionPin || currentUser.initialPin || '1234');
      setAntiPhishingPhrase(saved.antiPhishingPhrase || 'EMERALD-SHIELD-26');
      setAuditLogs(saved.auditLogs || []);
      setNotifications(saved.notifications || []);
      setSupportChannels(saved.supportChannels || DEFAULT_SUPPORT_CHANNELS);
    } else {
      const cObj = SUPPORTED_COUNTRIES.find((c) => c.code === currentUser.countryCode) || SUPPORTED_COUNTRIES[0];
      setLedgerEntries([]); setTranches(OFFICIAL_TRANCHES); setParticipations([]); setDeposits([]); setWithdrawals([]);
      setKycStatus('UNVERIFIED'); setBeneficiaries([]); setTransactionPin(currentUser.initialPin || '1234');
      setAntiPhishingPhrase('EMERALD-SHIELD-26');
      setAuditLogs([{ id: `AUD-${Date.now()}`, event: 'account.created', actor: currentUser.email, detail: `Account initialized (${cObj.name} • ${cObj.currency})`, timestamp: new Date().toISOString() }]);
      setNotifications([{ id: `NTF-${Date.now()}`, title: 'Welcome to Vestra Global', body: 'Fund your wallet and allocate into any of our 11 tranches from Seed to Elite.', time: new Date().toISOString(), read: false }]);
    }
  }, [currentUser]);

  useEffect(() => {
    if (!currentUser) return;
    VestraAPI.saveUserState(currentUser.id, {
      ledgerEntries, tranches, participations, deposits, withdrawals, kycStatus, beneficiaries,
      transactionPin, antiPhishingPhrase, auditLogs, notifications, supportChannels
    });
  }, [currentUser, ledgerEntries, tranches, participations, deposits, withdrawals, kycStatus, beneficiaries, transactionPin, antiPhishingPhrase, auditLogs, notifications, supportChannels]);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      setNowTick(now);
      setParticipations((prev) => {
        let changed = false;
        const updated = prev.map((p) => {
          if (p.status === 'ACTIVE' && now >= new Date(p.maturesAt).getTime()) {
            changed = true;
            const tr = tranches.find((t) => t.id === p.trancheId);
            const yieldPct = tr ? tr.benchmarkYieldPct : p.benchmarkYieldPct || 5.0;
            const perfFeePct = tr ? tr.performanceFeePct : p.performanceFeePct || 2.0;
            const grossProfit = Number(((p.netPrincipal * yieldPct) / 100).toFixed(4));
            const perfFee = Number(((grossProfit * perfFeePct) / 100).toFixed(4));
            const netProfit = Number((grossProfit - perfFee).toFixed(4));
            const totalPayout = Number((p.netPrincipal + netProfit).toFixed(4));
            const journalId = `JNL-MAT-${p.id}-${now}`;
            const ts = new Date(now).toISOString();
            const settlementLines = [
              { id: `${journalId}-1`, journalId, accountCode: '2002_USER_INVESTED_PRINCIPAL', direction: 'DEBIT', amount: p.netPrincipal, referenceType: 'MATURITY_SETTLEMENT', referenceId: p.id, memo: `Release principal for matured ${p.trancheName}`, createdAt: ts },
              { id: `${journalId}-2`, journalId, accountCode: '3001_YIELD_SETTLEMENT_POOL', direction: 'DEBIT', amount: grossProfit, referenceType: 'MATURITY_SETTLEMENT', referenceId: p.id, memo: `Benchmark yield (${yieldPct}%) on ${p.trancheName}`, createdAt: ts },
              { id: `${journalId}-3`, journalId, accountCode: '2001_USER_AVAILABLE_CASH', direction: 'CREDIT', amount: totalPayout, referenceType: 'MATURITY_SETTLEMENT', referenceId: p.id, memo: `Principal + Net Yield settled (${p.trancheName})`, createdAt: ts }
            ];
            if (perfFee > 0) settlementLines.push({ id: `${journalId}-4`, journalId, accountCode: '4001_PLATFORM_REVENUE', direction: 'CREDIT', amount: perfFee, referenceType: 'MATURITY_SETTLEMENT', referenceId: p.id, memo: `Performance carry (${perfFeePct}%)`, createdAt: ts });
            setLedgerEntries((le) => [...settlementLines, ...le]);
            setNotifications((n) => [{ id: `NTF-${now}-${p.id}`, title: `${p.trancheName} Matured`, body: `$${totalPayout.toFixed(2)} USD credited to Available Balance.`, time: ts, read: false }, ...n]);
            return { ...p, status: 'MATURED', settledAt: ts, realizedGrossProfit: grossProfit, realizedPerfFee: perfFee, realizedNetProfit: netProfit, totalPayout };
          }
          return p;
        });
        return changed ? updated : prev;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [tranches]);

  useEffect(() => {
    const clampPos = () => {
      if (typeof window === 'undefined') return;
      const btnSize = 40, pad = 16, bottomOffset = 80;
      setSupportPos((prev) => {
        if (prev.x === null || prev.y === null) {
          return { x: Math.max(pad, window.innerWidth - btnSize - pad), y: Math.max(pad, window.innerHeight - btnSize - bottomOffset) };
        }
        return {
          x: Math.min(Math.max(pad, prev.x), Math.max(pad, window.innerWidth - btnSize - pad)),
          y: Math.min(Math.max(pad, prev.y), Math.max(pad, window.innerHeight - btnSize - bottomOffset))
        };
      });
    };
    clampPos();
    window.addEventListener('resize', clampPos);
    return () => window.removeEventListener('resize', clampPos);
  }, []);

  const handleSupportPointerDown = (e) => {
    if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
    const rect = supportBtnRef.current?.getBoundingClientRect();
    const curX = supportPos.x ?? (rect ? rect.left : window.innerWidth - 56);
    const curY = supportPos.y ?? (rect ? rect.top : window.innerHeight - 120);
    dragStateRef.current = { active: true, startX: e.clientX, startY: e.clientY, origX: curX, origY: curY, moved: false };
    setSupportDragging(true);
    try { e.currentTarget.setPointerCapture?.(e.pointerId); } catch {}
  };

  const handleSupportPointerMove = (e) => {
    if (!dragStateRef.current.active) return;
    const dx = e.clientX - dragStateRef.current.startX;
    const dy = e.clientY - dragStateRef.current.startY;
    if (Math.abs(dx) > 5 || Math.abs(dy) > 5) dragStateRef.current.moved = true;
    const btnSize = 40, pad = 12;
    setSupportPos({
      x: Math.min(Math.max(pad, dragStateRef.current.origX + dx), window.innerWidth - btnSize - pad),
      y: Math.min(Math.max(pad, dragStateRef.current.origY + dy), window.innerHeight - btnSize - 72)
    });
  };

  const handleSupportPointerUp = (e) => {
    if (!dragStateRef.current.active) return;
    const wasMoved = dragStateRef.current.moved;
    dragStateRef.current.active = false;
    setSupportDragging(false);
    try { e.currentTarget.releasePointerCapture?.(e.pointerId); } catch {}
    if (!wasMoved) setSupportOpen((prev) => !prev);
  };

  const accountBalances = useMemo(() => {
    let availableUsd = 0, investedUsd = 0, totalDebits = 0, totalCredits = 0;
    for (const entry of ledgerEntries) {
      const amt = Number(entry.amount) || 0;
      if (entry.direction === 'DEBIT') {
        totalDebits += amt;
        if (entry.accountCode === '2001_USER_AVAILABLE_CASH') availableUsd -= amt;
        if (entry.accountCode === '2002_USER_INVESTED_PRINCIPAL') investedUsd -= amt;
      } else if (entry.direction === 'CREDIT') {
        totalCredits += amt;
        if (entry.accountCode === '2001_USER_AVAILABLE_CASH') availableUsd += amt;
        if (entry.accountCode === '2002_USER_INVESTED_PRINCIPAL') investedUsd += amt;
      }
    }
    const realizedYieldUsd = participations
      .filter((p) => p.status === 'MATURED')
      .reduce((acc, p) => acc + Number(p.realizedNetProfit || 0), 0);

    return {
      availableUsd: Math.max(0, Number(availableUsd.toFixed(4))),
      investedUsd: Math.max(0, Number(investedUsd.toFixed(4))),
      realizedYieldUsd: Math.max(0, Number(realizedYieldUsd.toFixed(4))),
      totalDebits: Number(totalDebits.toFixed(4)),
      totalCredits: Number(totalCredits.toFixed(4)),
      trialVariance: Math.abs(Number((totalDebits - totalCredits).toFixed(4)))
    };
  }, [ledgerEntries, participations]);

  const totalNetWorthUsd = useMemo(
    () => Number((accountBalances.availableUsd + accountBalances.investedUsd).toFixed(4)),
    [accountBalances]
  );

  const custodyTier = useMemo(() => {
    const vol = accountBalances.investedUsd;
    if (vol >= 50000) return { name: 'Elite Desk', rebatePct: 20, nextThresholdUsd: null, label: '$50,000+ Active Volume' };
    if (vol >= 10000) return { name: 'Gold Desk', rebatePct: 15, nextThresholdUsd: 50000, label: '$10,000+ Active Volume' };
    if (vol >= 1000) return { name: 'Silver Desk', rebatePct: 10, nextThresholdUsd: 10000, label: '$1,000+ Active Volume' };
    return { name: 'Standard Custody', rebatePct: 0, nextThresholdUsd: 1000, label: 'Base Custody Tier' };
  }, [accountBalances.investedUsd]);

  const pendingDepositsUsd = useMemo(() => deposits.filter((d) => d.status === 'PENDING').reduce((acc, d) => acc + Number(d.amountUsd || 0), 0), [deposits]);

  const showToast = (message, type = 'success') => { setToast({ message, type }); setTimeout(() => setToast(null), 3800); };
  const formatMoney = (usdAmount, overrideMask = false) => {
    if (hideBalances && !overrideMask) return `${activeCountry.symbol}••••••`;
    const converted = (Number(usdAmount) || 0) * activeFxRate;
    return `${activeCountry.symbol}${converted.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };
  const copyText = (text, label = 'Copied') => { navigator.clipboard?.writeText(text).catch(() => {}); showToast(`${label} copied to clipboard`); };
  const appendAudit = (event, detail) => setAuditLogs((prev) => [{ id: `AUD-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, event, actor: currentUser?.email || 'system', detail, timestamp: new Date().toISOString() }, ...prev]);

  const requestPinAuthorization = ({ title, subtitle, amountLabel, onVerified }) => { setPinInput(''); setPinError(''); setPinGate({ title, subtitle, amountLabel, onVerified }); };
  const handleVerifyPinSubmit = (e) => {
    e.preventDefault();
    if (pinInput !== transactionPin) { setPinError('Incorrect 4-digit Transaction PIN.'); return; }
    const cb = pinGate?.onVerified;
    setPinGate(null); setPinInput(''); setPinError('');
    cb?.();
  };

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthError(''); setAuthSuccessMsg('');
    const emailClean = authForm.email.trim().toLowerCase();
    if (!emailClean || !emailClean.includes('@')) { setAuthError('Please enter a valid email address.'); return; }
    if (authMode === 'RECOVER') { setAuthSuccessMsg(`Password recovery instructions sent to ${emailClean}.`); return; }
    if (!authForm.password || authForm.password.length < 6) { setAuthError('Password must be at least 6 characters.'); return; }
    if (authMode === 'REGISTER' && !authForm.fullName.trim()) { setAuthError('Please enter your full legal name.'); return; }
    if (authMode === 'REGISTER' && !/^\d{4}$/.test(authForm.initialPin)) { setAuthError('Transaction PIN must be 4 digits.'); return; }

    const chosenCode = authForm.countryCode || selectedCountryCode;
    handleSelectCountry(chosenCode);

    try {
      const resp = await BackendAPI.auth({
        mode: authMode,
        email: emailClean,
        password: authForm.password,
        fullName: authForm.fullName.trim(),
        countryCode: chosenCode,
        referralCode: authForm.referralCode.trim(),
        initialPin: authForm.initialPin || '1234'
      });

      const userObj = {
        ...resp.user,
        token: resp.token,
        initialPin: authForm.initialPin || '1234'
      };
      VestraAPI.saveSession(userObj);
      setCurrentUser(userObj);
      setActiveTab('home');

      const remote = await BackendAPI.getState(resp.token);
      if (remote) {
        if (Array.isArray(remote.ledgerEntries)) setLedgerEntries(remote.ledgerEntries);
        if (Array.isArray(remote.participations)) setParticipations(remote.participations);
        if (Array.isArray(remote.deposits)) setDeposits(remote.deposits);
        if (Array.isArray(remote.withdrawals)) setWithdrawals(remote.withdrawals);
        if (Array.isArray(remote.beneficiaries)) setBeneficiaries(remote.beneficiaries);
        if (Array.isArray(remote.notifications)) setNotifications(remote.notifications);
        if (Array.isArray(remote.auditLogs)) setAuditLogs(remote.auditLogs);
      }

      if (resp.oneTimeSignOutKey) {
        setOneTimeKeyAck(false);
        setOneTimeKeyModal(resp.oneTimeSignOutKey);
      } else {
        showToast(`Signed in as ${userObj.fullName}`);
      }
    } catch (err) {
      setAuthError(err.message || 'Authentication failed. Ensure backend server is running.');
    }
  };

  const handleSignOut = () => {
    setSignOutKeyInput('');
    setSignOutKeyError('');
    setSignOutModalOpen(true);
  };

  const handleConfirmSignOut = async (e) => {
    e.preventDefault();
    const cleanKey = signOutKeyInput.trim().toUpperCase();
    if (!/^[A-Z0-9]{14}$/.test(cleanKey)) {
      setSignOutKeyError('Incorrect key. Enter your exact 14-character alphanumeric Security Key to sign out.');
      return;
    }
    try {
      if (currentUser?.token) {
        const res = await BackendAPI.logout(currentUser.token, cleanKey);
        if (!res?.ok) {
          setSignOutKeyError('Invalid Security Key. Sign-out blocked.');
          return;
        }
      } else {
        setSignOutKeyError('Active backend session required to verify Security Key.');
        return;
      }
      VestraAPI.saveSession(null);
      setCurrentUser(null);
      setSignOutModalOpen(false);
      setSignOutKeyInput('');
      setSignOutKeyError('');
      setSupportOpen(false);
      setNotifOpen(false);
      setDrawerOpen(false);
      showToast('Signed out securely.');
    } catch (err) {
      setSignOutKeyError(err.message || 'Incorrect 14-character Security Key. Sign-out prevented.');
    }
  };

  const handleSubmitDeposit = async (e) => {
    e.preventDefault();
    const rawAmt = Number(depositInputAmount);
    if (!rawAmt || rawAmt <= 0) { showToast('Enter a valid deposit amount.', 'error'); return; }
    const amountUsd = depositRailTab === 'LOCAL_BANK' ? Number((rawAmt / activeFxRate).toFixed(4)) : Number(rawAmt.toFixed(4));
    if (amountUsd < 10) { showToast('Minimum deposit equivalent is $10.00 USD.', 'error'); return; }
    const railLabel = depositRailTab === 'LOCAL_BANK' ? `${activeCountry.name} (${activeCountry.currency} Bank)` : `USDT (${usdtNetwork})`;
    const nativeCurr = depositRailTab === 'LOCAL_BANK' ? activeCountry.currency : 'USD';
    const refCode = depositReference.trim() || `AUTO-${Date.now().toString().slice(-8)}`;
    const nowIso = new Date().toISOString();
    const depId = `DEP-${Date.now().toString().slice(-6)}`;
    const journalId = `JNL-DEP-${depId}`;

    if (currentUser?.token && typeof VestraAPI.autoVerifyDeposit === "function") {
      try {
        await VestraAPI.autoVerifyDeposit(currentUser.token, { rail: railLabel, nativeAmount: rawAmt, nativeCurrency: nativeCurr, amountUsd, paymentReference: refCode, providerStatus: 'SUCCESS' });
        const remote = await VestraAPI.fetchRemoteState(currentUser.token);
        if (remote) {
          if (Array.isArray(remote.ledgerEntries)) setLedgerEntries(remote.ledgerEntries);
          if (Array.isArray(remote.deposits)) setDeposits(remote.deposits);
          if (Array.isArray(remote.notifications)) setNotifications(remote.notifications);
          if (Array.isArray(remote.auditLogs)) setAuditLogs(remote.auditLogs);
        }
        setDepositInputAmount(''); setDepositReference(''); setDepositModalOpen(false);
        showToast(`Auto-verified: ${amountUsd.toFixed(2)} USD credited!`);
        return;
      } catch (err) {
        showToast(err.message || 'Auto-verification failed.', 'error');
        return;
      }
    }

    setLedgerEntries((prev) => [
      { id: `${journalId}-1`, journalId, accountCode: '1001_GATEWAY_CLEARING', direction: 'DEBIT', amount: amountUsd, referenceType: 'DEPOSIT_SETTLEMENT', referenceId: depId, memo: `Auto-verified ${railLabel} (${refCode})`, createdAt: nowIso },
      { id: `${journalId}-2`, journalId, accountCode: '2001_USER_AVAILABLE_CASH', direction: 'CREDIT', amount: amountUsd, referenceType: 'DEPOSIT_SETTLEMENT', referenceId: depId, memo: `Auto-credited Available Balance from ${railLabel}`, createdAt: nowIso },
      ...prev
    ]);
    setDeposits((prev) => [{ id: depId, userEmail: currentUser.email, rail: railLabel, nativeAmount: rawAmt, nativeCurrency: nativeCurr, amountUsd, reference: refCode, status: 'CREDITED', createdAt: nowIso, creditedAt: nowIso }, ...prev]);
    appendAudit('deposit.auto_credited', `Auto-verified ${railLabel} deposit of ${amountUsd.toFixed(2)} USD`);
    setNotifications((prev) => [{ id: `NTF-${Date.now()}`, title: 'Payment Auto-Verified', body: `${amountUsd.toFixed(2)} USD credited to Available Balance.`, time: nowIso, read: false }, ...prev]);
    setDepositInputAmount(''); setDepositReference(''); setDepositModalOpen(false);
    showToast(`Auto-verified: ${amountUsd.toFixed(2)} USD credited!`);
  };

  const handleApproveDepositAdmin = (depositId) => {
    const dep = deposits.find((d) => d.id === depositId);
    if (!dep || dep.status !== 'PENDING') return;
    const nowIso = new Date().toISOString(), journalId = `JNL-DEP-${dep.id}`;
    setLedgerEntries((prev) => [
      { id: `${journalId}-1`, journalId, accountCode: '1001_GATEWAY_CLEARING', direction: 'DEBIT', amount: dep.amountUsd, referenceType: 'DEPOSIT_SETTLEMENT', referenceId: dep.id, memo: `Verified ${dep.rail} (${dep.reference})`, createdAt: nowIso },
      { id: `${journalId}-2`, journalId, accountCode: '2001_USER_AVAILABLE_CASH', direction: 'CREDIT', amount: dep.amountUsd, referenceType: 'DEPOSIT_SETTLEMENT', referenceId: dep.id, memo: `Credited Available Balance from ${dep.rail}`, createdAt: nowIso },
      ...prev
    ]);
    setDeposits((prev) => prev.map((d) => (d.id === depositId ? { ...d, status: 'CREDITED', creditedAt: nowIso } : d)));
    appendAudit('deposit.credited', `Posted $${dep.amountUsd.toFixed(2)} USD for ${dep.id}`);
    showToast(`Deposit ${dep.id} credited ($${dep.amountUsd.toFixed(2)} USD).`);
  };

  const handleConfirmAllocation = (e) => {
    e.preventDefault();
    if (!allocateModalTranche) return;
    const grossUsd = Number(allocateAmountUsd);
    if (!grossUsd || grossUsd < allocateModalTranche.minAmountUsd) { showToast(`Minimum entry for ${allocateModalTranche.name} is $${allocateModalTranche.minAmountUsd.toLocaleString()} USD.`, 'error'); return; }
    if (grossUsd > accountBalances.availableUsd) { showToast('Insufficient Available Balance.', 'error'); return; }

    const effectiveServiceFeePct = Number((allocateModalTranche.serviceFeePct * (1 - custodyTier.rebatePct / 100)).toFixed(4));
    const serviceFeeUsd = Number(((grossUsd * effectiveServiceFeePct) / 100).toFixed(4));
    const netPrincipalUsd = Number((grossUsd - serviceFeeUsd).toFixed(4));

    requestPinAuthorization({
      title: `Authorize ${allocateModalTranche.name} Tranche`,
      subtitle: `${allocateModalTranche.durationDays}-Day Cycle • Net Principal $${netPrincipalUsd.toFixed(2)} USD`,
      amountLabel: `${formatMoney(grossUsd, true)} ($${grossUsd.toFixed(2)} USD)`,
      onVerified: () => {
        const now = Date.now(), startedAt = new Date(now).toISOString(), maturesAt = new Date(now + allocateModalTranche.durationDays * 86400000).toISOString();
        const partId = `PRT-${now.toString().slice(-6)}`, journalId = `JNL-ALC-${partId}`;
        const lines = [
          { id: `${journalId}-1`, journalId, accountCode: '2001_USER_AVAILABLE_CASH', direction: 'DEBIT', amount: grossUsd, referenceType: 'TRANCHE_ALLOCATION', referenceId: partId, memo: `Allocate into ${allocateModalTranche.name}`, createdAt: startedAt },
          { id: `${journalId}-2`, journalId, accountCode: '2002_USER_INVESTED_PRINCIPAL', direction: 'CREDIT', amount: netPrincipalUsd, referenceType: 'TRANCHE_ALLOCATION', referenceId: partId, memo: `Locked principal (${allocateModalTranche.durationDays}d)`, createdAt: startedAt }
        ];
        if (serviceFeeUsd > 0) lines.push({ id: `${journalId}-3`, journalId, accountCode: '4001_PLATFORM_REVENUE', direction: 'CREDIT', amount: serviceFeeUsd, referenceType: 'TRANCHE_ALLOCATION', referenceId: partId, memo: `Service fee (${effectiveServiceFeePct}%)`, createdAt: startedAt });
        setLedgerEntries((prev) => [...lines, ...prev]);
        setParticipations((prev) => [{ id: partId, trancheId: allocateModalTranche.id, trancheCode: allocateModalTranche.code, trancheName: allocateModalTranche.name, durationDays: allocateModalTranche.durationDays, grossAmount: grossUsd, serviceFee: serviceFeeUsd, netPrincipal: netPrincipalUsd, benchmarkYieldPct: allocateModalTranche.benchmarkYieldPct, performanceFeePct: allocateModalTranche.performanceFeePct, status: 'ACTIVE', startedAt, maturesAt }, ...prev]);
        appendAudit('tranche.allocated', `Allocated $${grossUsd.toFixed(2)} USD into ${allocateModalTranche.name}`);
        setAllocateModalTranche(null); setAllocateAmountUsd(''); setActiveTab('portfolio');
        showToast(`${allocateModalTranche.name} tranche activated!`);
      }
    });
  };

  const handleRequestWithdrawal = (e) => {
    e.preventDefault();
    if (kycStatus !== 'VERIFIED') { showToast('Complete KYC verification before requesting a withdrawal.', 'error'); return; }
    const targetBen = beneficiaries.find((b) => b.id === selectedBeneficiaryId) || beneficiaries.find((b) => b.isDefault) || beneficiaries[0];
    if (!targetBen) { showToast('Add a payout bank account or USDT wallet first.', 'error'); return; }
    const amt = Number(withdrawAmountUsd);
    if (!amt || amt < 10) { showToast('Minimum withdrawal amount is $10.00 USD.', 'error'); return; }
    if (amt > accountBalances.availableUsd) { showToast('Withdrawal exceeds Available Balance.', 'error'); return; }

    requestPinAuthorization({
      title: 'Authorize Withdrawal Payout',
      subtitle: `Destination: ${targetBen.institution} (${targetBen.accountNumber})`,
      amountLabel: `${formatMoney(amt, true)} ($${amt.toFixed(2)} USD)`,
      onVerified: () => {
        const nowIso = new Date().toISOString(), wdId = `WDR-${Date.now().toString().slice(-6)}`, journalId = `JNL-WDR-${wdId}`;
        setLedgerEntries((prev) => [
          { id: `${journalId}-1`, journalId, accountCode: '2001_USER_AVAILABLE_CASH', direction: 'DEBIT', amount: amt, referenceType: 'WITHDRAWAL_REQUEST', referenceId: wdId, memo: `Withdrawal to ${targetBen.institution}`, createdAt: nowIso },
          { id: `${journalId}-2`, journalId, accountCode: '2003_WITHDRAWAL_PAYABLE', direction: 'CREDIT', amount: amt, referenceType: 'WITHDRAWAL_REQUEST', referenceId: wdId, memo: `Queued payout (${targetBen.accountNumber})`, createdAt: nowIso },
          ...prev
        ]);
        setWithdrawals((prev) => [{ id: wdId, amountUsd: amt, beneficiary: targetBen, status: 'PROCESSING', createdAt: nowIso }, ...prev]);
        appendAudit('withdrawal.requested', `Withdrawal ${wdId} for $${amt.toFixed(2)} USD queued`);
        setWithdrawAmountUsd('');
        showToast('Withdrawal authorized and queued for settlement.');
      }
    });
  };

  const handleAddBeneficiary = (e) => {
    e.preventDefault();
    if (!benForm.institution.trim() || !benForm.accountNumber.trim() || !benForm.accountName.trim()) { showToast('Complete all beneficiary fields.', 'error'); return; }
    const newBen = { id: `BEN-${Date.now().toString().slice(-5)}`, railType: benForm.railType, institution: benForm.institution.trim(), accountNumber: benForm.accountNumber.trim(), accountName: benForm.accountName.trim(), countryCode: activeCountry.code, isDefault: beneficiaries.length === 0, verified: true };
    setBeneficiaries((prev) => [...prev, newBen]);
    setSelectedBeneficiaryId(newBen.id);
    setBenForm({ ...benForm, institution: '', accountNumber: '', accountName: '' });
    appendAudit('beneficiary.added', `Added payout rail: ${newBen.institution}`);
    showToast('Payout destination saved.');
  };

  const handleSubmitKyc = (e) => {
    e.preventDefault();
    if (!kycForm.legalName.trim() || kycForm.idNumber.trim().length < 5) { showToast('Enter legal name and valid ID number.', 'error'); return; }
    setKycStatus('VERIFIED');
    appendAudit('kyc.verified', `Identity verified (${kycForm.idType}) for ${kycForm.legalName.trim()}`);
    showToast('Identity KYC verified successfully.');
  };

  const togglePinTranche = (id) => {
    setPinnedIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 3) { showToast('Compare up to 3 tranches side-by-side.', 'error'); return prev; }
      return [...prev, id];
    });
  };

  const pinnedTranches = useMemo(() => tranches.filter((t) => pinnedIds.includes(t.id)), [tranches, pinnedIds]);
  const filteredTranches = useMemo(() => tranches.filter((t) => (tierFilter === 'ALL' || t.tierGroup.toUpperCase() === tierFilter) && (!searchQuery.trim() || t.name.toLowerCase().includes(searchQuery.toLowerCase()) || t.code.toLowerCase().includes(searchQuery.toLowerCase()))), [tranches, tierFilter, searchQuery]);
  const unreadNotifCount = useMemo(() => notifications.filter((n) => !n.read).length, [notifications]);

  // Shared theme palette classes
  const bgPage = isDark ? 'bg-[#07111d] text-[#f2f5f7]' : 'bg-[#f4f7fb] text-[#0f172a]';
  const bgSurface = isDark ? 'bg-[#0d1b2a] border-[#273749]' : 'bg-white border-[#dbe3ee] shadow-sm';
  const bgInset = isDark ? 'bg-[#07111d] border-[#273749]' : 'bg-[#f8fafc] border-[#e2e8f0]';
  const textMuted = isDark ? 'text-[#8a99ad]' : 'text-[#64748b]';
  const textSub = isDark ? 'text-[#94a3b8]' : 'text-[#475569]';

  if (showWelcomeGuide) {
    return (
      <div className={`min-h-screen w-full max-w-full overflow-x-hidden ${bgPage} font-['Manrope',sans-serif] flex flex-col justify-between px-4 sm:px-6 py-8`}>
        <style>{`@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&family=Sora:wght@500;600;700&display=swap'); .font-sora { font-family: 'Sora', sans-serif; } .tabular-nums { font-variant-numeric: tabular-nums; }`}</style>
        <div className="max-w-5xl w-full mx-auto flex items-center justify-between gap-4">
          <VestraBrandMark size="lg" isDark={isDark} />
          <div className="flex items-center gap-2">
            <button type="button" onClick={toggleTheme} className={`p-2 rounded-[10px] border ${bgInset} ${textSub}`} aria-label="Toggle theme">
              {isDark ? <Sun className="w-4 h-4 text-[#13b98a]" /> : <Moon className="w-4 h-4 text-[#0f172a]" />}
            </button>
            <button type="button" onClick={dismissWelcomeGuide} className={`text-xs font-semibold ${textMuted} px-3.5 py-2 rounded-[10px] border ${bgSurface}`}>Skip Guide</button>
          </div>
        </div>
        <div className={`max-w-5xl w-full mx-auto my-8 border rounded-[20px] p-6 sm:p-10 space-y-8 ${bgSurface}`}>
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#13b98a]/15 border border-[#13b98a]/35 text-[#13b98a] text-[11px] font-semibold">
              <Sparkles className="w-3.5 h-3.5" /><span>WELCOME TO VESTRA GLOBAL</span>
            </div>
            <h1 className="font-sora text-2xl sm:text-4xl font-bold leading-tight">Structured Capital Tranches with Institutional Custody Precision.</h1>
            <p className={`text-xs sm:text-sm ${textSub}`}>Select your preferred country and display currency before signing in to explore all 11 official tranches from Seed to Elite.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { step: 'STEP 01', title: 'Fund Segregated Wallet', desc: 'Deposit via local bank transfer in your selected currency or global USDT rails.', badge: 'Multi-Rail Custody' },
              { step: 'STEP 02', title: 'Select from 11 Tranches', desc: 'Allocate from Seed ($10 • 6d) up to Elite ($150,000 • 30d) with 4-digit PIN authorization.', badge: '$10.00 Floor' },
              { step: 'STEP 03', title: 'Earn Volume Fee Rebates', desc: 'Unlock service fee rebates automatically as your active tranche allocation grows.', badge: 'Up to 20% Rebate' }
            ].map((item, idx) => (
              <div key={idx} className={`border rounded-[14px] p-5 space-y-2 ${bgInset}`}>
                <div className="flex items-center justify-between">
                  <span className="font-sora font-bold text-[11px] text-[#13b98a]">{item.step}</span>
                  <span className="px-2 py-0.5 rounded bg-[#13b98a]/15 text-[#13b98a] text-[10px] font-semibold">{item.badge}</span>
                </div>
                <h2 className="font-sora font-bold text-base">{item.title}</h2>
                <p className={`text-xs ${textSub}`}>{item.desc}</p>
              </div>
            ))}
          </div>
          <div className={`pt-6 border-t ${isDark ? 'border-[#273749]' : 'border-[#e2e8f0]'} flex flex-col lg:flex-row lg:items-center justify-between gap-5`}>
            <div className="space-y-2 flex-1 max-w-md">
              <label className={`block text-[11px] font-sora font-bold uppercase tracking-wider ${textMuted}`}>Select Your Country & Display Currency</label>
              <div className="relative">
                <Globe className="w-4 h-4 text-[#13b98a] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select value={selectedCountryCode} onChange={(e) => handleSelectCountry(e.target.value)} className={`w-full pl-10 pr-9 py-3 rounded-[11px] border focus:border-[#13b98a] outline-none text-xs sm:text-sm font-semibold appearance-none ${bgInset}`}>
                  {SUPPORTED_COUNTRIES.map((c) => (<option key={c.code} value={c.code}>{c.flag} {c.name} — {c.currency} ({c.symbol.trim()})</option>))}
                </select>
                <ChevronDown className={`w-4 h-4 ${textMuted} absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none`} />
              </div>
            </div>
            <button type="button" onClick={dismissWelcomeGuide} className="px-7 py-3.5 rounded-[12px] bg-[#13b98a] hover:bg-[#16cf9b] text-[#07111d] font-sora font-bold text-xs sm:text-sm flex items-center justify-center gap-2">
              <span>Continue to Platform</span><ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div className={`max-w-5xl w-full mx-auto flex justify-between text-[11px] ${textMuted}`}>
          <span>Double-Entry Custody Architecture</span><span>11 Official Tranches ($10 – $150,000 USD)</span>
        </div>
      </div>
    );
  }

  if (!currentUser) {
    return (
      <div className={`min-h-screen w-full max-w-full overflow-x-hidden ${bgPage} font-['Manrope',sans-serif] flex flex-col justify-between px-4 py-8`}>
        <style>{`@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&family=Sora:wght@500;600;700&display=swap'); .font-sora { font-family: 'Sora', sans-serif; }`}</style>
        <div className="max-w-md w-full mx-auto flex items-center justify-between">
          <VestraBrandMark size="md" isDark={isDark} />
          <div className="flex items-center gap-3">
            <button type="button" onClick={toggleTheme} className={`p-2 rounded-[9px] border ${bgInset}`} aria-label="Toggle theme">
              {isDark ? <Sun className="w-3.5 h-3.5 text-[#13b98a]" /> : <Moon className="w-3.5 h-3.5" />}
            </button>
            <button type="button" onClick={() => setShowWelcomeGuide(true)} className={`text-[11px] font-semibold ${textMuted} hover:text-[#13b98a]`}>Platform Guide</button>
          </div>
        </div>
        <div className={`max-w-md w-full mx-auto my-8 border rounded-[18px] p-6 sm:p-8 space-y-6 ${bgSurface}`}>
          <div className="space-y-1.5">
            <h1 className="font-sora text-xl sm:text-2xl font-bold">
              {authMode === 'LOGIN' ? 'Member Sign In' : authMode === 'REGISTER' ? 'Create Investor Account' : 'Reset Password'}
            </h1>
            <p className={`text-xs ${textMuted}`}>Access your Vestra Global structured tranche portfolio and custody ledger.</p>
          </div>
          <div className={`grid grid-cols-2 gap-1.5 p-1 rounded-[12px] border ${bgInset}`}>
            <button type="button" onClick={() => { setAuthMode('LOGIN'); setAuthError(''); setAuthSuccessMsg(''); }} className={`py-2 rounded-[9px] text-xs font-sora font-bold flex items-center justify-center gap-1.5 ${authMode === 'LOGIN' ? 'bg-[#13b98a] text-[#07111d]' : textMuted}`}><LogIn className="w-3.5 h-3.5" /><span>Sign In</span></button>
            <button type="button" onClick={() => { setAuthMode('REGISTER'); setAuthError(''); setAuthSuccessMsg(''); }} className={`py-2 rounded-[9px] text-xs font-sora font-bold flex items-center justify-center gap-1.5 ${authMode === 'REGISTER' ? 'bg-[#13b98a] text-[#07111d]' : textMuted}`}><UserPlus className="w-3.5 h-3.5" /><span>Create Account</span></button>
          </div>
          {authError && <div className="p-3 rounded-[10px] bg-rose-500/10 border border-rose-500/35 text-rose-400 text-xs flex items-center gap-2"><AlertCircle className="w-4 h-4 shrink-0" /><span>{authError}</span></div>}
          {authSuccessMsg && <div className="p-3 rounded-[10px] bg-[#13b98a]/15 border border-[#13b98a]/40 text-[#13b98a] text-xs flex items-center gap-2"><CheckCircle2 className="w-4 h-4 shrink-0" /><span>{authSuccessMsg}</span></div>}
          <form onSubmit={handleAuthSubmit} className="space-y-4">
            {authMode === 'REGISTER' && (
              <div>
                <label className={`block text-[11px] font-semibold ${textSub} mb-1`}>Full Legal Name</label>
                <input type="text" value={authForm.fullName} onChange={(e) => setAuthForm({ ...authForm, fullName: e.target.value })} placeholder="Enter full legal name" className={`w-full px-3.5 py-2.5 rounded-[10px] border focus:border-[#13b98a] outline-none text-xs ${bgInset}`} />
              </div>
            )}
            <div>
              <label className={`block text-[11px] font-semibold ${textSub} mb-1`}>Email Address</label>
              <input type="email" value={authForm.email} onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })} placeholder="name@domain.com" className={`w-full px-3.5 py-2.5 rounded-[10px] border focus:border-[#13b98a] outline-none text-xs ${bgInset}`} />
            </div>
            {authMode !== 'RECOVER' && (
              <div>
                <div className="flex justify-between mb-1">
                  <label className={`text-[11px] font-semibold ${textSub}`}>Password</label>
                  {authMode === 'LOGIN' && <button type="button" onClick={() => setAuthMode('RECOVER')} className="text-[11px] text-[#13b98a] hover:underline">Forgot password?</button>}
                </div>
                <input type="password" value={authForm.password} onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })} placeholder="••••••••" className={`w-full px-3.5 py-2.5 rounded-[10px] border focus:border-[#13b98a] outline-none text-xs ${bgInset}`} />
              </div>
            )}
            {authMode !== 'RECOVER' && (
              <div>
                <label className={`block text-[11px] font-semibold ${textSub} mb-1`}>Country & Display Currency</label>
                <select value={authForm.countryCode} onChange={(e) => { setAuthForm({ ...authForm, countryCode: e.target.value }); handleSelectCountry(e.target.value); }} className={`w-full px-3.5 py-2.5 rounded-[10px] border focus:border-[#13b98a] outline-none text-xs ${bgInset}`}>
                  {SUPPORTED_COUNTRIES.map((c) => (<option key={c.code} value={c.code}>{c.flag} {c.name} ({c.currency})</option>))}
                </select>
              </div>
            )}
            {authMode === 'REGISTER' && (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={`block text-[11px] font-semibold ${textSub} mb-1`}>4-Digit PIN</label>
                  <input type="password" maxLength={4} value={authForm.initialPin} onChange={(e) => setAuthForm({ ...authForm, initialPin: e.target.value.replace(/\D/g, '') })} className={`w-full px-3.5 py-2.5 rounded-[10px] border text-xs tracking-widest ${bgInset}`} />
                </div>
                <div>
                  <label className={`block text-[11px] font-semibold ${textSub} mb-1`}>Partner Code</label>
                  <input type="text" value={authForm.referralCode} onChange={(e) => setAuthForm({ ...authForm, referralCode: e.target.value })} placeholder="VG-XXXX" className={`w-full px-3.5 py-2.5 rounded-[10px] border text-xs ${bgInset}`} />
                </div>
              </div>
            )}
            <button type="submit" className="w-full py-3 rounded-[11px] bg-[#13b98a] hover:bg-[#16cf9b] text-[#07111d] font-sora font-bold text-xs sm:text-sm">
              {authMode === 'LOGIN' ? 'Sign In to Workspace' : authMode === 'REGISTER' ? 'Create Segregated Account' : 'Send Recovery Link'}
            </button>
          </form>
        </div>
        <div className={`text-center text-[11px] ${textMuted}`}>© {new Date().getFullYear()} Vestra Global</div>
      </div>
    );
  }

  const bottomNavTabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'tranches', label: 'Tranches', icon: Layers },
    { id: 'portfolio', label: 'Portfolio', icon: TrendingUp },
    { id: 'wallet', label: 'Wallet', icon: Wallet },
    { id: 'account', label: 'Account', icon: User },
    ...(currentUser.role === 'ADMIN' ? [{ id: 'admin', label: 'Admin', icon: SlidersHorizontal }] : [])
  ];

  const drawerNavLinks = [
    { id: 'home', label: 'Overview Dashboard', icon: Home },
    { id: 'tranches', label: 'Investment Tranches (11)', icon: Layers },
    { id: 'portfolio', label: 'My Portfolio & Maturity', icon: TrendingUp },
    { id: 'wallet', label: 'Wallet & Custody Ledger', icon: Wallet },
    { id: 'partners', label: 'Partner & Referral Hub', icon: Users },
    { id: 'account', label: 'Account, KYC & Security', icon: User },
    ...(currentUser.role === 'ADMIN' ? [{ id: 'admin', label: 'Admin Operations', icon: SlidersHorizontal }] : [])
  ];

  const navigateToTab = (tabId) => { setActiveTab(tabId); setDrawerOpen(false); };

  return (
    <div className={`min-h-screen w-full max-w-full overflow-x-hidden ${bgPage} font-['Manrope',sans-serif] pb-28 transition-colors`}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&family=Sora:wght@500;600;700&display=swap'); .font-sora { font-family: 'Sora', sans-serif; } .tabular-nums { font-variant-numeric: tabular-nums; }`}</style>

      {toast && (
        <div className={`fixed top-4 right-4 z-50 max-w-sm px-4 py-3 rounded-[12px] border shadow-2xl flex items-center gap-2.5 text-xs font-semibold ${toast.type === 'error' ? 'bg-[#1f1018] border-rose-500/50 text-rose-200' : `${bgSurface} border-[#13b98a]/60`}`}>
          {toast.type === 'error' ? <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" /> : <CheckCircle2 className="w-4 h-4 text-[#13b98a] shrink-0" />}
          <span>{toast.message}</span>
        </div>
      )}

      {/* TOP HEADER BAR: Clean borderless 3-line menu + Brand on Row 1, Controls on Row 2 on small screens */}
      <header className={`sticky top-0 z-30 w-full max-w-full backdrop-blur-md border-b ${isDark ? 'bg-[#07111d]/95 border-[#273749]' : 'bg-white/95 border-[#dbe3ee]'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 min-w-0">
          <div className="flex items-center justify-between gap-2 min-w-0">
            <div className="flex items-center gap-2 min-w-0">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className={`p-1.5 -ml-1.5 rounded-[8px] ${textSub} hover:text-[#13b98a] shrink-0 transition`}
                aria-label="Open Navigation Menu"
              >
                <Menu className="w-5 h-5" />
              </button>
              <button type="button" onClick={() => navigateToTab('home')} className="text-left min-w-0">
                <VestraBrandMark size="md" isDark={isDark} />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-2 min-w-0">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <div className="relative">
                <button type="button" onClick={() => setCountryDropdownOpen((o) => !o)} className={`flex items-center gap-1 px-2.5 py-1.5 rounded-[10px] border text-xs font-sora font-bold ${bgInset}`}>
                  <span>{activeCountry.flag}</span><span>{activeCountry.currency}</span><ChevronDown className={`w-3.5 h-3.5 ${textMuted}`} />
                </button>
                {countryDropdownOpen && (
                  <div className={`fixed sm:absolute left-4 sm:left-auto right-4 sm:right-0 mt-2 w-auto sm:w-60 border rounded-[14px] shadow-2xl overflow-hidden z-50 ${bgSurface}`}>
                    <div className="max-h-64 overflow-y-auto divide-y divide-[#273749]/30">
                      {SUPPORTED_COUNTRIES.map((c) => (
                        <button key={c.code} type="button" onClick={() => { handleSelectCountry(c.code); setCountryDropdownOpen(false); showToast(`Currency: ${c.currency}`); }} className={`w-full px-3.5 py-2.5 text-left flex items-center justify-between text-xs ${c.code === activeCountry.code ? 'bg-[#13b98a]/15 text-[#13b98a] font-bold' : `hover:bg-[#13b98a]/10`}`}>
                          <span>{c.flag} {c.name}</span><span className="font-sora font-bold">{c.currency}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <button type="button" onClick={toggleTheme} className={`p-2 rounded-[10px] border ${bgInset}`} title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'} aria-label="Toggle Theme">
                {isDark ? <Sun className="w-4 h-4 text-[#13b98a]" /> : <Moon className="w-4 h-4 text-[#0f172a]" />}
              </button>

              <button type="button" onClick={() => setHideBalances((v) => !v)} className={`p-2 rounded-[10px] border ${bgInset} ${textSub}`} aria-label="Toggle Balance Visibility">
                {hideBalances ? <EyeOff className="w-4 h-4 text-[#13b98a]" /> : <Eye className="w-4 h-4" />}
              </button>

              <div className="relative">
                <button type="button" onClick={() => { setNotifOpen((o) => !o); setNotifications((p) => p.map((n) => ({ ...n, read: true }))); }} className={`p-2 rounded-[10px] border ${bgInset} ${textSub} relative`} aria-label="Notifications">
                  <Bell className="w-4 h-4" />
                  {unreadNotifCount > 0 && <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#13b98a] text-[#07111d] text-[10px] font-bold flex items-center justify-center">{unreadNotifCount}</span>}
                </button>
                {notifOpen && (
                  <div className={`fixed sm:absolute left-4 sm:left-auto right-4 sm:right-0 mt-2 w-auto sm:w-72 border rounded-[14px] shadow-2xl overflow-hidden z-50 ${bgSurface}`}>
                    <div className={`px-3.5 py-2 border-b ${isDark ? 'border-[#273749]' : 'border-[#e2e8f0]'} flex justify-between items-center`}><span className="font-sora font-bold text-xs">Notifications</span><button type="button" onClick={() => setNotifOpen(false)}><X className={`w-3.5 h-3.5 ${textMuted}`} /></button></div>
                    <div className="max-h-60 overflow-y-auto divide-y divide-[#273749]/30">
                      {notifications.length === 0 ? <div className={`p-4 text-xs ${textMuted} text-center`}>No notifications.</div> : notifications.map((n) => (<div key={n.id} className="p-3 space-y-0.5"><div className="font-sora font-bold text-xs">{n.title}</div><div className={`text-[11px] ${textSub}`}>{n.body}</div></div>))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <button type="button" onClick={() => setDepositModalOpen(true)} className="px-3 py-2 rounded-[10px] bg-[#13b98a] hover:bg-[#16cf9b] text-[#07111d] font-sora font-bold text-xs flex items-center gap-1 shrink-0">
              <Plus className="w-3.5 h-3.5" /><span>Deposit</span>
            </button>
          </div>
        </div>
      </header>

      {/* SLIDE-OVER DRAWER */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="fixed inset-0 bg-black/75 backdrop-blur-sm" onClick={() => setDrawerOpen(false)} />
          <aside className={`relative w-72 max-w-[85vw] border-r h-full flex flex-col justify-between z-10 shadow-2xl ${isDark ? 'bg-[#0d1b2a] border-[#273749]' : 'bg-white border-[#dbe3ee]'}`}>
            <div className="p-5 space-y-5 overflow-y-auto">
              <div className={`flex items-center justify-between border-b ${isDark ? 'border-[#273749]' : 'border-[#e2e8f0]'} pb-4`}>
                <VestraBrandMark size="md" isDark={isDark} />
                <button type="button" onClick={() => setDrawerOpen(false)} className={`p-1.5 rounded-[9px] border ${bgInset} ${textMuted}`}><X className="w-4 h-4" /></button>
              </div>
              <div className={`p-3.5 rounded-[14px] border space-y-2 ${bgInset}`}>
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0"><div className="font-sora font-bold text-xs truncate">{currentUser.fullName}</div><div className={`text-[11px] ${textMuted} truncate`}>{currentUser.email}</div></div>
                  <span className="px-2 py-0.5 rounded bg-[#13b98a]/15 text-[#13b98a] font-sora font-bold text-[10px]">{activeCountry.flag} {activeCountry.currency}</span>
                </div>
                <div className={`flex justify-between pt-2 border-t ${isDark ? 'border-[#273749]/70' : 'border-[#e2e8f0]'} text-[10px]`}><span className={textMuted}>Custody Tier:</span><span className="font-bold text-[#13b98a]">{custodyTier.name}</span></div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button type="button" onClick={() => { setDrawerOpen(false); setDepositModalOpen(true); }} className="py-2.5 rounded-[10px] bg-[#13b98a] text-[#07111d] font-sora font-bold text-xs flex items-center justify-center gap-1"><Plus className="w-3.5 h-3.5" /><span>Deposit</span></button>
                <button type="button" onClick={() => navigateToTab('wallet')} className={`py-2.5 rounded-[10px] border font-sora font-bold text-xs flex items-center justify-center gap-1 ${bgInset}`}><ArrowDownLeft className="w-3.5 h-3.5 text-[#13b98a]" /><span>Withdraw</span></button>
              </div>
              <nav className="space-y-1">
                {drawerNavLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button key={item.id} type="button" onClick={() => navigateToTab(item.id)} className={`w-full px-3.5 py-2.5 rounded-[11px] text-xs font-sora font-semibold flex items-center justify-between ${activeTab === item.id ? 'bg-[#13b98a]/15 text-[#13b98a] border border-[#13b98a]/40' : `${textSub} hover:bg-[#13b98a]/10`}`}>
                      <span className="flex items-center gap-2.5"><Icon className="w-4 h-4" /><span>{item.label}</span></span><ChevronRight className="w-3.5 h-3.5 opacity-60" />
                    </button>
                  );
                })}
              </nav>
            </div>
            <div className={`p-4 border-t ${isDark ? 'border-[#273749]' : 'border-[#e2e8f0]'} space-y-2.5`}>
              <button type="button" onClick={toggleTheme} className={`w-full py-2 rounded-[10px] border text-xs font-sora font-bold flex items-center justify-center gap-2 ${bgInset}`}>
                {isDark ? <Sun className="w-3.5 h-3.5 text-[#13b98a]" /> : <Moon className="w-3.5 h-3.5" />}
                <span>{isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}</span>
              </button>
              <button type="button" onClick={handleSignOut} className={`w-full py-2.5 rounded-[10px] border text-rose-400 font-sora font-bold text-xs flex items-center justify-center gap-2 ${bgInset}`}><LogOut className="w-3.5 h-3.5" /><span>Sign Out</span></button>
            </div>
          </aside>
        </div>
      )}

      {/* MAIN CONTENT */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
        {activeTab === 'home' && (
          <div className="space-y-6">
            {/* Unified Net Worth Hero + Custody Volume Fee Rebate Card */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div className={`lg:col-span-2 border rounded-[18px] p-5 sm:p-6 flex flex-col justify-between space-y-5 ${bgSurface}`}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="text-[11px] font-sora font-bold uppercase tracking-wider text-[#13b98a]">Total Portfolio Net Worth</div>
                    <div className="font-sora text-2xl sm:text-3xl font-bold tabular-nums mt-1">{formatMoney(totalNetWorthUsd)}</div>
                    <div className={`text-[11px] ${textMuted} tabular-nums mt-0.5`}>
                      Available: <strong className={isDark ? 'text-[#f2f5f7]' : 'text-[#0f172a]'}>{formatMoney(accountBalances.availableUsd)}</strong> • Active Principal: <strong className="text-[#13b98a]">{formatMoney(accountBalances.investedUsd)}</strong> • Realized Yield: <strong className="text-[#13b98a]">{formatMoney(accountBalances.realizedYieldUsd)}</strong>
                    </div>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full border text-[11px] font-semibold text-[#13b98a] ${bgInset}`}>{activeCountry.flag} {activeCountry.currency}</span>
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  <button type="button" onClick={() => setDepositModalOpen(true)} className="py-2.5 px-3 rounded-[11px] bg-[#13b98a] hover:bg-[#16cf9b] text-[#07111d] font-sora font-bold text-xs flex items-center justify-center gap-1.5"><Plus className="w-3.5 h-3.5" /><span>Deposit</span></button>
                  <button type="button" onClick={() => setActiveTab('tranches')} className={`py-2.5 px-3 rounded-[11px] border font-sora font-bold text-xs flex items-center justify-center gap-1.5 ${bgInset}`}><Layers className="w-3.5 h-3.5 text-[#13b98a]" /><span>Allocate</span></button>
                  <button type="button" onClick={() => setActiveTab('wallet')} className={`py-2.5 px-3 rounded-[11px] border font-sora font-bold text-xs flex items-center justify-center gap-1.5 ${bgInset}`}><ArrowDownLeft className="w-3.5 h-3.5 text-[#13b98a]" /><span>Withdraw</span></button>
                </div>
              </div>

              {/* Custody Volume Tier & Service Fee Rebate */}
              <div className={`border rounded-[18px] p-5 sm:p-6 flex flex-col justify-between space-y-4 ${bgSurface}`}>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-sora font-bold text-xs text-[#13b98a] flex items-center gap-1.5"><Award className="w-4 h-4" /><span>Custody Fee Rebate</span></span>
                    <span className="px-2 py-0.5 rounded bg-[#13b98a]/15 text-[#13b98a] font-sora font-bold text-[10px]">{custodyTier.rebatePct}% Off Fee</span>
                  </div>
                  <div className="font-sora text-xl font-bold">{custodyTier.name}</div>
                  <p className={`text-[11px] ${textSub}`}>{custodyTier.label}. Active tranche volume automatically reduces upfront service fees on new allocations.</p>
                </div>
                <div className={`pt-3 border-t ${isDark ? 'border-[#273749]' : 'border-[#e2e8f0]'} flex items-center justify-between text-[11px]`}>
                  <span className={textMuted}>Pending Deposits: <strong className="text-[#13b98a]">{formatMoney(pendingDepositsUsd)}</strong></span>
                  <button type="button" onClick={() => setActiveTab('portfolio')} className="font-sora font-bold text-[#13b98a] hover:underline">Cycles ({participations.filter((p) => p.status === 'ACTIVE').length}) →</button>
                </div>
              </div>
            </div>

            {/* Featured Official Tranches (Seed to Elite) */}
            <div className={`border rounded-[16px] p-5 space-y-4 ${bgSurface}`}>
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-sora font-bold text-base">Structured Tranches</h2>
                  <p className={`text-xs ${textMuted}`}>Fixed-duration private wealth tiers from Seed ($10) to Elite ($150,000).</p>
                </div>
                <button type="button" onClick={() => setActiveTab('tranches')} className="text-xs font-sora font-bold text-[#13b98a] hover:underline">View All 11 →</button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {[tranches[0], tranches[2], tranches[4], tranches[10]].map((tr) => (
                  <div key={tr.id} className={`p-4 rounded-[13px] border flex flex-col justify-between space-y-3 ${bgInset}`}>
                    <div>
                      <div className="flex justify-between text-[10px]"><span className="font-sora font-bold text-[#13b98a]">{tr.code}</span><span className="text-[#13b98a] font-bold">{tr.durationDays} Days</span></div>
                      <div className="font-sora font-bold text-sm mt-1">{tr.name} Tranche</div>
                      <div className="font-sora font-bold text-base tabular-nums mt-2">{formatMoney(tr.minAmountUsd, true)}</div>
                      <div className={`text-[10px] ${textMuted}`}>Benchmark: <span className="text-[#13b98a] font-bold">{tr.benchmarkYieldPct}%</span></div>
                    </div>
                    <button type="button" onClick={() => { setAllocateModalTranche(tr); setAllocateAmountUsd(String(tr.minAmountUsd)); }} className="w-full py-2 rounded-[9px] bg-[#13b98a]/15 hover:bg-[#13b98a] text-[#13b98a] hover:text-[#07111d] border border-[#13b98a]/40 font-sora font-bold text-xs transition">Allocate</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'tranches' && (
          <div className="space-y-5">
            <div className={`flex flex-col md:flex-row md:items-center justify-between gap-4 border rounded-[16px] p-5 ${bgSurface}`}>
              <div>
                <h1 className="font-sora text-lg sm:text-xl font-bold">Official Investment Tranches (11 Tiers)</h1>
                <p className={`text-xs ${textSub}`}>From Seed ($10 • 6d) up to Elite ($150,000 • 30d). Current volume rebate: <strong className="text-[#13b98a]">{custodyTier.rebatePct}%</strong>.</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search className={`w-3.5 h-3.5 ${textMuted} absolute left-3 top-1/2 -translate-y-1/2`} />
                  <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search..." className={`pl-8 pr-3 py-1.5 rounded-[10px] border text-xs outline-none ${bgInset}`} />
                </div>
                {['ALL', 'ENTRY', 'MID', 'INSTITUTIONAL'].map((tier) => (
                  <button key={tier} type="button" onClick={() => setTierFilter(tier)} className={`px-3 py-1.5 rounded-[9px] text-[11px] font-sora font-bold ${tierFilter === tier ? 'bg-[#13b98a] text-[#07111d]' : `border ${bgInset} ${textMuted}`}`}>{tier}</button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredTranches.map((tr) => {
                const isPinned = pinnedIds.includes(tr.id);
                const discountedServiceFee = Number((tr.serviceFeePct * (1 - custodyTier.rebatePct / 100)).toFixed(3));
                return (
                  <div key={tr.id} className={`border rounded-[16px] p-5 flex flex-col justify-between space-y-4 ${bgSurface}`}>
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2"><span className={`px-2 py-0.5 rounded border font-sora text-[10px] font-bold text-[#13b98a] ${bgInset}`}>{tr.code}</span><span className={`text-[11px] ${textMuted}`}>{tr.tierGroup}</span></div>
                          <h2 className="font-sora text-lg font-bold mt-1">{tr.name} Tranche</h2>
                        </div>
                        <button type="button" onClick={() => togglePinTranche(tr.id)} className={`px-2.5 py-1 rounded-[8px] text-[11px] font-semibold border flex items-center gap-1 ${isPinned ? 'bg-[#13b98a]/15 border-[#13b98a] text-[#13b98a]' : `${bgInset} ${textMuted}`}`}>
                          <GitCompare className="w-3 h-3" /><span>{isPinned ? 'Pinned' : 'Compare'}</span>
                        </button>
                      </div>
                      <p className={`text-xs ${textSub}`}>{tr.summary}</p>
                      <div className="grid grid-cols-2 gap-2.5">
                        <div className={`p-3 rounded-[11px] border ${bgInset}`}>
                          <div className={`text-[10px] ${textMuted}`}>Minimum Entry</div>
                          <div className="font-sora font-bold text-sm tabular-nums mt-0.5">{formatMoney(tr.minAmountUsd, true)}</div>
                        </div>
                        <div className={`p-3 rounded-[11px] border ${bgInset}`}>
                          <div className={`text-[10px] ${textMuted}`}>Duration</div>
                          <div className="font-sora font-bold text-sm text-[#13b98a] mt-0.5">{tr.durationDays} Days</div>
                        </div>
                      </div>
                      <div className="space-y-1 text-xs">
                        <div className={`flex justify-between ${textSub}`}><span>Service Fee:</span><span className="font-semibold">{discountedServiceFee}%</span></div>
                        <div className={`flex justify-between ${textSub}`}><span>Performance Carry:</span><span className="font-semibold">{tr.performanceFeePct}%</span></div>
                        <div className={`flex justify-between ${textSub}`}><span>Target Benchmark:</span><span className="font-sora font-bold text-[#13b98a]">{tr.benchmarkYieldPct}%</span></div>
                      </div>
                    </div>
                    <button type="button" onClick={() => { setAllocateModalTranche(tr); setAllocateAmountUsd(String(tr.minAmountUsd)); }} className="w-full py-2.5 rounded-[11px] bg-[#13b98a] hover:bg-[#16cf9b] text-[#07111d] font-sora font-bold text-xs flex items-center justify-center gap-1.5">
                      <span>Allocate Capital</span><ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'portfolio' && (
          <div className="space-y-6">
            <div className={`border rounded-[16px] p-5 flex items-center justify-between ${bgSurface}`}>
              <div>
                <h2 className="font-sora font-bold text-lg">My Tranche Portfolio & Maturity Cycles</h2>
                <p className={`text-xs ${textMuted}`}>Live progress tracking and official allocation certificates.</p>
              </div>
              <button type="button" onClick={() => setActiveTab('tranches')} className="px-4 py-2 rounded-[10px] bg-[#13b98a] text-[#07111d] font-sora font-bold text-xs">+ New Allocation</button>
            </div>
            {participations.length === 0 ? (
              <div className={`border rounded-[16px] p-8 text-center space-y-3 ${bgSurface}`}>
                <p className={`text-xs ${textSub}`}>You have no active or matured tranche allocations yet.</p>
                <button type="button" onClick={() => setActiveTab('tranches')} className="px-5 py-2.5 rounded-[10px] bg-[#13b98a] text-[#07111d] font-sora font-bold text-xs">Explore 11 Official Tranches</button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {participations.map((p) => {
                  const startMs = new Date(p.startedAt).getTime(), endMs = new Date(p.maturesAt).getTime();
                  const pct = p.status === 'MATURED' ? 100 : Math.min(99, Math.max(2, Math.round(((nowTick - startMs) / Math.max(1, endMs - startMs)) * 100)));
                  const remMs = Math.max(0, endMs - nowTick);
                  const remDays = Math.floor(remMs / 86400000), remHrs = Math.floor((remMs % 86400000) / 3600000);
                  return (
                    <div key={p.id} className={`border rounded-[16px] p-5 space-y-4 ${bgSurface}`}>
                      <div className="flex items-start justify-between">
                        <div>
                          <span className="text-[10px] font-sora font-bold text-[#13b98a]">{p.trancheCode} • {p.id}</span>
                          <h3 className="font-sora font-bold text-base mt-0.5">{p.trancheName} Tranche</h3>
                        </div>
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-sora font-bold ${p.status === 'MATURED' ? 'bg-[#13b98a]/20 text-[#13b98a]' : 'bg-[#13b98a]/15 text-[#13b98a]'}`}>{p.status}</span>
                      </div>
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-[11px]"><span className={textMuted}>Cycle Progress</span><span className="font-sora font-bold text-[#13b98a]">{pct}%</span></div>
                        <div className={`w-full h-2 rounded-full overflow-hidden ${isDark ? 'bg-[#07111d]' : 'bg-[#e2e8f0]'}`}><div className="h-full bg-[#13b98a] transition-all" style={{ width: `${pct}%` }} /></div>
                        <div className={`text-[10px] ${textMuted}`}>{p.status === 'MATURED' ? `Settled on ${new Date(p.settledAt).toLocaleDateString()}` : `Time Remaining: ${remDays}d ${remHrs}h`}</div>
                      </div>
                      <div className="grid grid-cols-2 gap-2.5 text-xs tabular-nums">
                        <div className={`p-3 rounded-[10px] border ${bgInset}`}><div className={`text-[10px] ${textMuted}`}>Locked Principal</div><div className="font-sora font-bold mt-0.5">{formatMoney(p.netPrincipal, true)}</div></div>
                        <div className={`p-3 rounded-[10px] border ${bgInset}`}><div className={`text-[10px] ${textMuted}`}>Target Benchmark</div><div className="font-sora font-bold text-[#13b98a] mt-0.5">+{p.benchmarkYieldPct}%</div></div>
                      </div>
                      <button type="button" onClick={() => setCertificateModalItem(p)} className={`w-full py-2 rounded-[10px] border hover:border-[#13b98a] text-xs font-sora font-bold flex items-center justify-center gap-1.5 ${bgInset}`}>
                        <FileText className="w-3.5 h-3.5 text-[#13b98a]" /><span>View Allocation Certificate</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {activeTab === 'wallet' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className={`border rounded-[16px] p-5 space-y-4 ${bgSurface}`}>
                <div className="flex items-center justify-between">
                  <h3 className="font-sora font-bold text-base">Request Withdrawal Payout</h3>
                  <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold ${kycStatus === 'VERIFIED' ? 'bg-[#13b98a]/15 text-[#13b98a]' : 'bg-[#13b98a]/15 text-[#13b98a]'}`}>KYC: {kycStatus}</span>
                </div>
                <form onSubmit={handleRequestWithdrawal} className="space-y-3">
                  <div>
                    <label className={`block text-[11px] ${textSub} mb-1`}>Select Verified Destination</label>
                    <select value={selectedBeneficiaryId} onChange={(e) => setSelectedBeneficiaryId(e.target.value)} className={`w-full px-3.5 py-2.5 rounded-[10px] border text-xs outline-none ${bgInset}`}>
                      {beneficiaries.length === 0 ? <option value="">No payout destination saved yet</option> : beneficiaries.map((b) => (<option key={b.id} value={b.id}>{b.institution} — {b.accountNumber} ({b.accountName})</option>))}
                    </select>
                  </div>
                  <div>
                    <label className={`block text-[11px] ${textSub} mb-1`}>Withdrawal Amount (USD Base • Min $10.00)</label>
                    <input type="number" step="0.01" value={withdrawAmountUsd} onChange={(e) => setWithdrawAmountUsd(e.target.value)} placeholder="e.g. 50.00" className={`w-full px-3.5 py-2.5 rounded-[10px] border text-xs outline-none ${bgInset}`} />
                  </div>
                  <button type="submit" className="w-full py-3 rounded-[11px] bg-[#13b98a] hover:bg-[#16cf9b] text-[#07111d] font-sora font-bold text-xs">Authorize & Queue Withdrawal</button>
                </form>

                <div className={`pt-4 border-t ${isDark ? 'border-[#273749]' : 'border-[#e2e8f0]'} space-y-3`}>
                  <h4 className="font-sora font-bold text-xs text-[#13b98a]">Add Payout Bank Account / USDT Wallet</h4>
                  <form onSubmit={handleAddBeneficiary} className="space-y-2.5">
                    <div className="grid grid-cols-2 gap-2">
                      <select value={benForm.railType} onChange={(e) => setBenForm({ ...benForm, railType: e.target.value })} className={`px-3 py-2 rounded-[9px] border text-xs ${bgInset}`}>
                        <option value="LOCAL_BANK">Local Bank ({activeCountry.currency})</option>
                        <option value="USDT_WALLET">USDT Wallet (TRC20/ERC20)</option>
                      </select>
                      <input type="text" value={benForm.institution} onChange={(e) => setBenForm({ ...benForm, institution: e.target.value })} placeholder={benForm.railType === 'LOCAL_BANK' ? 'Bank Name' : 'TRC20 / ERC20'} className={`px-3 py-2 rounded-[9px] border text-xs outline-none ${bgInset}`} />
                    </div>
                    <input type="text" value={benForm.accountNumber} onChange={(e) => setBenForm({ ...benForm, accountNumber: e.target.value })} placeholder={benForm.railType === 'LOCAL_BANK' ? activeCountry.beneficiaryPlaceholder : 'Wallet Address'} className={`w-full px-3 py-2 rounded-[9px] border text-xs outline-none ${bgInset}`} />
                    <input type="text" value={benForm.accountName} onChange={(e) => setBenForm({ ...benForm, accountName: e.target.value })} placeholder="Account Holder Legal Name" className={`w-full px-3 py-2 rounded-[9px] border text-xs outline-none ${bgInset}`} />
                    <button type="submit" className={`w-full py-2.5 rounded-[9px] border hover:border-[#13b98a] text-xs font-sora font-bold text-[#13b98a] ${bgInset}`}>Save Payout Destination</button>
                  </form>
                </div>
              </div>

              <div className={`border rounded-[16px] p-5 space-y-4 ${bgSurface}`}>
                <h3 className="font-sora font-bold text-base">Identity Compliance (KYC)</h3>
                {kycStatus === 'VERIFIED' ? (
                  <div className="p-4 rounded-[12px] bg-[#13b98a]/15 border border-[#13b98a]/40 text-xs text-[#13b98a] flex items-center gap-2.5">
                    <CheckCircle2 className="w-5 h-5 shrink-0" /><span>Your identity KYC is verified and active for withdrawals.</span>
                  </div>
                ) : (
                  <form onSubmit={handleSubmitKyc} className="space-y-3">
                    <p className={`text-xs ${textMuted}`}>Accepted documents for {activeCountry.name}: {activeCountry.idDocLabel}.</p>
                    <input type="text" value={kycForm.legalName} onChange={(e) => setKycForm({ ...kycForm, legalName: e.target.value })} placeholder="Full Legal Name on ID" className={`w-full px-3.5 py-2.5 rounded-[10px] border text-xs outline-none ${bgInset}`} />
                    <input type="text" value={kycForm.idNumber} onChange={(e) => setKycForm({ ...kycForm, idNumber: e.target.value })} placeholder="Government ID / Passport Number" className={`w-full px-3.5 py-2.5 rounded-[10px] border text-xs outline-none ${bgInset}`} />
                    <button type="submit" className="w-full py-2.5 rounded-[10px] bg-[#13b98a] text-[#07111d] font-sora font-bold text-xs">Verify Identity Now</button>
                  </form>
                )}

                <div className={`pt-4 border-t ${isDark ? 'border-[#273749]' : 'border-[#e2e8f0]'} space-y-2`}>
                  <div className="flex justify-between items-center"><h4 className="font-sora font-bold text-xs">Double-Entry Custody Ledger</h4><span className="text-[10px] text-[#13b98a]">Variance: ${accountBalances.trialVariance.toFixed(4)}</span></div>
                  <div className="max-h-56 overflow-y-auto divide-y divide-[#273749]/30 text-xs">
                    {ledgerEntries.length === 0 ? <div className={`py-4 text-center ${textMuted}`}>No journal postings yet.</div> : ledgerEntries.map((entry) => (
                      <div key={entry.id} className="py-2 flex justify-between gap-2">
                        <div><div className="font-semibold">{entry.memo}</div><div className={`text-[10px] ${textMuted}`}>{entry.accountCode}</div></div>
                        <span className={`font-sora font-bold tabular-nums ${entry.direction === 'CREDIT' ? 'text-[#13b98a]' : 'text-[#13b98a]'}`}>{entry.direction === 'CREDIT' ? '+' : '-'}${Number(entry.amount).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'account' && (
          <div className="space-y-6">
            <div className={`border rounded-[16px] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${bgSurface}`}>
              <div>
                <span className="px-2.5 py-0.5 rounded bg-[#13b98a]/15 text-[#13b98a] font-sora font-bold text-[10px]">{currentUser.role} ACCOUNT</span>
                <h2 className="font-sora text-lg font-bold mt-1">{currentUser.fullName}</h2>
                <p className={`text-xs ${textMuted}`}>{currentUser.email} • Partner ID: <strong className="text-[#13b98a]">{currentUser.referralCode}</strong></p>
              </div>
              <div className="flex gap-2.5">
                <button type="button" onClick={() => setActiveTab('partners')} className={`px-3.5 py-2 rounded-[10px] border text-xs font-sora font-bold text-[#13b98a] ${bgInset}`}>Partner Hub</button>
                <button type="button" onClick={handleSignOut} className={`px-3.5 py-2 rounded-[10px] border border-rose-500/40 text-xs font-sora font-bold text-rose-400 ${bgInset}`}>Sign Out</button>
              </div>
            </div>
            <div className={`border rounded-[16px] p-5 space-y-3 ${bgSurface}`}>
              <h3 className="font-sora font-bold text-sm">Appearance & Currency Preference</h3>
              <div className="flex flex-wrap items-center gap-3">
                <select value={selectedCountryCode} onChange={(e) => handleSelectCountry(e.target.value)} className={`w-full max-w-md px-3.5 py-2.5 rounded-[10px] border text-xs font-semibold outline-none ${bgInset}`}>
                  {SUPPORTED_COUNTRIES.map((c) => (<option key={c.code} value={c.code}>{c.flag} {c.name} — {c.currency} ({c.symbol.trim()})</option>))}
                </select>
                <button type="button" onClick={toggleTheme} className={`px-4 py-2.5 rounded-[10px] border text-xs font-sora font-bold flex items-center gap-2 ${bgInset}`}>
                  {isDark ? <Sun className="w-3.5 h-3.5 text-[#13b98a]" /> : <Moon className="w-3.5 h-3.5" />}
                  <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
                </button>
              </div>
            </div>
            <div className={`border rounded-[16px] p-5 grid grid-cols-1 md:grid-cols-2 gap-4 ${bgSurface}`}>
              <div>
                <label className="block font-sora font-bold text-xs mb-1">4-Digit Transaction Security PIN</label>
                <input type="password" maxLength={4} value={transactionPin} onChange={(e) => { const v = e.target.value.replace(/\D/g, ''); if (v.length <= 4) setTransactionPin(v); }} className={`w-40 px-3.5 py-2 rounded-[9px] border text-xs tracking-widest outline-none ${bgInset}`} />
              </div>
              <div>
                <label className="block font-sora font-bold text-xs mb-1">Anti-Phishing Security Phrase</label>
                <input type="text" value={antiPhishingPhrase} onChange={(e) => setAntiPhishingPhrase(e.target.value)} className={`w-full max-w-xs px-3.5 py-2 rounded-[9px] border text-xs text-[#13b98a] font-semibold outline-none ${bgInset}`} />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'partners' && (
          <div className={`border rounded-[16px] p-6 space-y-4 ${bgSurface}`}>
            <span className="px-2.5 py-0.5 rounded bg-[#13b98a]/15 text-[#13b98a] text-[10px] font-sora font-bold">VESTRA PARTNER PROGRAM</span>
            <h2 className="font-sora text-lg sm:text-xl font-bold">Invite Investors & Earn Verified Partner Commissions</h2>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 max-w-xl">
              <div className={`flex-1 px-3.5 py-2.5 rounded-[10px] border text-xs font-mono text-[#13b98a] truncate ${bgInset}`}>https://vestraglobal.com/r/{currentUser.referralCode}</div>
              <button type="button" onClick={() => copyText(`https://vestraglobal.com/r/${currentUser.referralCode}`, 'Partner link')} className="px-4 py-2.5 rounded-[10px] bg-[#13b98a] text-[#07111d] font-sora font-bold text-xs flex items-center justify-center gap-1.5"><Copy className="w-3.5 h-3.5" /><span>Copy Link</span></button>
            </div>
          </div>
        )}

        {activeTab === 'admin' && currentUser.role === 'ADMIN' && (
          <div className="space-y-6">
            <div className={`border rounded-[16px] p-5 space-y-4 ${bgSurface}`}>
              <h2 className="font-sora font-bold text-base">Deposit Settlement & Approval Queue</h2>
              {deposits.length === 0 ? <div className={`p-4 rounded-[12px] border text-xs ${textMuted} ${bgInset}`}>No deposit submissions in queue.</div> : (
                <div className="space-y-2.5">
                  {deposits.map((d) => (
                    <div key={d.id} className={`p-3.5 rounded-[12px] border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${bgInset}`}>
                      <div>
                        <div className="font-sora font-bold text-xs">{d.id} • ${d.amountUsd.toFixed(2)} USD ({d.rail})</div>
                        <div className={`text-[11px] ${textSub}`}>Ref: <span className="font-mono text-[#13b98a]">{d.reference}</span> • {d.userEmail}</div>
                      </div>
                      {d.status === 'PENDING' ? (
                        <button type="button" onClick={() => handleApproveDepositAdmin(d.id)} className="px-4 py-2 rounded-[9px] bg-[#13b98a] text-[#07111d] font-sora font-bold text-xs">Verify & Credit</button>
                      ) : <span className="px-2.5 py-1 rounded bg-[#13b98a]/15 text-[#13b98a] text-[11px] font-bold">{d.status}</span>}
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className={`border rounded-[16px] p-5 space-y-4 ${bgSurface}`}>
              <h3 className="font-sora font-bold text-base">Tranche Benchmark & Currency FX Controls</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-[11px] ${textSub} mb-1`}>Select Tranche</label>
                  <select value={editingTrancheId} onChange={(e) => setEditingTrancheId(e.target.value)} className={`w-full px-3.5 py-2.5 rounded-[10px] border text-xs outline-none ${bgInset}`}>
                    {tranches.map((t) => (<option key={t.id} value={t.id}>{t.name} ({t.benchmarkYieldPct}%)</option>))}
                  </select>
                </div>
                <div>
                  <label className={`block text-[11px] ${textSub} mb-1`}>Benchmark Yield (%)</label>
                  <input type="number" step="0.1" value={tranches.find((t) => t.id === editingTrancheId)?.benchmarkYieldPct || 0} onChange={(e) => { const v = Number(e.target.value); setTranches((p) => p.map((t) => (t.id === editingTrancheId ? { ...t, benchmarkYieldPct: v } : t))); }} className={`w-full px-3.5 py-2.5 rounded-[10px] border text-xs outline-none ${bgInset}`} />
                </div>
                <div>
                  <label className={`block text-[11px] ${textSub} mb-1`}>Target Currency</label>
                  <select value={editingFxCurrency} onChange={(e) => setEditingFxCurrency(e.target.value)} className={`w-full px-3.5 py-2.5 rounded-[10px] border text-xs outline-none ${bgInset}`}>
                    {SUPPORTED_COUNTRIES.filter((c) => c.currency !== 'USD').map((c) => (<option key={c.currency} value={c.currency}>{c.flag} {c.currency}</option>))}
                  </select>
                </div>
                <div>
                  <label className={`block text-[11px] ${textSub} mb-1`}>Rate per $1.00 USD</label>
                  <input type="number" step="0.01" value={fxRates[editingFxCurrency] || 1} onChange={(e) => setFxRates({ ...fxRates, [editingFxCurrency]: Number(e.target.value) || 1 })} className={`w-full px-3.5 py-2.5 rounded-[10px] border text-xs outline-none ${bgInset}`} />
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* DEPOSIT MODAL */}
      {depositModalOpen && (() => {
        const activeCrypto = CRYPTO_DEPOSIT_RAILS.find((r) => r.id === usdtNetwork) || CRYPTO_DEPOSIT_RAILS[0];
        const assetGroups = [
          { asset: 'USDT', label: 'Tether (USDT)', rails: CRYPTO_DEPOSIT_RAILS.filter((r) => r.asset === 'USDT') },
          { asset: 'BTC', label: 'Bitcoin (BTC)', rails: CRYPTO_DEPOSIT_RAILS.filter((r) => r.asset === 'BTC') },
          { asset: 'BNB', label: 'BNB', rails: CRYPTO_DEPOSIT_RAILS.filter((r) => r.asset === 'BNB') },
          { asset: 'TRX', label: 'Tron (TRX)', rails: CRYPTO_DEPOSIT_RAILS.filter((r) => r.asset === 'TRX') },
          { asset: 'DOGE', label: 'Dogecoin (DOGE)', rails: CRYPTO_DEPOSIT_RAILS.filter((r) => r.asset === 'DOGE') }
        ];
        const currentGroup = assetGroups.find((g) => g.rails.some((r) => r.id === activeCrypto.id)) || assetGroups[0];

        return (
          <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
            <div className={`max-w-lg w-full border rounded-[18px] p-5 sm:p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto ${bgSurface}`}>
              <div className="flex items-start justify-between gap-3 pb-3 border-b border-white/10">
                <div>
                  <h3 className="font-sora font-bold text-base">Crypto Custody Deposit</h3>
                  <p className={`text-[11px] mt-0.5 ${textMuted}`}>Min. deposit: $10.00 USD ({formatMoney(10, true)}) • Instant auto-verification</p>
                </div>
                <button type="button" onClick={() => setDepositModalOpen(false)} className={`p-1.5 rounded-[8px] border shrink-0 ${bgInset} ${textMuted}`}><X className="w-4 h-4" /></button>
              </div>

              <div className={`p-4 rounded-[12px] border space-y-3.5 text-xs ${bgInset}`}>
                <div>
                  <span className={`block text-[10px] font-sora uppercase tracking-wider mb-2 ${textMuted}`}>1. Select Asset</span>
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5">
                    {assetGroups.map((grp) => {
                      const selected = grp.asset === currentGroup.asset;
                      return (
                        <button
                          key={grp.asset}
                          type="button"
                          onClick={() => setUsdtNetwork(grp.rails[0].id)}
                          className={`py-2 px-2 rounded-[8px] text-[11px] font-sora font-bold border transition ${selected ? 'bg-[#13b98a] text-[#07111d] border-[#13b98a]' : `${bgSurface} ${textMuted} border-white/10`}`}
                        >
                          {grp.asset}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {currentGroup.rails.length > 1 && (
                  <div>
                    <span className={`block text-[10px] font-sora uppercase tracking-wider mb-2 ${textMuted}`}>2. Select Network</span>
                    <div className="grid grid-cols-3 gap-1.5">
                      {currentGroup.rails.map((rail) => {
                        const active = rail.id === activeCrypto.id;
                        const shortNet = rail.id.split('_')[1] || rail.network;
                        return (
                          <button
                            key={rail.id}
                            type="button"
                            onClick={() => setUsdtNetwork(rail.id)}
                            className={`py-1.5 px-2 rounded-[8px] text-[11px] font-bold border transition ${active ? 'bg-[#13b98a]/15 border-[#13b98a] text-[#13b98a]' : `${bgSurface} ${textMuted} border-white/10`}`}
                          >
                            {shortNet}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="pt-1 space-y-2">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className={textMuted}>Deposit Address ({activeCrypto.network})</span>
                    <button
                      type="button"
                      onClick={() => copyText(activeCrypto.address, `${activeCrypto.label} Address`)}
                      className="inline-flex items-center gap-1 text-[#13b98a] font-semibold hover:underline"
                    >
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </button>
                  </div>
                  <div className={`px-3 py-2.5 rounded-[9px] border font-mono text-[11px] text-[#13b98a] break-all select-all ${bgSurface}`}>
                    {activeCrypto.address}
                  </div>
                  <p className={`text-[11px] leading-relaxed ${textMuted}`}>
                    Send only <strong className="text-[#13b98a]">{activeCrypto.asset}</strong> on <strong className="text-[#13b98a]">{activeCrypto.network}</strong>. No memo/tag required.
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmitDeposit} className="space-y-3">
                <div>
                  <label className={`block text-[11px] mb-1 ${textSub}`}>Amount Sent (USD Equivalent)</label>
                  <input
                    type="number"
                    step="any"
                    value={depositInputAmount}
                    onChange={(e) => setDepositInputAmount(e.target.value)}
                    placeholder="e.g. 50"
                    className={`w-full px-3.5 py-2.5 rounded-[10px] border text-xs outline-none ${bgInset}`}
                  />
                </div>
                <div>
                  <label className={`block text-[11px] mb-1 ${textSub}`}>Transaction Hash / TxID (Optional)</label>
                  <input
                    type="text"
                    value={depositReference}
                    onChange={(e) => setDepositReference(e.target.value)}
                    placeholder="Paste TxID or leave blank for auto-verify"
                    className={`w-full px-3.5 py-2.5 rounded-[10px] border text-xs outline-none ${bgInset}`}
                  />
                </div>
                <button type="submit" className="w-full py-3 rounded-[11px] bg-[#13b98a] text-[#07111d] font-sora font-bold text-xs">
                  Auto-Verify Payment & Credit Wallet
                </button>
              </form>
            </div>
          </div>
        );
      })()}

      {/* ALLOCATE MODAL */}
      {allocateModalTranche && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`max-w-md w-full border rounded-[18px] p-6 shadow-2xl space-y-5 ${bgSurface}`}>
            <div className="flex items-center justify-between">
              <div><span className="text-[10px] font-sora font-bold text-[#13b98a]">{allocateModalTranche.code} • {allocateModalTranche.durationDays} DAYS</span><h3 className="font-sora font-bold text-lg">Allocate to {allocateModalTranche.name}</h3></div>
              <button type="button" onClick={() => setAllocateModalTranche(null)} className={`p-1.5 rounded-[8px] border ${bgInset} ${textMuted}`}><X className="w-4 h-4" /></button>
            </div>
            <form onSubmit={handleConfirmAllocation} className="space-y-4">
              <div>
                <div className={`flex justify-between text-[11px] ${textSub} mb-1`}><span>Allocation Amount (USD)</span><span>Min: ${allocateModalTranche.minAmountUsd.toLocaleString()}</span></div>
                <input type="number" step="0.01" min={allocateModalTranche.minAmountUsd} value={allocateAmountUsd} onChange={(e) => setAllocateAmountUsd(e.target.value)} className={`w-full px-3.5 py-2.5 rounded-[10px] border text-sm font-sora font-bold outline-none ${bgInset}`} />
              </div>
              <button type="submit" className="w-full py-3 rounded-[11px] bg-[#13b98a] text-[#07111d] font-sora font-bold text-xs">Continue to PIN Authorization</button>
            </form>
          </div>
        </div>
      )}

      {/* PIN GATE MODAL */}
      {pinGate && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`max-w-sm w-full border rounded-[18px] p-6 shadow-2xl space-y-4 ${bgSurface}`}>
            <div className="flex items-center justify-between"><span className="font-sora font-bold text-xs text-[#13b98a] flex items-center gap-1.5"><KeyRound className="w-4 h-4" /><span>SECURITY GATE</span></span><button type="button" onClick={() => setPinGate(null)}><X className={`w-4 h-4 ${textMuted}`} /></button></div>
            <div><h3 className="font-sora font-bold text-base">{pinGate.title}</h3><p className={`text-xs ${textSub}`}>{pinGate.subtitle}</p><div className="mt-2 font-sora font-bold text-base text-[#13b98a]">{pinGate.amountLabel}</div></div>
            {pinError && <div className="text-xs text-rose-400 font-semibold">{pinError}</div>}
            <form onSubmit={handleVerifyPinSubmit} className="space-y-3">
              <input type="password" maxLength={4} autoFocus value={pinInput} onChange={(e) => setPinInput(e.target.value.replace(/\D/g, ''))} placeholder="4-Digit PIN" className={`w-full px-4 py-3 rounded-[10px] border text-center font-sora font-bold text-base tracking-[0.5em] outline-none ${bgInset}`} />
              <button type="submit" className="w-full py-3 rounded-[11px] bg-[#13b98a] text-[#07111d] font-sora font-bold text-xs">Confirm & Execute</button>
            </form>
          </div>
        </div>
      )}

      {/* CERTIFICATE MODAL */}
      {certificateModalItem && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`max-w-md w-full border border-[#13b98a]/50 rounded-[18px] p-6 shadow-2xl space-y-5 ${bgSurface}`}>
            <div className={`flex items-center justify-between border-b ${isDark ? 'border-[#273749]' : 'border-[#e2e8f0]'} pb-4`}><VestraBrandMark size="md" isDark={isDark} /><button type="button" onClick={() => setCertificateModalItem(null)}><X className={`w-4 h-4 ${textMuted}`} /></button></div>
            <div><div className="text-[10px] font-sora font-bold uppercase text-[#13b98a]">Allocation Certificate</div><h3 className="font-sora font-bold text-lg">{certificateModalItem.trancheName} ({certificateModalItem.trancheCode})</h3></div>
            <div className={`p-4 rounded-[12px] border space-y-2 text-xs tabular-nums ${bgInset}`}>
              <div className="flex justify-between"><span className={textMuted}>Reference:</span><span className="font-mono">{certificateModalItem.id}</span></div>
              <div className="flex justify-between"><span className={textMuted}>Investor:</span><span>{currentUser.fullName}</span></div>
              <div className="flex justify-between"><span className={textMuted}>Locked Principal:</span><span className="font-bold text-[#13b98a]">{formatMoney(certificateModalItem.netPrincipal, true)}</span></div>
              <div className="flex justify-between"><span className={textMuted}>Maturity:</span><span>{new Date(certificateModalItem.maturesAt).toLocaleString()}</span></div>
            </div>
            <button type="button" onClick={() => window.print()} className="w-full py-2.5 rounded-[10px] bg-[#13b98a] text-[#07111d] text-xs font-sora font-bold">Print Certificate</button>
          </div>
        </div>
      )}

      {/* PINNED TRANCHES COMPARE DOCK */}
      {pinnedTranches.length > 0 && (
        <div className={`fixed bottom-20 left-4 z-40 border border-[#13b98a]/55 rounded-full px-2.5 py-1.5 shadow-xl flex items-center gap-1.5 ${bgSurface}`}>
          <GitCompare className="w-3.5 h-3.5 text-[#13b98a] ml-1" />
          <button type="button" onClick={() => setCompareOpen(true)} className="px-2.5 py-1 rounded-full bg-[#13b98a] text-[#07111d] font-sora font-bold text-[10px]">Compare ({pinnedTranches.length})</button>
          <button type="button" onClick={() => setPinnedIds([])} className={`p-1 ${textMuted}`}><X className="w-3 h-3" /></button>
        </div>
      )}

      {compareOpen && pinnedTranches.length > 0 && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`max-w-2xl w-full border rounded-[18px] p-6 shadow-2xl space-y-4 ${bgSurface}`}>
            <div className="flex justify-between items-center"><h3 className="font-sora font-bold text-base">Tranche Comparison</h3><button type="button" onClick={() => setCompareOpen(false)}><X className={`w-4 h-4 ${textMuted}`} /></button></div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead><tr className={`border-b ${isDark ? 'border-[#273749]' : 'border-[#e2e8f0]'} ${textMuted}`}><th className="py-2">Metric</th>{pinnedTranches.map((t) => (<th key={t.id} className="py-2 px-3 font-sora font-bold">{t.name}</th>))}</tr></thead>
                <tbody className="divide-y divide-[#273749]/30 tabular-nums">
                  <tr><td className={`py-2 ${textMuted}`}>Min Entry</td>{pinnedTranches.map((t) => (<td key={t.id} className="py-2 px-3 font-bold">{formatMoney(t.minAmountUsd, true)}</td>))}</tr>
                  <tr><td className={`py-2 ${textMuted}`}>Duration</td>{pinnedTranches.map((t) => (<td key={t.id} className="py-2 px-3 text-[#13b98a]">{t.durationDays}d</td>))}</tr>
                  <tr><td className={`py-2 ${textMuted}`}>Benchmark</td>{pinnedTranches.map((t) => (<td key={t.id} className="py-2 px-3 text-[#13b98a] font-bold">{t.benchmarkYieldPct}%</td>))}</tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* DRAGGABLE CIRCULAR HEADPHONES (🎧) SUPPORT BUTTON */}
      {(() => {
        const vw = typeof window !== 'undefined' ? window.innerWidth : 1200;
        const vh = typeof window !== 'undefined' ? window.innerHeight : 800;
        const curX = supportPos.x ?? vw - 56, curY = supportPos.y ?? vh - 120;
        return (
          <div style={{ position: 'fixed', left: `${curX}px`, top: `${curY}px`, zIndex: 45, touchAction: 'none' }} className="select-none">
            {supportOpen && (
              <div style={{ position: 'absolute', bottom: '48px', right: curX > vw * 0.5 ? 0 : 'auto', left: curX <= vw * 0.5 ? 0 : 'auto' }} className={`w-[280px] border rounded-[16px] shadow-2xl overflow-hidden ${bgSurface}`}>
                <div className={`px-4 py-3 border-b ${isDark ? 'bg-[#091526] border-[#273749]' : 'bg-[#f8fafc] border-[#e2e8f0]'} flex items-center justify-between`}>
                  <div className="font-sora font-bold text-xs">Vestra Global Support</div>
                  <button type="button" onClick={() => setSupportOpen(false)}><X className={`w-3.5 h-3.5 ${textMuted}`} /></button>
                </div>
                <div className="p-3 space-y-2 text-xs">
                  <a href={supportChannels.telegramChannelUrl} target="_blank" rel="noopener noreferrer" className={`flex items-center justify-between p-2.5 rounded-[12px] border ${bgInset}`}><span className="font-sora font-bold">Telegram Channel</span><ExternalLink className="w-3.5 h-3.5 text-sky-400" /></a>
                  <a href={`https://wa.me/${supportChannels.whatsappNumber}?text=${encodeURIComponent(supportChannels.whatsappPrefilledText)}`} target="_blank" rel="noopener noreferrer" className={`flex items-center justify-between p-2.5 rounded-[12px] border ${bgInset}`}><span className="font-sora font-bold">WhatsApp Care</span><ExternalLink className="w-3.5 h-3.5 text-[#13b98a]" /></a>
                  <a href={`https://t.me/${supportChannels.telegramSupportHandle}?text=${encodeURIComponent(supportChannels.telegramSupportPrefilledText)}`} target="_blank" rel="noopener noreferrer" className={`flex items-center justify-between p-2.5 rounded-[12px] border ${bgInset}`}><span className="font-sora font-bold">Telegram Care</span><ExternalLink className="w-3.5 h-3.5 text-[#13b98a]" /></a>
                </div>
              </div>
            )}
            <button
              ref={supportBtnRef}
              type="button"
              onPointerDown={handleSupportPointerDown}
              onPointerMove={handleSupportPointerMove}
              onPointerUp={handleSupportPointerUp}
              aria-label="Vestra Global Support"
              title="Drag or tap for Support"
              className={`w-10 h-10 rounded-full bg-[#0d1b2a] text-[#13b98a] border border-[#13b98a]/70 shadow-lg flex items-center justify-center relative ${supportDragging ? 'cursor-grabbing scale-105' : 'cursor-grab'}`}
            >
              <Headphones className="w-4 h-4" />
              <span className="w-2 h-2 rounded-full bg-[#13b98a] absolute top-0.5 right-0.5 ring-2 ring-[#07111d]" />
            </button>
          </div>
        );
      })()}

      {/* BOTTOM NAVIGATION BAR */}
      <nav aria-label="Bottom Navigation" className={`fixed bottom-0 inset-x-0 z-40 backdrop-blur-md border-t ${isDark ? 'bg-[#07111d]/95 border-[#273749]' : 'bg-white/95 border-[#dbe3ee]'}`}>
        <div className="max-w-3xl mx-auto px-2 h-16 flex items-center justify-around">
          {bottomNavTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button key={tab.id} type="button" onClick={() => setActiveTab(tab.id)} className={`flex flex-col items-center justify-center gap-1 py-1.5 px-2.5 rounded-[10px] min-w-[54px] ${isActive ? 'text-[#13b98a]' : `${textMuted} hover:text-[#13b98a]`}`}>
                <div className={`p-1 rounded-[8px] ${isActive ? 'bg-[#13b98a]/15' : ''}`}><Icon className="w-4 h-4" /></div>
                <span className="font-sora font-semibold text-[10px] leading-none">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* ONE-TIME 14-CHAR SECURITY KEY MODAL */}
      {oneTimeKeyModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`max-w-md w-full border rounded-[18px] p-6 shadow-2xl space-y-4 ${bgSurface}`}>
            <div className="space-y-1">
              <span className="inline-block px-2.5 py-0.5 rounded bg-rose-500/15 text-rose-400 font-sora font-bold text-[10px]">ONE-TIME DISPLAY • SAVE IMMEDIATELY</span>
              <h3 className="font-sora font-bold text-base pt-1">Your 14-Character Security Key</h3>
              <p className={`text-xs leading-relaxed ${textMuted}`}>
                Copy and store this 14-character alphanumeric key in a safe place. It is shown <strong className="text-white">only once</strong> and will be required whenever you sign out.
              </p>
            </div>
            <div className={`p-3.5 rounded-[12px] border flex items-center justify-between gap-2 ${bgInset}`}>
              <span className="font-mono text-sm sm:text-base font-bold tracking-[0.18em] text-[#13b98a] select-all">{oneTimeKeyModal}</span>
              <button
                type="button"
                onClick={() => copyText(oneTimeKeyModal, '14-Character Security Key')}
                className="px-3 py-1.5 rounded-[8px] bg-[#13b98a]/15 border border-[#13b98a]/40 text-[#13b98a] text-xs font-sora font-bold flex items-center gap-1 shrink-0"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Copy</span>
              </button>
            </div>
            <label className={`flex items-start gap-2.5 text-xs cursor-pointer ${textSub}`}>
              <input
                type="checkbox"
                checked={oneTimeKeyAck}
                onChange={(e) => setOneTimeKeyAck(e.target.checked)}
                className="mt-0.5 accent-[#13b98a]"
              />
              <span>I have copied and saved my 14-character Security Key. I understand it will never be displayed again.</span>
            </label>
            <button
              type="button"
              disabled={!oneTimeKeyAck}
              onClick={() => { setOneTimeKeyModal(null); showToast(`Welcome, ${currentUser?.fullName || 'Investor'}`); }}
              className="w-full py-3 rounded-[11px] bg-[#13b98a] disabled:opacity-40 text-[#07111d] font-sora font-bold text-xs"
            >
              Continue to Dashboard
            </button>
          </div>
        </div>
      )}

      {/* SIGN-OUT 14-CHAR KEY VERIFICATION MODAL */}
      {signOutModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`max-w-md w-full border rounded-[18px] p-6 shadow-2xl space-y-4 ${bgSurface}`}>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-sora font-bold text-base">Verify Security Key to Sign Out</h3>
                <p className={`text-xs ${textMuted}`}>Enter the 14-character key issued when your account was created.</p>
              </div>
              <button type="button" onClick={() => setSignOutModalOpen(false)} className={`p-1.5 rounded-[8px] border ${bgInset} ${textMuted}`}><X className="w-4 h-4" /></button>
            </div>
            {signOutKeyError && (
              <div className="p-2.5 rounded-[10px] bg-rose-500/10 border border-rose-500/35 text-rose-400 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{signOutKeyError}</span>
              </div>
            )}
            <form onSubmit={handleConfirmSignOut} className="space-y-3">
              <input
                type="text"
                maxLength={14}
                value={signOutKeyInput}
                onChange={(e) => setSignOutKeyInput(e.target.value.toUpperCase())}
                placeholder="14-CHARACTER SECURITY KEY"
                className={`w-full px-3.5 py-2.5 rounded-[10px] border font-mono text-xs tracking-widest uppercase outline-none ${bgInset}`}
              />
              <button type="submit" className="w-full py-3 rounded-[11px] bg-rose-500 text-white font-sora font-bold text-xs">
                Verify & Sign Out
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

