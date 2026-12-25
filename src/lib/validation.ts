export type FormMode = 'updates' | 'space';

export interface GrowthFormValues {
  name: string;
  email: string;
  city: string;
  note: string;
}

export type GrowthFormErrors = Partial<Record<keyof GrowthFormValues, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateGrowthForm(
  mode: FormMode,
  values: GrowthFormValues
): GrowthFormErrors {
  const errors: GrowthFormErrors = {};
  const trimmedEmail = values.email.trim();

  if (!trimmedEmail) {
    errors.email = 'Enter your email address.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Enter a valid email address.';
  }

  if (mode === 'space') {
    if (!values.name.trim()) {
      errors.name = 'Enter your name.';
    }
    if (!values.city.trim()) {
      errors.city = 'Enter the city or neighborhood.';
    }
    if (!values.note.trim()) {
      errors.note = 'Share a brief note about the space.';
    }
  }

  return errors;
}
