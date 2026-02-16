'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '../../lib/supabase'

export default function LoginPage() {
const router = useRouter()
const [email, setEmail] = useState('')
const [password, setPassword] = useState('')
const [loading, setLoading] = useState(false)
const [msg, setMsg] = useState<string | null>(null)

const signIn = async () => {
setLoading(true)
setMsg(null)

const { data, error } = await supabase.auth.signInWithPassword({
email,
password,
})

if (error || !data.user) {
setLoading(false)
setMsg(error?.message || 'Login failed')
return
}

const { data: profile, error: profileErr } = await supabase
.from('profiles')
.select('*')
.eq('id', data.user.id)
.single()

setLoading(false)

if (profileErr || !profile?.role) {
setMsg("You're logged in, but no role found. Contact Admin.")
return
}

if (profile.role === 'OWNER') router.replace('/owner')
else if (profile.role === 'BUSINESS') router.replace('/business')
else if (profile.role === 'AGENT') router.replace('/agent')
else setMsg('Unknown role.')
}

const signUp = async () => {
setLoading(true)
setMsg(null)

const { error } = await supabase.auth.signUp({
email,
password,
})

setLoading(false)

if (error) {
setMsg(error.message)
return
}

setMsg('Account created! Now sign in.')
}

return (
<main
style={{
minHeight: '100vh',
display: 'grid',
placeItems: 'center',
background: '#0b0f14',
color: '#fff',
}}
>
<div
style={{
width: 360,
padding: 24,
borderRadius: 14,
border: '1px solid rgba(255,255,255,0.08)',
}}
>
<h1 style={{ color: '#f59e0b', fontSize: 28, marginBottom: 16 }}>
RosterSync
</h1>

<label style={{ display: 'block', marginBottom: 8 }}>Email</label>
<input
value={email}
onChange={(e) => setEmail(e.target.value)}
type="email"
style={{ width: '100%', padding: 10, borderRadius: 10, marginBottom: 12 }}
/>

<label style={{ display: 'block', marginBottom: 8 }}>Password</label>
<input
value={password}
onChange={(e) => setPassword(e.target.value)}
type="password"
style={{ width: '100%', padding: 10, borderRadius: 10, marginBottom: 16 }}
/>

<button
onClick={signIn}
disabled={loading}
style={{
width: '100%',
background: '#f59e0b',
color: '#111',
padding: 10,
borderRadius: 10,
border: 'none',
fontWeight: 800,
cursor: 'pointer',
}}
>
{loading ? 'Working...' : 'Sign in'}
</button>

<button
onClick={signUp}
disabled={loading}
style={{
width: '100%',
marginTop: 10,
background: 'transparent',
color: '#f59e0b',
padding: 10,
borderRadius: 10,
border: '1px solid #f59e0b',
fontWeight: 800,
cursor: 'pointer',
}}
>
Create account
</button>

{msg && <p style={{ marginTop: 12, opacity: 0.9 }}>{msg}</p>}
</div>
</main>
)
}





