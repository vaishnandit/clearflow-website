import Link from "next/link";
import PipelineScroll from "@/components/PipelineScroll";
import { SnakeCurve } from "@/components/SnakeCurve";
import Image from "next/image";
import logoImg from "../../public/images/clearflow_logo_final.png";

export default function Home() {
  return (
    <main className="w-full min-h-screen bg-[var(--color-cream)] text-[var(--color-slate)] selection:bg-[var(--color-excel)] selection:text-white">
      
      {/* Noise Texture Overlay */}
      <div className="noise-overlay"></div>

      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-[var(--color-cream)]/90 backdrop-blur-md border-b border-[#D3CFC3]">
        <div className="max-w-[1600px] mx-auto px-[5%] h-[90px] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image src={logoImg} alt="ClearFlow Logo" className="w-8 h-8" />
            <div className="logo text-[#161616] text-2xl font-bold">
              ClearFlow
            </div>
          </div>
          <div className="hidden md:flex gap-12 items-center">
            <a href="#ledger" className="text-sm font-semibold uppercase tracking-[0.05em] hover:text-[var(--color-excel)] transition-colors">Industries</a>
            <a href="#services" className="text-sm font-semibold uppercase tracking-[0.05em] hover:text-[var(--color-excel)] transition-colors">Capabilities</a>
            <a href="#contact" className="btn-primary">Book a Call</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="pt-40 pb-20 px-[5%] max-w-[1600px] mx-auto text-center flex flex-col items-center justify-center relative z-10">
        <span className="inline-block border border-[var(--color-excel)] text-[var(--color-excel)] bg-[rgba(16,124,65,0.05)] px-3 py-1 text-xs font-semibold uppercase tracking-widest mb-8">
          EXCEL / GOOGLE SHEETS
        </span>
        <h1 className="text-[3rem] md:text-[5.5rem] leading-[0.95] mb-8 font-serif text-[#161616]">
          We eliminate repetitive <br/>spreadsheet <i className="text-[var(--color-excel)] italic">work.</i>
        </h1>
        <p className="text-xl md:text-2xl text-[#6b6b6b] leading-relaxed max-w-2xl font-serif text-center mb-10">
          <strong className="text-[#161616] font-bold block mb-4">We reduce your manual data entry by up to 95%.</strong>
          We build engineered workflows for Canadian SMEs that instantly reconcile messy spreadsheets.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 items-center justify-center relative z-10">
          <a href="#contact" className="btn-primary px-10 py-4 text-base">Get a Free Audit</a>
          <a href="https://wa.me/message/7EEG56VUTPLHO1" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-[#6b6b6b] font-semibold hover:text-[var(--color-excel)] transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.489-1.761-1.663-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51h-.57c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
            WhatsApp Us
          </a>
        </div>
        
      </header>

      {/* The Unified Connected Pipeline (With CSS Spreadsheets) */}
      <PipelineScroll />

      {/* Case Studies Section */}
      <section id="case-studies" className="py-16 lg:py-24 border-b border-[#D3CFC3] relative z-10 bg-[var(--color-cream)] overflow-hidden">
        <SnakeCurve direction="left" swings={2} />
        <div className="max-w-[1600px] mx-auto px-[5%] relative z-10">
          <h2 className="text-[4rem] font-serif mb-16 text-[#161616]">Sample Workflows</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Rideau Digital */}
            <div className="bg-white border border-[#D3CFC3] shadow-[10px_10px_0px_rgba(0,0,0,0.03)] p-12 lg:p-16">
              <span className="font-mono text-xs uppercase tracking-[0.1em] text-[var(--color-excel)] font-semibold">Marketing Agency</span>
              <h3 className="text-[2rem] font-serif mt-2 mb-4 leading-tight text-[#161616]">How Rideau Digital reclaimed 3 reporting days per month</h3>
              <p className="text-[#6b6b6b] text-lg mb-8">Automated their 47-client cross-platform reporting stack into a single 4-minute click.</p>
              
              <div className="flex gap-8 border-t border-[#D3CFC3] pt-6 mb-10">
                <div>
                  <span className="block text-xs uppercase tracking-[0.1em] text-[#6b6b6b] font-semibold mb-1">Time Saved</span>
                  <span className="block text-[2rem] font-mono font-semibold text-[#161616]">33 hrs/mo</span>
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-[0.1em] text-[#6b6b6b] font-semibold mb-1">Client Errors</span>
                  <span className="block text-[2rem] font-mono font-semibold text-[#161616]">Zero</span>
                </div>
              </div>
              <Link href="/case-studies/rideau-digital" className="btn-solid block">Read Case Study</Link>
            </div>

            {/* Westgate Group */}
            <div className="bg-white border border-[#D3CFC3] shadow-[10px_10px_0px_rgba(0,0,0,0.03)] p-12 lg:p-16">
              <span className="font-mono text-xs uppercase tracking-[0.1em] text-[var(--color-excel)] font-semibold">Property Management</span>
              <h3 className="text-[2rem] font-serif mt-2 mb-4 leading-tight text-[#161616]">How Westgate Group ended 4-day month-end closes</h3>
              <p className="text-[#6b6b6b] text-lg mb-8">Replaced manual rent-roll reconciliations and generated 34 owner statements automatically.</p>
              
              <div className="flex gap-8 border-t border-[#D3CFC3] pt-6 mb-10">
                <div>
                  <span className="block text-xs uppercase tracking-[0.1em] text-[#6b6b6b] font-semibold mb-1">Close Time</span>
                  <span className="block text-[2rem] font-mono font-semibold text-[#161616]">4 hrs</span>
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-[0.1em] text-[#6b6b6b] font-semibold mb-1">Arrears Found</span>
                  <span className="block text-[2rem] font-mono font-semibold text-[#161616]">$11,200</span>
                </div>
              </div>
              <Link href="/case-studies/westgate-property" className="btn-solid block">Read Case Study</Link>
            </div>
          </div>
        </div>
      </section>

      {/* The Industry Ledger */}
      <section id="ledger" className="py-16 lg:py-24 bg-[#E8E5DA] text-[#161616] border-b border-[#D3CFC3] relative z-10 overflow-hidden">
        <SnakeCurve direction="right" swings={2} />
        <div className="max-w-[1600px] mx-auto px-[5%] relative z-10">
          <h2 className="text-[4rem] font-serif mb-16 text-[#161616]">The Industry Ledger</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 border-t border-l border-[#D3CFC3]">
            {/* Column 1 */}
            <article className="p-10 border-r border-b border-[#D3CFC3] flex flex-col bg-[#E8E5DA] relative z-10">
              <div className="font-serif text-[2rem] mb-6">01. Logistics & Fleet</div>
              <p className="text-[#6b6b6b] mb-12 flex-grow text-base">Stop manually cross-referencing driver logs with fuel receipts and dispatch software.</p>
              <div className="flex flex-col gap-2 border-t border-[#D3CFC3] pt-6 mt-auto">
                <span className="text-xs uppercase tracking-[0.05em] text-[#888]">Before</span>
                <span className="text-xl font-semibold mb-4 text-[#161616]">7 Manual CSV Exports</span>
                <span className="text-xs uppercase tracking-[0.05em] text-[#888]">ClearFlow Standard</span>
                <span className="text-xl font-semibold text-[var(--color-excel)]">1-Click (95% less effort)</span>
              </div>
            </article>
            {/* Column 2 */}
            <article className="p-10 border-r border-b border-[#D3CFC3] flex flex-col bg-[#E8E5DA] relative z-10">
              <div className="font-serif text-[2rem] mb-6">02. Medical Clinics</div>
              <p className="text-[#6b6b6b] mb-12 flex-grow text-base">End the nightmare of copy-pasting patient intake forms into billing software at month-end.</p>
              <div className="flex flex-col gap-2 border-t border-[#D3CFC3] pt-6 mt-auto">
                <span className="text-xs uppercase tracking-[0.05em] text-[#888]">Before</span>
                <span className="text-xl font-semibold mb-4 text-[#161616]">4 Hours / Monday</span>
                <span className="text-xs uppercase tracking-[0.05em] text-[#888]">ClearFlow Standard</span>
                <span className="text-xl font-semibold text-[var(--color-excel)]">12 Seconds (17 hrs saved/mo)</span>
              </div>
            </article>
            {/* Column 3 */}
            <article className="p-10 border-r border-b border-[#D3CFC3] flex flex-col bg-[#E8E5DA] relative z-10">
              <div className="font-serif text-[2rem] mb-6">03. Trades & Constr.</div>
              <p className="text-[#6b6b6b] mb-12 flex-grow text-base">Automatically calculate job profitability by syncing raw material costs with hourly labor sheets.</p>
              <div className="flex flex-col gap-2 border-t border-[#D3CFC3] pt-6 mt-auto">
                <span className="text-xs uppercase tracking-[0.05em] text-[#888]">Before</span>
                <span className="text-xl font-semibold mb-4 text-[#161616]">Blind Quoting</span>
                <span className="text-xs uppercase tracking-[0.05em] text-[#888]">ClearFlow Standard</span>
                <span className="text-xl font-semibold text-[var(--color-excel)]">Real-time Margins</span>
              </div>
            </article>
            {/* Column 4 */}
            <article className="p-10 border-r border-b border-[#D3CFC3] flex flex-col bg-[#E8E5DA] relative z-10">
              <div className="font-serif text-[2rem] mb-6">04. Accounting</div>
              <p className="text-[#6b6b6b] mb-12 flex-grow text-base">Stop wasting billable hours manually reconciling disjointed bank exports and ledger entries.</p>
              <div className="flex flex-col gap-2 border-t border-[#D3CFC3] pt-6 mt-auto">
                <span className="text-xs uppercase tracking-[0.05em] text-[#888]">Before</span>
                <span className="text-xl font-semibold mb-4 text-[#161616]">15 Hours / Month</span>
                <span className="text-xs uppercase tracking-[0.05em] text-[#888]">ClearFlow Standard</span>
                <span className="text-xl font-semibold text-[var(--color-excel)]">2 Minutes (100% accurate)</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section id="services" className="py-16 lg:py-24 border-b border-[#D3CFC3] relative z-10 bg-[var(--color-cream)] overflow-hidden">
        <SnakeCurve direction="left" swings={2} />
        <div className="max-w-[1400px] mx-auto px-[5%] relative z-10">
          <h2 className="text-[3rem] font-serif mb-12 text-[#161616]">How we eliminate the work</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[2px] bg-[#D3CFC3] border-2 border-[#D3CFC3]">
            <div className="bg-[var(--color-cream)] p-8 hover:bg-[#F0EDE3] transition-colors">
              <h3 className="text-xl font-serif mb-3 text-[#161616] font-bold">Custom Templates</h3>
              <p className="text-[#6b6b6b] text-base leading-relaxed">Foolproof, locked-down Excel & Google Sheets templates that prevent your staff from breaking formulas.</p>
            </div>
            <div className="bg-[var(--color-cream)] p-8 hover:bg-[#F0EDE3] transition-colors">
              <h3 className="text-xl font-serif mb-3 text-[#161616] font-bold">Data Reconciliation</h3>
              <p className="text-[#6b6b6b] text-base leading-relaxed">Automated scripts (VBA/Python) that instantly format and merge messy exports from legacy software.</p>
            </div>
            <div className="bg-[var(--color-cream)] p-8 hover:bg-[#F0EDE3] transition-colors">
              <h3 className="text-xl font-serif mb-3 text-[#161616] font-bold">Executive Dashboards</h3>
              <p className="text-[#6b6b6b] text-base leading-relaxed">Real-time KPI tracking. Stop managing by gut feeling and see your exact margins instantly.</p>
            </div>
            <div className="bg-[var(--color-cream)] p-8 hover:bg-[#F0EDE3] transition-colors">
              <h3 className="text-xl font-serif mb-3 text-[#161616] font-bold">Automated Reporting</h3>
              <p className="text-[#6b6b6b] text-base leading-relaxed">We turn your messy raw data into beautifully formatted, daily PDF reports for your management team with zero manual effort.</p>
            </div>
            <div className="bg-[var(--color-cream)] p-8 hover:bg-[#F0EDE3] transition-colors">
              <h3 className="text-xl font-serif mb-3 text-[#161616] font-bold">No New Software</h3>
              <p className="text-[#6b6b6b] text-base leading-relaxed">Stop paying for expensive, bloated SaaS subscriptions. We build powerful automations directly inside the Excel and Google Sheets ecosystem you already use.</p>
            </div>
            <div className="bg-[var(--color-cream)] p-8 hover:bg-[#F0EDE3] transition-colors">
              <h3 className="text-xl font-serif mb-3 text-[#161616] font-bold">Custom Staff Training</h3>
              <p className="text-[#6b6b6b] text-base leading-relaxed">We don't just hand over a script and disappear. We offer customized, hands-on Excel training to ensure your team is empowered and confident with the new workflows.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust / Guarantees Section */}
      <section id="trust" className="py-16 lg:py-24 bg-[#E8E5DA] text-[#161616] border-b border-[#D3CFC3] relative z-10 overflow-hidden">
        <SnakeCurve direction="right" swings={2} />
        <div className="max-w-[1600px] mx-auto px-[5%] relative z-10">
          <h2 className="text-[4rem] font-serif mb-16 text-[#161616]">The ClearFlow Guarantee</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            <div className="bg-white p-10 border border-[#D3CFC3] shadow-[10px_10px_0px_rgba(0,0,0,0.03)] text-[#161616]">
              <h3 className="text-2xl font-serif mb-4 text-[var(--color-excel)]">100% Data Sovereignty</h3>
              <p className="text-[#6b6b6b] text-base">Data privacy is critical. We build templates and scripts that run entirely on your local machines or private cloud. Your data never leaves your organization, ensuring total compliance.</p>
            </div>
            <div className="bg-white p-10 border border-[#D3CFC3] shadow-[10px_10px_0px_rgba(0,0,0,0.03)] text-[#161616]">
              <h3 className="text-2xl font-serif mb-4 text-[var(--color-excel)]">Zero Staff Training</h3>
              <p className="text-[#6b6b6b] text-base">We don't force you to learn new, complicated SaaS platforms. Our automations work silently in the background of the tools your team already uses (Excel, Google Sheets, PDF).</p>
            </div>
            <div className="bg-white p-10 border border-[#D3CFC3] shadow-[10px_10px_0px_rgba(0,0,0,0.03)] text-[#161616]">
              <h3 className="text-2xl font-serif mb-4 text-[var(--color-excel)]">Break-Fix Coverage</h3>
              <p className="text-[#6b6b6b] text-base">Terrified of an automation breaking and halting operations? We offer ongoing maintenance retainers. If an API changes or a script fails, we fix it within 4 hours. No stress.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 lg:py-24 relative z-10 bg-[var(--color-cream)] overflow-hidden">
        <SnakeCurve direction="left" swings={2} />
        <div className="max-w-[1600px] mx-auto px-[5%] grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 relative z-10">
          <div className="bg-white p-12 lg:p-16 border border-[#D3CFC3] shadow-[10px_10px_0px_rgba(0,0,0,0.03)] relative z-10 flex flex-col justify-center">
            <h2 className="text-[3rem] lg:text-[4rem] font-serif mb-8 text-[#161616] leading-[1]">Free Spreadsheet Audit</h2>
            <p className="text-lg lg:text-xl text-[#6b6b6b] mb-6 leading-relaxed">We deliver fixed-price, engineered solutions. A custom workflow typically costs the equivalent of a data-entry clerk's salary for one month—but it works forever. Projects start at $800.</p>
            <p className="text-lg lg:text-xl text-[#6b6b6b] mb-8 leading-relaxed">Describe your broken process below, or let's hop on a screen share. We will return a technical assessment and exact time-saving estimates within 24 hours.</p>
            <p className="text-base lg:text-lg font-semibold text-[#161616] mt-auto">Prefer email? Reach us at <a href="mailto:clearflowagency@gmail.com" className="text-[var(--color-excel)] hover:underline">clearflowagency@gmail.com</a></p>
          </div>
          
          <form className="flex flex-col gap-8 bg-white p-12 lg:p-16 border border-[#D3CFC3] shadow-[10px_10px_0px_rgba(0,0,0,0.03)] relative z-10" action="https://api.web3forms.com/submit" method="POST">
            <input type="hidden" name="access_key" value="06ab4a46-b163-44fc-8fb2-90452d51fa8a" />
            <input type="hidden" name="subject" value="New ClearFlow Website Inquiry" />
            <input type="hidden" name="from_name" value="ClearFlow Website" />
            <input type="hidden" name="redirect" value="https://clearflow-automation.github.io/clearflow/" />
            
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-xs uppercase tracking-[0.1em] text-[#6b6b6b] font-semibold">Proprietor Name</label>
              <input type="text" id="name" name="name" required className="bg-transparent border-b-2 border-[#D3CFC3] py-2 text-[#161616] font-mono text-xl focus:outline-none focus:border-[var(--color-excel)] transition-colors" />
            </div>
            
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-xs uppercase tracking-[0.1em] text-[#6b6b6b] font-semibold">Direct Email</label>
              <input type="email" id="email" name="email" required className="bg-transparent border-b-2 border-[#D3CFC3] py-2 text-[#161616] font-mono text-xl focus:outline-none focus:border-[var(--color-excel)] transition-colors" />
            </div>
            
            <div className="flex flex-col gap-2">
              <label htmlFor="details" className="text-xs uppercase tracking-[0.1em] text-[#6b6b6b] font-semibold">The Operational Bottleneck</label>
              <textarea id="details" name="message" rows={4} required placeholder="e.g. I spend 3 hours every Monday fixing dates in Excel..." className="bg-transparent border-b-2 border-[#D3CFC3] py-2 text-[#161616] font-mono text-xl focus:outline-none focus:border-[var(--color-excel)] transition-colors"></textarea>
            </div>
            
            <button type="submit" className="btn-solid block w-full">Submit Inquiry</button>
            <a href="https://wa.me/message/7EEG56VUTPLHO1" target="_blank" rel="noreferrer" className="btn-primary flex w-full mt-4 items-center justify-center gap-2">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.489-1.761-1.663-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51h-.57c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
              Or text us on WhatsApp
            </a>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-[#D3CFC3] relative z-10 bg-[#161616] text-[#F4F1E9] overflow-hidden">
        <div className="max-w-[1600px] mx-auto px-[5%] flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <Image src={logoImg} alt="ClearFlow Logo" className="w-10 h-10" />
            <div className="font-serif text-3xl font-bold">ClearFlow</div>
          </div>
          <div className="text-sm text-[#6b6b6b] uppercase tracking-[0.05em]">Engineered in Canada. &copy; 2026</div>
        </div>
      </footer>

    </main>
  );
}
