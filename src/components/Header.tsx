import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="bg-brand-700 text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link to="/" className="text-xl font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">
          ViệcXanh
        </Link>
        <p className="text-sm text-brand-100">Việc làm công nghệ tại Việt Nam</p>
      </div>
    </header>
  );
}
