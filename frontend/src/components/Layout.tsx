import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export function Layout({ children }: Props) {
  return (
    <div className="app">
      <div className="app__inner">
        <header className="app__header">
          <div className="app__title">
            <h1>Mini Storefront</h1>
            <span>Curated clothing for everyday comfort.</span>
          </div>
          <span className="app__badge">demo build • React + Node</span>
        </header>

        <main className="app__main">{children}</main>
      </div>
    </div>
  );
}
