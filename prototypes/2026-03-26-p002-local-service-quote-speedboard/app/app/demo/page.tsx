import React from "react";

export default function DemoPage() {
  return (
    <div className="bg-surface text-on-surface font-body">
      <link
        href="https://fonts.googleapis.com/css2?family=Manrope:wght@600;700;800&family=Inter:wght@400;500;600&display=swap"
        rel="stylesheet"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        rel="stylesheet"
      />

      {/* SideNavBar */}
      <aside className="h-screen w-64 fixed left-0 top-0 flex flex-col bg-slate-50 dark:bg-zinc-900 z-50">
        <div className="flex flex-col h-full py-8 px-4">
          <div className="mb-10 px-2">
            <span className="text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              The Architect
            </span>
            <p className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mt-1">
              Premium Workspace
            </p>
          </div>
          <nav className="flex-1 space-y-1">
            <a
              className="flex items-center gap-3 px-3 py-3 transition-all text-zinc-900 dark:text-white font-bold border-r-4 border-zinc-900 dark:border-zinc-100 bg-zinc-200/50"
              href="#"
            >
              <span className="material-symbols-outlined">speed</span>
              <span className="text-[0.75rem] font-medium tracking-wide uppercase">
                Service Speedboard
              </span>
            </a>
            <a
              className="flex items-center gap-3 px-3 py-3 text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 transition-all hover:bg-zinc-200/50"
              href="#"
            >
              <span className="material-symbols-outlined">assignment_return</span>
              <span className="text-[0.75rem] font-medium tracking-wide uppercase">
                Returns Console
              </span>
            </a>
            <a
              className="flex items-center gap-3 px-3 py-3 text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 transition-all hover:bg-zinc-200/50"
              href="#"
            >
              <span className="material-symbols-outlined">hub</span>
              <span className="text-[0.75rem] font-medium tracking-wide uppercase">
                Creator CRM
              </span>
            </a>
            <a
              className="flex items-center gap-3 px-3 py-3 text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 transition-all hover:bg-zinc-200/50"
              href="#"
            >
              <span className="material-symbols-outlined">insert_chart</span>
              <span className="text-[0.75rem] font-medium tracking-wide uppercase">
                Analytics
              </span>
            </a>
            <a
              className="flex items-center gap-3 px-3 py-3 text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 transition-all hover:bg-zinc-200/50"
              href="#"
            >
              <span className="material-symbols-outlined">group</span>
              <span className="text-[0.75rem] font-medium tracking-wide uppercase">Team</span>
            </a>
            <a
              className="flex items-center gap-3 px-3 py-3 text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 transition-all hover:bg-zinc-200/50"
              href="#"
            >
              <span className="material-symbols-outlined">settings</span>
              <span className="text-[0.75rem] font-medium tracking-wide uppercase">
                Settings
              </span>
            </a>
          </nav>
          <div className="mt-auto pt-6 border-t border-zinc-100 space-y-1">
            <a
              className="flex items-center gap-3 px-3 py-2 text-zinc-500 hover:text-zinc-800 text-[0.75rem] font-medium uppercase"
              href="#"
            >
              <span className="material-symbols-outlined text-sm">help</span> Help
            </a>
            <a
              className="flex items-center gap-3 px-3 py-2 text-zinc-500 hover:text-zinc-800 text-[0.75rem] font-medium uppercase"
              href="#"
            >
              <span className="material-symbols-outlined text-sm">contact_support</span> Support
            </a>
            <button className="mt-4 w-full py-3 bg-zinc-900 text-white text-[0.7rem] font-bold uppercase tracking-widest rounded-sm active:scale-95 transition-transform">
              New Initiative
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="ml-64 min-h-screen bg-field-gray">
        {/* TopAppBar */}
        <header className="fixed top-0 right-0 w-[calc(100%-16rem)] h-16 bg-white/80 backdrop-blur-xl flex items-center justify-between px-8 z-40 border-b border-zinc-100">
          <div className="flex items-center gap-8">
            <span className="text-xl font-black tracking-tighter text-zinc-900">
              Architect CRM
            </span>
            <div className="flex items-center bg-zinc-100 rounded-full px-4 py-1.5 w-64">
              <span className="material-symbols-outlined text-zinc-400 text-lg">search</span>
              <input
                className="bg-transparent border-none focus:ring-0 text-xs w-full ml-2"
                placeholder="Search leads..."
                type="text"
              />
            </div>
          </div>
          <nav className="flex items-center gap-8">
            <a
              className="text-zinc-900 border-b-2 border-zinc-900 pb-1 text-[0.75rem] font-bold uppercase tracking-tight"
              href="#"
            >
              Dashboard
            </a>
            <a
              className="text-zinc-500 hover:text-zinc-900 transition-all text-[0.75rem] font-medium uppercase tracking-tight"
              href="#"
            >
              Reports
            </a>
            <a
              className="text-zinc-500 hover:text-zinc-900 transition-all text-[0.75rem] font-medium uppercase tracking-tight"
              href="#"
            >
              Pipeline
            </a>
          </nav>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-zinc-600 cursor-pointer hover:text-zinc-900 transition-colors">
                notifications
              </span>
              <span className="material-symbols-outlined text-zinc-600 cursor-pointer hover:text-zinc-900 transition-colors">
                history
              </span>
              <span className="material-symbols-outlined text-zinc-600 cursor-pointer hover:text-zinc-900 transition-colors">
                account_circle
              </span>
            </div>
            <button className="bg-primary text-white px-5 py-2 text-[0.7rem] font-bold uppercase tracking-widest rounded-sm active:scale-95 transition-all">
              Create New
            </button>
          </div>
        </header>

        <div className="pt-24 pb-28 px-8">
          {/* 1. Lead-Response Hero */}
          <section className="mb-8 bg-field-blue p-8 rounded-lg text-white flex flex-col md:flex-row items-center justify-between shadow-xl relative overflow-hidden">
            <div className="relative z-10">
              <h1 className="text-3xl font-bold tracking-tight mb-2 font-headline">
                Local Service Speedboard
              </h1>
              <p className="text-blue-100/70 text-sm max-w-md">
                Responding within 10 minutes increases conversion by 390%. Beat the competition
                today.
              </p>
            </div>
            <div className="flex gap-12 mt-6 md:mt-0 relative z-10">
              <div className="text-center">
                <p className="text-[0.65rem] uppercase tracking-widest text-blue-200 mb-1">
                  Avg. Response
                </p>
                <p className="text-4xl font-headline font-extrabold text-electric-lime">
                  8<span className="text-lg ml-1">mins</span>
                </p>
              </div>
              <div className="text-center">
                <p className="text-[0.65rem] uppercase tracking-widest text-blue-200 mb-1">
                  Quotes Due
                </p>
                <p className="text-4xl font-headline font-extrabold text-white">12</p>
              </div>
              <button className="bg-electric-lime text-field-blue px-8 py-4 font-black uppercase tracking-tighter text-sm flex items-center gap-2 rounded-sm hover:brightness-110 active:scale-95 transition-all">
                <span className="material-symbols-outlined font-bold">bolt</span> Fastest-Win
                Action
              </button>
            </div>
          </section>

          {/* Dashboard Grid */}
          <div className="grid grid-cols-12 gap-8">
            {/* 2. Hot Lead Inbox (Column 1-4) */}
            <div className="col-span-4 flex flex-col gap-4">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-sm font-bold uppercase tracking-widest text-on-surface-variant flex items-center gap-2">
                  <span className="w-2 h-2 bg-secondary rounded-full"></span> Hot Lead Inbox
                </h2>
                <span className="text-[0.7rem] font-bold text-on-surface-variant">3 NEW</span>
              </div>

              {/* Lead Card 1 (Selected) */}
              <div className="bg-surface-container-lowest p-5 border-l-4 border-electric-lime shadow-sm cursor-pointer group">
                <div className="flex justify-between items-start mb-3">
                  <span className="text-[0.65rem] font-bold bg-field-blue text-white px-2 py-0.5 uppercase">
                    HVAC / EMERGENCY
                  </span>
                  <span className="text-[0.7rem] text-on-surface-variant font-medium">
                    2 mins ago
                  </span>
                </div>
                <h3 className="text-lg font-bold text-primary leading-tight mb-1 font-headline">
                  Central AC Unit Repair
                </h3>
                <p className="text-xs text-on-surface-variant mb-4">
                  West Heights • 1.2 miles away
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-outline-variant/20">
                  <div>
                    <p className="text-[0.65rem] uppercase text-on-surface-variant font-bold">
                      Est. Ticket
                    </p>
                    <p className="text-lg font-headline font-bold">$450 - $600</p>
                  </div>
                  <span className="material-symbols-outlined text-field-blue group-hover:translate-x-1 transition-transform">
                    arrow_forward
                  </span>
                </div>
              </div>

              {/* Lead Card 2 */}
              <div className="bg-surface-container-lowest/60 p-5 shadow-sm hover:bg-surface-container-lowest cursor-pointer transition-colors">
                <div className="flex justify-between items-start mb-3">
                  <span className="text-[0.65rem] font-bold bg-zinc-200 text-zinc-700 px-2 py-0.5 uppercase">
                    Plumbing
                  </span>
                  <span className="text-[0.7rem] text-on-surface-variant font-medium">
                    14 mins ago
                  </span>
                </div>
                <h3 className="text-lg font-bold text-primary leading-tight mb-1 font-headline">
                  Leaky Pipe Repair
                </h3>
                <p className="text-xs text-on-surface-variant mb-4">
                  Oak Creek • 4.5 miles away
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-outline-variant/20">
                  <div>
                    <p className="text-[0.65rem] uppercase text-on-surface-variant font-bold">
                      Est. Ticket
                    </p>
                    <p className="text-lg font-headline font-bold">$200 - $350</p>
                  </div>
                  <span className="material-symbols-outlined text-zinc-400">arrow_forward</span>
                </div>
              </div>

              {/* Lead Card 3 */}
              <div className="bg-surface-container-lowest/60 p-5 shadow-sm hover:bg-surface-container-lowest cursor-pointer transition-colors">
                <div className="flex justify-between items-start mb-3">
                  <span className="text-[0.65rem] font-bold bg-zinc-200 text-zinc-700 px-2 py-0.5 uppercase">
                    Landscaping
                  </span>
                  <span className="text-[0.7rem] text-on-surface-variant font-medium">
                    42 mins ago
                  </span>
                </div>
                <h3 className="text-lg font-bold text-primary leading-tight mb-1 font-headline">
                  Seasonal Sod Installation
                </h3>
                <p className="text-xs text-on-surface-variant mb-4">
                  Maple Grove • 3.1 miles away
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-outline-variant/20">
                  <div>
                    <p className="text-[0.65rem] uppercase text-on-surface-variant font-bold">
                      Est. Ticket
                    </p>
                    <p className="text-lg font-headline font-bold">$1,200 - $1,800</p>
                  </div>
                  <span className="material-symbols-outlined text-zinc-400">arrow_forward</span>
                </div>
              </div>
            </div>

            {/* Main Workspace (Column 5-12) */}
            <div className="col-span-8 flex flex-col gap-8">
              {/* 3. Quote Builder Card */}
              <div className="bg-surface-container-lowest p-8 shadow-sm">
                <div className="flex justify-between items-center mb-8 pb-4 border-b border-outline-variant/30">
                  <div>
                    <h2 className="text-2xl font-bold tracking-tight text-field-blue font-headline">
                      Quote Builder: AC Unit Repair
                    </h2>
                    <p className="text-xs text-on-surface-variant mt-1">
                      Lead ID: #44921-WH • Customer: M. Richardson
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[0.65rem] font-bold uppercase text-on-surface-variant">
                      Live Draft Total
                    </p>
                    <p className="text-3xl font-headline font-black text-field-blue">$525.00</p>
                  </div>
                </div>

                {/* Line Items */}
                <div className="space-y-4 mb-8">
                  <div className="grid grid-cols-12 gap-4 items-center bg-surface-container-low p-4 rounded-sm">
                    <div className="col-span-6">
                      <p className="text-[0.65rem] font-bold uppercase text-on-surface-variant mb-1">
                        Service Description
                      </p>
                      <input
                        className="w-full bg-transparent border-none text-sm font-bold p-0 focus:ring-0"
                        type="text"
                        defaultValue="Emergency Diagnosis & Freon Recharge"
                      />
                    </div>
                    <div className="col-span-3">
                      <p className="text-[0.65rem] font-bold uppercase text-on-surface-variant mb-1">
                        Labor Range
                      </p>
                      <p className="text-sm font-medium">$150 - $225</p>
                    </div>
                    <div className="col-span-3 text-right">
                      <p className="text-[0.65rem] font-bold uppercase text-on-surface-variant mb-1">
                        Fixed Price
                      </p>
                      <input
                        className="w-full bg-white border border-outline-variant text-right text-sm font-bold py-1 px-2 focus:ring-1 focus:ring-field-blue rounded-sm"
                        type="text"
                        defaultValue="$375.00"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-12 gap-4 items-center bg-surface-container-low p-4 rounded-sm">
                    <div className="col-span-6">
                      <p className="text-[0.65rem] font-bold uppercase text-on-surface-variant mb-1">
                        Parts &amp; Materials
                      </p>
                      <input
                        className="w-full bg-transparent border-none text-sm font-bold p-0 focus:ring-0"
                        type="text"
                        defaultValue="R-410A Refrigerant (2 lbs)"
                      />
                    </div>
                    <div className="col-span-3">
                      <p className="text-[0.65rem] font-bold uppercase text-on-surface-variant mb-1">
                        Inventory
                      </p>
                      <p className="text-sm font-medium text-secondary">Low Stock</p>
                    </div>
                    <div className="col-span-3 text-right">
                      <p className="text-[0.65rem] font-bold uppercase text-on-surface-variant mb-1">
                        Subtotal
                      </p>
                      <input
                        className="w-full bg-white border border-outline-variant text-right text-sm font-bold py-1 px-2 focus:ring-1 focus:ring-field-blue rounded-sm"
                        type="text"
                        defaultValue="$150.00"
                      />
                    </div>
                  </div>
                </div>

                {/* Upsell Section */}
                <div className="bg-electric-lime/10 border border-electric-lime/30 p-6 rounded-sm">
                  <h4 className="text-[0.7rem] font-bold uppercase tracking-widest text-field-blue mb-4 flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm">trending_up</span>{" "}
                    Recommended Upsells
                  </h4>
                  <div className="flex gap-4">
                    <label className="flex-1 flex items-center justify-between bg-white p-3 shadow-sm border border-transparent hover:border-electric-lime cursor-pointer transition-all">
                      <div className="flex items-center gap-3">
                        <input
                          className="rounded-sm text-field-blue focus:ring-field-blue"
                          type="checkbox"
                        />
                        <div>
                          <p className="text-xs font-bold">Annual Maintenance Plan</p>
                          <p className="text-[0.65rem] text-on-surface-variant">
                            Priority service + 10% off parts
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-field-blue">+$19/mo</span>
                    </label>
                    <label className="flex-1 flex items-center justify-between bg-white p-3 shadow-sm border border-transparent hover:border-electric-lime cursor-pointer transition-all">
                      <div className="flex items-center gap-3">
                        <input
                          className="rounded-sm text-field-blue focus:ring-field-blue"
                          type="checkbox"
                        />
                        <div>
                          <p className="text-xs font-bold">Filter Upgrade Kit</p>
                          <p className="text-[0.65rem] text-on-surface-variant">
                            HEPA rated, 6-month life
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-field-blue">+$45</span>
                    </label>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-8">
                {/* 4. Scope Confidence Checklist */}
                <div className="bg-surface-container-lowest p-6 shadow-sm">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-6 flex items-center justify-between">
                    Scope Confidence <span className="text-emerald-600">85% READY</span>
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center">
                        <span className="material-symbols-outlined text-emerald-600 text-sm font-bold">
                          check
                        </span>
                      </div>
                      <span className="text-xs font-medium text-on-surface">
                        Job Photos Reviewed
                      </span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center">
                        <span className="material-symbols-outlined text-emerald-600 text-sm font-bold">
                          check
                        </span>
                      </div>
                      <span className="text-xs font-medium text-on-surface">
                        Property Access Confirmed
                      </span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-6 h-6 rounded-full bg-zinc-100 flex items-center justify-center border border-zinc-200"></div>
                      <span className="text-xs font-medium text-on-surface">
                        Parts in Stock (Pending)
                      </span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center">
                        <span className="material-symbols-outlined text-emerald-600 text-sm font-bold">
                          check
                        </span>
                      </div>
                      <span className="text-xs font-medium text-on-surface">
                        Permits Not Needed
                      </span>
                    </div>
                  </div>
                </div>

                {/* 5. Competitor-Risk Panel */}
                <div className="bg-surface-container-lowest p-6 shadow-sm">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-6 flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm">warning</span> Competition
                    Context
                  </h3>
                  <div className="space-y-6">
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <p className="text-[0.65rem] font-bold text-on-surface-variant uppercase">
                          Delay Risk
                        </p>
                        <p className="text-[0.65rem] font-bold text-secondary uppercase">High</p>
                      </div>
                      <div className="w-full bg-zinc-100 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-secondary h-full" style={{ width: "85%" }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <p className="text-[0.65rem] font-bold text-on-surface-variant uppercase">
                          Pricing Sensitivity
                        </p>
                        <p className="text-[0.65rem] font-bold text-field-blue uppercase">
                          Medium
                        </p>
                      </div>
                      <div className="w-full bg-zinc-100 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-field-blue h-full" style={{ width: "45%" }}></div>
                      </div>
                    </div>
                    <div className="bg-zinc-50 p-3 border-l-2 border-zinc-200">
                      <p className="text-[0.65rem] italic text-on-surface-variant">
                        &ldquo;Customer mentioned they are getting two other quotes. Speed is
                        critical for this win.&rdquo;
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 6. Send-Readiness Footer */}
        <footer className="fixed bottom-0 right-0 w-[calc(100%-16rem)] bg-white border-t border-zinc-100 py-6 px-12 z-40 flex items-center justify-between">
          <div className="flex gap-12">
            <div>
              <p className="text-[0.65rem] font-bold uppercase text-on-surface-variant mb-1">
                Win Probability
              </p>
              <div className="flex items-end gap-2">
                <span className="text-3xl font-headline font-black text-emerald-600">78%</span>
                <span className="text-[0.65rem] text-emerald-600 font-bold bg-emerald-50 px-1 mb-1">
                  +12% for speed
                </span>
              </div>
            </div>
            <div className="h-10 w-px bg-zinc-200"></div>
            <div>
              <p className="text-[0.65rem] font-bold uppercase text-on-surface-variant mb-1">
                Total Expected Rev
              </p>
              <p className="text-3xl font-headline font-black text-field-blue">$525.00</p>
            </div>
          </div>
          <div className="flex gap-4">
            <button className="px-8 py-3 text-sm font-bold text-on-surface-variant border border-outline-variant hover:bg-zinc-50 transition-colors">
              Save Draft
            </button>
            <button className="bg-gradient-to-r from-field-blue to-zinc-800 text-white px-10 py-3 text-sm font-black uppercase tracking-widest flex items-center gap-3 hover:shadow-lg active:scale-95 transition-all">
              Send Quote Now <span className="material-symbols-outlined">send</span>
            </button>
          </div>
        </footer>
      </main>
    </div>
  );
}
