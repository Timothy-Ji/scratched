export default function App() {
  const { electron, chrome, node } = window.api.versions;

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-slate-900 text-slate-100">
      <h1 className="text-4xl font-bold">scratched</h1>
      <p className="text-sm text-slate-400">
        Electron v{electron} · Chrome v{chrome} · Node v{node}
      </p>
    </main>
  );
}
