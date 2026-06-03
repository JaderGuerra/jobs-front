import { Button } from "@/app/shared/components/Button";
import { SearchInput } from "@/app/shared/components/SearchInput";
import { TagJobs } from "./TagJobs";


const LisTag = [
  {
    id: 1,
    name: "Remoto",
    isActive: true
  },

  {
    id: 2,
    name: "Tiempo completo",
    isActive: false
  },
  {
    id: 3,
    name: "Madrid",
    isActive: false
  },
]


function FilterJobs() {
  return (
    <>
      <SearchInput iconleft="search" placeholder="Buscar empleos, empresas..." />
      <div className="grid grid-cols-3 gap-4 my-4">
        <button className="text-(--color-neutral) col-span-2 bg-[#D4E0F9] rounded-lg flex items-center justify-center gap-2 hover:text-(--color-primary) transition-colors duration-300">
          <span className="material-symbols-outlined">tune</span>
          <span>Filtros</span>
        </button>
        <Button label="Buscar" className="col-span-1" />
      </div>
      <div className="flex gap-1 items-center">
        {
          LisTag.map((tag) => (
            <TagJobs key={tag.id} tag={tag.name} isActive={tag.isActive} />
          ))
        }
      </div>
    </>
  )
}
export { FilterJobs };