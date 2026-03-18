import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WhatsApp from '@/components/WhatsApp'

const LOGO = 'https://rezonhub.com/wp-content/uploads/2026/01/logo.png'

const WM = (
  <div style={{position:'absolute',bottom:'10px',right:'10px',display:'flex',alignItems:'center',gap:'5px',background:'rgba(255,255,255,0.93)',border:'1.5px solid #c9a84c',borderRadius:'50px',padding:'4px 10px 4px 5px',zIndex:10,boxShadow:'0 2px 10px rgba(0,0,0,0.18)'}}>
    <img src={LOGO} alt="" style={{width:'16px',height:'16px',objectFit:'contain',borderRadius:'50%',background:'white'}}/>
    <span style={{fontSize:'7px',fontWeight:800,color:'#0f2557',letterSpacing:'1.5px',textTransform:'uppercase'}}>Rezon Core</span>
  </div>
)

const ID = (id: string) => (
  <div style={{position:'absolute',top:'8px',left:'8px',background:'rgba(255,255,255,0.93)',border:'1.5px solid #c9a84c',borderRadius:'50px',padding:'3px 10px',fontSize:'8px',fontWeight:900,color:'#0f2557',letterSpacing:'1px',zIndex:10,textTransform:'uppercase'}}>{id}</div>
)

const TAG = (label: string, color: string) => (
  <div style={{position:'absolute',top:'8px',right:'8px',background:color,color:'white',fontSize:'9px',fontWeight:700,padding:'2px 10px',borderRadius:'4px',zIndex:10}}>{label}</div>
)

/* ── LAND FOR LEASE ── */
const leases = [
  { id:'RL-001', cat:'Residential', size:'650 sqm', location:'Ajah, Lagos', area:'Ajah', price:'₦3,200,000/yr', price2:'/ $1,900/yr / £1,500/yr', use:'Detached bungalow plot · C of O', img:'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600&q=80', desc:'Quiet estate-like environment. Fenced and gated area. Survey plan available. Suitable for residential building.' },
  { id:'RL-002', cat:'Commercial', size:'2,000 sqm', location:'Lekki Phase 1, Lagos', area:'Lekki', price:'₦8,500,000/yr', price2:'/ $5,000/yr / £4,000/yr', use:'Retail / Office / Hotel', img:'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80', desc:'High-traffic corridor. Perfect for retail plaza, bank branch or office complex. Documents intact.' },
  { id:'RL-003', cat:'Industrial', size:'10,000 sqm', location:'Apapa, Lagos', area:'Apapa', price:'₦24,000,000/yr', price2:'/ $14,200/yr / £11,300/yr', use:'Warehouse / Factory / Storage', img:'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80', desc:'Proximity to Apapa Port. Heavy-duty access road. Suitable for manufacturing, logistics or warehousing.' },
  { id:'RL-004', cat:'Mixed-Use', size:'3,500 sqm', location:'Victoria Island, Lagos', area:'VI', price:'₦55,000,000/yr', price2:'/ $32,500/yr / £25,800/yr', use:'Commercial + Residential', img:'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=80', desc:'Prime VI location. Ideal for mixed development — ground floor commercial, upper floors residential. Governor\'s consent.' },
  { id:'RL-005', cat:'Commercial', size:'800 sqm', location:'Surulere, Lagos', area:'Surulere', price:'₦6,500,000/yr', price2:'/ $3,850/yr / £3,050/yr', use:'Showroom / Retail / Office', img:'https://images.unsplash.com/photo-1555636222-cae831e670b3?w=600&q=80', desc:'Busy commercial street. Adjacent to bank and supermarket. Former car dealership site. Renewal available.' },
  { id:'RL-006', cat:'Residential', size:'1,200 sqm', location:'Magodo, Lagos', area:'Magodo', price:'₦5,800,000/yr', price2:'/ $3,400/yr / £2,700/yr', use:'Residential · 3-unit development', img:'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=600&q=80', desc:'Serene Magodo estate environment. Suitable for semi-detached or terrace development. Deed of Assignment.' },
]

/* ── LAND FOR SALE ── */
const sales = [
  { id:'RS-001', cat:'Residential Land', size:'1,200 sqm', location:'Sangotedo, Lagos', area:'Sangotedo', price:'₦45,000,000', price2:'/ $26,500 / £21,000', use:'Survey & C of O · Fenced', img:'https://images.unsplash.com/photo-1572120360610-d971b9d7767c?w=600&q=80', desc:'Close to Shoprite Sangotedo. Registered survey. Corner piece with dual road access. Negotiable.' },
  { id:'RS-002', cat:'Commercial Land', size:'5,000 sqm', location:'Ibeju-Lekki, Lagos', area:'Ibeju-Lekki', price:'₦180,000,000', price2:'/ $106,300 / £84,000', use:'C of O · High-value corridor', img:'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80', desc:'Located on the Lekki Free Trade Zone corridor. Rapid appreciation area. Full C of O. Suitable for estate development.' },
  { id:'RS-003', cat:'Residential Land', size:'450 sqm', location:'Epe, Lagos', area:'Epe', price:'₦12,000,000', price2:'/ $7,100 / £5,600', use:'Gated Estate · Survey plan', img:'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600&q=80', desc:'Emerging residential corridor. Near Epe-Lekki expressway. Gated estate with estate roads. Flexible payment plan.' },
  { id:'RS-004', cat:'Industrial Land', size:'8,000 sqm', location:'Agbara Industrial Estate', area:'Agbara', price:'₦220,000,000', price2:'/ $130,000 / £103,000', use:'C of O · Industrial Layout', img:'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80', desc:'Inside Agbara Industrial Estate. Ready access to Lagos-Badagry expressway. Full title documents. Ideal for manufacturing.' },
  { id:'RS-005', cat:'Mixed-Use Land', size:'2,500 sqm', location:'Ogba, Lagos', area:'Ogba', price:'₦95,000,000', price2:'/ $56,000 / £44,500', use:'C of O · Corner piece', img:'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80', desc:'Busy Ogba junction location. Ground floor commercial use, upper floors residential. Full governor\'s consent.' },
  { id:'RS-006', cat:'Residential Land', size:'600 sqm', location:'Ikorodu, Lagos', area:'Ikorodu', price:'₦18,500,000', price2:'/ $10,900 / £8,700', use:'Survey plan · Excision', img:'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=600&q=80', desc:'Fast-growing Ikorodu corridor. Estate layout with tarred road access. Excision document. Good for housing development.' },
]

export default function Home() {
  return (
    <>
      <Navbar />
      <WhatsApp />

      {/* HERO */}
      <section className="relative min-h-screen flex items-center" style={{background:'linear-gradient(135deg,#0f2557 0%,#1a3470 100%)'}}>
        <div className="absolute inset-0 opacity-5" style={{backgroundImage:'radial-gradient(circle at 2px 2px,white 1px,transparent 0)',backgroundSize:'40px 40px'}}></div>
        <div className="relative z-10 max-w-6xl mx-auto px-6 py-32 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white text-xs font-bold px-4 py-2 rounded-full mb-6 uppercase tracking-widest">
              Rezon Core Land — Lagos, Nigeria
            </div>
            <h1 className="text-white mb-6" style={{fontSize:'clamp(32px,5vw,58px)',fontWeight:700,lineHeight:1.15}}>
              Prime Land <em style={{color:'#c9a84c',fontStyle:'normal'}}>Lease</em><br/>& Land <em style={{color:'#c9a84c',fontStyle:'normal'}}>Sales</em>
            </h1>
            <p className="text-blue-200 text-base leading-relaxed mb-8 max-w-md">
              Verified and secure land across Lagos. Residential, commercial, industrial and mixed-use — available for lease or outright purchase with full documentation.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="#lease" className="font-bold text-sm py-4 px-8 rounded-xl hover:-translate-y-1 transition-all" style={{background:'#c9a84c',color:'#0f2557',textDecoration:'none'}}>Land for Lease</Link>
              <Link href="#sale" className="font-bold text-sm py-4 px-8 rounded-xl border-2 text-white hover:bg-white/10 transition-all" style={{borderColor:'rgba(255,255,255,0.3)',textDecoration:'none'}}>Land for Sale</Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[['Residential','Plots & Estates'],['Commercial','Retail & Office'],['Industrial','Warehouse & Factory'],['Mixed-Use','Dual Purpose']].map(([n,l]) => (
              <div key={l} className="bg-white/10 backdrop-blur border border-white/15 rounded-2xl p-5 text-center">
                <div className="text-sm font-black mb-1" style={{color:'#c9a84c'}}>{n}</div>
                <div className="text-white text-xs font-semibold">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LAND FOR LEASE */}
      <section id="lease" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-4 mb-10">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest mb-1" style={{color:'#c9a84c'}}>RL Series</div>
              <h2 className="font-bold" style={{fontSize:'clamp(24px,3.5vw,36px)',color:'#0f2557'}}>Land for Lease</h2>
            </div>
            <div className="flex-1 h-px bg-gray-200 ml-4"></div>
            <div className="text-xs font-bold text-white px-4 py-2 rounded-full flex-shrink-0" style={{background:'#0f2557'}}>6 Available</div>
          </div>

          {/* Category tabs */}
          <div className="flex flex-wrap gap-3 mb-8">
            {['All','Residential','Commercial','Industrial','Mixed-Use'].map(c => (
              <div key={c} className="text-xs font-bold px-4 py-2 rounded-full border" style={{background: c==='All'?'#0f2557':'white',color:c==='All'?'white':'#0f2557',borderColor:'#e8edf5'}}>{c}</div>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {leases.map((p) => (
              <div key={p.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 border border-gray-100">
                <div className="relative" style={{height:'200px',overflow:'hidden'}}>
                  <img src={p.img} alt={p.location} className="w-full h-full object-cover"/>
                  {ID(p.id)}
                  {WM}
                  {TAG('Lease','#0f2557')}
                </div>
                <div style={{padding:'18px 20px'}}>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <div className="font-bold text-sm" style={{color:'#0f2557'}}>{p.cat}</div>
                      <div className="text-gray-500 text-xs mt-0.5">📍 {p.location}</div>
                    </div>
                    <div className="text-xs font-bold px-2 py-1 rounded-lg flex-shrink-0" style={{background:'rgba(201,168,76,0.12)',color:'#c9a84c'}}>{p.size}</div>
                  </div>
                  <div className="text-xs text-gray-400 mb-1">{p.use}</div>
                  <p className="text-xs text-gray-500 leading-relaxed mb-3" style={{fontSize:'11px'}}>{p.desc}</p>
                  <div className="h-px bg-gray-100 mb-3"></div>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-bold text-sm" style={{color:'#c9a84c'}}>{p.price}</div>
                      <div className="text-xs text-gray-400" style={{fontSize:'10px'}}>{p.price2}</div>
                    </div>
                    <Link href="/contact" className="text-xs font-bold text-white px-4 py-2 rounded-lg hover:-translate-y-0.5 transition-all" style={{background:'#0f2557',textDecoration:'none'}}>Enquire</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LAND FOR SALE */}
      <section id="sale" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-4 mb-10">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest mb-1" style={{color:'#c9a84c'}}>RS Series</div>
              <h2 className="font-bold" style={{fontSize:'clamp(24px,3.5vw,36px)',color:'#0f2557'}}>Land for Sale</h2>
            </div>
            <div className="flex-1 h-px bg-gray-200 ml-4"></div>
            <div className="text-xs font-bold text-white px-4 py-2 rounded-full flex-shrink-0" style={{background:'#c9a84c',color:'#0f2557'}}>6 Available</div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {sales.map((p) => (
              <div key={p.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 border border-gray-100">
                <div className="relative" style={{height:'200px',overflow:'hidden'}}>
                  <img src={p.img} alt={p.location} className="w-full h-full object-cover"/>
                  {ID(p.id)}
                  {WM}
                  {TAG('For Sale','#16a34a')}
                </div>
                <div style={{padding:'18px 20px'}}>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <div className="font-bold text-sm" style={{color:'#0f2557'}}>{p.cat}</div>
                      <div className="text-gray-500 text-xs mt-0.5">📍 {p.location}</div>
                    </div>
                    <div className="text-xs font-bold px-2 py-1 rounded-lg flex-shrink-0" style={{background:'rgba(201,168,76,0.12)',color:'#c9a84c'}}>{p.size}</div>
                  </div>
                  <div className="text-xs text-gray-400 mb-1">{p.use}</div>
                  <p className="text-xs text-gray-500 leading-relaxed mb-3" style={{fontSize:'11px'}}>{p.desc}</p>
                  <div className="h-px bg-gray-100 mb-3"></div>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-bold text-sm" style={{color:'#c9a84c'}}>{p.price}</div>
                      <div className="text-xs text-gray-400" style={{fontSize:'10px'}}>{p.price2}</div>
                    </div>
                    <Link href="/contact" className="text-xs font-bold text-white px-4 py-2 rounded-lg hover:-translate-y-0.5 transition-all" style={{background:'#0f2557',textDecoration:'none'}}>Buy Now</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20" style={{background:'linear-gradient(135deg,#0f2557,#1a3470)'}}>
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-white font-bold mb-4" style={{fontSize:'clamp(24px,4vw,38px)'}}>Found the Right Land?</h2>
          <p className="text-blue-200 mb-8 leading-relaxed">Quote the Land ID when you contact us. Our team will arrange a site visit and provide all documentation within 24 hours.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/contact" className="font-bold py-4 px-10 rounded-xl hover:-translate-y-1 transition-all inline-block" style={{background:'#c9a84c',color:'#0f2557',textDecoration:'none'}}>Enquire About a Plot</Link>
            <a href="https://wa.me/2347011882082?text=Hi Rezon Core, I want to enquire about a land listing" target="_blank" className="font-bold py-4 px-10 rounded-xl hover:-translate-y-1 transition-all inline-block" style={{background:'#25D366',color:'white',textDecoration:'none'}}>WhatsApp Us</a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
