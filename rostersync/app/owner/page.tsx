'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import { useRouter } from 'next/navigation'

type Stats = {
totalUsers: number
totalBusinesses: number
totalAgents: number
activeUsersLast7Days: number
}

export default function OwnerPage() {
const router = useRouter()
const [stats, setStats] = useState<Stats | null>(null)
const [loading, setLoading] = useState(true)
const [err, setErr] = useState<string | null>(null)

useEffect(() => {
const run = async () => {
setLoading(true)
setErr(null)

// 1) make sure we are logged in
const { data: auth } = await supabase.auth.getUser()
if (!auth?.user) {
router.replace('/login')
return
}

// 2) get profile role
const { data: profile, error: pErr } = await supabase
.from('profiles')
.select('role')
.eq('id', auth.user.id)
.single()

if (pErr || !profile?.role) {
setErr("No role found for this account.")
setLoading(false)
return
}

if (profile.role !== 'OWNER') {
// if someone tries to access /owner without being OWNER
router.replace('/login')
return
}

// 3) load stats (counts only - no private info)
const [{ count: userCount }, { count: bizCount }, { count: agentCount }] =
await Promise.all([
supabase.from('profiles').select('*', { count: 'exact', head: true }),
supabase.from('businesses').select('*', { count: 'exact', head: true }),
supabase
.from('profiles')
.select('*', { count: 'exact', head: true })
.eq('role', 'AGENT'),
])

// simple “active users” idea: anyone with a shift_log in last 7 days
const since = new Date()
since.setDate(since.getDate() - 7)

const { count: activeCount } = await supabase
.from('shift_logs')
.select('*', { count: 'exact', head: true })
.gte('created_at', since.toISOString())

setStats({
totalUsers: userCount ?? 0,
totalBusinesses: bizCount ?? 0,
totalAgents: agentCount ?? 0,
activeUsersLast7Days: activeCount ?? 0,
})

setLoading(false)
}

run()
}, [router])

return (
<main style={{ minHeight: '100vh', background: '#0b0f14', color: '#fff', padding: 28 }}>
<div style={{ maxWidth: 1100, margin: '0 auto' }}>
<header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 22 }}>
<div>
<h1 style={{ margin: 0, fontSize: 34, color: '#f59e0b' }}>Owner Dashboard</h1>
<p style={{ marginTop: 6, opacity: 0.75 }}>High-level platform overview (no private user data)</p>
</div>

<button
onClick={async () => {
await supabase.auth.signOut()
router.replace('/login')
}}
style={{
background: '#f59e0b',
color: '#111',
padding: '10px 14px',
borderRadius: 10,
border: 'none',
fontWeight: 800,
cursor: 'pointer',
}}
>
Sign out
</button>
</header>

{loading && <p style={{ opacity: 0.85 }}>Loading dashboard…</p>}
{err && <p style={{ color: '#ff6b6b' }}>{err}</p>}

{stats && (
<>
{/* STAT CARDS */}
<section
style={{
display: 'grid',
gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
gap: 14,
marginBottom: 22,
}}
>
<Card title="Total Users" value={stats.totalUsers} />
<Card title="Active (last 7 days)" value={stats.activeUsersLast7Days} />
<Card title="Businesses Registered" value={stats.totalBusinesses} />
<Card title="Agents" value={stats.totalAgents} />
</section>

{/* NEXT SECTION PLACEHOLDERS */}
<section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
<Panel title="Recent Activity (non-private)">
<p style={{ opacity: 0.75, margin: 0 }}>
Next: show last 20 shift_logs (timestamps + business_id + action) — no names.
</p>
</Panel>

<Panel title="Businesses">
<p style={{ opacity: 0.75, margin: 0 }}>
Next: list businesses (name, status, #agents) — no personal user data.
</p>
</Panel>
</section>
</>
)}
</div>
</main>
)
}

function Card({ title, value }: { title: string; value: number }) {
return (
<div
style={{
border: '1px solid rgba(255,255,255,0.08)',
borderRadius: 14,
padding: 16,
background: 'rgba(255,255,255,0.03)',
}}
>
<div style={{ opacity: 0.75, marginBottom: 8 }}>{title}</div>
<div style={{ fontSize: 30, fontWeight: 900, color: '#f59e0b' }}>{value}</div>
</div>
)
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
return (
<div style={{ border: '1px solid rgba(255,255,255,0.08)', borderRadius: 14, padding: 16 }}>
<h3 style={{ marginTop: 0, marginBottom: 10 }}>{title}</h3>
{children}
</div>
)
}



