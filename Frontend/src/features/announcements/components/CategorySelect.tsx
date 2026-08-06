import Select from 'react-select'
import type { Category } from '../announcement.types'
import '../../../styles/CategorySelect.css'

type CategoryOption = {
  value: number
  label: string
}

type CategorySelectProps = {
  categories: Category[]
  selectedIds: number[]
  onChange: (categoryIds: number[]) => void
  disabled?: boolean
}

export function CategorySelect({
  categories,
  selectedIds,
  onChange,
  disabled = false,
}: CategorySelectProps) {
  const options: CategoryOption[] = categories.map(
    (category) => ({
      value: category.id,
      label: category.name,
    }),
  )

  const selectedOptions = options.filter(
    (option) =>
      selectedIds.includes(option.value),
  )

  return (
    <label className="category-select-field">
      <span className="category-select-field__label">Category</span>
      <span className="category-select-field__description">
        Select category so readers know what your announcement is about.
      </span>
      <Select<CategoryOption, true>
        isMulti
        options={options}
        value={selectedOptions}
        onChange={(newOptions) => {
          onChange(
            newOptions.map(
              (option) => option.value,
            ),
          )
        }}
        isDisabled={disabled}
        closeMenuOnSelect={false}
        hideSelectedOptions
        placeholder="Select categories..."
        noOptionsMessage={() =>
          'No categories available'
        }
        classNamePrefix="category-select"
      />
    </label>
  )
}