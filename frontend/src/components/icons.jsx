export function SunIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="none" width="48" height="48">
      <circle cx="32" cy="32" r="10" fill="#FBBF24" />
      {[0,45,90,135,180,225,270,315].map((a,i)=>(
        <line key={i} x1="32" y1="6" x2="32" y2="14" stroke="#FBBF24" strokeWidth="2.5" strokeLinecap="round"
          transform={`rotate(${a},32,32)`} opacity="0.8"/>
      ))}
    </svg>
  )
}

export function SolarPanelIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="none" width="48" height="48">
      <rect x="8" y="8" width="48" height="32" rx="2" fill="#1E3A5F" stroke="#22C55E" strokeWidth="2"/>
      <line x1="24" y1="8" x2="24" y2="40" stroke="#22C55E" strokeWidth="1.5" opacity="0.5"/>
      <line x1="40" y1="8" x2="40" y2="40" stroke="#22C55E" strokeWidth="1.5" opacity="0.5"/>
      <line x1="8" y1="18" x2="56" y2="18" stroke="#22C55E" strokeWidth="1.5" opacity="0.5"/>
      <line x1="8" y1="30" x2="56" y2="30" stroke="#22C55E" strokeWidth="1.5" opacity="0.5"/>
      <rect x="24" y="42" width="16" height="4" rx="1" fill="#FBBF24" opacity="0.6"/>
      <rect x="28" y="46" width="8" height="10" rx="1" fill="#94A3B8"/>
    </svg>
  )
}

export function BatteryIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="none" width="48" height="48">
      <rect x="6" y="16" width="44" height="28" rx="4" stroke="#06B6D4" strokeWidth="2" fill="#0C1B33"/>
      <rect x="50" y="24" width="6" height="12" rx="2" fill="#06B6D4"/>
      <rect x="10" y="20" width="8" height="20" rx="1" fill="#22C55E"/>
      <rect x="20" y="20" width="8" height="20" rx="1" fill="#22C55E"/>
      <rect x="30" y="26" width="8" height="14" rx="1" fill="#22C55E" opacity="0.5"/>
      <rect x="40" y="30" width="4" height="10" rx="1" fill="#475569"/>
    </svg>
  )
}

export function DrillIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="none" width="48" height="48">
      <rect x="10" y="20" width="36" height="10" rx="3" fill="#94A3B8" stroke="#64748B" strokeWidth="1.5"/>
      <rect x="44" y="18" width="12" height="14" rx="2" fill="#FBBF24" stroke="#D97706" strokeWidth="1.5"/>
      <path d="M10 25 L4 14" stroke="#64748B" strokeWidth="3" strokeLinecap="round"/>
      <circle cx="4" cy="12" r="3" fill="#FBBF24"/>
      <rect x="14" y="30" width="6" height="18" rx="1" fill="#64748B"/>
      <rect x="22" y="30" width="6" height="18" rx="1" fill="#64748B" opacity="0.7"/>
    </svg>
  )
}

export function ConcreteIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="none" width="48" height="48">
      <rect x="6" y="10" width="52" height="44" rx="4" fill="#475569" stroke="#94A3B8" strokeWidth="2"/>
      <rect x="12" y="16" width="16" height="16" rx="2" fill="#64748B"/>
      <rect x="36" y="16" width="16" height="16" rx="2" fill="#64748B"/>
      <rect x="12" y="38" width="16" height="10" rx="2" fill="#64748B"/>
      <rect x="36" y="38" width="16" height="10" rx="2" fill="#94A3B8" opacity="0.5"/>
      <circle cx="20" cy="24" r="2" fill="#1E293B" opacity="0.6"/>
      <circle cx="44" cy="24" r="2" fill="#1E293B" opacity="0.6"/>
    </svg>
  )
}

export function GridIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="none" width="48" height="48">
      <circle cx="32" cy="32" r="18" stroke="#06B6D4" strokeWidth="2" fill="none"/>
      <path d="M32 14 L32 50 M14 32 L50 32" stroke="#06B6D4" strokeWidth="1.5" opacity="0.5"/>
      <circle cx="32" cy="32" r="6" fill="#06B6D4"/>
      <circle cx="32" cy="10" r="3" fill="#FBBF24"/>
      <circle cx="32" cy="54" r="3" fill="#FBBF24"/>
      <circle cx="10" cy="32" r="3" fill="#FBBF24"/>
      <circle cx="54" cy="32" r="3" fill="#FBBF24"/>
    </svg>
  )
}

export function HybridIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="none" width="48" height="48">
      <circle cx="20" cy="32" r="12" stroke="#22C55E" strokeWidth="2" fill="#0C1B33"/>
      <circle cx="44" cy="32" r="12" stroke="#06B6D4" strokeWidth="2" fill="#0C1B33"/>
      <path d="M28 26 L36 38 M36 26 L28 38" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round"/>
      <circle cx="20" cy="32" r="4" fill="#22C55E"/>
      <circle cx="44" cy="32" r="4" fill="#06B6D4"/>
    </svg>
  )
}
