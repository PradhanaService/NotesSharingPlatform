import { Building2, CloudUpload, NotebookPen } from 'lucide-react'

const iconMap = {
  notes: NotebookPen,
  uploads: CloudUpload,
  departments: Building2,
}

function StatsStrip({ stats }) {
  return (
    <section className="grid gap-4 md:grid-cols-3">
      {stats.map((item) => {
        const Icon = iconMap[item.icon]

        return (
          <div key={item.label} className="glass-panel p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">
                  {item.label}
                </p>
                <p className="mt-4 text-4xl font-extrabold text-slate-900">{item.value}</p>
              </div>
              <div className="rounded-2xl bg-sky-50 p-4 text-sky-600">
                <Icon size={26} />
              </div>
            </div>
            <p className="mt-4 text-sm text-slate-500">{item.caption}</p>
          </div>
        )
      })}
    </section>
  )
}

export default StatsStrip
