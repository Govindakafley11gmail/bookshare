/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useMemo, useState, useRef, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Formik, Field, FieldProps, useFormikContext, getIn } from "formik";
import * as Yup from "yup";

// ─── Types ────────────────────────────────────────────────────────────────────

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
  calculation?: {
    dependsOn: string;
    formula: (value: any) => number;
  };
}

interface CustomDialogProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  fields: FieldConfig[];
  OnSubmitTitle?: string;
  onSubmit: (values: Record<string, any>) => void;
  defaultValues?: Record<string, any>;
  CustomDialogBoxStyle?: string;
}

// ─── Shared style tokens ──────────────────────────────────────────────────────

const INPUT_BASE =
  "h-11 w-full bg-white border border-gray-200 rounded-xl px-4 text-[15px] text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all duration-150";

const LABEL_BASE = "block text-[13px] font-semibold text-gray-700 mb-1.5 tracking-wide";

// ─── FormikSelectField ────────────────────────────────────────────────────────

interface FormikSelectFieldProps {
  name: string;
  options: { label: string; value: any }[];
  storeLabel?: boolean;
  placeholder?: string;
  className?: string;
}

export function FormikSelectField({
  name,
  options,
  storeLabel = false,
  placeholder = "Select option",
  className = "",
}: FormikSelectFieldProps) {
  const { values, setFieldValue } = useFormikContext<any>();
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const fieldValue = getIn(values, name);
  const selectedOption = storeLabel
    ? fieldValue
    : options.find((o) => o.value === fieldValue);

  const handleSelect = (opt: { label: string; value: any }) => {
    setFieldValue(name, storeLabel ? opt : opt.value);
    setOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={wrapperRef} className={`relative w-full ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        className="h-11 w-full bg-white border border-gray-200 rounded-xl px-4 pr-10 text-[15px] text-left text-gray-900 flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all duration-150"
      >
        <span className={`truncate ${selectedOption?.label ? "text-gray-900" : "text-gray-400"}`}>
          {selectedOption?.label || placeholder}
        </span>
        <svg
          className={`h-4 w-4 text-gray-400 transition-transform ${open ? "rotate-180" : ""}`}
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
        </svg>
      </button>

      {open && (
        <div className="absolute z-50 mt-1.5 w-full bg-white border border-gray-200 rounded-xl shadow-xl max-h-56 overflow-y-auto">
          {options.length === 0 && (
            <div className="px-4 py-3 text-sm text-gray-400">No options available</div>
          )}
          {options.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => handleSelect(opt)}
              className="w-full px-4 py-2.5 text-left text-sm hover:bg-violet-50 hover:text-violet-700 truncate transition-colors duration-100"
              title={opt.label}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── FormContent ──────────────────────────────────────────────────────────────

interface FormContentProps {
  fields: FieldConfig[];
  onClose: () => void;
  OnSubmitTitle?: string;
  CustomDialogBoxStyle?: string;
  handleSubmit: () => void;
  errors: Record<string, any>;
  touched: Record<string, any>;
}

function FormContent({
  fields,
  onClose,
  OnSubmitTitle,
  CustomDialogBoxStyle,
  handleSubmit,
  errors,
  touched,
}: FormContentProps) {
  const { values, setFieldValue } = useFormikContext<any>();

  useEffect(() => {
    fields.forEach((field) => {
      if (!field.calculation) return;
      const inputValue = Number(getIn(values, field.calculation.dependsOn) || 0);
      const result = field.calculation.formula(inputValue);
      if (values[field.name] !== result) {
        setFieldValue(field.name, Number(result.toFixed(2)));
      }
    });
  }, [values, fields, setFieldValue]);

  return (
    <>
      {/* Scrollable body */}
      <div className={CustomDialogBoxStyle ?? "flex-1 overflow-y-auto px-6 py-5 space-y-5"}>
        {fields.map((field) => (
          <div key={field.name} className="flex flex-col">
            {field.type !== "checkbox" && field.type !== "checkbox-group" && (
              <label className={LABEL_BASE}>{field.label}</label>
            )}

            {(() => {
              switch (field.type) {
                // ── text ──────────────────────────────────────────────────────
                case "text":
                  return (
                    <div className="relative">
                      <Field name={field.name}>
                        {({ field: f }: FieldProps) => (
                          <>
                            <Input
                              {...f}
                              placeholder={field.placeholder}
                              className={`${INPUT_BASE} ${field.Icon ? "pl-10" : ""}`}
                            />
                            {field.Icon && (
                              <field.Icon
                                className="absolute left-3 top-3 text-gray-400 pointer-events-none"
                                width={18}
                                height={18}
                              />
                            )}
                          </>
                        )}
                      </Field>
                      {errors[field.name] && touched[field.name] && (
                        <p className="text-xs text-red-500 mt-1 ml-0.5">
                          {String(errors[field.name])}
                        </p>
                      )}
                    </div>
                  );

                // ── date ──────────────────────────────────────────────────────
                case "date":
                  return (
                    <div className="relative">
                      <Field name={field.name}>
                        {({ field: f }: FieldProps) => (
                          <>
                            <Input
                              type="date"
                              {...f}
                              className={`${INPUT_BASE} [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-50 hover:[&::-webkit-calendar-picker-indicator]:opacity-100 ${field.Icon ? "pl-10" : ""}`}
                            />
                            {field.Icon && (
                              <field.Icon
                                className="absolute left-3 top-3 text-gray-400 pointer-events-none"
                                width={18}
                                height={18}
                              />
                            )}
                          </>
                        )}
                      </Field>
                      {errors[field.name] && touched[field.name] && (
                        <p className="text-xs text-red-500 mt-1 ml-0.5">
                          {String(errors[field.name])}
                        </p>
                      )}
                    </div>
                  );

                // ── select ────────────────────────────────────────────────────
                case "select":
                  return (
                    <FormikSelectField
                      name={field.name}
                      options={field.options || []}
                      storeLabel={field.storeLabel}
                      placeholder={`Select ${field.label}`}
                    />
                  );

                // ── checkbox (toggle) ─────────────────────────────────────────
                case "checkbox":
                  return (
                    <Field name={field.name}>
                      {({ field: f }: FieldProps) => (
                        <div
                          className="flex items-center gap-3 cursor-pointer select-none"
                          onClick={() => setFieldValue(field.name, !f.value)}
                        >
                          <div
                            className={`w-10 h-5.5 flex items-center rounded-full px-0.5 transition-colors duration-200 ${
                              f.value ? "bg-violet-600" : "bg-gray-200"
                            }`}
                            style={{ height: "22px", width: "42px" }}
                          >
                            <div
                              className={`bg-white w-4 h-4 rounded-full shadow-sm transform transition-transform duration-200 ${
                                f.value ? "translate-x-5" : "translate-x-0"
                              }`}
                            />
                          </div>
                          <span className="text-[15px] font-medium text-gray-800">
                            {field.label}
                          </span>
                        </div>
                      )}
                    </Field>
                  );

                // ── checkbox-group (pill tags) ─────────────────────────────────
                case "checkbox-group":
                  return (
                    <Field name={field.name}>
                      {({ field: f }: FieldProps) => {
                        const valueArray: string[] = Array.isArray(f.value) ? f.value : [];
                        return (
                          <div className="space-y-4">
                            {field.optionGroups?.map((group) => (
                              <div key={group.groupName}>
                                {group.groupName && (
                                  <p className="text-xs text-gray-400 font-medium mb-2 uppercase tracking-widest">
                                    {group.groupName}
                                  </p>
                                )}
                                <div className="flex flex-wrap gap-2">
                                  {group.options.map((opt: any) => {
                                    const checked = valueArray.includes(opt.value as string);
                                    return (
                                      <button
                                        key={opt.value}
                                        type="button"
                                        onClick={() => {
                                          setFieldValue(
                                            field.name,
                                            checked
                                              ? valueArray.filter((v) => v !== opt.value)
                                              : [...valueArray, opt.value],
                                          );
                                        }}
                                        className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-150 ${
                                          checked
                                            ? "bg-violet-600 border-violet-600 text-white shadow-sm"
                                            : "bg-white border-gray-200 text-gray-600 hover:border-violet-300 hover:text-violet-600"
                                        }`}
                                      >
                                        {opt.label}
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                            ))}
                          </div>
                        );
                      }}
                    </Field>
                  );

                // ── number ────────────────────────────────────────────────────
                case "number":
                  return (
                    <div className="relative">
                      <Field name={field.name}>
                        {({ field: f }: FieldProps) => (
                          <>
                            <Input
                              type="number"
                              {...f}
                              value={f.value ?? ""}
                              disabled={field.disabled}
                              onChange={(e) =>
                                setFieldValue(
                                  field.name,
                                  e.target.value === "" ? undefined : Number(e.target.value),
                                )
                              }
                              placeholder={field.placeholder}
                              className={`${INPUT_BASE} ${field.Icon ? "pl-10" : ""} ${
                                field.disabled ? "bg-gray-50 text-gray-400 cursor-not-allowed" : ""
                              }`}
                            />
                            {field.Icon && (
                              <field.Icon
                                className="absolute left-3 top-3 text-gray-400 pointer-events-none"
                                width={18}
                                height={18}
                              />
                            )}
                          </>
                        )}
                      </Field>
                      {errors[field.name] && touched[field.name] && (
                        <p className="text-xs text-red-500 mt-1 ml-0.5">
                          {String(errors[field.name])}
                        </p>
                      )}
                    </div>
                  );

                default:
                  return null;
              }
            })()}
          </div>
        ))}
      </div>

      {/* Fixed footer */}
      <DialogFooter className="flex justify-end gap-3 px-6 py-4 border-t border-gray-100 flex-shrink-0 bg-white">
        <Button
          type="button"
          variant="outline"
          onClick={onClose}
          className="h-11 px-5 rounded-xl border border-gray-200 text-gray-600 font-semibold text-[15px] hover:bg-gray-50 transition-colors duration-150"
        >
          Cancel
        </Button>
        <Button
          type="button"
          onClick={handleSubmit}
          className="h-11 px-6 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-semibold text-[15px] shadow-md shadow-violet-200 transition-all duration-150 flex items-center gap-2"
        >
          {/* Upload icon */}
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
          </svg>
          {OnSubmitTitle}
        </Button>
      </DialogFooter>
    </>
  );
}

// ─── CustomDialog ─────────────────────────────────────────────────────────────

export function CustomDialog({
  isOpen,
  onClose,
  title,
  fields,
  onSubmit,
  OnSubmitTitle = "Publish",
  defaultValues = {},
  CustomDialogBoxStyle,
}: CustomDialogProps) {
  const initialValues = useMemo(
    () =>
      fields.reduce(
        (acc, f) => ({
          ...acc,
          [f.name]:
            defaultValues[f.name] ??
            (f.type === "checkbox" ? false : f.type === "number" ? undefined : ""),
        }),
        {} as Record<string, any>,
      ),
    [fields, defaultValues],
  );

  const validationSchema = useMemo(
    () =>
      Yup.object(
        fields.reduce(
          (acc, f) => {
            if (f.validation) acc[f.name] = f.validation;
            return acc;
          },
          {} as Record<string, any>,
        ),
      ),
    [fields],
  );

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent
        className="fixed top-1/2 left-1/2 z-50 w-full -translate-x-1/2 -translate-y-1/2 bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden transition-all duration-300 p-0 max-h-[90vh] flex flex-col"
        style={{ maxWidth: "480px" }}
      >
        {/* Header — clean white with violet accent on title */}
        <div className="px-6 pt-6 pb-4 flex-shrink-0 border-b border-gray-100">
          <DialogTitle className="text-[22px] font-bold text-gray-900 tracking-tight m-0">
            {title}
          </DialogTitle>
        </div>

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={(values) => {
            onSubmit(values);
            onClose();
          }}
        >
          {({ errors, touched, handleSubmit }) => (
            <FormContent
              fields={fields}
              onClose={onClose}
              OnSubmitTitle={OnSubmitTitle}
              CustomDialogBoxStyle={
                CustomDialogBoxStyle ??
                "flex-1 overflow-y-auto px-6 py-5 space-y-5"
              }
              handleSubmit={handleSubmit}
              errors={errors}
              touched={touched}
            />
          )}
        </Formik>
      </DialogContent>
    </Dialog>
  );
}