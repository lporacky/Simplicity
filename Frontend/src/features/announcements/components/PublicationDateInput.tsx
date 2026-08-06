type PublicationDateInputProps = {
  value: string
  onChange: (value: string) => void
  disabled?: boolean
}

export function PublicationDateInput({
  value,
  onChange,
  disabled = false,
}: PublicationDateInputProps) {
  return (
    <label className="announcement-form__field">
      <span className="announcement-form__field__label">Publication date</span>

      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="MM/DD/YYYY HH:mm"
        disabled={disabled}
        required
        inputMode="numeric"
        autoComplete="off"
        aria-describedby="publication-date-help"
      />

      {/* <small id="publication-date-help">
        Format: MM/DD/YYYY HH:mm
      </small> */}
    </label>
  )
}