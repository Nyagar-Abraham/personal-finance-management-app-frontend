import React, { useState } from 'react';
import {Field, FieldLabel, FieldDescription, FieldError} from "@/components/ui/field";
import {Input} from "@/components/ui/input";
import {Select, SelectTrigger, SelectValue, SelectContent, SelectItem} from "@/components/ui/select";
import {SelectItemType} from "@/lib/types/common";
import {Checkbox} from "@/components/ui/checkbox";
import {cn} from "@/lib/utils";
import { UseFormRegister, FieldErrors } from "react-hook-form";
import { Mail, Lock, User, Eye, EyeOff } from "lucide-react";

interface FormFieldProps {
    label: string;
    inputId: string;
    description?: string;

    required?: boolean;
    isSelect?: boolean;
    isCheckBox?: boolean;
    isPassword?: boolean;
    isEmail?: boolean;
    selectItems?: SelectItemType[];
    orientation?: "vertical" | "horizontal" | "responsive";
    className?: string;
    register?: UseFormRegister<any>;
    fieldErrors?: FieldErrors;
    placeholder?: string;
}


const FormField = ({label,inputId,description,required, isSelect, placeholder, selectItems, isPassword, isEmail, orientation, isCheckBox,className, register, fieldErrors}:FormFieldProps) => {
  const fieldError = fieldErrors?.[inputId]?.message as string | undefined;
  const [showPassword, setShowPassword] = useState(false);
  
  // Determine which icon to show
  const getIcon = () => {
    if (isPassword) return Lock;
    if (isEmail || inputId === "email") return Mail;
    if (inputId === "username") return User;
    return null;
  };
  
  const Icon = getIcon();
  
  return (
      <Field className={cn("", className)} orientation={orientation || "vertical"} >
          { !isCheckBox &&<FieldLabel htmlFor={inputId}>{label}</FieldLabel>}
          {/* Input, Select, Switch, etc. */}
          {
              isSelect && <Select>
                  <SelectTrigger>
                      <SelectValue placeholder={placeholder} />
                  </SelectTrigger>
                  <SelectContent>
                      {selectItems?.map((item: SelectItemType) => (<SelectItem key={item.value} value={item.label}>{item.value}</SelectItem>))}
                  </SelectContent>
              </Select>
          }
          {
              isCheckBox &&      <Checkbox id={inputId} />
          }
          { isCheckBox &&<FieldLabel htmlFor={inputId}>{label}</FieldLabel>}
          {
              !isSelect && !isCheckBox && (
                <div className="relative">
                  {register ? 
                    <Input 
                      id={inputId} 
                      autoComplete="off" 
                      aria-invalid={!!fieldError}
                      placeholder={placeholder} 
                      type={isPassword ? (showPassword ? "text" : "password") : isEmail ? "email" : "text"}
                      className={cn(Icon && "pr-20")}
                      {...register(inputId)}
                    />
                  : 
                    <Input 
                      id={inputId} 
                      autoComplete="off" 
                      aria-invalid={!!fieldError}
                      placeholder={placeholder} 
                      required={required}  
                      type={isPassword ? (showPassword ? "text" : "password") : isEmail ? "email" : "text"}
                      className={cn(Icon && "pr-20")}
                    />
                  }
                  {Icon && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                      <Icon className="h-4 w-4 text-muted-foreground" />
                      {isPassword && (
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="text-muted-foreground hover:text-foreground transition-colors"
                          aria-label={showPassword ? "Hide password" : "Show password"}
                        >
                          {showPassword ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </button>
                      )}
                    </div>
                  )}
                </div>
              )
          }
          <FieldDescription>{description}</FieldDescription>
          {fieldError && <FieldError>{fieldError}</FieldError>}
      </Field>
  );
};

export default FormField;
