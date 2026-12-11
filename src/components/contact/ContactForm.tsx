'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { CheckCircle2 } from 'lucide-react';
import type { ContactPageCopy } from '@/types/content';
import { Button } from '@/components/ui/Button';

interface ContactFormProps {
  formCopy: ContactPageCopy['formSection'];
}

interface FormState {
  name: string;
  email: string;
  phone: string;
  postcode: string;
  service: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function inferPreferredType(
  pathname: string,
  service: string
): 'Showroom Consultation' | 'Home Measure' | 'Project Quote' {
  const lowerPath = pathname.toLowerCase();
  const lowerService = service.toLowerCase();

  if (
    lowerPath.includes('home-measure') ||
    lowerPath.includes('home-visit') ||
    lowerService.includes('wardrobe')
  ) {
    return 'Home Measure';
  }
  if (lowerPath.includes('quote') || lowerService.includes('contract')) {
    return 'Project Quote';
  }
  return 'Showroom Consultation';
}

export function ContactForm({ formCopy }: ContactFormProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [values, setValues] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    postcode: '',
    service: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Pre-fill service / context when arriving from a specific range or project card
  useEffect(() => {
    const rangeParam = searchParams.get('range');
    const projectParam = searchParams.get('project');

    if (rangeParam) {
      setValues((prev) => ({
        ...prev,
        service:
          prev.service ||
          formCopy.serviceOptions.find((opt) =>
            opt.toLowerCase().includes('collection')
          ) ||
          formCopy.serviceOptions[0] ||
          '',
        message: prev.message || `${rangeParam}`,
      }));
    } else if (projectParam) {
      setValues((prev) => ({
        ...prev,
        service: prev.service || formCopy.serviceOptions[0] || '',
        message: prev.message || `${projectParam}`,
      }));
    }
  }, [searchParams, formCopy.serviceOptions]);

  const validate = (state: FormState): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!state.name.trim()) {
      nextErrors.name = formCopy.validationMessages.nameRequired;
    }
    if (!state.email.trim()) {
      nextErrors.email = formCopy.validationMessages.emailRequired;
    } else if (!EMAIL_PATTERN.test(state.email.trim())) {
      nextErrors.email = formCopy.validationMessages.emailInvalid;
    }
    if (!state.service.trim()) {
      nextErrors.service = formCopy.validationMessages.serviceRequired;
    }
    if (!state.message.trim()) {
      nextErrors.message = formCopy.validationMessages.messageRequired;
    }
    return nextErrors;
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (submitError) setSubmitError(null);
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: values.name.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          postcode: values.postcode.trim(),
          service: values.service.trim(),
          preferredType: inferPreferredType(pathname || '', values.service),
          message: values.message.trim(),
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setSubmitError(
          data.error ??
            'Unable to send your consultation request. Please check your details and try again.'
        );
        return;
      }

      setIsSubmitted(true);
    } catch {
      setSubmitError(
        'Network error while submitting your request. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setValues({
      name: '',
      email: '',
      phone: '',
      postcode: '',
      service: '',
      message: '',
    });
    setErrors({});
    setSubmitError(null);
    setIsSubmitted(false);
  };

  if (isSubmitted) {
    return (
      <div className="bg-surface border border-border-subtle p-8 sm:p-12">
        <div className="flex items-center gap-3 text-accent-gold mb-4">
          <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
          <p className="text-xs uppercase tracking-[0.22em] font-medium">
            {formCopy.successState.kicker}
          </p>
        </div>

        <h2 className="text-3xl sm:text-4xl font-bold text-[#202020] leading-tight mb-4">
          {formCopy.successState.title}
        </h2>

        <p className="text-base text-text-muted leading-relaxed mb-6">
          {formCopy.successState.description}
        </p>

        <div className="bg-bg-primary border border-border-subtle p-5 mb-8 space-y-2 text-sm">
          <p className="text-text-primary font-medium">
            {values.name} · {values.email}
          </p>
          <p className="text-text-muted">{values.service}</p>
          <p className="text-xs text-text-muted pt-2 border-t border-border-subtle leading-relaxed">
            {formCopy.successState.previewNotice}
          </p>
        </div>

        <Button type="button" variant="outline" size="md" onClick={handleReset}>
          {formCopy.successState.resetLabel}
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-surface border border-border-subtle p-8 sm:p-10 lg:p-12">
      <p className="text-xs uppercase tracking-[0.2em] text-[#DAA14C] font-bold mb-3">
        {formCopy.kicker}
      </p>
      <h2 className="text-3xl sm:text-4xl font-bold text-[#202020] leading-tight mb-3">
        {formCopy.title}
      </h2>
      <p className="text-sm sm:text-base text-text-muted leading-relaxed mb-8">
        {formCopy.description}
      </p>

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Full Name */}
          <div>
            <label
              htmlFor="contact-name"
              className="block text-xs uppercase tracking-[0.16em] text-text-primary font-medium mb-2"
            >
              {formCopy.fields.name.label} *
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              value={values.name}
              onChange={(e) => handleChange('name', e.target.value)}
              placeholder={formCopy.fields.name.placeholder}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'contact-name-error' : undefined}
              className={`w-full bg-bg-primary border px-4 py-3 text-sm text-text-primary placeholder:text-text-muted/60 focus:outline-none transition-colors ${
                errors.name
                  ? 'border-red-700'
                  : 'border-border-subtle focus:border-accent-gold'
              }`}
            />
            {errors.name && (
              <p
                id="contact-name-error"
                role="alert"
                className="mt-1.5 text-xs text-red-700"
              >
                {errors.name}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="contact-email"
              className="block text-xs uppercase tracking-[0.16em] text-text-primary font-medium mb-2"
            >
              {formCopy.fields.email.label} *
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              value={values.email}
              onChange={(e) => handleChange('email', e.target.value)}
              placeholder={formCopy.fields.email.placeholder}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'contact-email-error' : undefined}
              className={`w-full bg-bg-primary border px-4 py-3 text-sm text-text-primary placeholder:text-text-muted/60 focus:outline-none transition-colors ${
                errors.email
                  ? 'border-red-700'
                  : 'border-border-subtle focus:border-accent-gold'
              }`}
            />
            {errors.email && (
              <p
                id="contact-email-error"
                role="alert"
                className="mt-1.5 text-xs text-red-700"
              >
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Phone */}
          <div>
            <label
              htmlFor="contact-phone"
              className="block text-xs uppercase tracking-[0.16em] text-text-primary font-medium mb-2"
            >
              {formCopy.fields.phone.label}
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              value={values.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              placeholder={formCopy.fields.phone.placeholder}
              className="w-full bg-bg-primary border border-border-subtle px-4 py-3 text-sm text-text-primary placeholder:text-text-muted/60 focus:border-accent-gold focus:outline-none transition-colors tabular-nums"
            />
          </div>

          {/* Postcode / Location */}
          <div>
            <label
              htmlFor="contact-postcode"
              className="block text-xs uppercase tracking-[0.16em] text-text-primary font-medium mb-2"
            >
              {formCopy.fields.postcode.label}
            </label>
            <input
              id="contact-postcode"
              name="postcode"
              type="text"
              value={values.postcode}
              onChange={(e) => handleChange('postcode', e.target.value)}
              placeholder={formCopy.fields.postcode.placeholder}
              className="w-full bg-bg-primary border border-border-subtle px-4 py-3 text-sm text-text-primary placeholder:text-text-muted/60 focus:border-accent-gold focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* Service Select */}
        <div>
          <label
            htmlFor="contact-service"
            className="block text-xs uppercase tracking-[0.16em] text-text-primary font-medium mb-2"
          >
            {formCopy.fields.service.label} *
          </label>
          <select
            id="contact-service"
            name="service"
            value={values.service}
            onChange={(e) => handleChange('service', e.target.value)}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? 'contact-service-error' : undefined}
            className={`w-full bg-bg-primary border px-4 py-3 text-sm text-text-primary focus:outline-none transition-colors ${
              errors.service
                ? 'border-red-700'
                : 'border-border-subtle focus:border-accent-gold'
            }`}
          >
            <option value="">{formCopy.fields.service.placeholder}</option>
            {formCopy.serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.service && (
            <p
              id="contact-service-error"
              role="alert"
              className="mt-1.5 text-xs text-red-700"
            >
              {errors.service}
            </p>
          )}
        </div>

        {/* Project Notes */}
        <div>
          <label
            htmlFor="contact-message"
            className="block text-xs uppercase tracking-[0.16em] text-text-primary font-medium mb-2"
          >
            {formCopy.fields.message.label} *
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            value={values.message}
            onChange={(e) => handleChange('message', e.target.value)}
            placeholder={formCopy.fields.message.placeholder}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'contact-message-error' : undefined}
            className={`w-full bg-bg-primary border px-4 py-3 text-sm text-text-primary placeholder:text-text-muted/60 focus:outline-none transition-colors resize-y ${
              errors.message
                ? 'border-red-700'
                : 'border-border-subtle focus:border-accent-gold'
            }`}
          />
          {errors.message && (
            <p
              id="contact-message-error"
              role="alert"
              className="mt-1.5 text-xs text-red-700"
            >
              {errors.message}
            </p>
          )}
        </div>

        {submitError && (
          <p
            role="alert"
            className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 px-4 py-3"
          >
            {submitError}
          </p>
        )}

        <div className="pt-2">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={isSubmitting}
            className="w-full sm:w-auto disabled:opacity-60"
          >
            {isSubmitting ? 'Submitting Request...' : formCopy.submitLabel}
          </Button>
        </div>
      </form>
    </div>
  );
}
