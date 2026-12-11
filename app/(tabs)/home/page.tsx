
'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import {
  RotateCw,
  ShieldCheck,
  Landmark,
  ArrowRight,
  ChevronRight,
  UserRound,
  Phone,
  Heart,
  CreditCard,
  CalendarDays,
  CheckCircle2,
  Eye,
  TrendingUp,
  Clock,
} from 'lucide-react'

import { useAppSelector } from '@/lib/store/hooks'
import { MobileShell } from '@/components/fin/mobile-shell'
import {
  useFetchCustomerDashboardSummaryQuery,
} from '@/features/dashboard/dashboardApi'
import {
  useFetchCustomerAccountsQuery,
} from '@/features/payments/paymentsApi'
import {
  useFetchCustomerMeQuery,
} from '@/features/customer/customerApi'
import { cn } from '@/lib/utils'
import firstValue from '@/components/fin/firstValue'
import asRecord from '@/components/fin/asRecord'
import maskPhone from '@/components/fin/maskPhone'
import maskDocument from '@/components/fin/maskDocument'
import Metric from '@/components/fin/Metric'
import ProfileDetail from '@/components/fin/ProfileDetail'
import SectionHeading from '@/components/fin/SectionHeading'

export default function HomePage() {
  // Hydration-safe flag: prevents reading browser-only data during the first render.
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const profile = useAppSelector((state) => state.auth.profile)
  const customer = useAppSelector((state) => state.auth.customer)
  const isInitialized = useAppSelector((state) => state.auth.isInitialized)

  const {
    data: summaryResponse,
    isLoading: summaryLoading,
    isError: summaryError,
    refetch: refetchSummary,
  } = useFetchCustomerDashboardSummaryQuery(undefined, {
    skip: !isInitialized,
  })

  const {
    data: accountsResponse,
    isLoading: accountsLoading,
    isError: accountsError,
    refetch: refetchAccounts,
  } = useFetchCustomerAccountsQuery(undefined, {
    skip: !isInitialized,
  })

  // Fetch aadhaar, pan, nominee_name — these only come from /customer/me,
  // not from the login response or the dashboard summary.
  const { data: meResponse } = useFetchCustomerMeQuery(undefined, {
    skip: !isInitialized,
  })
  const meCustomer = meResponse?.customer

  // Prefer customer data when both objects contain the same field.
  // On the server and first client render, identity is empty → fallbacks render.
  // After mount, the store is hydrated and the real values appear.
  const identity = mounted
    ? {
        ...asRecord(profile),
        ...asRecord(customer),
      }
    : {}

  const displayName = mounted
    ? firstValue(identity, ['full_name', 'name', 'customer_name']) ??
      'Customer'
    : 'Customer'

  const customerCode = mounted
    ? firstValue(identity, ['customer_code', 'customerCode']) ??
      'Customer account'
    : 'Customer account'

  const phone = mounted
    ? firstValue(identity, [
        'phone',
        'phone_number',
        'mobile_number',
        'mobile',
      ])
    : undefined

  const alternatePhone = mounted
    ? firstValue(identity, [
        'alternate_phone',
        'alternate_mobile',
      ])
    : undefined

  const aadhaar = meCustomer?.aadhaar ?? firstValue(identity, [
    'aadhaar',
    'aadhaar_number',
    'aadhar',
    'aadhar_number',
  ])

  const pan = meCustomer?.pan ?? firstValue(identity, [
    'pan',
    'pan_number',
    'pan_card_number',
  ])

  const nominee = meCustomer?.nominee_name ?? firstValue(identity, [
    'nominee_name',
    'nominee_full_name',
  ])

  const accounts = accountsResponse?.accounts ?? []
  const summary = summaryResponse?.summary

  // Before mount: show loading state so skipped queries don't flash '--' or '0'.
  const isLoading = !mounted || !isInitialized || summaryLoading || accountsLoading
  const hasError = mounted && (summaryError || accountsError)

  function refreshDashboard() {
    void refetchSummary()
    void refetchAccounts()
  }

  return (
    <MobileShell
      nav
      watermark="SAATHI"
      className="min-h-screen bg-gradient-to-b from-[#fbf5f1] via-white to-white pb-32 md:pb-12"
      contentClassName="mx-auto w-full max-w-5xl"
    >
      <div className="px-4 pb-5 pt-12 sm:px-6 sm:pt-8 md:px-8">
       
        <header className="flex items-center justify-between gap-3">
          <Link
            href="/profile"
            className="flex min-w-0 items-center gap-3"
          >
            <Image
              src="\images\Profile_image.png"
              alt="Customer profile"
              width={46}
              height={46}
              className="size-[46px] shrink-0 rounded-2xl border-2 border-white object-cover shadow-sm"
              priority
            />

            <div className="min-w-0">
              <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-[var(--hs-primary)]">
                Welcome back,
              </p>

              <h1 className="mt-1 break-words text-[15px] font-semibold tracking-tight text-ink">
                {displayName}
              </h1>

              <p className="mt-0.5 text-[10px] text-sub">
                {customerCode}
              </p>
            </div>
          </Link>

          <button
            type="button"
            aria-label="Refresh dashboard"
            onClick={refreshDashboard}
            disabled={isLoading}
            className="flex size-10 shrink-0 items-center justify-center rounded-full border border-white bg-white text-ink shadow-sm transition-colors hover:bg-[#fff1f1] disabled:opacity-50"
          >
            <RotateCw
              size={16}
              className={isLoading ? 'animate-spin' : ''}
            />
          </button>
        </header>

   
        <section className="relative mt-6 overflow-hidden rounded-2xl border border-white bg-white px-4 pb-3 pt-4 shadow-[0_8px_30px_rgba(38,54,77,0.05)] sm:px-5">
          <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-r from-[#fff1f1] via-[#fff8f2] to-white" />

          <div className="relative flex items-start justify-between gap-3">
            <SectionHeading
              icon={ShieldCheck}
              title="Your Profile"
              description="Your registered information"
            />

            <span className="mt-1 inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-[9px] font-semibold text-emerald-700">
              <CheckCircle2 size={12} />
              Verified details
            </span>
          </div>

          <div className="relative mt-3 grid grid-cols-2 gap-x-4 divide-y divide-gray-100/80">
            <ProfileDetail
              label="Registered mobile"
              value={maskPhone(phone)}
              icon={Phone}
            />

            <ProfileDetail
              label="Aadhaar number"
              value={maskDocument(aadhaar)}
              icon={ShieldCheck}
            />

            <ProfileDetail
              label="PAN number"
              value={maskDocument(pan)}
              icon={CreditCard}
            />

            <ProfileDetail
              label="Nominee name"
              value={nominee || 'Not provided'}
              icon={Heart}
            />
          </div>

          <div className="relative border-t border-gray-100 pt-2">
            <Link
              href="/profile"
              className="inline-flex min-h-9 items-center gap-1 text-xs font-semibold text-[var(--hs-primary)]"
            >
              View complete profile
              <ChevronRight size={15} />
            </Link>
          </div>
        </section>

        <section className="mt-6">
          <div className="mb-3">
            <h2 className="text-sm font-semibold text-ink">
              Your Collection Overview
            </h2>
            <p className="mt-1 text-[11px] leading-5 text-sub">
              Your recorded collection and accounts in one place.
            </p>
          </div>

          {hasError ? (
            <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <p className="text-xs leading-5 text-sub">
                We couldn&apos;t load your latest collection overview.
              </p>
              <button
                type="button"
                onClick={refreshDashboard}
                className="mt-3 inline-flex items-center gap-2 rounded-xl bg-[var(--hs-primary)] px-4 py-2.5 text-xs font-semibold text-white"
              >
                <RotateCw size={14} />
                Try again
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {/* ── Your Plan card (replaces Total collection) ── */}
              <PlanCard
                account={accounts[0] ?? null}
                isLoading={isLoading}
                mounted={mounted}
                summaryTotal={summary?.total_collection}
              />

              <Metric
                label="My accounts"
                value={isLoading ? '…' : String(accounts.length)}
                description={
                  accounts.length === 1
                    ? 'Account in your name'
                    : 'Accounts in your name'
                }
                icon={Landmark}
              />
            </div>
          )}
        </section>


        <section className="mt-6 rounded-2xl border border-gray-100 bg-white p-4 shadow-[0_5px_20px_rgba(38,54,77,0.035)] sm:p-5">
          <SectionHeading
            icon={Landmark}
            title="My Accounts"
            description="Account details and collection history"
          />

          <p className="mt-3 text-xs leading-5 text-sub">
            Open your account to check its collection amount, account dates,
            and recorded transactions.
          </p>

          <Link
            href="/account"
            className="mt-4 flex min-h-[48px] items-center justify-between gap-3 rounded-xl bg-[var(--hs-primary)] px-4 py-3 text-white transition-colors hover:bg-[var(--hs-primary-dark)]"
          >
            <span className="flex min-w-0 items-center gap-2.5 text-xs font-semibold sm:text-sm">
              <Eye size={17} className="shrink-0" />
              View accounts & transactions
            </span>
            <ArrowRight size={17} className="shrink-0" />
          </Link>

          <div className="mt-3 flex items-start gap-2 rounded-xl bg-[#f8f9fb] px-3 py-3">
            <CalendarDays
              size={15}
              className="mt-0.5 shrink-0 text-[var(--hs-primary)]"
            />
            <p className="text-[10px] leading-5 text-sub">
              Your account dates, scheme details, and payment records are
              available in the account section.
            </p>
          </div>
        </section>
      </div>
    </MobileShell>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// PlanCard — replaces the "Total collection" Metric on the Home page.
// Keeps the same red featured-card style and grid position.
// All date/time computation is deferred to after mount (hydration-safe).
// ─────────────────────────────────────────────────────────────────────────────

type PlanCardProps = {
  account: {
    collection_amount: number
    frequency: string
    account_name: string | null
    scheme: string
    start_date: string
    maturity_date: string | null
    previous_paid: number
    status: string
  } | null
  isLoading: boolean
  mounted: boolean
  summaryTotal?: number
}

// ── helpers ──────────────────────────────────────────────────────────────────

/** Format INR. Above ₹99,99,999 switch to compact (₹1.2Cr / ₹25L). */
function formatINR(value: number | null | undefined): string {
  if (value == null) return '—'
  // Compact for crores/lakhs
  if (value >= 10_000_000) {
    const cr = value / 10_000_000
    return `₹${new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 }).format(cr)}Cr`
  }
  if (value >= 100_000) {
    const l = value / 100_000
    return `₹${new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 }).format(l)}L`
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value)
}

/** Full INR for aria-label when compact is used. */
function formatINRFull(value: number | null | undefined): string {
  if (value == null) return ''
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value)
}

/** Map API frequency strings to short display labels. */
function freqLabel(raw: string | null | undefined): string {
  if (!raw) return ''
  const map: Record<string, string> = {
    DAILY: '/day',
    WEEKLY: '/week',
    MONTHLY: '/month',
    YEARLY: '/year',
  }
  return map[raw.toUpperCase()] ?? `/${raw.toLowerCase()}`
}

function formatPlanDate(value: string | null | undefined): string {
  if (!value) return '—'
  const d = /^\d{4}-\d{2}-\d{2}$/.test(value)
    ? new Date(`${value}T00:00:00Z`)
    : new Date(value)
  if (Number.isNaN(d.getTime())) return '—'
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(d)
}

function daysLeft(maturityDateStr: string | null | undefined): number | null {
  if (!maturityDateStr) return null
  const maturity = /^\d{4}-\d{2}-\d{2}$/.test(maturityDateStr)
    ? new Date(`${maturityDateStr}T00:00:00Z`)
    : new Date(maturityDateStr)
  if (Number.isNaN(maturity.getTime())) return null
  const diff = maturity.getTime() - Date.now()
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)))
}

function progressPercent(
  startStr: string | null | undefined,
  endStr: string | null | undefined,
): number {
  if (!startStr || !endStr) return 0
  const start = new Date(startStr).getTime()
  const end = new Date(endStr).getTime()
  const now = Date.now()
  if (end <= start) return 100
  return Math.min(100, Math.max(0, Math.round(((now - start) / (end - start)) * 100)))
}

// ── component ─────────────────────────────────────────────────────────────────

function PlanCard({ account, isLoading, mounted, summaryTotal }: PlanCardProps) {
  // All time-sensitive values computed only after mount (hydration-safe).
  const days   = mounted && account ? daysLeft(account.maturity_date)                         : null
  const pct    = mounted && account ? progressPercent(account.start_date, account.maturity_date) : 0
  const isMatured = mounted && days !== null && days === 0

  // Scheme chip label — truncated via CSS
  const schemeLabel = account
    ? [account.scheme, account.account_name].filter(Boolean).join(' · ') || 'Your Plan'
    : 'Your Plan'

  // Status chip
  const statusText = isMatured
    ? 'Matured'
    : account
      ? (account.status === 'ACTIVE' ? 'Active' : account.status.toLowerCase())
      : ''

  // Amount display
  const amountDisplay  = formatINR(account?.collection_amount)
  const amountFull     = formatINRFull(account?.collection_amount)
  const freq           = freqLabel(account?.frequency)
  const isCompact      = account != null &&
    account.collection_amount != null &&
    (account.collection_amount >= 100_000)

  // Bottom stats
  const maturityStr    = formatPlanDate(account?.maturity_date)
  const hasPaid        = account != null && account.previous_paid > 0

  // Skeleton: same min-height as the Metric card so grid doesn't jump
  if (isLoading) {
    return (
      <div
        aria-busy="true"
        aria-label="Loading plan"
        className="relative min-h-[172px] min-w-0 overflow-hidden rounded-2xl border border-transparent bg-[var(--hs-primary)] p-4 shadow-[0_8px_24px_rgba(201,37,45,0.14)] sm:p-5"
      >
        <div className="pointer-events-none absolute -right-7 -top-8 size-24 rounded-full border-[16px] border-white/10" />
        <div className="relative space-y-3 pt-1">
          <div className="h-3 w-16 animate-pulse rounded-full bg-white/20" />
          <div className="h-7 w-3/4 animate-pulse rounded-lg bg-white/20" />
          <div className="h-2 w-full animate-pulse rounded-full bg-white/20" />
          <div className="h-2.5 w-1/2 animate-pulse rounded-full bg-white/15" />
        </div>
      </div>
    )
  }

  // No-account state
  if (!account) {
    return (
      <Link
        href="/account"
        className="relative flex min-h-[172px] min-w-0 flex-col items-center justify-center overflow-hidden rounded-2xl border border-transparent bg-[var(--hs-primary)] p-4 shadow-[0_8px_24px_rgba(201,37,45,0.14)] transition-[opacity,transform] active:scale-[0.98] active:opacity-90 sm:p-5"
      >
        <div className="pointer-events-none absolute -right-7 -top-8 size-24 rounded-full border-[16px] border-white/10" />
        <TrendingUp size={22} className="relative text-white/60" strokeWidth={1.6} />
        <p className="relative mt-3 text-center text-[13px] font-semibold text-white">
          Start your first plan
        </p>
        <p className="relative mt-1 text-center text-[10px] text-white/70">
          Tap to open accounts
        </p>
      </Link>
    )
  }

  return (
    <Link
      href="/account"
      aria-label={`Your plan: ${amountFull}${freq} — ${statusText}`}
      className="relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-transparent bg-[var(--hs-primary)] p-4 shadow-[0_8px_24px_rgba(201,37,45,0.14)] transition-[opacity,transform] active:scale-[0.98] active:opacity-90 sm:p-5"
    >
      {/* decorative ring */}
      <div className="pointer-events-none absolute -right-7 -top-8 size-24 rounded-full border-[16px] border-white/10" />

      {/* ── Row 1: scheme chip + status chip ── */}
      <div className="relative flex min-w-0 items-center justify-between gap-2">
        {/* scheme — truncates long names */}
        <span className="min-w-0 truncate rounded-full bg-white/15 px-2.5 py-0.5 text-[9px] font-semibold leading-5 text-white">
          {schemeLabel}
        </span>

        {/* status chip */}
        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white/20 px-2 py-0.5 text-[9px] font-semibold text-white">
          <CheckCircle2 size={9} aria-hidden="true" />
          {mounted ? statusText : 'Active'}
        </span>
      </div>

      {/* ── Row 2: label + amount + frequency ── */}
      <p className="relative mt-3 text-[9px] font-medium uppercase tracking-[0.1em] text-white/60">
        Collection amount
      </p>

      {/* Amount row: amount + freq on same line, never wraps */}
      <div className="relative mt-0.5 flex min-w-0 items-baseline gap-1.5">
        <span
          className="min-w-0 truncate font-bold tabular-nums tracking-tight text-white"
          style={{ fontSize: isCompact ? '1.25rem' : '1.375rem' }}
          title={amountFull}
          aria-label={amountFull}
        >
          {amountDisplay}
        </span>
        {freq && (
          <span className="shrink-0 whitespace-nowrap text-[10px] font-normal text-white/70">
            {freq}
          </span>
        )}
      </div>

      {/* ── Row 3: progress bar ── */}
      <div className="relative mt-3">
        <div className="flex items-center gap-2">
          <div className="relative h-1.5 min-w-0 flex-1 overflow-hidden rounded-full bg-white/20">
            <div
              className="h-full rounded-full bg-white/80"
              style={{
                width: `${mounted ? pct : 0}%`,
                transition: mounted ? 'width 0.6s ease-out' : 'none',
              }}
            />
          </div>
          <span className="shrink-0 text-[9px] tabular-nums text-white/60">
            {mounted ? `${pct}%` : ''}
          </span>
        </div>
      </div>

      {/* ── Row 4: two bottom stats ── */}
      <div className="relative mt-3 flex min-w-0 items-end justify-between gap-2">
        {/* Paid so far — hidden when previous_paid is 0 or null */}
        <div className="min-w-0">
          {hasPaid ? (
            <>
              <p className="text-[8px] text-white/50">Paid so far</p>
              <p className="truncate text-[10px] font-semibold tabular-nums text-white/85">
                {formatINR(account.previous_paid)}
              </p>
            </>
          ) : (
            /* placeholder keeps layout stable */
            <div />
          )}
        </div>

        {/* Maturity date */}
        <div className="min-w-0 text-right">
          <p className="text-[8px] text-white/50">
            {isMatured ? 'Matured on' : 'Matures'}
          </p>
          <p className="truncate text-[10px] font-semibold text-white/85">
            {maturityStr}
          </p>
        </div>
      </div>

      {/* Days left — only when active and not matured */}
      {mounted && !isMatured && days !== null && days > 0 && (
        <p className="relative mt-2 flex items-center gap-1 text-[9px] text-white/60">
          <Clock size={8} aria-hidden="true" />
          {days} {days === 1 ? 'day' : 'days'} left
        </p>
      )}

      {/* Summary total — secondary line if backend ever returns one */}
      {summaryTotal != null && (
        <p className="relative mt-1 text-[9px] text-white/50">
          Total collected: {formatINR(summaryTotal)}
        </p>
      )}
    </Link>
  )
}

