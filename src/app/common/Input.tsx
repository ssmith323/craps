import { ComponentPropsWithoutRef, FC, useId } from 'react'

type InputProps = ComponentPropsWithoutRef<'input'>

export const Input: FC<InputProps> = ({ children, ...props }) => {
  const id = useId()
  const value =
    typeof props.value === 'number' && !Number.isFinite(props.value)
      ? ''
      : props.value
  return (
    <div className="flex flex-col space-y-1">
      <label htmlFor={id} className="text-gray-300">
        {children}
      </label>
      <input
        id={id}
        className="text-black bg-white rounded-xl p-1"
        {...props}
        value={value}
      />
    </div>
  )
}
