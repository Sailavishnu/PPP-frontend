/**
 * i  — stagger index (0, 1, 2 …). When provided the card animates in
 *       with an 80ms delay per step via CSS --i variable.
 */
export default function Card({ className = '', hover = false, i, children, ...props }) {
  const animate = i !== undefined;
  return (
    <div
      className={`glass rounded-2xl ${hover ? 'glass-hover' : ''} ${animate ? 'card-animate' : ''} ${className}`}
      style={animate ? { '--i': i, ...props.style } : props.style}
      {...props}
    >
      {children}
    </div>
  );
}
