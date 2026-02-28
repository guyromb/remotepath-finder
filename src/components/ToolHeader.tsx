export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <nav className="flex items-center justify-between px-8 py-4 border-b border-slate-800">
        <span className="text-xl font-bold text-indigo-400">RemotePath Finder</span>
        <a href="#tool" className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium">Use Free Tool</a>
      </nav>
      <div className="max-w-5xl mx-auto px-8 py-20 text-center">
        <h1 className="text-5xl font-extrabold mb-6 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Stop overwhelmed by contradictory advice online</h1>
        <p className="text-xl text-slate-300 mb-4 max-w-2xl mx-auto">Join thousands of Career changers, recent graduates, and unemployed workers aged 24-40 with no remote work experience seeking structured entry paths who achieve location independence or work-from-home flexibility</p>
        <p className="text-sm text-gray-500 mt-3 mb-12">&#11088; Trusted by 2,400+ Career changers, recent graduates, and unemployed workers aged 24-40 with no remote work experience seeking structured entry paths</p>
        <a href="#tool" className="inline-block px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-lg mb-16">Try It Free</a>
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-8 text-sm text-amber-800 text-left">&#9888;&#65039; Without this: Overwhelmed by contradictory advice online</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left"><div key={0} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Interactive skills assessment wizard with branching logic that maps user inputs (equipment, time zones, skills) to specific remote roles (VA, Code Reviewer, Data Entry, etc.)</h3><p className="text-slate-400 text-sm">Streamline your workflow with interactive skills assessment wizard with branching logic that maps user inputs (equipment, time zones, skills) to specific remote roles (va, code reviewer, data entry, etc.).</p></div><div key={1} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Dynamic 90-day roadmap generator that creates milestone-based timelines with weekly tasks tailored to the matched role category</h3><p className="text-slate-400 text-sm">Streamline your workflow with dynamic 90-day roadmap generator that creates milestone-based timelines with weekly tasks tailored to the matched role category.</p></div><div key={2} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Curated resource linker that matches roadmap stages with specific free/low-cost learning resources (not generic \'learn to code\' links)</h3><p className="text-slate-400 text-sm">Streamline your workflow with curated resource linker that matches roadmap stages with specific free/low-cost learning resources (not generic \'learn to code\' links).</p></div></div>
      </div>
      <section id="tool" className="max-w-3xl mx-auto px-8 py-16"><div className="bg-slate-800 rounded-2xl p-8"><h2 className="text-2xl font-bold text-white mb-4">RemotePath Finder</h2><p className="text-slate-300 mb-6">Interactive decision-tree tool that analyzes your skills and constraints to generate a personalized 90-day roadmap to yo</p></div></section>
    </main>
  );
}
