import styles from './Button.module.css';

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  download,
  target,
  rel,
  className = '',
  type = 'button',
  ...props
}) {
  const classes = [styles.button, styles[variant], styles[size], className]
    .filter(Boolean)
    .join(' ');

  if (href) {
    const safeRel = target === '_blank' ? rel || 'noopener noreferrer' : rel;
    return (
      <a className={classes} href={href} download={download} target={target} rel={safeRel} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} type={type} {...props}>
      {children}
    </button>
  );
}

export default Button;
