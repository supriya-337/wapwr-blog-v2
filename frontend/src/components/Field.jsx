export function Field({ label, htmlFor, hint, error, children }) {
  return (
    <div className={error ? 'field field--error' : 'field'}>
      <div className="field__head">
        <label htmlFor={htmlFor}>{label}</label>
        {hint ? <span className="field__hint">{hint}</span> : null}
      </div>
      {children}
      {error ? (
        <p className="field__error" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}
