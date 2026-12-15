import React from 'react';
import { render, screen } from '@testing-library/react';
import Hero from '../../src/components/Hero';

describe('Hero component', () => {
  it('renderiza el título principal correctamente', () => {
    render(<Hero />);
    expect(
      screen.getByText(/TRANSFORMÁ TUS HÁBITOS/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/UN DÍA A LA VEZ/i)).toBeInTheDocument();
  });

  it('muestra el subtítulo con la descripción', () => {
    render(<Hero />);
    expect(
      screen.getByText(/impulsar tu crecimiento diario/i)
    ).toBeInTheDocument();
  });

  it('renderiza la imagen del banner con alt correcto', () => {
    render(<Hero />);
    const img = screen.getByAltText(/banner de hábitos/i);
    expect(img).toBeInTheDocument();
    expect(img.tagName).toBe('IMG');
  });

  it('renderiza el botón "Saber más" con el enlace correcto', () => {
    render(<Hero />);
    const link = screen.getByRole('link', { name: /saber más/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', '/aboutus');
  });
});
