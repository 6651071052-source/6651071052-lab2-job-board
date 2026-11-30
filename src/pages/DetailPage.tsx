import { Link, useParams } from 'react-router-dom';
import ApplyForm from '../components/ApplyForm';
import { jobs } from '../data/jobs';
import { formatCurrency } from '../utils';

export default function DetailPage() {
  const { id } = useParams<{ id: string }>();
  const job = jobs.find((j) => j.id === Number(id));

  if (!job) {
    return (
      <div>
        <p className="mb-3">Không tìm thấy tin tuyển dụng này.</p>
        <Link to="/" className="font-semibold text-brand-700 underline">Về danh sách việc làm</Link>
      </div>
    );
  }

  return (
    <div className="grid gap-6 desktop:grid-cols-2">
      <section>
        <Link to="/" className="text-sm font-semibold text-brand-700 underline">Về danh sách việc làm</Link>
        <h1 className="mt-3 text-2xl font-bold">{job.title}</h1>
        <p className="text-slate-700">{job.company} · {job.location} · {job.type} · {job.level}</p>
        <p className="mt-2 font-semibold text-brand-800">
          {formatCurrency(job.salaryMin)} – {formatCurrency(job.salaryMax)} / tháng
        </p>
        <h2 className="mt-5 font-semibold">Mô tả công việc</h2>
        <p className="mt-1 text-slate-800">{job.description}</p>
        <h2 className="mt-5 font-semibold">Yêu cầu</h2>
        <ul className="mt-1 list-disc pl-5 text-slate-800">
          {job.requirements.map((r) => <li key={r}>{r}</li>)}
        </ul>
      </section>
      <ApplyForm jobTitle={job.title} />
    </div>
  );
}
