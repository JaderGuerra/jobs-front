import { Chip } from "@/app/shared/components/Chip"
import { Divider } from "@/app/shared/components/Divider";
import type { ChipVariant } from "@/app/shared/types/chip";

interface WorkModality {
  label: string;
  variant: ChipVariant;
}
const workModality: WorkModality[] = [{ label: "Remoto", variant: "success" }, { label: "Presencial", variant: "info" }, { label: "Híbrido", variant: "warning" }]

function BoxJobs() {
  return (
    <div className="border border-(--color-neutral) p-4 rounded-lg">
      <div className="flex justify-between items-start">
        <div className="flex flex-col gap-1">
          <h3 className="text-lg text-(--color-text-main) font-semibold">Diseñador UI Senior</h3>
          <p className="text-(--color-neutral)">TechFlow Studio</p>
        </div>
        <span className="material-symbols-outlined text-(--color-neutral)">bookmark</span>
      </div>
      <p className="text-(--color-neutral) text-[14px] my-2">Buscamos un diseñador con pasión por los sistemas de diseño y interfaces modernas. Trabajarás en productos escalables...</p>

      <div className="flex gap-2 items-center">
        {workModality.map((modality) => (
          <Chip key={modality.label} variant={modality.variant}>
            {modality.label}
          </Chip>
        ))}
      </div>
      <Divider />
      <div className="flex justify-between">
        <h5 className="font-semibold">€45k - €60k / año</h5>
        <span className="text-(--color-neutral) text-[14px]">hace 2 Horas</span>
      </div>
    </div>
  )
}
export { BoxJobs }