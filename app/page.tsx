const BUILD_SHA = process.env.NEXT_PUBLIC_BUILD_SHA ?? "local";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-8 text-center">
      <span className="rounded-full border border-white/15 px-3 py-1 text-xs uppercase tracking-widest text-white/60">
        Songth · foundation skeleton
      </span>
      <h1 className="text-4xl font-semibold sm:text-6xl">Hello, Songth 👋</h1>
      <p className="max-w-md text-balance text-white/60">
        AI-native, multi-tenant B2B SaaS. This is the deploy skeleton — repo,
        CI, and a live URL. The product slice ships on top of this.
      </p>
      <code className="text-xs text-white/40">build {BUILD_SHA}</code>
    </main>
  );
}
