import { z } from "zod";

// Zod enum for specialties
export const SpecialtyEnum = z.enum([
  "Bipolar",
  "LGBTQ",
  "Medication/Prescribing",
  "Suicide History/Attempts",
  "General Mental Health (anxiety, depression, stress, grief, life transitions)",
  "Men's issues",
  "Relationship Issues (family, friends, couple, etc)",
  "Trauma & PTSD",
  "Personality disorders",
  "Personal growth",
  "Substance use/abuse",
  "Pediatrics",
  "Women's issues (post-partum, infertility, family planning)",
  "Chronic pain",
  "Weight loss & nutrition",
  "Eating disorders",
  "Diabetic Diet and nutrition",
  "Coaching (leadership, career, academic and wellness)",
  "Life coaching",
  "Obsessive-compulsive disorders",
  "Neuropsychological evaluations & testing (ADHD testing)",
  "Attention and Hyperactivity (ADHD)",
  "Sleep issues",
  "Schizophrenia and psychotic disorders",
  "Learning disorders",
  "Domestic abuse",
]);

export type Specialty = z.infer<typeof SpecialtyEnum>;

export const ALL_SPECIALTIES = SpecialtyEnum.options;

export const AdvocateSchema = z.object({
  firstName: z
    .string()
    .min(1, "First name is required")
    .max(50, "First name too long"),
  lastName: z
    .string()
    .min(1, "Last name is required")
    .max(50, "Last name too long"),
  city: z.string().min(1, "City is required").max(100, "City name too long"),
  degree: z.string().min(1, "Degree is required").max(200, "Degree too long"),
  specialties: z
    .array(SpecialtyEnum)
    .min(1, "At least one specialty is required"),
  yearsOfExperience: z.number().min(1, "Years of experience is required"),
  phoneNumber: z.number().min(10, "Phone number too short"),
});

export const AdvocatesListSchema = z.object({
  data: z.array(AdvocateSchema),
});

export type Advocate = z.infer<typeof AdvocateSchema>;
export type AdvocatesList = z.infer<typeof AdvocatesListSchema>;
