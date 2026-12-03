"use client";

import Link from "next/link";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  BadgeCheck,
  Building2,
  CalendarClock,
  CheckCircle2,
  KeyRound,
  Loader2,
  Lock,
  Mail,
  Phone,
  Save,
  Shield,
  ShieldCheck,
  User,
} from "lucide-react";
import { toast } from "sonner";

import SectionHeader from "@/components/shared/SectionHeader";
import { FormInput } from "@/components/shared/form/FormInput";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FieldGroup, FieldSet } from "@/components/ui/field";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import {
  useGetMeQuery,
  useUpdateMeMutation,
} from "@/redux/api/authApi";
import { setCurrentUser } from "@/redux/features/authSlice";
import { useAppDispatch } from "@/redux/hooks";
import {
  TUpdateProfileInput,
  updateProfileSchema,
} from "@/validation/auth.validation";

function formatDateTime(value?: string | null) {
  if (!value) return "Not recorded";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Not recorded";
  return date.toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export default function ProfilePage() {
  const dispatch = useAppDispatch();
  const { user: cachedUser } = useCurrentUser();
  const { data, isLoading } = useGetMeQuery();
  const [updateMe, { isLoading: isUpdating }] = useUpdateMeMutation();

  const profile = data?.data ?? cachedUser;

  const methods = useForm<TUpdateProfileInput>({
    resolver: zodResolver(updateProfileSchema),
    values: {
      firstName: profile?.firstName ?? "",
      lastName: profile?.lastName ?? "",
      phone: profile?.phone ?? "",
    },
  });

  const {
    handleSubmit,
    reset,
    formState: { isDirty },
  } = methods;

  const onSubmit = async (values: TUpdateProfileInput) => {
    try {
      const response = await updateMe({
        firstName: values.firstName.trim(),
        lastName: values.lastName?.trim() || null,
        phone: values.phone?.trim() || null,
      }).unwrap();

      if (response?.data) {
        dispatch(setCurrentUser(response.data));
      }

      toast.success(response?.message || "Profile updated successfully");
    } catch (error: any) {
      const message =
        error?.data?.message ||
        error?.data?.errorMessages?.[0]?.message ||
        "Failed to update profile. Please try again.";
      toast.error(message);
    }
  };

  if (isLoading && !profile) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-14 w-72 rounded-xl" />
        <Skeleton className="h-32 w-full rounded-2xl" />
        <div className="grid gap-6 lg:grid-cols-3">
          <Skeleton className="h-96 rounded-2xl lg:col-span-2" />
          <Skeleton className="h-96 rounded-2xl" />
        </div>
      </div>
    );
  }

  const initials =
    profile?.firstName && profile?.lastName
      ? `${profile.firstName[0]}${profile.lastName[0]}`.toUpperCase()
      : profile?.username?.slice(0, 2).toUpperCase() || "U";

  const fullName = [profile?.firstName, profile?.lastName]
    .filter(Boolean)
    .join(" ") || profile?.username || "User";

  const statusTone =
    profile?.status === "ACTIVE"
      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
      : profile?.status === "SUSPENDED"
        ? "bg-destructive/10 text-destructive border-destructive/20"
        : "bg-amber-50 text-amber-700 border-amber-200";

  return (
    <div className="space-y-6">
      <SectionHeader
        title="My Profile"
        description="View your institutional identity, update personal contact details, and manage account security."
        right={
          <Button asChild variant="outline" className="gap-2">
            <Link href="/profile/password">
              <KeyRound className="size-4" />
              Change Password
            </Link>
          </Button>
        }
      />

      {/* Profile Overview Card */}
      <Card className="border-border/70 shadow-2xs">
        <CardContent className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <Avatar className="size-16 border border-primary/15 shadow-xs">
              <AvatarFallback className="bg-primary/10 text-lg font-bold text-primary">
                {initials}
              </AvatarFallback>
            </Avatar>

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl font-bold tracking-tight text-foreground">
                  {fullName}
                </h2>
                {profile?.isSuperAdmin && (
                  <Badge className="gap-1 bg-primary/10 text-primary hover:bg-primary/15 border border-primary/20">
                    <ShieldCheck className="size-3" />
                    Super Admin
                  </Badge>
                )}
                {profile?.status && (
                  <Badge variant="outline" className={statusTone}>
                    {profile.status}
                  </Badge>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="size-3.5" />
                  {profile?.email}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono">
                  <BadgeCheck className="size-3.5" />
                  ID: {profile?.employeeId || "—"}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Building2 className="size-3.5" />
                  {profile?.department
                    ? `${profile.department.name} (${profile.department.code})`
                    : "Central Administration"}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 sm:justify-end">
            {profile?.roles?.map((role) => (
              <Badge key={role} variant="secondary" className="text-xs font-medium">
                {role}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Editable Personal Info */}
        <Card className="border-border/70 shadow-2xs lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base font-semibold">
              Personal Information
            </CardTitle>
            <CardDescription>
              Update your display name and phone number. Institutional identifiers are managed by administration.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            <FormProvider {...methods}>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <FieldSet>
                  <FieldGroup className="grid gap-4 sm:grid-cols-2">
                    <FormInput
                      name="firstName"
                      label="First Name"
                      placeholder="Enter your first name"
                      startIcon={{ icon: User }}
                      disabled={isUpdating}
                    />

                    <FormInput
                      name="lastName"
                      label="Last Name"
                      placeholder="Enter your last name"
                      startIcon={{ icon: User }}
                      disabled={isUpdating}
                    />

                    <div className="sm:col-span-2">
                      <FormInput
                        name="phone"
                        label="Phone Number"
                        placeholder="e.g. +880 1XXX-XXXXXX"
                        startIcon={{ icon: Phone }}
                        disabled={isUpdating}
                      />
                    </div>
                  </FieldGroup>
                </FieldSet>

                <Separator />

                {/* Read-Only Institutional Info */}
                <div className="space-y-3">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                    <Lock className="size-3.5" />
                    Institutional Details (Read-only)
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-lg border border-border/60 bg-muted/40 px-3.5 py-2.5">
                      <span className="block text-[11px] text-muted-foreground">
                        Employee ID
                      </span>
                      <span className="mt-0.5 block font-mono text-sm font-medium text-foreground">
                        {profile?.employeeId || "—"}
                      </span>
                    </div>

                    <div className="rounded-lg border border-border/60 bg-muted/40 px-3.5 py-2.5">
                      <span className="block text-[11px] text-muted-foreground">
                        Username
                      </span>
                      <span className="mt-0.5 block text-sm font-medium text-foreground">
                        @{profile?.username || "—"}
                      </span>
                    </div>

                    <div className="rounded-lg border border-border/60 bg-muted/40 px-3.5 py-2.5">
                      <span className="block text-[11px] text-muted-foreground">
                        Institutional Email
                      </span>
                      <span className="mt-0.5 block truncate text-sm font-medium text-foreground">
                        {profile?.email || "—"}
                      </span>
                    </div>

                    <div className="rounded-lg border border-border/60 bg-muted/40 px-3.5 py-2.5">
                      <span className="block text-[11px] text-muted-foreground">
                        Department
                      </span>
                      <span className="mt-0.5 block truncate text-sm font-medium text-foreground">
                        {profile?.department
                          ? `${profile.department.name} (${profile.department.code})`
                          : "Central Administration"}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    disabled={!isDirty || isUpdating}
                    onClick={() => reset()}
                  >
                    Discard Changes
                  </Button>
                  <Button
                    type="submit"
                    disabled={!isDirty || isUpdating}
                    className="gap-2"
                  >
                    {isUpdating ? (
                      <>
                        <Loader2 className="size-4 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save className="size-4" />
                        Save Changes
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </FormProvider>
          </CardContent>
        </Card>

        {/* Account Security & Access Summary */}
        <div className="space-y-6">
          <Card className="border-border/70 shadow-2xs">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base font-semibold">
                <CalendarClock className="size-4 text-primary" />
                Account Security
              </CardTitle>
              <CardDescription>
                Recent authentication and credential activity.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="space-y-3 text-sm">
                <div className="flex items-start justify-between gap-2 rounded-lg bg-muted/40 p-3">
                  <span className="text-xs text-muted-foreground">Last Login</span>
                  <span className="text-right text-xs font-medium text-foreground">
                    {formatDateTime(profile?.authInfo?.lastLoginAt)}
                  </span>
                </div>

                <div className="flex items-start justify-between gap-2 rounded-lg bg-muted/40 p-3">
                  <span className="text-xs text-muted-foreground">
                    Password Updated
                  </span>
                  <span className="text-right text-xs font-medium text-foreground">
                    {formatDateTime(profile?.authInfo?.passwordChangedAt)}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2 rounded-lg bg-muted/40 p-3">
                  <span className="text-xs text-muted-foreground">
                    Email Verification
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
                    <CheckCircle2 className="size-3.5" />
                    {profile?.authInfo?.emailVerifiedAt ? "Verified" : "Active"}
                  </span>
                </div>
              </div>

              <Button asChild variant="secondary" className="w-full gap-2">
                <Link href="/profile/password">
                  <KeyRound className="size-4" />
                  Update Password
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="border-border/70 shadow-2xs">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base font-semibold">
                <Shield className="size-4 text-primary" />
                Access &amp; Roles
              </CardTitle>
              <CardDescription>
                Roles and permissions assigned to your account.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-1.5">
                {profile?.isSuperAdmin && (
                  <Badge className="bg-primary text-primary-foreground">
                    SUPER_ADMIN
                  </Badge>
                )}
                {profile?.roles?.length ? (
                  profile.roles.map((role) => (
                    <Badge key={role} variant="outline">
                      {role}
                    </Badge>
                  ))
                ) : !profile?.isSuperAdmin ? (
                  <span className="text-xs text-muted-foreground">
                    No custom roles assigned
                  </span>
                ) : null}
              </div>

              <div className="rounded-lg border border-border/60 bg-muted/30 p-3 text-xs text-muted-foreground">
                Effective Permissions:{" "}
                <span className="font-semibold text-foreground">
                  {profile?.isSuperAdmin
                    ? "Full System Access"
                    : `${profile?.permissions?.length || 0} granted`}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
