import { authClient } from "./api";
import { useState } from "react";

export default function App() {
  return (
    <div className="mx-auto max-w-xl w-full">
      <h1 className="mb-4">Hello World</h1>
      <SignUp />
    </div>
  );
}

function SignUp() {
  const [formData, setFormData] = useState({
    email: "",
    name: "",
    password: "",
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const { data, error } = await authClient.signUp.email(
      {
        email: formData.email,
        password: formData.password,
        name: formData.name,
        // callbackUrl
      },
      {
        onRequest: (ctx) => {
          console.log("signing up", ctx);
        },
        onSuccess: (ctx) => {
          //redirect to the dashboard or sign in page
          console.log("signed up successfully", ctx);
        },
        onError: (ctx) => {
          console.log("error signing up", ctx);
        },
      }
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2">
      <input
        type="email"
        name="email"
        placeholder="Email"
        onChange={handleChange}
      />
      <input
        type="password"
        name="password"
        placeholder="Password"
        onChange={handleChange}
      />
      <input
        type="text"
        name="name"
        placeholder="Display   Name"
        onChange={handleChange}
      />
      <button type="submit">Sign Up</button>
    </form>
  );
}
