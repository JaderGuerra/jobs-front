import { Logo } from "./Logo";

function Header() {
  return (
    <header className="border-b border-b-(--color-background) shadow p-4 bg-white">
      <Logo />
    </header>
  );
}

export { Header };