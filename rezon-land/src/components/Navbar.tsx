'use client'
import { useState } from 'react'
import Link from 'next/link'
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const links = [['/','Home'],['/listings','Land Listings'],['/about','About'],['/contact','Contact'],]
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/96 backdrop-blur-md shadow-sm border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 no-underline">
          <img src="https://rezonhub.com/wp-content/uploads/2026/01/logo.png" alt="Rezon Core" style={{width:'42px',height:'42px',objectFit:'contain',borderRadius:'8px'}}/>
          <div>
            <div style={{color:'#0f2557',fontFamily:'Montserrat,sans-serif',fontSize:'15px',fontWeight:900,letterSpacing:'1.5px'}}>REZON <span style={{color:'#c9a84c'}}>CORE</span></div>
            <div style={{fontSize:'9px',color:'#94a3b8',letterSpacing:'1.5px',textTransform:'uppercase',fontWeight:600}}>Prime Land · Lagos, Nigeria</div>
          </div>
        </Link>
        <div className="hidden md:flex items-center gap-7">
          {links.map(([href,label]) => (
            <Link key={href} href={href} className="text-sm text-gray-600 hover:text-blue-800 transition-colors" style={{fontWeight:600,textDecoration:'none'}}>{label}</Link>
          ))}
          <Link href="/contact" className="text-sm font-bold text-white px-5 py-2.5 rounded-lg transition-all hover:opacity-90" style={{background:'#0f2557',textDecoration:'none'}}>Get a Quote</Link>
        </div>
        <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
          <div className="w-5 h-0.5 bg-gray-600 mb-1.5"></div>
          <div className="w-5 h-0.5 bg-gray-600 mb-1.5"></div>
          <div className="w-5 h-0.5 bg-gray-600"></div>
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-4">
          {links.map(([href,label]) => (
            <Link key={href} href={href} className="text-sm font-semibold text-gray-700" onClick={() => setOpen(false)} style={{textDecoration:'none'}}>{label}</Link>
          ))}
        </div>
      )}
    </nav>
  )
}
