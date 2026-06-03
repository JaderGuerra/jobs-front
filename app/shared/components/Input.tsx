import clsx from "clsx";
import { InputHTMLAttributes } from "react"

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string,
  error?: string;
}

function Input({ label, error, ...props }: Readonly<InputProps>) {

  const mainClassName = clsx(
    "border-2 rounded-lg p-2 transition duration-300 outline-(--color-secondary)",
    error
      ? "border-(--color-error)"
      : "border-(--color-border)"
  );

  return (
    <div className="flex flex-col gap-2">
      {label && <label htmlFor={props.id}>{label}</label>}
      <input type={props.type ?? "text"}
        id={props.id}
        {...props}
        className={clsx(mainClassName, props.className)}
      />
      {error && (
        <span className="text-(--color-error) text-sm">
          {error}
        </span>
      )}
    </div>
  )

}
export { Input }