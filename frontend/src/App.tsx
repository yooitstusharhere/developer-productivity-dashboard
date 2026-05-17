import { useEffect, useState } from "react";
import API from "./services/api";
import Dashboard from "./pages/Dashboard";

function App() {
  const [email, setEmail] =
    useState("");

  const [
    password,
    setPassword,
  ] = useState("");

  const [
    loading,
    setLoading,
  ] = useState(false);

  const [
    loggedIn,
    setLoggedIn,
  ] = useState(false);

  useEffect(() => {
    const token =
      localStorage.getItem(
        "token"
      );

    if (token) {
      setLoggedIn(
        true
      );
    }
  }, []);

  const handleLogin =
    async (
      e: React.FormEvent
    ) => {
      e.preventDefault();

      try {
        setLoading(true);

        const response =
          await API.post(
            "/auth/login",
            {
              email,
              password,
            }
          );

        localStorage.setItem(
          "token",
          response.data
            .token
        );

        setLoggedIn(
          true
        );
      } catch (error: any) {
        alert(
          error.response
            ?.data
            ?.message ||
            "Login Failed"
        );
      } finally {
        setLoading(false);
      }
    };

  if (loggedIn) {
    return (
      <Dashboard />
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-xl p-8">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-slate-800">
            Smart Leads
          </h1>

          <p className="text-slate-500 mt-2">
            Welcome back 👋
          </p>
        </div>

        <form
          onSubmit={
            handleLogin
          }
          className="space-y-5"
        >
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Email
            </label>

            <input
              type="email"
              value={email}
              onChange={(
                e
              ) =>
                setEmail(
                  e.target
                    .value
                )
              }
              className="w-full border border-slate-300 rounded-xl px-4 py-3"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Password
            </label>

            <input
              type="password"
              value={
                password
              }
              onChange={(
                e
              ) =>
                setPassword(
                  e.target
                    .value
                )
              }
              className="w-full border border-slate-300 rounded-xl px-4 py-3"
            />
          </div>

          <button
            className="w-full bg-slate-900 text-white py-3 rounded-xl font-semibold"
          >
            {loading
              ? "Logging in..."
              : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;