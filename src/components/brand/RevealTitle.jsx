'use client';

/**
 * <RevealTitle as="h2" lines={['Cuatro formas', 'de empezar.']} className="display …" />
 * Titular que entra línea por línea (useReveal · .rv-l escalonado 80ms).
 */
import useReveal from '@/hooks/useReveal';

const RevealTitle = ({ as: Tag = 'h2', lines = [], className = '', ...rest }) => {
  const [ref, shown] = useReveal();
  return (
    <Tag ref={ref} className={className} data-rv={shown ? 'in' : ''} {...rest}>
      {lines.map((l, i) => (
        <span key={i} className="rv-l" style={{ '--i': i }}>{l}{i < lines.length - 1 ? ' ' : ''}</span>
      ))}
    </Tag>
  );
};

export default RevealTitle;
