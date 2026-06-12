/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { Bell, MessageCircle, Upload, Search } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import {
  CustomDialog,
  type FieldConfig,
} from "@/app/custom-components/dialogbox";
import * as Yup from "yup";
import { Button } from "../components/ui/button";

export const LeaveEncashmetFields: FieldConfig[] = [
  {
    name: "days",
    label: "Total Days",
    type: "number",
    validation: Yup.number().min(1, "Total days must be at least 1"),
  },
  {
    name: "amount",
    label: "Amount",
    type: "number",
    validation: Yup.number().min(1, "Amount must be at least 1"),
  },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <header className="w-full flex justify-between items-center gap-4 p-8 py-3 border-b border-border bg-background/95 backdrop-blur-sm">
        {/* Mobile: show logo | Desktop: show search bar */}
        <div className="flex items-center">
          <span className="text-lg font-bold md:hidden">bookly</span>
          <div className="relative hidden md:block max-w-sm w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              placeholder="Search books, people, genres..."
              className="pl-9 h-9 text-sm rounded-xl bg-muted border-0 focus-visible:ring-1 focus-visible:ring-indigo-400 w-full outline-none px-3"
            />
          </div>
        </div>

        <div className="flex items-center gap-1 md:gap-2">
          <div className="hidden md:flex items-center gap-2 w-9 h-9 rounded-full bg-white justify-center text-white text-xs font-semibold">
            <Image
              src="/zyan1.jpg"
              alt="Profile"
              width={36}
              height={36}
              className="rounded-full"
            />
          </div>
          {/* Search icon — mobile only */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden h-9 w-9 rounded-xl"
          >
            <Search className="w-4 h-4" />
          </Button>

          <Button variant="ghost" size="icon" className="h-9 w-9 rounded-xl">
            <MessageCircle className="w-4 h-4" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="relative h-9 w-9 rounded-xl"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full" />
          </Button>

          <Button
            onClick={() => setOpen(true)}
            size="sm"
            className="hidden md:flex h-9 text-xs bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl items-center gap-1.5 px-4"
          >
            <Upload className="w-3.5 h-3.5" />
            Upload Book
          </Button>
        </div>
      </header>
      <CustomDialog
        isOpen={open}
        onClose={() => {
          setOpen(false);
        }}
        title={"Create Leave Encashment"}
        fields={LeaveEncashmetFields}   // ← now resolves correctly
        onSubmit={() => {}}
        OnSubmitTitle="Create Leave Encashment"
        CustomDialogBoxStyle="px-8 py-6 grid grid-cols-1 md:grid-cols-2 gap-5 overflow-y-auto flex-1"
      />
    </>
  );
}
