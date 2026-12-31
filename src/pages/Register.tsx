import AuthCard from '../components/AuthCard';

export default function Register() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-void font-sans text-white">
      <div className="dot-grid fade-hero absolute inset-0" />
      <div className="absolute left-1/2 top-[-160px] h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-accent/15 blur-[130px]" />
      <main className="relative z-10 flex flex-1 items-center justify-center px-6 py-16">
        <AuthCard mode="register" />
      </main>
    </div>
  );
}
