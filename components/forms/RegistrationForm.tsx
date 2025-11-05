import React from 'react';

import {
    Field,
    FieldDescription,
    FieldError,
    FieldGroup,
    FieldLabel,
    FieldLegend,
    FieldSet,
} from "@/components/ui/field"
import {Input} from "@/components/ui/input";
import {Switch} from "@/components/ui/switch";
import FormField from "@/components/forms/FormField";
import {Button} from "@/components/ui/button";
import Link from "next/link";


const RegistrationForm = () => {
  return (
<div className={"auth-form"}>
      <FieldSet >
          <FieldLegend className={"text-primary font-bold text-5xl"}>Start your financial journey today! 🌟</FieldLegend>
          <FieldDescription>
              Join now and take the first step toward smarter spending, better saving, and achieving your goals.</FieldDescription>
          <FieldGroup className={"gap-4"}>
              <FormField label="Username" inputId="username" placeholder="John"  />
              <FormField label="Email" inputId="email" placeholder="Joe@example.com"  />
              <FormField label="Password" inputId="password" placeholder="" isPassword  />
              <div className="flex-between gap-4">
                  <Button type="submit" className={"flex-1"} >Start now</Button>

              </div>
          </FieldGroup>
          <FieldDescription className={"text-center"}>Have an account? <Link className={" text-blue-400 no-underline font-medium hover:text-blue-500"} href={"/login"}>Log in</Link> <br/> instead. </FieldDescription>
      </FieldSet></div>
  );
};

export default RegistrationForm;
