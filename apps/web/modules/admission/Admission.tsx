"use client";

import { useEffect, useRef, useState } from "react";
import {
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Loader2,
} from "lucide-react";
import { AdmissionStepNav } from "./AdmissionStepNav";
import { AdmissionTicket } from "./AdmissionTicket";
import { AdmissionHero } from "./AdmissionHero";
import { FLOOD_COVER_MS } from "./CoffeeFlood";
import { ADMISSION_STEP_META, ADMISSION_STEPS } from "./admission-constants";
import { InputField } from "./InputField";
import { TileGroup } from "./TileGroup";
import { MultiTileGroup } from "./MultiTileGroup";
import { ReviewSection } from "./ReviewSection";
import { ReviewRow } from "./ReviewRow";
import { useForm } from "@tanstack/react-form-nextjs";
import {
  APIResponse,
  CoursesList,
  CreateStudentAdmission,
  createStudentAdmissionRequest,
  ImageUploadResponse,
  StudentAdmissionResponse,
} from "@repo/types";
import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";
import { toast } from "sonner";
import axios from "axios";
import { mapFieldErrors } from "@/utils/api";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/auth";
import { useAdmissionStore } from "@/store/useAdmissionStore";
import { useCoffeeFlood } from "@/store/useCoffeeFlood";
import { useRouter } from "next/navigation";
import { BsDatePicker } from "@/components/bs-date-picker";
import { bsToAdString } from "@/lib/bs-date";
import {
  admissionBoxInputClass,
  admissionCalloutClass,
  admissionErrorClass,
  admissionHintClass,
  admissionPhotoDropClass,
  admissionWizardShellClass,
  // admissionInputClass,
  admissionInputErrorBorder,
  admissionInputNormalBorder,
  admissionLabelClass,
  admissionPrimaryBtnClass,
  admissionSecondaryBtnClass,
} from "./admission-styles";

interface FieldError {
  fullName?: string;
  dobAD?: string;
  dobBS?: string;
  gender?: string;
  phone?: string;
  // email?: string;
  address?: string;
  guardianName?: string;
  guardianPhone?: string;
  courses?: string;
  source?: string;
  // claimedAmount?: string;
  photoUrl?: string;
  shift?: string;
  shiftTime?: string;
}

const FIELD_STEP_MAP: Record<keyof FieldError, number> = {
  fullName: 0,
  dobAD: 0,
  dobBS: 0,
  gender: 0,
  phone: 0,
  // email: 0,
  address: 0,
  photoUrl: 0,

  guardianName: 1,
  guardianPhone: 1,

  courses: 2,
  source: 2,
  // claimedAmount: 2,
  shift: 2,
  shiftTime: 2,
};

const SOURCES = [
  { value: "facebook", label: "Facebook" },
  { value: "tiktok", label: "TikTok" },
  { value: "instagram", label: "Instagram" },
  { value: "referral", label: "Referral" },
  { value: "inperson", label: "In Person" },
] as const;

const GENDERS = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
  { value: "other", label: "Other" },
] as const;

type ValidateStepData = Omit<CreateStudentAdmission, "dobBS"> & {
  dobBS: string;
  dobAD: string;
};

function validateStep(step: number, data: ValidateStepData): FieldError {
  const errors: FieldError = {};

  if (step === 0) {
    if (!data.fullName.trim()) errors.fullName = "Full name is required";
    if (!data.dobBS) errors.dobBS = "Date of birth is required";
    if (!data.dobAD) errors.dobAD = "Date of birth is required";
    if (!data.gender) errors.gender = "Please select a gender";
    if (!data.phone.trim()) errors.phone = "Phone number is required";
    else if (!/^\+?[\d\s\-()]{7,15}$/.test(data.phone))
      errors.phone = "Enter a valid phone number";
    // if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    //   errors.email = "Enter a valid email address";
    if (!data.address.trim()) errors.address = "Address is required";
    // if (!data.photoUrl.trim()) errors.photoUrl = "Photo is required";
  }

  if (step === 1) {
    if (!data.guardianName.trim())
      errors.guardianName = "Guardian name is required";
    if (!data.guardianPhone.trim())
      errors.guardianPhone = "Guardian phone is required";
    else if (!/^\+?[\d\s\-()]{7,15}$/.test(data.guardianPhone))
      errors.guardianPhone = "Enter a valid phone number";
  }

  if (step === 2) {
    if (!data.courses.length)
      errors.courses = "Please select at least one course";
    if (!data.source) errors.source = "Please select how you heard about us";
    if (!data.shift) errors.shift = "Please select a shift";
    if (!data.shiftTime) errors.shiftTime = "Please enter a shift time";
    // if (!String(data.claimedAmount).trim())
    //   errors.claimedAmount = "Please enter an amount";
    // else if (
    //   isNaN(Number(data.claimedAmount)) ||
    //   Number(data.claimedAmount) < 0
    // )
    //   errors.claimedAmount = "Enter a valid amount";
  }

  return errors;
}

type Props = {
  courses: Extract<CoursesList, { success: true }>["data"];
  /** The account's name, prefilled into Full Name (still editable). */
  defaultName?: string;
};
export default function AdmissionPage({ courses, defaultName }: Props) {
  const user = useAuthStore((state) => state.user);
  const [currentStep, setCurrentStep] = useState(0);
  const wizardRef = useRef<HTMLDivElement>(null);
  const shownStep = useRef(currentStep);
  const [errors, setErrors] = useState<Partial<FieldError>>({});
  const [photo, setPhoto] = useState<{
    url: string;
    publicID: string;
    fileName: string;
  }>();
  const [dobAD, setDobAD] = useState("");
  const setSubmittedStudent = useAdmissionStore((s) => s.setSubmittedStudent);
  const router = useRouter();
  const cupRef = useRef<HTMLDivElement>(null);
  const submitRef = useRef<HTMLButtonElement>(null);
  const pourCoffee = useCoffeeFlood((s) => s.pour);
  // Accepted, and the coffee is rising over the form.
  const [flooding, setFlooding] = useState(false);
  const flood = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(flood.current), []);

  /** The cup's rim, or the submit button when the cup is out of view (64px
   *  is the header). */
  function pourSource() {
    const cup = cupRef.current?.getBoundingClientRect();
    if (cup && cup.top >= 64 && cup.bottom <= window.innerHeight) {
      return { x: cup.left + cup.width * 0.1, y: cup.top + cup.height * 0.24 };
    }
    const button = submitRef.current?.getBoundingClientRect();
    return {
      x: button ? button.left + button.width / 2 : window.innerWidth / 2,
      y: Math.min(button?.bottom ?? Infinity, window.innerHeight),
    };
  }

  const { mutate, isPending, reset } = useMutation({
    mutationFn: async (data: CreateStudentAdmission) => {
      const res = await api.post<StudentAdmissionResponse>(
        "/students/admission",
        data,
      );
      return res.data;
    },
    onSuccess: (result) => {
      setSubmittedStudent({
        fullName: getFieldValue("fullName"),
        dob: getFieldValue("dobBS"),
        gender: getFieldValue("gender"),
        phone: getFieldValue("phone"),
        address: getFieldValue("address"),
        guardianName: getFieldValue("guardianName"),
        guardianPhone: getFieldValue("guardianPhone"),
        source: getFieldValue("source"),
        shift: getFieldValue("shift") as "morning" | "day" | "evening",
        shiftTime: getFieldValue("shiftTime"),
        courses: getFieldValue("courses").map(
          (id) => courses.find((c) => c.id === id)?.name ?? id,
        ),
        photoURL: getFieldValue("photoUrl") ?? null,
        referenceNo: result.data.referenceNo,
        fiscalYear: result.data.fiscalYear,
        createdAt: result.data.createdAt,
        status: "pending",
        email: user?.email ?? "",
      });

      const finish = () => {
        toast.success(result.message);
        setPhoto({ url: "", publicID: "", fileName: "" });
        // Not a step to scroll to: that would carry on into the next page.
        shownStep.current = 0;
        setCurrentStep(0);

        resetForm();
        reset();
        router.push("/admission/success");
      };
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        finish();
        return;
      }
      // The form stays as it is until the coffee has covered it.
      router.prefetch("/admission/success");
      setFlooding(true);
      pourCoffee(pourSource());
      flood.current = setTimeout(finish, FLOOD_COVER_MS);
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        const data = error.response?.data as APIResponse;
        if (data.errors) {
          const mapped = mapFieldErrors(data);
          setErrors(mapped);

          // find first field with error
          const firstField = Object.keys(mapped)[0] as keyof FieldError;

          if (firstField && FIELD_STEP_MAP[firstField] !== undefined) {
            setCurrentStep(FIELD_STEP_MAP[firstField]);
          }

          toast.error("Please fix the highlighted fields");
          return;
        }
      }
      toast.error(error.message || "something went wrong");
    },
  });

  const {
    Field: FormField,
    Subscribe,
    reset: resetForm,
    handleSubmit,
    getFieldValue,
    setFieldValue,
    setFieldMeta,
  } = useForm({
    defaultValues: {
      fullName: defaultName?.trim() ?? "",
      phone: "",
      source: "" as CreateStudentAdmission["source"],
      // email: user?.email ?? "",
      dobBS: "",
      dobAD: "",
      gender: "" as CreateStudentAdmission["gender"],
      guardianName: "",
      guardianPhone: "",
      courses: [] as string[],
      address: "",
      // claimedAmount: null as number | null,
      photoUrl: null as string | null,
      shift: "" as CreateStudentAdmission["shift"],
      shiftTime: "",
    },
    validators: {
      onSubmit: createStudentAdmissionRequest,
    },
    listeners: {
      // A field's error goes as soon as the field is changed.
      onChange: ({ fieldApi }) => {
        const name = fieldApi.name as keyof FieldError;
        setErrors((prev) =>
          prev[name] ? { ...prev, [name]: undefined } : prev,
        );
      },
    },
    onSubmit: ({ value }) => {
      mutate({
        ...value,
        // claimedAmount: value.claimedAmount ?? 0,
      });
    },
    onSubmitInvalid: ({ formApi }) => {
      const errors = formApi.state.errors;
      // console.error("errors: ", errors);

      if (!errors?.length) return;

      const firstErrorObj = errors[0];

      if (!firstErrorObj) return;
      const firstField = Object.keys(firstErrorObj)[0] as keyof FieldError;

      if (firstField && FIELD_STEP_MAP[firstField] !== undefined) {
        setCurrentStep(FIELD_STEP_MAP[firstField]);
      }
      setFieldMeta(firstField, (prev) => ({
        ...prev,
        isTouched: true,
      }));

      toast.error("Please fix the highlighted fields");
    },
  });

  const { mutate: uploadImage, isPending: isUploadingImage } = useMutation({
    mutationFn: async (data: FormData) => {
      const res = await api.post<ImageUploadResponse>("/uploads", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return res.data;
    },
    onSuccess: (result) => {
      toast.success(result.message);
      setPhoto((prev) => ({
        url: result.data.imageUrl,
        publicID: result.data.imagePublicID,
        fileName: prev?.fileName || "",
      }));
      setFieldValue("photoUrl", result.data.imageUrl);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    if (!file) return;

    // show local preview instantly
    const reader = new FileReader();
    reader.onload = (ev) => {
      setPhoto({
        url: ev.target?.result as string,
        publicID: "",
        fileName: file.name,
      });
    };
    reader.readAsDataURL(file);

    // fire upload simultaneously
    const formData = new FormData();
    formData.append("image", file);
    uploadImage(formData);
  };

  const goNext = () => {
    const stepErrors = validateStep(currentStep, {
      fullName: getFieldValue("fullName"),
      dobBS: getFieldValue("dobBS"),
      dobAD: getFieldValue("dobAD"),
      gender: getFieldValue("gender"),
      phone: getFieldValue("phone"),
      // email: getFieldValue("email"),
      address: getFieldValue("address"),
      guardianName: getFieldValue("guardianName"),
      guardianPhone: getFieldValue("guardianPhone"),
      courses: getFieldValue("courses"),
      source: getFieldValue("source"),
      // claimedAmount: getFieldValue("claimedAmount"),
      photoUrl: photo?.url ?? "",
      shift: getFieldValue("shift"),
      shiftTime: getFieldValue("shiftTime"),
    });
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    setErrors({});
    setTimeout(() => {
      setCurrentStep((s) => s + 1);
    }, 0);
  };

  const goBack = () => {
    setErrors({});
    setCurrentStep((s) => s - 1);
  };

  /** Back to a step that's already filled in. */
  const goToStep = (step: number) => {
    setErrors({});
    setCurrentStep(step);
  };

  const courseNames = (ids: string[]) =>
    ids
      .map((id) => courses.find((c) => c.id === id)?.name ?? id)
      .map((name) => name.charAt(0).toUpperCase() + name.slice(1))
      .join(", ");

  const sourceLabel =
    SOURCES.find((s) => s.value === getFieldValue("source"))?.label ??
    getFieldValue("source");
  const genderLabel =
    GENDERS.find((g) => g.value === getFieldValue("gender"))?.label ??
    getFieldValue("gender");

  // const amount = getFieldValue("claimedAmount");

  // Steps differ in height, so a new one could open with its fields already
  // scrolled past. Bring its top back into view.
  useEffect(() => {
    if (shownStep.current === currentStep) return;
    shownStep.current = currentStep;
    const wizard = wizardRef.current;
    if (wizard && wizard.getBoundingClientRect().top < 0) {
      wizard.scrollIntoView({ block: "start" });
    }
  }, [currentStep]);

  // ── Form ──
  return (
    <main className="overflow-x-clip bg-paper pt-10 pb-20 font-site sm:pt-14 sm:pb-28">
      <div className="container-page">
        <div className="mx-auto w-full max-w-6xl">
          <AdmissionHero />

          <div
            ref={wizardRef}
            inert={flooding}
            className={cn(admissionWizardShellClass, "scroll-mt-4")}
          >
            <div className="lg:order-1">
              <Subscribe selector={(state) => state.values}>
                {(values) => (
                  <AdmissionTicket
                    details={{
                      name: values.fullName.trim(),
                      photo: photo?.url,
                      born: values.dobBS,
                      phone: values.phone,
                      address: values.address,
                      guardian: values.guardianName,
                      courses: courseNames(values.courses),
                      shift: values.shift
                        ? `${values.shift.charAt(0).toUpperCase()}${values.shift.slice(1)}, ${values.shiftTime}`
                        : "",
                    }}
                    currentStep={currentStep}
                    sending={isPending || flooding}
                    cupRef={cupRef}
                  />
                )}
              </Subscribe>
            </div>

            <div className="flex min-w-0 flex-col">
              <AdmissionStepNav currentStep={currentStep} onStep={goToStep} />
              {/* key: each step's heading rises in. */}
              <div key={currentStep} className="mt-8 mb-10 sm:mt-10 sm:mb-12">
                <h2 className="display animate-rise text-6xl text-ink sm:text-7xl xl:text-8xl">
                  {ADMISSION_STEP_META[currentStep].title}{" "}
                  <em>{ADMISSION_STEP_META[currentStep].accent}</em>
                </h2>
                <p
                  className="animate-rise mt-4 max-w-md text-[0.9375rem] leading-relaxed text-ink-muted"
                  style={{ "--i": 2 } as React.CSSProperties}
                >
                  {ADMISSION_STEP_META[currentStep].description}
                </p>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();

                  if (currentStep !== ADMISSION_STEPS.length - 1) {
                    return;
                  }

                  handleSubmit();
                }}
                onKeyDown={(e) => {
                  if (
                    e.key === "Enter" &&
                    currentStep !== ADMISSION_STEPS.length - 1
                  ) {
                    e.preventDefault();
                  }
                }}
                className="flex flex-1 flex-col"
              >
                <div className="flex-1">
                  {/* Step 0 — Personal */}
                  <div
                    className={cn(
                      "animate-rise flex flex-col gap-5",
                      currentStep === 0 ? "" : "hidden",
                    )}
                  >
                    <div className="grid grid-cols-1 gap-x-10 gap-y-9 sm:grid-cols-2">
                      <FormField name="fullName">
                        {(field) => {
                          const fieldError =
                            field.state.meta.errors[0]?.message;
                          const mergedError = fieldError ?? errors.fullName;
                          return (
                            <div className="sm:col-span-2">
                              <InputField
                                label="Full Name"
                                required
                                placeholder="e.g. Aarav Sharma"
                                value={field.state.value}
                                onChange={(e) =>
                                  field.handleChange(e.target.value)
                                }
                                error={mergedError}
                              />
                            </div>
                          );
                        }}
                      </FormField>

                      <div className="grid grid-cols-1 gap-x-10 gap-y-9 sm:grid-cols-2 sm:col-span-2">
                        <FormField name="dobBS">
                          {(field) => {
                            const fieldError =
                              field.state.meta.errors[0]?.message;
                            const mergedError = fieldError ?? errors.dobBS;

                            return (
                              <div className="flex flex-col gap-1.5">
                                <span className={admissionLabelClass}>
                                  Date of Birth (BS){" "}
                                  <span className="text-clay-deep">*</span>
                                </span>
                                <BsDatePicker
                                  fieldClassName={cn(
                                    admissionBoxInputClass,
                                    // The field is a div, so :focus styles
                                    // need focus-within.
                                    mergedError
                                      ? cn(
                                          admissionInputErrorBorder,
                                          "focus-within:border-red-700",
                                        )
                                      : cn(
                                          admissionInputNormalBorder,
                                          "focus-within:border-ink",
                                        ),
                                  )}
                                  value={field.state.value}
                                  onChange={(bsValue: string) => {
                                    field.handleChange(bsValue);
                                    try {
                                      const adValue = bsToAdString(bsValue);
                                      setDobAD(adValue);
                                      setFieldValue("dobAD", adValue);
                                    } catch {
                                      setDobAD("");
                                      setFieldValue("dobAD", "");
                                    }
                                  }}
                                />
                                {mergedError ? (
                                  <p className={admissionErrorClass}>
                                    {mergedError}
                                  </p>
                                ) : null}
                              </div>
                            );
                          }}
                        </FormField>

                        <FormField name="dobAD">
                          {(field) => {
                            const fieldError =
                              field.state.meta.errors[0]?.message;
                            const mergedError = fieldError ?? errors.dobBS;
                            return (
                              <div className="flex flex-col gap-1.5">
                                <label
                                  htmlFor="admission-dob-ad"
                                  className={admissionLabelClass}
                                >
                                  Date of Birth (AD)
                                  <span
                                    className={cn(
                                      admissionHintClass,
                                      "ml-2 tracking-normal normal-case",
                                    )}
                                  >
                                    Auto-converted
                                  </span>
                                </label>
                                <div className="relative">
                                  <input
                                    id="admission-dob-ad"
                                    type="date"
                                    disabled
                                    value={dobAD}
                                    onChange={(e) => {
                                      setDobAD(e.target.value);
                                      field.handleChange(e.target.value);
                                    }}
                                    className={cn(
                                      admissionBoxInputClass,
                                      admissionInputNormalBorder,
                                      !dobAD && "text-ink-muted/50",
                                    )}
                                  />
                                </div>
                                {mergedError ? (
                                  <p className={admissionErrorClass}>
                                    {mergedError}
                                  </p>
                                ) : null}
                              </div>
                            );
                          }}
                        </FormField>
                      </div>

                      <FormField name="gender">
                        {(field) => {
                          const fieldError =
                            field.state.meta.errors[0]?.message;
                          const mergedError = fieldError ?? errors.gender;
                          return (
                            <div className="sm:col-span-2">
                              <TileGroup
                                label="Gender"
                                options={GENDERS}
                                value={field.state.value}
                                onChange={(v) =>
                                  field.handleChange(
                                    v as CreateStudentAdmission["gender"],
                                  )
                                }
                                error={mergedError}
                                required
                              />
                            </div>
                          );
                        }}
                      </FormField>
                      <FormField name="phone">
                        {(field) => {
                          const fieldError =
                            field.state.meta.errors[0]?.message;
                          const mergedError = fieldError ?? errors.phone;
                          return (
                            <InputField
                              label="Phone"
                              required
                              type="tel"
                              placeholder="98XXXXXXXX"
                              value={field.state.value}
                              onChange={(e) =>
                                field.handleChange(e.target.value)
                              }
                              error={mergedError}
                            />
                          );
                        }}
                      </FormField>

                      <InputField
                        label="Email"
                        type="email"
                        placeholder="optional"
                        value={user?.email ?? ""}
                        disabled
                      />
                      <FormField name="address">
                        {(field) => {
                          const fieldError =
                            field.state.meta.errors[0]?.message;
                          const mergedError = fieldError ?? errors.address;
                          return (
                            <div className="sm:col-span-2">
                              <div className="flex flex-col gap-1.5">
                                <label
                                  htmlFor="admission-address"
                                  className={admissionLabelClass}
                                >
                                  Address{" "}
                                  <span className="text-clay-deep">*</span>
                                </label>
                                <div className="relative">
                                  <textarea
                                    id="admission-address"
                                    aria-invalid={
                                      mergedError ? true : undefined
                                    }
                                    rows={2}
                                    placeholder="Street, City, District"
                                    value={field.state.value}
                                    onChange={(e) =>
                                      field.handleChange(e.target.value)
                                    }
                                    className={cn(
                                      admissionBoxInputClass,
                                      "resize-none",
                                      mergedError
                                        ? admissionInputErrorBorder
                                        : admissionInputNormalBorder,
                                    )}
                                  />
                                </div>
                                {mergedError ? (
                                  <p className={admissionErrorClass}>
                                    {mergedError}
                                  </p>
                                ) : null}
                              </div>
                            </div>
                          );
                        }}
                      </FormField>

                      {/* Photo upload */}
                      <FormField name="photoUrl">
                        {(field) => {
                          const fieldError =
                            field.state.meta.errors[0]?.message;
                          const mergedError = fieldError ?? errors.photoUrl;
                          return (
                            <div className="sm:col-span-2">
                              <span className={admissionLabelClass}>
                                Photo
                                <span
                                  className={cn(
                                    admissionHintClass,
                                    "ml-2 tracking-normal normal-case",
                                  )}
                                >
                                  Optional
                                </span>
                              </span>
                              <label className={admissionPhotoDropClass}>
                                <span
                                  className={cn(
                                    "grid h-24 w-[4.75rem] shrink-0 place-items-center overflow-hidden text-ink-muted transition-colors duration-300 group-hover/photo:text-ink",
                                    (!photo?.url || isUploadingImage) &&
                                      "border border-dashed border-ink/35 group-hover/photo:border-ink",
                                  )}
                                >
                                  {isUploadingImage ? (
                                    <Loader2 className="size-5 animate-spin" />
                                  ) : photo?.url ? (
                                    // eslint-disable-next-line @next/next/no-img-element
                                    <img
                                      src={photo.url}
                                      alt="Preview"
                                      className="size-full object-cover"
                                    />
                                  ) : (
                                    <Camera
                                      className="size-6"
                                      strokeWidth={1.25}
                                    />
                                  )}
                                </span>

                                <div className="min-w-0">
                                  <p className="truncate font-display text-2xl text-ink">
                                    {isUploadingImage
                                      ? "Uploading..."
                                      : photo?.url
                                        ? photo.fileName
                                        : "Upload a passport photo"}
                                  </p>
                                  <p className={admissionHintClass}>
                                    JPG or PNG · max 5MB · optional
                                  </p>
                                </div>
                                <input
                                  type="file"
                                  accept="image/*"
                                  className="sr-only"
                                  onChange={handlePhotoChange}
                                  disabled={isUploadingImage}
                                />
                              </label>
                              {mergedError ? (
                                <p className={admissionErrorClass}>
                                  {mergedError}
                                </p>
                              ) : null}
                            </div>
                          );
                        }}
                      </FormField>
                    </div>
                  </div>

                  {/* Step 1 — Guardian */}
                  <div
                    className={cn(
                      "animate-rise flex flex-col gap-5",
                      currentStep === 1 ? "" : "hidden",
                    )}
                  >
                    <div className="grid grid-cols-1 gap-x-10 gap-y-9 sm:grid-cols-2">
                      <FormField name="guardianName">
                        {(field) => {
                          const fieldError =
                            field.state.meta.errors[0]?.message;
                          const mergedError = fieldError ?? errors.guardianName;
                          return (
                            <div className="sm:col-span-2">
                              <InputField
                                label="Guardian Full Name"
                                required
                                placeholder="e.g. Ramesh Sharma"
                                value={field.state.value}
                                onChange={(e) =>
                                  field.handleChange(e.target.value)
                                }
                                error={mergedError}
                              />
                            </div>
                          );
                        }}
                      </FormField>
                      <FormField name="guardianPhone">
                        {(field) => {
                          const fieldError =
                            field.state.meta.errors[0]?.message;
                          const mergedError = (fieldError ??
                            errors.guardianPhone) as string;
                          return (
                            <div className="sm:col-span-2">
                              <InputField
                                label="Guardian Phone"
                                required
                                type="tel"
                                placeholder="+977 98XXXXXXXX"
                                value={field.state.value}
                                onChange={(e) =>
                                  field.handleChange(e.target.value)
                                }
                                error={mergedError}
                              />
                            </div>
                          );
                        }}
                      </FormField>
                    </div>
                  </div>

                  {/* Step 2 — Course */}
                  <div
                    className={cn(
                      "animate-rise flex flex-col gap-10",
                      currentStep === 2 ? "" : "hidden",
                    )}
                  >
                    <FormField name="courses">
                      {(field) => {
                        const fieldError = field.state.meta.errors[0]?.message;
                        const mergedError = fieldError ?? errors.courses;
                        return (
                          <MultiTileGroup
                            label="Select Course(s)"
                            options={courses.map((c) => ({
                              value: c.id,
                              label: c.name,
                            }))}
                            value={field.state.value}
                            onChange={(v) => {
                              field.handleChange(v);
                              if (mergedError)
                                setErrors((prev) => ({ ...prev, courses: "" }));
                            }}
                            error={mergedError}
                            required
                          />
                        );
                      }}
                    </FormField>
                    <FormField name="source">
                      {(field) => {
                        const fieldError = field.state.meta.errors[0]?.message;
                        const mergedError = fieldError ?? errors.source;
                        return (
                          <TileGroup
                            label="How did you hear about us?"
                            options={[...SOURCES]}
                            value={field.state.value}
                            onChange={(v) =>
                              field.handleChange(
                                v as CreateStudentAdmission["source"],
                              )
                            }
                            error={mergedError}
                            required
                          />
                        );
                      }}
                    </FormField>

                    {/* Shift */}
                    <FormField name="shift">
                      {(field) => {
                        const fieldError = field.state.meta.errors[0]?.message;
                        const mergedError = fieldError ?? errors.shift;
                        return (
                          <TileGroup
                            label="Shift"
                            options={[
                              { value: "morning", label: "Morning" },
                              { value: "day", label: "Day" },
                              { value: "evening", label: "Evening" },
                            ]}
                            value={field.state.value}
                            onChange={(v) => {
                              field.handleChange(
                                v as CreateStudentAdmission["shift"],
                              );
                              // auto-fill shiftTime based on selection
                              const timeMap: Record<string, string> = {
                                morning: "8:00–10:00 AM",
                                day: "11:00 AM–1:00 PM",
                                evening: "6:00–8:00 PM",
                              };
                              setFieldValue(
                                "shiftTime",
                                timeMap[v as string] ?? "",
                              );
                            }}
                            error={mergedError}
                            required
                          />
                        );
                      }}
                    </FormField>

                    {/* Shift Time */}
                    <FormField name="shiftTime">
                      {(field) => {
                        const fieldError = field.state.meta.errors[0]?.message;
                        const mergedError = fieldError ?? errors.shiftTime;
                        return (
                          <InputField
                            label="Shift Time"
                            type="text"
                            placeholder="Auto-filled based on shift"
                            value={field.state.value ?? ""}
                            onChange={(e) => field.handleChange(e.target.value)}
                            error={mergedError}
                            disabled
                            required
                          />
                        );
                      }}
                    </FormField>
                  </div>

                  {/* Step 3 — Review */}
                  <div
                    className={cn(
                      "animate-rise flex flex-col gap-10",
                      currentStep === 3 ? "" : "hidden",
                    )}
                  >
                    <div className="space-y-10">
                      <ReviewSection
                        title="Personal"
                        onEdit={() => goToStep(0)}
                      >
                        <ReviewRow
                          label="Full Name"
                          value={getFieldValue("fullName")}
                        />
                        <ReviewRow
                          label="Date of Birth (BS)"
                          value={getFieldValue("dobBS")}
                        />
                        <ReviewRow label="Date of Birth (AD)" value={dobAD} />
                        <ReviewRow label="Gender" value={genderLabel} />
                        <ReviewRow
                          label="Phone"
                          value={getFieldValue("phone")}
                        />
                        <ReviewRow label="Email" value={user?.email ?? ""} />
                        <ReviewRow
                          label="Address"
                          value={getFieldValue("address")}
                        />
                        {photo?.url && (
                          <div className="flex items-center justify-between py-3">
                            <span className="text-[0.8125rem] text-ink-muted">
                              Photo
                            </span>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={photo.url}
                              alt="Preview"
                              className="h-10 w-10 border border-hairline object-cover"
                            />
                          </div>
                        )}
                      </ReviewSection>
                      <ReviewSection
                        title="Guardian"
                        onEdit={() => goToStep(1)}
                      >
                        <ReviewRow
                          label="Name"
                          value={getFieldValue("guardianName")}
                        />
                        <ReviewRow
                          label="Phone"
                          value={getFieldValue("guardianPhone")}
                        />
                      </ReviewSection>
                      <ReviewSection
                        title="Course & Details"
                        onEdit={() => goToStep(2)}
                      >
                        <ReviewRow
                          label="Course(s)"
                          value={courseNames(getFieldValue("courses"))}
                        />
                        <ReviewRow
                          label="Shift"
                          value={getFieldValue("shiftTime")}
                        />
                        <ReviewRow label="Source" value={sourceLabel} />
                        {/* <ReviewRow
                  label="Claimed Amount"
                  value={
                    amount != null ? `NPR ${amount.toLocaleString()}` : "0"
                  }
                /> */}
                      </ReviewSection>
                    </div>
                    <p className={admissionCalloutClass}>
                      By submitting, you confirm that all information provided
                      is accurate. Our team will contact you within 24–48 hours.
                    </p>
                  </div>
                </div>

                <div
                  className={cn(
                    "mt-12 flex",
                    currentStep > 0 ? "justify-between gap-3" : "justify-end",
                  )}
                >
                  {currentStep > 0 ? (
                    <button
                      type="button"
                      onClick={goBack}
                      className={admissionSecondaryBtnClass}
                    >
                      <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
                      Back
                    </button>
                  ) : null}
                  <button
                    ref={submitRef}
                    type={
                      currentStep === ADMISSION_STEPS.length - 1
                        ? "submit"
                        : "button"
                    }
                    onClick={
                      currentStep === ADMISSION_STEPS.length - 1
                        ? undefined
                        : goNext
                    }
                    disabled={
                      currentStep === ADMISSION_STEPS.length - 1 &&
                      (isPending || flooding || isUploadingImage)
                    }
                    className={admissionPrimaryBtnClass}
                  >
                    {currentStep === ADMISSION_STEPS.length - 1 ? (
                      <>
                        {isPending || flooding
                          ? "Submitting…"
                          : "Submit Application"}
                        {!isPending && !flooding ? (
                          <CheckCircle2 className="h-4 w-4" strokeWidth={1.5} />
                        ) : null}
                      </>
                    ) : (
                      <>
                        Continue
                        <ChevronRight
                          className="h-4 w-4 transition-transform duration-300 ease-out-expo group-hover/btn:translate-x-0.5"
                          strokeWidth={1.5}
                        />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
