import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import SimpleFooter from '../../src/components/Footer';

// MOCK para evitar errores con Typography y React duplicado
vi.mock('@material-tailwind/react', async () => {
  const actual = await vi.importActual('@material-tailwind/react');
  return {
    ...actual,
    ThemeProvider: ({ children }) => <div>{children}</div>, 
    Typography: ({ children, ...props }) => <p {...props}>{children}</p>, 
  };
});

describe('SimpleFooter component', () => {
  const renderWithProvider = () =>
    render(
      <SimpleFooter />
    );

  it('renderiza el texto de copyright correctamente', () => {
    renderWithProvider();
    expect(
      screen.getByText((content, element) =>
        element?.textContent === '© 2025 MyBetterMe. Todos los derechos reservados.'
      )
    ).toBeInTheDocument();

  });

  it('contiene el enlace a Acerca de', () => {
    renderWithProvider();
    const link = screen.getByText('Acerca de');
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', '/aboutus');
  });

  it('contiene el enlace a Política de privacidad', () => {
    renderWithProvider();
    const link = screen.getByText('Política de privacidad');
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', '/privacy');
  });
});
