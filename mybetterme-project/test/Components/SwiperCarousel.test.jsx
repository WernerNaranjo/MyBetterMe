import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import SwiperCarousel from '../../src/components/Carousel';

// mocks para imágenes
vi.mock('../../src/assets/crearhabito.png', () => ({ default: '/src/assets/crearhabito.png' }));
vi.mock('../../src/assets/editar-habito.png', () => ({ default: '/src/assets/editar-habito.png' }));
vi.mock('../../src/assets/notificaciones.png', () => ({ default: '/src/assets/notificaciones.png' }));
vi.mock('../../src/assets/usuario-editar.png', () => ({ default: '/src/assets/usuario-editar.png' }));
vi.mock('../../src/assets/registar-habito.png', () => ({ default: '/src/assets/registar-habito.png' }));

// mocks de Swiper porque en ambiente de test JSDOM no renderiza bien cosas como ResizeObserver
vi.mock('swiper/react', async () => {
  const actual = await vi.importActual('swiper/react');
  return {
    ...actual,
    Swiper: ({ children }) => <div data-testid="swiper">{children}</div>,
    SwiperSlide: ({ children }) => <div data-testid="swiper-slide">{children}</div>,
  };
});

describe('SwiperCarousel component', () => {
  it('renderiza el título y descripción correctamente', () => {
    render(<SwiperCarousel />);

    expect(screen.getByText('Funcionalidades')).toBeInTheDocument();
    expect(
      screen.getByText(/Todas nuestras funcionalidades están pensadas/)
    ).toBeInTheDocument();
  });

  it('renderiza todos los slides con sus textos e imágenes', () => {
    render(<SwiperCarousel />);

    const slideTexts = [
      'Crear hábito',
      'Editar hábito',
      'Recordatorio por correo',
      'Personalizar perfil',
      'Registrar hábito como completado',
    ];

    slideTexts.forEach((text) => {
      expect(screen.getByText(text)).toBeInTheDocument();
    });

    const imgs = screen.getAllByRole('img');
    expect(imgs).toHaveLength(5);
    expect(imgs[0]).toHaveAttribute('src', expect.stringContaining('crearhabito.png'));
    expect(imgs[1]).toHaveAttribute('src', expect.stringContaining('editar-habito.png'));
    expect(imgs[2]).toHaveAttribute('src', expect.stringContaining('notificaciones.png'));
    expect(imgs[3]).toHaveAttribute('src', expect.stringContaining('usuario-editar.png'));
    expect(imgs[4]).toHaveAttribute('src', expect.stringContaining('registar-habito.png'));
  });

  it('renderiza correctamente el carrusel Swiper y los SwiperSlide', () => {
    render(<SwiperCarousel />);

    expect(screen.getByTestId('swiper')).toBeInTheDocument();
    const slides = screen.getAllByTestId('swiper-slide');
    expect(slides.length).toBe(5);
  });
});
