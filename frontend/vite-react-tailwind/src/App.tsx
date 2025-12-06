import { authClient } from "./api";
import { useState } from "react";

export default function App() {
  const { data: session, isPending, error, refetch } = authClient.useSession();
  console.log(session);
  
  const signInStatus = isPending ? "Loading..." : session ? "Signed In" : "Signed Out";

  return (
    <div className="mx-auto max-w-xl w-full">
      <h1 className="mb-4">Hello {session?.user?.name || "World"}</h1>
      {signInStatus === "Signed Out" && (
        <>
          <SignUpEmailAndPass
          onSuccess={() => {
            console.log("signed up successfully");
          }}
          />
          <SignInEmailAndPass
            onSuccess={() => {
              console.log("signed in successfully");
              // refetch();
            }}
          />
        </>
      )}
      {signInStatus === "Signed In" && (
        <SignOutButton />
      )}
      {/* TODO: add the SSO, probably replace the signIn and Up with one thing */}
    </div>
  );
}

function SignOutButton() {
  return (
    <button onClick={() => {
      authClient.signOut();
    }}>Sign Out</button>
  );
}

function SignUpEmailAndPass(props: { onSuccess: () => void }) {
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
          props.onSuccess();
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

function SignInEmailAndPass(props: { onSuccess: () => void }) {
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
    const { data, error } = await authClient.signIn.email(
      {
        email: formData.email,
        password: formData.password,
        // callbackUrl // A URL to redirect to after the user verifies their email (optional)
      },
      {
        onRequest: (ctx) => {
          console.log("signing in", ctx);
        },
        onSuccess: (ctx) => {
          //redirect to the dashboard or sign in page
          console.log("signed in successfully", ctx);
          props.onSuccess();
        },
        onError: (ctx) => {
          console.log("error signing in", ctx);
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
      <button type="submit">Sign In</button>
    </form>
  );
}
