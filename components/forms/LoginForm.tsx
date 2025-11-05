import React from 'react';
import {

    FieldDescription,

    FieldGroup,
    FieldLegend,
    FieldSet
} from "@/components/ui/field";
import FormField from "@/components/forms/FormField";
import Link from "next/link";
import {Button} from "@/components/ui/button";

const LoginForm = () => {
  return (
      <div className={" auth-form"}>
          <FieldSet >
              <FieldLegend className={"text-primary font-bold text-5xl"}>Log In</FieldLegend>
              <FieldDescription>Don`t have an account? <Link className={" text-blue-400 no-underline font-medium hover:text-blue-500"} href={"/register"}>Create an account</Link> <br/> it will take less than a minute. </FieldDescription>
              <FieldGroup className={"max-md:gap-4"}>
                      <FormField label="Email" inputId="email" placeholder="Joe@example.com"  />
                      <FormField label="Password" inputId="password" placeholder="" isPassword  />
                  <div className="flex-between gap-4">
                      <Button type="submit" className={"flex-1"} >Sign In</Button>
                      <div className={"flex-1"}>
                          <FormField orientation="horizontal" label="Remember Password" inputId="ememberPassword" isCheckBox  />
                      </div>
                  </div>
                  <Link className={"mt-4 text-center text-blue-400 no-underline font-medium hover:text-blue-500"} href={"#"}>Forgot Password</Link>
              </FieldGroup>

          </FieldSet></div>
  );
};

export default LoginForm;
