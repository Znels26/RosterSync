'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

export default function DashboardPage() {
const router = useRouter()
const [email, setEmail] = useState<string | null>(null)
const [loading, setLoading] = useState(true)

useEffect(() => {
const checkUser = async () => {
const { data, error } = await supabase.auth.getUser()

if (error || !data?.user) {
router.replace('/login')
return
}

setEmail(data.user.email ?? null)
setLoading(false)
}

checkUser()
}, [router])

const signOut = async () => {
await supabase.auth.signOut()
router.replace('/login')
}

if (loading) {
return (
<main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#0b0f14', color: '#fff' }}>
Loading...
</main>
)
}

return (
<main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#0b0f14', color: '#fff' }}>
<div style={{ textAlign: 'center' }}>
<h1 style={{ color: '#f59e0b', marginBottom: 8 }}>RosterSync Dashboard</h1>
<p style={{ opacity: 0.85, marginBottom: 20 }}>Logged in as: {email}</p>

<button
onClick={signOut}
style={{
padding: '12px 18px',
borderRadius: 12,
border: '1px solid rgba(245,158,11,0.4)',
background: '#f59e0b',
color: '#111',
fontWeight: 700,
cursor: 'pointer',
}}
>
Sign out
</button>
</div>
</main>
)
}


