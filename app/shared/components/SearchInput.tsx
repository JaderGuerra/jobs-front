import { Input } from "./Input";

interface SearchInputProps {
  iconleft: string,
  placeholder?: string;
  label?: string;
}

function SearchInput({ iconleft, placeholder = "Search...", label = " " }: Readonly<SearchInputProps>) {
  return (
    <search className="flex items-center rounded-lg p-1 bg-[#F1F4F9]">
      {iconleft && <span className="material-symbols-outlined p-2 mt-1 text-(--color-neutral)!">
        {iconleft}
      </span>}
      <Input
        placeholder={placeholder}
        label={label}
        className="outline-none border-none text-(--color-neutral)! placeholder:text-(--color-neutral)! text-xl"
      />
    </search >
  );
}

export { SearchInput };