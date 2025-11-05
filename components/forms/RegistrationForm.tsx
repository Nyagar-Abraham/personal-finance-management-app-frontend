"use client"

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
    FieldDescription,
    FieldGroup,
    FieldLegend,
    FieldSet,
} from "@/components/ui/field"
import FormField from "@/components/forms/FormField";
import {Button} from "@/components/ui/button";
import Link from "next/link";
import { registrationSchema, RegistrationFormData } from '@/lib/validations/auth';
import { registerUser } from '@/lib/firebase/auth';
import { useRouter } from 'next/navigation';
import {toast} from "sonner";

const RegistrationForm = () => {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegistrationFormData>({
    resolver: zodResolver(registrationSchema),
  });

  const onSubmit = async (data: RegistrationFormData) => {
    setIsLoading(true);
    
    try {
      const result = await registerUser({
        username: data.username,
        email: data.email,
        password: data.password,
      });

      if (result.success) {
        // TODO: Show success toast
        toast.success("Account created successfully! Welcome to FinTrack!");
        console.log("Registration successful", result.user);
        
        // Redirect to dashboard or home
        router.push('/overview');
      } else {
        // TODO: Show error toast
        toast.error(result.error || "Registration failed");
        console.log("Registration failed:", result.error);
      }
    } catch (error) {
      // TODO: Show error toast
      toast.error("An unexpected error occurred");
      console.log("Registration error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <div className="mb-8 text-center">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-2">Welcome to FinTrack! 👋</h1>
        <p className="text-base sm:text-lg text-muted-foreground">Let's get you started on your financial journey</p>
      </div>
      <div className={"auth-form"}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <FieldSet>
            <FieldLegend className={"text-primary font-bold text-3xl sm:text-4xl"}>Start your financial journey today! 🌟</FieldLegend>
          <FieldDescription>
            Join now and take the first step toward smarter spending, better saving, and achieving your goals.
          </FieldDescription>
          <FieldGroup className={"gap-4"}>
            <FormField 
              label="Username" 
              inputId="username" 
              placeholder="john_doe" 
              register={register}
              fieldErrors={errors}
            />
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
              placeholder="Enter a strong password" 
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
                {isLoading ? "Creating account..." : "Start now"}
              </Button>
            </div>
          </FieldGroup>
            <FieldDescription className={"text-center"}>Have an account? <Link className={" text-blue-400 no-underline font-medium hover:text-blue-500"} href="/login">Log in</Link> <br/> instead. </FieldDescription>
          </FieldSet>
        </form>
      </div>
    </div>
  );
};

export default RegistrationForm;
