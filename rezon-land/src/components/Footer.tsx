export default function Footer() {
  return (
    <footer style={{background:'#0f2557'}} className="text-white">
      <div className="max-w-6xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img src="https://rezonhub.com/wp-content/uploads/2026/01/logo.png" alt="Rezon Core" style={{width:'40px',height:'40px',objectFit:'contain',borderRadius:'8px'}}/>
            <div>
              <div style={{fontFamily:'Montserrat,sans-serif',fontSize:'16px',fontWeight:900,letterSpacing:'2px',color:'#fff'}}>REZON <span style={{color:'#c9a84c'}}>CORE</span></div>
              <div style={{fontSize:'9px',color:'rgba(255,255,255,0.45)',letterSpacing:'1.5px',textTransform:'uppercase'}}>Rehoboth Amazon Ltd</div>
            </div>
          </div>
          <p className="text-blue-200 text-sm leading-relaxed">Rezon Core Land Lease & Sales — a proud division of Rezon Core Group, Lagos, Nigeria.</p>
        </div>
        <div>
          <h4 className="font-bold text-sm mb-4 uppercase tracking-widest" style={{color:'#c9a84c'}}>All Services</h4>
          <div className="flex flex-col gap-2 text-sm">
            {[['https://rezonhub.com/?post_type=property','RC Apartments'],['https://rezonhub.vercel.app','RC Autos'],['https://rezon-shortlets.vercel.app/','RC Shortlets'],['https://rezonhub-decor-lagos.lovable.app/','RC Interiors'],['#','RC Architecture'],['#','RC Construction'],['#','RC Land Lease']].map(([href,label]) => (
              <a key={label} href={href} className="text-blue-200 hover:text-white transition-colors" style={{textDecoration:'none'}}?>{label}</a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-bold text-sm mb-4 uppercase tracking-widest" style={{color:'#c9a84c'}}>Contact Us</h4>
          <div className="flex flex-col gap-2 text-blue-200 text-sm">
            <a href="tel:+2347049048222" className="hover:text-white" style={{textDecoration:'none'}}>+234(0)704 904 8222</a>
            <a href="tel:+2349162453040" className="hover:text-white" style={{textDecoration:'none'}}>+234(0)916 745 4040</a>
            <a href="https://wa.me/2347011882082" target="_blank" className="hover:text-white" style={{textDecoration:'none'}}>WhatsApp: +234(0)701 188 2082</a>
            <a href="mailto:enquiries@rezonltd.com" className="hover:text-white" style={{textDecoration:'none'}}>enquiries@rezonltd.com</a>
            <span>9 Fehintola Giwa Street, Lagos</span>
            <span>Mon–Sat: 8am–6pm</span>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-blue-300 text-xs">
        &copy; {new Date().getFullYear()} Rezon Core &mdash; Rehoboth Amazon Ltd. All rights reserved.
      </div>
    </footer>
  )
}
