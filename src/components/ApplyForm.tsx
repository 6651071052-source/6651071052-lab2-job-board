import { useState, type FormEvent } from 'react';
import { useToast } from '../toast-context';
import { validateEmail } from '../utils';

type Field = 'fullName' | 'email' | 'phone' | 'years' | 'portfolio' | 'letter';
type ApplyData = Record<Field, string>;
type Errors = Partial<Record<Field, string>>;

const STEPS = ['Thông tin cá nhân', 'Kinh nghiệm', 'Xác nhận'];
const EMPTY: ApplyData = { fullName: '', email: '', phone: '', years: '', portfolio: '', letter: '' };

function validateStep(step: number, d: ApplyData): Errors {
  const e: Errors = {};
  if (step === 0) {
    if (d.fullName.trim().length < 2) e.fullName = 'Họ tên cần ít nhất 2 ký tự.';
    if (!validateEmail(d.email)) e.email = 'Email chưa đúng định dạng, ví dụ ten@example.com.';
    if (!/^(0|\+84)\d{9}$/.test(d.phone.trim())) e.phone = 'Số điện thoại gồm 10 số, bắt đầu bằng 0 hoặc +84.';
  }
  if (step === 1) {
    const y = Number(d.years);
    if (d.years.trim() === '' || !Number.isInteger(y) || y < 0 || y > 50) e.years = 'Nhập số năm kinh nghiệm từ 0 đến 50.';
    if (d.portfolio.trim() !== '' && !/^https?:\/\/\S+\.\S+$/.test(d.portfolio.trim())) {
      e.portfolio = 'Link cần bắt đầu bằng http:// hoặc https://.';
    }
    if (d.letter.trim().length < 30) e.letter = 'Thư giới thiệu cần ít nhất 30 ký tự.';
  }
  return e;
}

interface FieldProps {
  id: Field;
  label: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  type?: string;
  multiline?: boolean;
}

function FieldInput({ id, label, value, error, onChange, type = 'text', multiline = false }: FieldProps) {
  const cls = `mt-1 w-full rounded-lg border px-3 py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-700 ${
    error ? 'border-red-700' : 'border-slate-400'
  }`;
  const common = { id, value, 'aria-invalid': error ? true : undefined, 'aria-describedby': error ? `${id}-err` : undefined, className: cls };
  return (
    <div className="mb-3">
      <label htmlFor={id} className="text-sm font-medium">{label}</label>
      {multiline ? (
        <textarea {...common} rows={4} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input {...common} type={type} onChange={(e) => onChange(e.target.value)} />
      )}
      {error && <p id={`${id}-err`} className="mt-1 text-sm text-red-700">{error}</p>}
    </div>
  );
}

export default function ApplyForm({ jobTitle }: { jobTitle: string }) {
  const { notify } = useToast();
  const [step, setStep] = useState(0);
  const [data, setData] = useState<ApplyData>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [agree, setAgree] = useState(false);

  const set = (f: Field) => (v: string) => setData((d) => ({ ...d, [f]: v }));

  const next = () => {
    const errs = validateStep(step, data);
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      notify('Vui lòng sửa các trường đang báo lỗi.', 'error');
      return;
    }
    setStep((s) => s + 1);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (step < STEPS.length - 1) {
      next();
      return;
    }
    if (!agree) {
      notify('Hãy tick xác nhận thông tin đúng sự thật trước khi gửi.', 'error');
      return;
    }
    notify(`Đã gửi hồ sơ ứng tuyển vị trí ${jobTitle}.`, 'success');
    setData(EMPTY);
    setErrors({});
    setAgree(false);
    setStep(0);
  };

  const btn = 'rounded-lg px-4 py-2 font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700';

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="text-lg font-bold">Ứng tuyển</h2>
      <ol className="my-3 flex gap-2 text-sm">
        {STEPS.map((s, i) => (
          <li
            key={s}
            aria-current={i === step ? 'step' : undefined}
            className={`flex-1 rounded-md px-2 py-1 text-center ${i === step ? 'bg-brand-700 text-white' : i < step ? 'bg-brand-100 text-brand-800' : 'bg-slate-100 text-slate-700'}`}
          >
            {i + 1}. {s}
          </li>
        ))}
      </ol>

      {step === 0 && (
        <>
          <FieldInput id="fullName" label="Họ và tên" value={data.fullName} error={errors.fullName} onChange={set('fullName')} />
          <FieldInput id="email" label="Email" type="email" value={data.email} error={errors.email} onChange={set('email')} />
          <FieldInput id="phone" label="Số điện thoại" type="tel" value={data.phone} error={errors.phone} onChange={set('phone')} />
        </>
      )}
      {step === 1 && (
        <>
          <FieldInput id="years" label="Số năm kinh nghiệm" type="number" value={data.years} error={errors.years} onChange={set('years')} />
          <FieldInput id="portfolio" label="Link CV / portfolio (không bắt buộc)" value={data.portfolio} error={errors.portfolio} onChange={set('portfolio')} />
          <FieldInput id="letter" label="Thư giới thiệu" multiline value={data.letter} error={errors.letter} onChange={set('letter')} />
        </>
      )}
      {step === 2 && (
        <div>
          <dl className="mb-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
            <dt className="font-medium">Họ tên</dt><dd>{data.fullName}</dd>
            <dt className="font-medium">Email</dt><dd>{data.email}</dd>
            <dt className="font-medium">Điện thoại</dt><dd>{data.phone}</dd>
            <dt className="font-medium">Kinh nghiệm</dt><dd>{data.years} năm</dd>
            <dt className="font-medium">Portfolio</dt><dd>{data.portfolio || 'Không có'}</dd>
            <dt className="font-medium">Thư</dt><dd>{data.letter}</dd>
          </dl>
          <label className="flex items-start gap-2 text-sm">
            <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-1" />
            Tôi xác nhận thông tin trên đúng sự thật.
          </label>
        </div>
      )}

      <div className="mt-4 flex justify-between">
        <button type="button" onClick={() => setStep((s) => s - 1)} disabled={step === 0} className={`${btn} border border-slate-400 disabled:opacity-40`}>
          Quay lại
        </button>
        {step < STEPS.length - 1 ? (
          <button type="button" onClick={next} className={`${btn} bg-brand-700 text-white hover:bg-brand-800`}>Tiếp tục</button>
        ) : (
          <button type="submit" className={`${btn} bg-brand-700 text-white hover:bg-brand-800`}>Gửi hồ sơ</button>
        )}
      </div>
    </form>
  );
}
