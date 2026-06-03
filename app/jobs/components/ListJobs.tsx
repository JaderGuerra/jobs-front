import { BoxJobs } from "./BoxJobs";

function ListJobs() {
  return (
    <section className="flex flex-col gap-1">

      <article className="flex items-center justify-between my-2">
        <h2 className="text-(--color-text-main) text-2xl font-bold">Empleos para ti</h2>
        <h6 className="text-(--color-neutral) text-base">128 Results</h6>
      </article>

      <article className="flex flex-col gap-4">
        <BoxJobs />
        <BoxJobs />
        <BoxJobs />
      </article>

    </section>
  )
}
export { ListJobs };