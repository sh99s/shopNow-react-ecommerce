import React from "react";
import { useForm } from "react-hook-form";

const SignUp = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  function submit() {
    reset();
  }

  return (
    <form onSubmit={handleSubmit(submit)} className="w-[50%] px-4 py-6 mx-auto">
      <h1 className="text-2xl font-bold text-center mb-6">Sign Up Now</h1>

      {/* EMAIL */}
      <div className="flex flex-col gap-1 mb-4">
        <label className="font-medium">Email</label>

        <input
          type="text"
          placeholder="email"
          className="border px-2 py-1 rounded"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Enter a valid email address",
            },
            minLength: {
              value: 5,
              message: "Email must be at least 5 characters",
            },
            maxLength: {
              value: 15,
              message: "Email cannot exceed 15 characters",
            },
          })}
        />

        {errors.email && (
          <p className="text-sm text-red-500">{errors.email.message}</p>
        )}
      </div>

      {/* PASSWORD */}
      <div className="flex flex-col gap-1 mb-6">
        <label className="font-medium">Password</label>

        <input
          type="password"
          placeholder="password"
          className="border px-2 py-1 rounded"
          {...register("password", {
            required: "Password is required",
            minLength: {
              value: 6,
              message: "Password must be at least 6 characters",
            },
          })}
        />

        {errors.password && (
          <p className="text-sm text-red-500">{errors.password.message}</p>
        )}
      </div>

      {/* SUBMIT */}
      <button
        type="submit"
        className="block mx-auto border px-4 py-2 rounded hover:bg-black hover:text-white"
      >
        Submit
      </button>
    </form>
  );
};

export default SignUp;
