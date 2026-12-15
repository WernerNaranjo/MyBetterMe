import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Card from '../../src/components/Card';

// mocks para imágenes importadas
vi.mock('../../src/assets/faciluso.png', () => ({ default: '/src/assets/faciluso.png' }));
vi.mock('../../src/assets/personalizable.png', () => ({ default: '/src/assets/personalizable.png' }));
vi.mock('../../src/assets/paz.png', () => ({ default: '/src/assets/paz.png' }));

describe('Card component', () => {
  it('se renderiza con los títulos y textos correctos', () => {
    render(<Card />);

    expect(screen.getByText('¿Por qué usar MyBetterMe?')).toBeInTheDocument();

    // tarjetas
    expect(screen.getByText('Fácil de usar')).toBeInTheDocument();
    expect(screen.getByText('Personalizable')).toBeInTheDocument();
    expect(screen.getByText('Mantenerte constante')).toBeInTheDocument();

    // descripciones
    expect(screen.getByText(/Interfaz intuitiva/)).toBeInTheDocument();
    expect(screen.getByText(/Ajustá tus hábitos/)).toBeInTheDocument();
    expect(screen.getByText(/te motiva a seguir/)).toBeInTheDocument();

    // imágenes por nombre en src
    const imgs = screen.getAllByRole('img');
    expect(imgs.length).toBe(3);
    expect(imgs[0].getAttribute('src')).toContain('faciluso.png');
    expect(imgs[1].getAttribute('src')).toContain('personalizable.png');
    expect(imgs[2].getAttribute('src')).toContain('paz.png');
  });
});
