import React from 'react';
import {Field, FieldLabel, FieldDescription, FieldError} from "@/components/ui/field";
import {Input} from "@/components/ui/input";
import {Select, SelectTrigger, SelectValue, SelectContent, SelectItem} from "@/components/ui/select";
import {SelectItemType} from "@/lib/types/common";
import {Checkbox} from "@/components/ui/checkbox";
import {cn} from "@/lib/utils";

interface FormFieldProps {
    label: string;
    inputId: string;
    description?: string;
    placeholder?: string;
    error?: string;
    required?: boolean;
    isSelect?: boolean;
    isCheckBox?: boolean;
    isPassword?: boolean;
    isEmail?: boolean;
    selectItems?: SelectItemType[];
    orientation?: "vertical" | "horizontal" | "responsive";
    className?: string;
}

const FormField = ({label,inputId,description,error,required, isSelect, placeholder, selectItems, isPassword, isEmail, orientation, isCheckBox,className}:FormFieldProps) => {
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
              !isSelect && !isCheckBox &&    <Input id={inputId} autoComplete="off" aria-invalid placeholder={placeholder} required={required}  type={isPassword? "password" : isEmail? "email":"text"} />
          }
          <FieldDescription>{description}</FieldDescription>
          <FieldError>{error}</FieldError>
      </Field>
  );
};

export default FormField;
