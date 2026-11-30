import { useMemo, useState } from 'react';
import JobCard from '../components/JobCard';
import { jobs } from '../data/jobs';

export default function ListPage() {
  const [query, setQuery] = useState('');
  const [location, setLocation] = useState('');
  const locations = useMemo(() => Array.from(new Set(jobs.map((j) => j.location))), []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return jobs.filter(
      (j) =>
        (location === '' || j.location === location) &&
        (q === '' || `${j.title} ${j.company} ${j.tags.join(' ')}`.toLowerCase().includes(q)),
    );
  }, [query, location]);

  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold">Việc làm đang tuyển</h1>
      <div className="mb-4 flex flex-col gap-3 tablet:flex-row">
        <label className="flex-1">
          <span className="sr-only">Tìm theo vị trí, công ty hoặc kỹ năng</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm theo vị trí, công ty hoặc kỹ năng"
            className="w-full rounded-lg border border-slate-400 px-3 py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-700"
          />
        </label>
        <label>
          <span className="sr-only">Lọc theo địa điểm</span>
          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full rounded-lg border border-slate-400 bg-white px-3 py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-700"
          >
            <option value="">Tất cả địa điểm</option>
            {locations.map((l) => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
        </label>
      </div>
      <p aria-live="polite" className="mb-3 text-sm text-slate-700">{filtered.length} việc làm phù hợp</p>
      <div className="grid grid-cols-1 gap-4 tablet:grid-cols-2 desktop:grid-cols-3">
        {filtered.map((j) => (
          <JobCard key={j.id} job={j} />
        ))}
      </div>
    </section>
  );
}
