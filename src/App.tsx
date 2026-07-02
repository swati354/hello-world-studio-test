import { AuthProvider, useAuth } from '@/hooks/useAuth';
import { getAppBase } from '@uipath/uipath-typescript';

function SignInGate() {
  const { isAuthenticated, isLoading, login, error } = useAuth();

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-sm text-gray-600">Loading…</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4">
        <h1 className="text-xl font-semibold">Sign in</h1>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button
          type="button"
          onClick={login}
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Sign in with UiPath
        </button>
      </div>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 to-orange-50">
      <div className="flex flex-col items-center gap-6 rounded-2xl bg-white px-12 py-10 shadow-lg">
        <img
          src={`${getAppBase()}logo.png`}
          alt="Logo"
          width={200}
          height={200}
          className="rounded-xl object-contain"
        />
        <h1 className="text-4xl font-bold tracking-tight text-slate-900">Hello, World!</h1>
        <p className="max-w-xs text-center text-sm text-slate-500">
          Your UiPath Coded Web App is up and running.
        </p>
      </div>
    </main>
  );
}

export function App() {
  return (
    <AuthProvider>
      <SignInGate />
    </AuthProvider>
  );
}