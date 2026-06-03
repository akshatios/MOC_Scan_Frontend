import { useState } from "react";
import { loginUser } from "../../services/authService";
import { useNavigate } from "react-router-dom";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};
    if (!email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = "Enter a valid email";
    if (!password) newErrors.password = "Password is required";
    else if (password.length < 6) newErrors.password = "Password must be at least 6 characters";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const res = await loginUser({ email, password });
      navigate("/dashboard");
    } catch (err) {
      const d = err?.response?.data;
      const msg = d?.message || d?.error || d?.msg || (typeof d?.detail === 'string' ? d.detail : d?.detail?.msg) || 'Invalid email or password.';
      setErrors({ email: msg });
    }
  };

  return (
    <form onSubmit={handleLogin} className="flex flex-col gap-3">
      <div>
        <input
          type="email"
          className={`border rounded-full px-4 py-2.5 w-full focus:outline-none focus:ring-2 transition bg-white text-gray-800 placeholder-gray-400 ${
            errors.email ? "border-red-400 focus:border-red-400 focus:ring-red-100" : "border-gray-300 focus:border-blue-500 focus:ring-blue-100"
          }`}
          placeholder="Email"
          value={email}
          onChange={(e) => { setEmail(e.target.value); setErrors((p) => ({ ...p, email: "" })); }}
        />
        {errors.email && <p className="text-red-500 text-xs mt-1 ml-3">{errors.email}</p>}
      </div>

      <div>
        <input
          type="password"
          className={`border rounded-full px-4 py-2.5 w-full focus:outline-none focus:ring-2 transition bg-white text-gray-800 placeholder-gray-400 ${
            errors.password ? "border-red-400 focus:border-red-400 focus:ring-red-100" : "border-gray-300 focus:border-blue-500 focus:ring-blue-100"
          }`}
          placeholder="Password"
          value={password}
          onChange={(e) => { setPassword(e.target.value); setErrors((p) => ({ ...p, password: "" })); }}
        />
        {errors.password && <p className="text-red-500 text-xs mt-1 ml-3">{errors.password}</p>}
      </div>

      <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 text-white w-full py-2.5 rounded-full transition font-semibold"
      >
        Login
      </button>
    </form>
  );
}