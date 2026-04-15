import { motion } from 'framer-motion';

/**
 * Reusable scroll-triggered reveal wrapper.
 *
 * @param {object}  props
 * @param {React.ReactNode} props.children   - Content to reveal
 * @param {'up'|'down'|'left'|'right'} [props.direction='up'] - Slide direction
 * @param {number}  [props.distance=30]      - Slide distance in px
 * @param {number}  [props.duration=0.8]     - Animation duration in seconds
 * @param {number}  [props.delay=0]          - Delay before animation starts
 * @param {string}  [props.className]        - Extra classes on wrapper
 * @param {boolean} [props.once=true]        - Animate only once
 * @param {number}  [props.amount=0.2]       - Viewport intersection threshold
 * @param {'div'|'span'|'section'|'p'|'h2'|'h3'} [props.as='div'] - Root element tag
 */
export default function ScrollReveal({
  children,
  direction = 'up',
  distance = 30,
  duration = 0.8,
  delay = 0,
  className = '',
  once = true,
  amount = 0.2,
  as = 'div',
}) {
  const directionMap = {
    up:    { x: 0, y: distance },
    down:  { x: 0, y: -distance },
    left:  { x: distance, y: 0 },
    right: { x: -distance, y: 0 },
  };

  const offset = directionMap[direction] || directionMap.up;

  const Component = motion[as] || motion.div;

  return (
    <Component
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, amount }}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className={className}
    >
      {children}
    </Component>
  );
}
