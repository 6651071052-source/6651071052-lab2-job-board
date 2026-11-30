import { Link } from 'react-router-dom';
import type { Job } from '../types';
import { formatCurrency, truncateText } from '../utils';

export default function JobCard({ job }: { job: Job }) {
  return (
    <article className="flex flex-col rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-100 font-bold text-brand-800">
          {job.company.charAt(0)}
        </span>
        <div>
          <h2 className="font-semibold leading-tight">
            <Link to={`/item/${job.id}`} className="hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-700">
              {job.title}
            </Link>
          </h2>
          <p className="text-sm text-slate-600">{job.company}</p>
        </div>
      </div>
      <p className="mt-3 text-sm text-slate-700">{truncateText(job.description, 90)}</p>
      <p className="mt-3 text-sm font-semibold text-brand-800">
        {formatCurrency(job.salaryMin)} – {formatCurrency(job.salaryMax)}
      </p>
      <p className="mt-1 text-xs text-slate-600">{job.location} · {job.type} · {job.level}</p>
      <ul className="mt-3 flex flex-wrap gap-1">
        {job.tags.map((t) => (
          <li key={t} className="rounded-full bg-brand-50 px-2 py-0.5 text-xs text-brand-800">{t}</li>
        ))}
      </ul>
    </article>
  );
}
