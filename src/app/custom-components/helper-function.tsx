/* eslint-disable @typescript-eslint/no-explicit-any */
export type FieldType =
  | "text"
  | "date"
  | "select"
  | "checkbox"
  | "checkbox-group"
  | "number";

export interface FieldConfig {
  name: string;
  label: string;
  type: FieldType;
  storeLabel?: boolean;
  placeholder?: string;
  defaultValue?: any;
  validation?: any;
  disabled?: boolean;
  optionGroups?: {
    groupName: string;
    options: { label: string; value: string | number }[];
  }[];
  options?: { label: string; value: string | number }[];
  Icon?: React.ComponentType<React.SVGProps<SVGSVGElement>>;

}
interface FormContentProps {
  fields: FieldConfig[];
  onClose: () => void;
  OnSubmitTitle?: string;
  CustomDialogBoxStyle?: string;
  handleSubmit: () => void;
 
}
export function DialogFormContent({fields, onClose, OnSubmitTitle, CustomDialogBoxStyle, handleSubmit}: FormContentProps) {
  return (
    <>
    <div>
      {
        fields.map((field) => {
          switch (field.type) {
            case "text":
              return (
                <div key={field.name}>
                  <label htmlFor={field.name}>{field.label}</label>
                  <input
                    type="text"
                    id={field.name}
                    name={field.name}
                    placeholder={field.placeholder}
                    defaultValue={field.defaultValue}
                  />
                </div>
              );
          }
        })
      }
    </div>
    </>
  )
}