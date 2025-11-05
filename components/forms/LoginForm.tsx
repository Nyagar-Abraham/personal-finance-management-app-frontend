"use client"

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
    FieldDescription,
    FieldGroup,
    FieldLegend,
    FieldSet
} from "@/components/ui/field";
import FormField from "@/components/forms/FormField";
import Link from "next/link";
import {Button} from "@/components/ui/button";
import { loginSchema, LoginFormData } from '@/lib/validations/auth';
import { loginUser } from '@/lib/firebase/auth';
import { useRouter } from 'next/navigation';
import { toast } from "sonner";

const LoginForm = () => {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);
    
    try {
      const result = await loginUser({
        email: data.email,
        password: data.password,
      });

      if (result.success) {
        toast.success("Welcome back to FinTrack!");
        console.log("Login successful", result.user);
        
        // Redirect to dashboard
        router.push('/overview');
      } else {
        toast.error(result.error || "Login failed");
        console.log("Login failed:", result.error);
      }
    } catch (error) {
      toast.error("An unexpected error occurred");
      console.log("Login error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <div className="mb-8 text-center">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-2">Welcome Back! 👋</h1>
        <p className="text-base sm:text-lg text-muted-foreground">Sign in to continue managing your finances</p>
      </div>
      <div className={"auth-form"}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <FieldSet>
            <FieldLegend className={"text-primary font-bold text-3xl sm:text-4xl"}>Log In</FieldLegend>
          <FieldDescription>
            Don`t have an account? <Link className={" text-blue-400 no-underline font-medium hover:text-blue-500"} href={"/register"}>Create an account</Link> <br/> it will take less than a minute.
          </FieldDescription>
          <FieldGroup className={"gap-4"}>
            <FormField 
              label="Email" 
              inputId="email" 
              placeholder="joe@example.com" 
              register={register}
              fieldErrors={errors}
            />
            <FormField 
              label="Password" 
              inputId="password" 
              placeholder="Enter your password" 
              isPassword 
              register={register}
              fieldErrors={errors}
            />
            <div className="flex-between gap-4">
              <Button 
                type="submit" 
                className={"flex-1"} 
                disabled={isLoading}
              >
                {isLoading ? "Signing in..." : "Sign In"}
              </Button>
              <div className={"flex-1"}>
                <FormField 
                  orientation="horizontal" 
                  label="Remember me" 
                  inputId="rememberPassword" 
                  isCheckBox 
                />
              </div>
            </div>
            <Link className={"mt-4 text-center text-blue-400 no-underline font-medium hover:text-blue-500"} href={"#"}>Forgot Password?</Link>
          </FieldGroup>
        </FieldSet>
      </form>
      </div>
    </div>
  );
};

export default LoginForm;
