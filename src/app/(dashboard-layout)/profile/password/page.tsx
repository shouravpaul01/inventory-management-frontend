"use client";

import { useState } from "react";
import Link from "next/link";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  LockKeyhole,
  ShieldCheck,
} from "lucide-react";
import { toast } from "sonner";

import SectionHeader from "@/components/shared/SectionHeader";
import { FormInput } from "@/components/shared/form/FormInput";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FieldGroup, FieldSet } from "@/components/ui/field";
import {
  useChangePasswordMutation,
  useGetMeQuery,
} from "@/redux/api/authApi";
import {
  changePasswordSchema,
  TChangePasswordInput,
} from "@/validation/auth.validation";

export default function ChangePasswordPage() {
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const { data: meData } = useGetMeQuery();
  const [changePassword, { isLoading }] = useChangePasswordMutation();

  const methods = useForm<TChangePasswordInput>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      oldPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (values: TChangePasswordInput) => {
    try {
      const response = await changePassword({
        oldPassword: values.oldPassword,
        newPassword: values.newPassword,
      }).unwrap();

      toast.success(response?.message || "Password updated successfully!");
      methods.reset();
    } catch (error: any) {
      const message =
        error?.data?.message ||
        error?.data?.errorMessages?.[0]?.message ||
        "Failed to change password. Please verify your current password.";
      toast.error(message);
    }
  };

  const lastChangedAt = meData?.data?.authInfo?.passwordChangedAt
    ? new Date(meData.data.authInfo.passwordChangedAt).toLocaleString(undefined, {
        dateStyle: "medium",
        timeStyle: "short",
      })
    : null;

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <Button asChild variant="ghost" size="sm" className="-ml-2 gap-1.5 text-muted-foreground">
          <Link href="/profile">
            <ArrowLeft className="size-4" />
            Back to My Profile
          </Link>
        </Button>
      </div>

      <SectionHeader
        title="Change Password"
        description="Update your account password regularly to keep your institutional access secure."
      />

      <Card className="border-border/70 shadow-2xs">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <KeyRound className="size-5" />
            </div>
            <div>
              <CardTitle className="text-base font-semibold">
                Update Credentials
              </CardTitle>
              <CardDescription>
                {lastChangedAt
                  ? `Last changed on ${lastChangedAt}`
                  : "Enter your current password and choose a new secure password."}
              </CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          <FormProvider {...methods}>
            <form onSubmit={methods.handleSubmit(onSubmit)} className="space-y-6">
              <FieldSet>
                <FieldGroup className="space-y-4">
                  <FormInput
                    name="oldPassword"
                    label="Current Password"
                    type={showCurrent ? "text" : "password"}
                    placeholder="Enter your current password"
                    startIcon={{ icon: LockKeyhole }}
                    disabled={isLoading}
                    endIcon={{
                      icon: showCurrent ? EyeOff : Eye,
                      onClick: () => setShowCurrent((prev) => !prev),
                    }}
                  />

                  <FormInput
                    name="newPassword"
                    label="New Password"
                    type={showNew ? "text" : "password"}
                    placeholder="Minimum 6 characters"
                    startIcon={{ icon: KeyRound }}
                    disabled={isLoading}
                    endIcon={{
                      icon: showNew ? EyeOff : Eye,
                      onClick: () => setShowNew((prev) => !prev),
                    }}
                  />

                  <FormInput
                    name="confirmPassword"
                    label="Confirm New Password"
                    type={showConfirm ? "text" : "password"}
                    placeholder="Re-enter your new password"
                    startIcon={{ icon: ShieldCheck }}
                    disabled={isLoading}
                    endIcon={{
                      icon: showConfirm ? EyeOff : Eye,
                      onClick: () => setShowConfirm((prev) => !prev),
                    }}
                  />
                </FieldGroup>
              </FieldSet>

              <div className="rounded-xl border border-border/60 bg-muted/40 p-4 text-xs text-muted-foreground space-y-1.5">
                <p className="font-semibold text-foreground">
                  Password Requirements
                </p>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="size-3.5 text-emerald-600 shrink-0" />
                  <span>Must be at least 6 characters long</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="size-3.5 text-emerald-600 shrink-0" />
                  <span>Must be different from your current password</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
                <Button asChild type="button" variant="outline" disabled={isLoading}>
                  <Link href="/profile">Cancel</Link>
                </Button>
                <Button type="submit" disabled={isLoading} className="gap-2">
                  {isLoading ? (
                    <>
                      <Loader2 className="size-4 animate-spin" />
                      Updating Password...
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="size-4" />
                      Update Password
                    </>
                  )}
                </Button>
              </div>
            </form>
          </FormProvider>
        </CardContent>
      </Card>
    </div>
  );
}
