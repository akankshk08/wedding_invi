/** Consistent gold-outlined button. Renders a safe external link when `href` is given. */
export default function ActionButton({ icon: Icon, children, href, onClick, variant = "ghost", download }) {
  const cls = `action-btn action-btn--${variant}`;
  const content = (
    <>
      {Icon && <Icon size={18} strokeWidth={1.6} aria-hidden="true" />}
      <span>{children}</span>
    </>
  );
  if (href) {
    return (
      <a className={cls} href={href} target="_blank" rel="noopener noreferrer" download={download}>
        {content}
      </a>
    );
  }
  return (
    <button type="button" className={cls} onClick={onClick}>
      {content}
    </button>
  );
}
