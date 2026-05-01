import { departments, semesters } from '../utils/constants'

function NotesFilters({ filters, onChange, totalNotes, filteredNotes }) {
  return (
    <section className="glass-panel p-6">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-600">
            Explore library
          </p>
          <h2 className="mt-2 text-3xl font-extrabold text-slate-900">Find the right notes fast</h2>
          <p className="mt-2 text-slate-500">
            Search by title or subject, then narrow results by semester and department.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-3 lg:min-w-[560px]">
          <input
            type="text"
            name="search"
            value={filters.search}
            onChange={onChange}
            placeholder="Search title or subject"
            className="field-input sm:col-span-3"
          />
          <select
            name="semester"
            value={filters.semester}
            onChange={onChange}
            className="field-input"
          >
            <option value="">All semesters</option>
            {semesters.map((semester) => (
              <option key={semester} value={semester}>
                {semester}
              </option>
            ))}
          </select>
          <select
            name="department"
            value={filters.department}
            onChange={onChange}
            className="field-input"
          >
            <option value="">All departments</option>
            {departments.map((department) => (
              <option key={department} value={department}>
                {department}
              </option>
            ))}
          </select>
          <button
            type="button"
            className="btn-secondary"
            onClick={() =>
              onChange({
                target: {
                  name: 'reset',
                },
              })
            }
          >
            Clear Filters
          </button>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-500">
        <span className="rounded-full bg-slate-100 px-4 py-2 font-medium">
          Total notes: {totalNotes}
        </span>
        <span className="rounded-full bg-sky-50 px-4 py-2 font-medium text-sky-700">
          Showing: {filteredNotes}
        </span>
      </div>
    </section>
  )
}

export default NotesFilters
