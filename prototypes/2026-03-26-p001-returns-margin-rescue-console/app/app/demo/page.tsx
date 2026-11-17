import React from "react";

export default function DemoPage() {
  return (
    <div className="flex min-h-screen bg-[#f7f9fb] text-[#2a3439] font-inter">
      <link
        href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700;800&family=Inter:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        rel="stylesheet"
      />

      {/* SideNavBar Anchor */}
      <aside className="flex flex-col h-screen p-4 gap-2 sticky left-0 top-0 bg-slate-100 dark:bg-slate-950 w-64 shrink-0 overflow-y-auto">
        <div className="flex items-center gap-3 mb-6 px-2">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/20">
            <span
              className="material-symbols-outlined"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              analytics
            </span>
          </div>
          <div>
            <h2 className="text-lg font-black text-slate-900 dark:text-white tracking-tight leading-tight">
              Workbench
            </h2>
            <p className="text-[10px] font-semibold font-inter uppercase tracking-wider text-slate-500">
              Executive View
            </p>
          </div>
        </div>
        <nav className="flex-1 space-y-1">
          <a
            className="flex items-center gap-3 px-3 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-slate-800/50 rounded-lg hover:translate-x-1 transition-transform duration-200"
            href="#"
          >
            <span className="material-symbols-outlined text-[20px]">assignment_late</span>
            <span className="text-xs font-semibold font-inter uppercase tracking-wider">
              Priority Queue
            </span>
          </a>
          <a
            className="flex items-center gap-3 px-3 py-2 bg-white dark:bg-slate-900 text-blue-700 dark:text-blue-400 rounded-lg shadow-sm font-bold hover:translate-x-1 transition-transform duration-200"
            href="#"
          >
            <span
              className="material-symbols-outlined text-[20px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              gavel
            </span>
            <span className="text-xs font-semibold font-inter uppercase tracking-wider">
              Fraud Triage
            </span>
          </a>
          <a
            className="flex items-center gap-3 px-3 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-slate-800/50 rounded-lg hover:translate-x-1 transition-transform duration-200"
            href="#"
          >
            <span className="material-symbols-outlined text-[20px]">verified_user</span>
            <span className="text-xs font-semibold font-inter uppercase tracking-wider">
              Refund Review
            </span>
          </a>
          <a
            className="flex items-center gap-3 px-3 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-slate-800/50 rounded-lg hover:translate-x-1 transition-transform duration-200"
            href="#"
          >
            <span className="material-symbols-outlined text-[20px]">group</span>
            <span className="text-xs font-semibold font-inter uppercase tracking-wider">
              Team Ops
            </span>
          </a>
        </nav>
        <div className="mt-auto pt-4 space-y-1">
          <button className="w-full bg-gradient-to-br from-primary to-primary-dim text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 mb-4 hover:shadow-xl transition-all active:scale-[0.98]">
            <span className="material-symbols-outlined text-[18px]">add_circle</span>
            <span className="text-sm">New Case</span>
          </button>
          <a
            className="flex items-center gap-3 px-3 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-slate-800/50 rounded-lg"
            href="#"
          >
            <span className="material-symbols-outlined text-[20px]">settings</span>
            <span className="text-xs font-semibold font-inter uppercase tracking-wider">
              Settings
            </span>
          </a>
          <a
            className="flex items-center gap-3 px-3 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-slate-800/50 rounded-lg"
            href="#"
          >
            <span className="material-symbols-outlined text-[20px]">contact_support</span>
            <span className="text-xs font-semibold font-inter uppercase tracking-wider">
              Support
            </span>
          </a>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        {/* TopNavBar Anchor */}
        <header className="flex justify-between items-center w-full px-6 py-3 sticky top-0 z-50 bg-slate-50 dark:bg-slate-900">
          <div className="flex items-center gap-8">
            <h1 className="text-xl font-extrabold text-blue-900 dark:text-white tracking-tight">
              OpsCommand
            </h1>
            <div className="relative w-72">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">
                search
              </span>
              <input
                className="w-full pl-10 pr-4 py-1.5 bg-slate-200/50 dark:bg-slate-800/50 border-none rounded-full text-sm font-medium focus:ring-2 focus:ring-primary/20 transition-all"
                placeholder="Search orders, customers..."
                type="text"
              />
            </div>
          </div>
          <div className="flex items-center gap-6">
            <nav className="hidden md:flex items-center gap-6">
              <a
                className="text-slate-500 hover:text-slate-900 text-sm font-medium transition-colors"
                href="#"
              >
                Dashboard
              </a>
              <a
                className="text-blue-700 font-bold border-b-2 border-blue-700 pb-1 text-sm transition-colors"
                href="#"
              >
                Worklists
              </a>
              <a
                className="text-slate-500 hover:text-slate-900 text-sm font-medium transition-colors"
                href="#"
              >
                Analytics
              </a>
              <a
                className="text-slate-500 hover:text-slate-900 text-sm font-medium transition-colors"
                href="#"
              >
                Archive
              </a>
            </nav>
            <div className="h-6 w-px bg-slate-200 dark:bg-slate-800"></div>
            <div className="flex items-center gap-3">
              <button className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors relative">
                <span className="material-symbols-outlined">notifications</span>
                <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full border-2 border-slate-50"></span>
              </button>
              <button className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
                <span className="material-symbols-outlined">settings</span>
              </button>
              <div className="w-8 h-8 rounded-full bg-slate-300 overflow-hidden ring-2 ring-white ml-2" />
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 p-8 space-y-8 overflow-y-auto">
          {/* Hero Section: Fraud-Risk Summary */}
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-surface-container-lowest p-5 rounded-xl shadow-sm relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-error"></div>
              <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">
                High Risk Flags
              </p>
              <h3 className="text-3xl font-extrabold text-on-surface font-manrope">14</h3>
              <div className="mt-3 flex items-center gap-1.5 text-error text-xs font-bold">
                <span className="material-symbols-outlined text-[14px]">trending_up</span>
                <span>+12% vs yesterday</span>
              </div>
            </div>
            <div className="bg-surface-container-lowest p-5 rounded-xl shadow-sm relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-primary"></div>
              <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">
                Refund Exposure
              </p>
              <h3 className="text-3xl font-extrabold text-on-surface font-manrope">$4.2k</h3>
              <div className="mt-3 flex items-center gap-1.5 text-on-surface-variant text-xs font-medium">
                <span className="material-symbols-outlined text-[14px]">inventory_2</span>
                <span>Across 28 items</span>
              </div>
            </div>
            <div className="bg-surface-container-lowest p-5 rounded-xl shadow-sm relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-secondary"></div>
              <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">
                Policy Exceptions
              </p>
              <h3 className="text-3xl font-extrabold text-on-surface font-manrope">8</h3>
              <div className="mt-3 flex items-center gap-1.5 text-tertiary text-xs font-bold">
                <span className="material-symbols-outlined text-[14px]">check_circle</span>
                <span>4 automated reviews</span>
              </div>
            </div>
            <div className="bg-surface-container-lowest p-5 rounded-xl shadow-sm relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-tertiary"></div>
              <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">
                Processed Today
              </p>
              <h3 className="text-3xl font-extrabold text-on-surface font-manrope">85</h3>
              <div className="mt-3 flex items-center gap-1.5 text-on-surface-variant text-xs font-medium">
                <span className="material-symbols-outlined text-[14px]">timer</span>
                <span>Avg. 1.8 min decision</span>
              </div>
            </div>
          </section>

          {/* Operational Workspace: Split View */}
          <div className="grid grid-cols-12 gap-8 items-start">
            {/* Left Column: Queue & Details */}
            <div className="col-span-12 xl:col-span-8 space-y-8">
              {/* Return Review Queue */}
              <div className="bg-surface-container-low rounded-2xl overflow-hidden p-1 shadow-inner">
                <div className="bg-surface-container-lowest rounded-xl p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h4 className="text-lg font-bold font-manrope text-on-surface">
                      Return Review Queue
                    </h4>
                    <div className="flex gap-2">
                      <span className="px-3 py-1 bg-surface-variant text-on-surface-variant rounded-full text-[10px] font-bold uppercase tracking-wider">
                        All Carriers
                      </span>
                      <span className="px-3 py-1 bg-surface-variant text-on-surface-variant rounded-full text-[10px] font-bold uppercase tracking-wider">
                        High Priority
                      </span>
                    </div>
                  </div>
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-surface-variant/30">
                        <th className="pb-3 text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">
                          Risk Level
                        </th>
                        <th className="pb-3 text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">
                          Order ID
                        </th>
                        <th className="pb-3 text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">
                          Customer
                        </th>
                        <th className="pb-3 text-[10px] font-bold uppercase tracking-wider text-on-surface-variant text-right">
                          Refund
                        </th>
                        <th className="pb-3 text-[10px] font-bold uppercase tracking-wider text-on-surface-variant text-right">
                          Aging
                        </th>
                      </tr>
                    </thead>
                    <tbody className="text-sm">
                      <tr className="group hover:bg-surface-container-low transition-colors cursor-pointer border-b border-surface-variant/10">
                        <td className="py-4">
                          <span className="bg-error/10 text-error px-2 py-1 rounded-full text-[10px] font-bold uppercase">
                            High Risk
                          </span>
                        </td>
                        <td className="py-4 font-bold text-primary">#89212</td>
                        <td className="py-4">Liam J.</td>
                        <td className="py-4 text-right font-medium">$149.00</td>
                        <td className="py-4 text-right text-on-surface-variant">42 min</td>
                      </tr>
                      <tr className="group bg-primary/5 border-l-4 border-primary border-b border-surface-variant/10">
                        <td className="py-4 pl-3">
                          <span className="bg-error/10 text-error px-2 py-1 rounded-full text-[10px] font-bold uppercase">
                            High Risk
                          </span>
                        </td>
                        <td className="py-4 font-bold text-primary">#89212</td>
                        <td className="py-4">Liam J.</td>
                        <td className="py-4 text-right font-medium">$149.00</td>
                        <td className="py-4 text-right text-on-surface-variant">Active</td>
                      </tr>
                      <tr className="group hover:bg-surface-container-low transition-colors cursor-pointer border-b border-surface-variant/10">
                        <td className="py-4">
                          <span className="bg-secondary-container text-on-secondary-container px-2 py-1 rounded-full text-[10px] font-bold uppercase">
                            Med Risk
                          </span>
                        </td>
                        <td className="py-4 font-bold text-primary">#89215</td>
                        <td className="py-4">Sarah K.</td>
                        <td className="py-4 text-right font-medium">$84.50</td>
                        <td className="py-4 text-right text-on-surface-variant">2.1 hr</td>
                      </tr>
                      <tr className="group hover:bg-surface-container-low transition-colors cursor-pointer">
                        <td className="py-4">
                          <span className="bg-tertiary/10 text-tertiary px-2 py-1 rounded-full text-[10px] font-bold uppercase">
                            Low Risk
                          </span>
                        </td>
                        <td className="py-4 font-bold text-primary">#89218</td>
                        <td className="py-4">David M.</td>
                        <td className="py-4 text-right font-medium">$210.00</td>
                        <td className="py-4 text-right text-on-surface-variant">4.5 hr</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Evidence Panel */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Customer Evidence Card */}
                <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border-l-4 border-error">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="material-symbols-outlined text-error">person_search</span>
                    <h5 className="text-sm font-bold font-manrope text-on-surface">
                      Customer Evidence
                    </h5>
                  </div>
                  <div className="space-y-4">
                    <div className="bg-surface-container p-3 rounded-lg">
                      <p className="text-[10px] uppercase font-bold text-on-surface-variant tracking-wider">
                        Return History
                      </p>
                      <p className="text-sm font-bold text-on-surface">
                        4 returns in last 30 days
                      </p>
                      <p className="text-xs text-error font-medium mt-1">
                        Abnormal frequency detected (Top 1%)
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-surface-container-low p-3 rounded-lg">
                        <p className="text-[10px] uppercase font-bold text-on-surface-variant tracking-wider">
                          Account Age
                        </p>
                        <p className="text-sm font-medium">12 Days</p>
                      </div>
                      <div className="bg-surface-container-low p-3 rounded-lg">
                        <p className="text-[10px] uppercase font-bold text-on-surface-variant tracking-wider">
                          Total Orders
                        </p>
                        <p className="text-sm font-medium">5 Total</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Order Evidence Card */}
                <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border-l-4 border-error">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="material-symbols-outlined text-error">scale</span>
                    <h5 className="text-sm font-bold font-manrope text-on-surface">
                      Order Evidence
                    </h5>
                  </div>
                  <div className="space-y-4">
                    <div className="bg-error/5 p-3 rounded-lg border border-error/10">
                      <p className="text-[10px] uppercase font-bold text-error tracking-wider">
                        Critical Alert
                      </p>
                      <div className="flex justify-between items-end">
                        <p className="text-sm font-bold text-on-surface">Weight Discrepancy</p>
                        <p className="text-lg font-black text-error">-0.4 lbs</p>
                      </div>
                      <p className="text-xs text-on-surface-variant mt-1">
                        Expected: 1.2 lbs | Measured: 0.8 lbs
                      </p>
                    </div>
                    <div className="relative h-24 rounded-lg overflow-hidden bg-slate-800 flex items-end p-2">
                      <span className="text-[10px] text-white font-bold">
                        WH-PHX7 Photo Log: 09:12 AM
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Decisions & Checklist */}
            <div className="col-span-12 xl:col-span-4 space-y-6 sticky top-24">
              {/* Policy Exception Checklist */}
              <div className="bg-surface-container-high rounded-2xl p-6 shadow-sm">
                <h4 className="text-sm font-bold font-manrope text-on-surface mb-6 flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px]">fact_check</span>
                  Policy Exception Checklist
                </h4>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 p-3 bg-surface-container-lowest rounded-xl cursor-pointer hover:bg-white transition-colors">
                    <input
                      className="w-4 h-4 rounded text-primary border-none bg-surface-variant focus:ring-0"
                      type="checkbox"
                    />
                    <span className="text-xs font-semibold text-on-surface">
                      Verify serial number match
                    </span>
                  </label>
                  <label className="flex items-center gap-3 p-3 bg-surface-container-lowest rounded-xl cursor-pointer hover:bg-white transition-colors">
                    <input
                      defaultChecked
                      className="w-4 h-4 rounded text-primary border-none bg-surface-variant focus:ring-0"
                      type="checkbox"
                    />
                    <span className="text-xs font-semibold text-on-surface line-through opacity-50">
                      Check weight slip match
                    </span>
                  </label>
                  <label className="flex items-center gap-3 p-3 bg-surface-container-lowest rounded-xl cursor-pointer hover:bg-white transition-colors">
                    <input
                      className="w-4 h-4 rounded text-primary border-none bg-surface-variant focus:ring-0"
                      type="checkbox"
                    />
                    <span className="text-xs font-semibold text-on-surface">
                      Review warehouse photos
                    </span>
                  </label>
                  <label className="flex items-center gap-3 p-3 bg-surface-container-lowest rounded-xl cursor-pointer hover:bg-white transition-colors">
                    <input
                      className="w-4 h-4 rounded text-primary border-none bg-surface-variant focus:ring-0"
                      type="checkbox"
                    />
                    <span className="text-xs font-semibold text-on-surface">
                      Validate return reason code
                    </span>
                  </label>
                </div>
                <div className="mt-8 pt-6 border-t border-surface-variant/40">
                  <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-4">
                    Case Notes
                  </p>
                  <textarea
                    className="w-full bg-surface-container-highest border-none rounded-xl text-xs font-medium p-4 focus:ring-2 focus:ring-primary/20 min-h-[100px] placeholder:text-on-surface-variant/50"
                    placeholder="Summarize investigation findings..."
                  />
                </div>
              </div>

              {/* Action Rail */}
              <div className="flex flex-col gap-3">
                <button className="w-full bg-error text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-error-dim transition-colors shadow-lg shadow-error/10">
                  <span className="material-symbols-outlined">gavel</span>
                  Hold &amp; Investigate Fraud
                </button>
                <div className="grid grid-cols-2 gap-3">
                  <button className="bg-surface-container-lowest text-on-surface border-2 border-surface-variant font-bold py-4 rounded-xl hover:bg-surface-variant transition-colors">
                    Reject Case
                  </button>
                  <button className="bg-tertiary text-white font-bold py-4 rounded-xl hover:bg-tertiary-dim transition-colors shadow-lg shadow-tertiary/10">
                    Approve Refund
                  </button>
                </div>
                <p className="text-center text-[10px] text-on-surface-variant font-medium mt-2">
                  Decision will be logged for Liam J. and notify warehouse WH-PHX7.
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
