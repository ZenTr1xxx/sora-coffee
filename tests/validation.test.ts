import { describe, expect, it } from 'vitest';
import { resolveRoute } from '../src/lib/routing';
import { validateGrowthForm } from '../src/lib/validation';

describe('validateGrowthForm', () => {
  it('requires a valid email for opening updates and allows optional name', () => {
    expect(
      validateGrowthForm('updates', { name: '', email: '   ', city: '', note: '' })
    ).toEqual({ email: 'Enter your email address.' });

    expect(
      validateGrowthForm('updates', { name: '', email: 'not-an-email', city: '', note: '' })
    ).toEqual({ email: 'Enter a valid email address.' });

    expect(
      validateGrowthForm('updates', {
        name: '',
        email: '  dana@example.com  ',
        city: '',
        note: '',
      })
    ).toEqual({});
  });

  it('requires name, valid email, city, and note for space inquiries', () => {
    expect(
      validateGrowthForm('space', { name: ' ', email: 'bad', city: '', note: '   ' })
    ).toEqual({
      name: 'Enter your name.',
      email: 'Enter a valid email address.',
      city: 'Enter the city or neighborhood.',
      note: 'Share a brief note about the space.',
    });

    expect(
      validateGrowthForm('space', {
        name: 'Elena Morales',
        email: 'elena@coastrealty.example',
        city: 'Montecito',
        note: 'Corner storefront with morning sun and patio space.',
      })
    ).toEqual({});
  });
});

describe('resolveRoute', () => {
  it('maps root paths to home and unknown paths to not-found', () => {
    expect(resolveRoute('/')).toBe('home');
    expect(resolveRoute('')).toBe('home');
    expect(resolveRoute('/index.html')).toBe('home');
    expect(resolveRoute('/unknown')).toBe('not-found');
    expect(resolveRoute('/menu/missing')).toBe('not-found');
  });

  it('resolves routes accurately under a subpath baseUrl', () => {
    expect(resolveRoute('/sora-coffee/', '/sora-coffee/')).toBe('home');
    expect(resolveRoute('/sora-coffee', '/sora-coffee/')).toBe('home');
    expect(resolveRoute('/sora-coffee/index.html', '/sora-coffee/')).toBe('home');
    expect(resolveRoute('/sora-coffee/missing', '/sora-coffee/')).toBe('not-found');
    expect(resolveRoute('/sora-coffee-other/', '/sora-coffee/')).toBe('not-found');
    expect(resolveRoute('/', '/sora-coffee/')).toBe('not-found');
  });
});
