"use client";

import { Button, Input, Template } from "../components";

export default function Login() {
  function entrar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
  }

  return (
    <Template>
      <main className="flex min-h-[calc(100vh-6rem)] items-center justify-center bg-gradient-to-br from-purple-400 via-purple-800 to-black px-4 py-10">
        <form
          onSubmit={entrar}
          className="w-full max-w-md space-y-6 rounded-lg border border-pink-800 bg-purple-900/90 p-8 text-white shadow-md"
        >
          <h1 className="text-center text-xl font-semibold text-white">
            Login to your account
          </h1>

          <Input
            label="Full Name"
            name="nome"
            placeholder="Enter your full name"
            autoComplete="name"
            className="w-full border-pink-400 bg-purple-900 text-white placeholder:text-gray-300 focus:border-pink-300"
            required
          />
          <Input
            label="Email"
            name="email"
            type="email"
            placeholder="Enter your email"
            autoComplete="email"
            className="w-full border-pink-400 bg-purple-900 text-white placeholder:text-gray-300 focus:border-pink-300"
            required
          />
          <Input
            label="Password"
            name="senha"
            type="password"
            placeholder="Enter your password"
            autoComplete="new-password"
            className="w-full border-pink-400 bg-purple-900 text-white placeholder:text-gray-300 focus:border-pink-300"
            required
          />
          <Input
            label="Repeat Password"
            name="repetirSenha"
            type="password"
            placeholder="Repeat your password"
            autoComplete="new-password"
            className="w-full border-pink-400 bg-purple-900 text-white placeholder:text-gray-300 focus:border-pink-300"
            required
          />

          <Button type="submit" className="w-full bg-pink-500 hover:bg-pink-400">
            Login
          </Button>
        </form>
      </main>
    </Template>
  );
}
