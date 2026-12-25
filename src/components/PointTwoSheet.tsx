import { CheckCircle } from '@phosphor-icons/react';
import {
  cubicBezier,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from 'react';
import { MOTION_FLAGS, TRANSITION_LAYOUT } from '../config/motion';
import { FOOTER_NOTICE, NAV_ITEMS, POINT_TWO_CONTENT } from '../data/content';
import {
  validateGrowthForm,
  type FormMode,
  type GrowthFormErrors,
  type GrowthFormValues,
} from '../lib/validation';

const SHEET_EASE = cubicBezier(0.22, 1, 0.36, 1);

const EMPTY_VALUES: GrowthFormValues = {
  name: '',
  email: '',
  city: '',
  note: '',
};

const FORM_TABS = [
  { id: 'updates', label: 'Opening updates' },
  { id: 'space', label: 'Share a space' },
] as const;

interface PointTwoSheetProps {
  onOpenLegal: (
    doc: 'privacy' | 'terms',
    trigger: HTMLButtonElement | null
  ) => void;
}

export function PointTwoSheet({ onOpenLegal }: PointTwoSheetProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<FormMode, HTMLButtonElement | null>>({
    updates: null,
    space: null,
  });
  const confirmHeadingRef = useRef<HTMLHeadingElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const pendingFocusResetRef = useRef(false);

  const prefersReducedMotion = useReducedMotion();
  const [mode, setMode] = useState<FormMode>('updates');
  const [values, setValues] = useState<GrowthFormValues>(EMPTY_VALUES);
  const [errors, setErrors] = useState<GrowthFormErrors>({});
  const [submittedMode, setSubmittedMode] = useState<FormMode | null>(null);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start 0.95', 'start 0.3'],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1], {
    ease: SHEET_EASE,
  });
  const topRadius = useTransform(scrollYProgress, [0, 1], [32, 0], {
    ease: SHEET_EASE,
  });

  const enableSheetMotion =
    MOTION_FLAGS.enableBlueSheetMotion && !prefersReducedMotion;

  useEffect(() => {
    if (submittedMode !== null) {
      confirmHeadingRef.current?.focus();
    } else if (pendingFocusResetRef.current) {
      pendingFocusResetRef.current = false;
      emailInputRef.current?.focus();
    }
  }, [submittedMode]);

  const handleModeSwitch = (nextMode: FormMode) => {
    if (nextMode === mode) return;
    setMode(nextMode);
    setErrors({});
    setSubmittedMode(null);
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    let nextMode: FormMode | null = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      nextMode = mode === 'updates' ? 'space' : 'updates';
    } else if (event.key === 'Home') {
      nextMode = 'updates';
    } else if (event.key === 'End') {
      nextMode = 'space';
    }

    if (nextMode) {
      event.preventDefault();
      handleModeSwitch(nextMode);
      tabRefs.current[nextMode]?.focus();
    }
  };

  const handleFieldChange = (field: keyof GrowthFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateGrowthForm(mode, values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstErrorId =
        mode === 'space' && nextErrors.name
          ? 'p2-name'
          : nextErrors.email
            ? 'p2-email'
            : nextErrors.city
              ? 'p2-city'
              : nextErrors.note
                ? 'p2-note'
                : null;
      if (firstErrorId) {
        document.getElementById(firstErrorId)?.focus();
      }
      return;
    }
    setErrors({});
    setSubmittedMode(mode);
  };

  const handleReset = () => {
    pendingFocusResetRef.current = true;
    setValues(EMPTY_VALUES);
    setErrors({});
    setSubmittedMode(null);
  };

  const inputClasses = (hasError: boolean) =>
    `body-3 mt-2 block w-full rounded-lg border bg-[#FFFFFF] px-4 py-3 text-[#11161C] placeholder:text-[#55606C] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
      hasError
        ? 'border-[#B42318]'
        : 'border-[rgba(17,22,28,0.48)] focus:border-[#1E71BA]'
    }`;

  return (
    <div
      ref={wrapperRef}
      id="next"
      className="scroll-mt-24 overflow-x-clip bg-[#FFFFFF] pt-4"
    >
      <motion.section
        aria-labelledby="point-two-heading"
        style={
          enableSheetMotion
            ? {
                scale,
                borderTopLeftRadius: topRadius,
                borderTopRightRadius: topRadius,
                transformOrigin: 'top center',
              }
            : undefined
        }
        className="on-cerulean bg-[#1E71BA] text-white"
      >
        <div className="mx-auto max-w-6xl px-4 pt-16 pb-12 md:px-8 md:pt-24 md:pb-16">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <h2 id="point-two-heading" className="heading-3 text-white">
                {POINT_TWO_CONTENT.heading}
              </h2>
              <p className="body-3 mt-4 max-w-[440px] text-white">
                {POINT_TWO_CONTENT.description}
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="on-cerulean-card rounded-2xl bg-[#FFFFFF] p-6 text-[#11161C] shadow-[0_16px_48px_rgba(17,22,28,0.14)] md:p-8">
                <div
                  role="tablist"
                  aria-label="Point 02 inquiry mode"
                  className="isolate grid grid-cols-2 rounded-full border border-[rgba(17,22,28,0.08)] bg-[#F4F8FC] p-1"
                >
                  {FORM_TABS.map((tab) => {
                    const isSelected = mode === tab.id;
                    return (
                      <button
                        key={tab.id}
                        ref={(node) => {
                          tabRefs.current[tab.id] = node;
                        }}
                        id={`tab-${tab.id}`}
                        type="button"
                        role="tab"
                        tabIndex={isSelected ? 0 : -1}
                        aria-selected={isSelected}
                        aria-controls="point-two-panel"
                        onClick={() => handleModeSwitch(tab.id)}
                        onKeyDown={handleTabKeyDown}
                        className={`body-5 relative z-10 cursor-pointer rounded-full px-3 py-2 text-center transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isSelected
                            ? 'text-[#11161C]'
                            : 'text-[#55606C] hover:text-[#11161C]'
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="point-two-tab-thumb"
                            transition={TRANSITION_LAYOUT}
                            className="absolute inset-0 -z-10 rounded-full bg-[#FFFFFF] shadow-[0_2px_8px_rgba(17,22,28,0.08)]"
                          />
                        )}
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <div role="status" aria-live="polite">
                  {submittedMode && (
                    <div
                      id="point-two-panel"
                      role="tabpanel"
                      aria-labelledby={`tab-${submittedMode}`}
                      className="mt-6 py-4"
                    >
                      <CheckCircle
                        size={28}
                        weight="regular"
                        aria-hidden="true"
                        className="text-[#1E71BA]"
                      />
                      <h3
                        ref={confirmHeadingRef}
                        tabIndex={-1}
                        className="heading-5 mt-4 text-[#11161C] focus:outline-none"
                      >
                        {submittedMode === 'updates'
                          ? 'You are on the list'
                          : 'Space details recorded'}
                      </h3>
                      <p className="body-3 mt-2 text-[#55606C]">
                        {submittedMode === 'updates'
                          ? POINT_TWO_CONTENT.confirmationUpdates
                          : POINT_TWO_CONTENT.confirmationSpace}
                      </p>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="button-sm mt-6 inline-flex cursor-pointer items-center justify-center rounded-full border border-[rgba(17,22,28,0.16)] bg-[#FFFFFF] px-4 py-2 text-[#11161C] transition-[background-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#F4F8FC] active:scale-[0.98]"
                      >
                        Send another note
                      </button>
                    </div>
                  )}
                </div>

                {!submittedMode && (
                  <form
                    id="point-two-panel"
                    role="tabpanel"
                    aria-labelledby={`tab-${mode}`}
                    noValidate
                    onSubmit={handleSubmit}
                    className="mt-6 space-y-4"
                  >
                    {mode === 'space' && (
                      <div>
                        <label
                          htmlFor="p2-name"
                          className="title-3 block text-[#11161C]"
                        >
                          Name
                        </label>
                        <input
                          id="p2-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          placeholder="Elena Morales"
                          value={values.name}
                          onChange={(e) =>
                            handleFieldChange('name', e.target.value)
                          }
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={
                            errors.name ? 'p2-name-error' : undefined
                          }
                          className={inputClasses(Boolean(errors.name))}
                        />
                        {errors.name && (
                          <p
                            id="p2-name-error"
                            role="alert"
                            className="body-6 mt-1 text-[#B42318]"
                          >
                            {errors.name}
                          </p>
                        )}
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="p2-email"
                        className="title-3 block text-[#11161C]"
                      >
                        Email
                      </label>
                      <input
                        ref={emailInputRef}
                        id="p2-email"
                        name="email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        spellCheck={false}
                        placeholder="you@example.com"
                        value={values.email}
                        onChange={(e) =>
                          handleFieldChange('email', e.target.value)
                        }
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? 'p2-email-error' : undefined
                        }
                        className={inputClasses(Boolean(errors.email))}
                      />
                      {errors.email && (
                        <p
                          id="p2-email-error"
                          role="alert"
                          className="body-6 mt-1 text-[#B42318]"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {mode === 'updates' && (
                      <div>
                        <label
                          htmlFor="p2-first-name"
                          className="title-3 block text-[#11161C]"
                        >
                          First name{' '}
                          <span className="body-6 text-[#55606C]">
                            (optional)
                          </span>
                        </label>
                        <input
                          id="p2-first-name"
                          name="name"
                          type="text"
                          autoComplete="given-name"
                          placeholder="Dana"
                          value={values.name}
                          onChange={(e) =>
                            handleFieldChange('name', e.target.value)
                          }
                          className={inputClasses(false)}
                        />
                      </div>
                    )}

                    {mode === 'space' && (
                      <>
                        <div>
                          <label
                            htmlFor="p2-city"
                            className="title-3 block text-[#11161C]"
                          >
                            City or neighborhood
                          </label>
                          <input
                            id="p2-city"
                            name="city"
                            type="text"
                            autoComplete="address-level2"
                            placeholder="Montecito"
                            value={values.city}
                            onChange={(e) =>
                              handleFieldChange('city', e.target.value)
                            }
                            aria-invalid={Boolean(errors.city)}
                            aria-describedby={
                              errors.city ? 'p2-city-error' : undefined
                            }
                            className={inputClasses(Boolean(errors.city))}
                          />
                          {errors.city && (
                            <p
                              id="p2-city-error"
                              role="alert"
                              className="body-6 mt-1 text-[#B42318]"
                            >
                              {errors.city}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="p2-note"
                            className="title-3 block text-[#11161C]"
                          >
                            About the space
                          </label>
                          <textarea
                            id="p2-note"
                            name="note"
                            rows={3}
                            autoComplete="off"
                            placeholder="Morning sunlight, corner glass, patio potential"
                            value={values.note}
                            onChange={(e) =>
                              handleFieldChange('note', e.target.value)
                            }
                            aria-invalid={Boolean(errors.note)}
                            aria-describedby={
                              errors.note ? 'p2-note-error' : undefined
                            }
                            className={inputClasses(Boolean(errors.note))}
                          />
                          {errors.note && (
                            <p
                              id="p2-note-error"
                              role="alert"
                              className="body-6 mt-1 text-[#B42318]"
                            >
                              {errors.note}
                            </p>
                          )}
                        </div>
                      </>
                    )}

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="button-md w-full cursor-pointer rounded-full bg-[#1E71BA] px-6 py-3 text-white transition-[background-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#185E9C] active:scale-[0.98]"
                      >
                        {mode === 'updates'
                          ? 'Notify me'
                          : 'Send space details'}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>

          <footer className="mt-16 border-t border-white/25 pt-8 md:mt-24">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <a
                href="#top"
                className="title-3 text-white underline-offset-4 hover:underline"
              >
                Sora Coffee
              </a>

              <nav
                aria-label="Footer navigation"
                className="flex flex-wrap items-center gap-x-6 gap-y-2"
              >
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="body-5 text-white underline-offset-4 hover:underline"
                  >
                    {item.label}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={(event) => onOpenLegal('privacy', event.currentTarget)}
                  className="body-5 cursor-pointer text-white underline-offset-4 hover:underline"
                >
                  Privacy
                </button>
                <button
                  type="button"
                  onClick={(event) => onOpenLegal('terms', event.currentTarget)}
                  className="body-5 cursor-pointer text-white underline-offset-4 hover:underline"
                >
                  Terms
                </button>
              </nav>
            </div>

            <p className="body-6 mt-6 text-white">{FOOTER_NOTICE}</p>
          </footer>
        </div>
      </motion.section>
    </div>
  );
}
