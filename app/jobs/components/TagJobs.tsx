interface TagJobsProps {
  tag: string;
  isActive?: boolean;
  deleteTag?: () => void;
}

function TagJobs({ tag, isActive, deleteTag }: Readonly<TagJobsProps>) {

  return (
    <div className={`w-fit rounded-full px-2.5 py-1.5 flex items-center gap-1
      ${isActive ? "bg-(--color-primary-light) text-(--color-secondary)"
        : "bg-[#D4E0F9] text-(--color-neutral)"} `}
    >
      <span className="rounded-full text-[14px] font-medium">
        {tag}
      </span>

      <button onClick={deleteTag} className="h-fit content-center flex">
        <span className="material-symbols-outlined text-[20px]!">
          close
        </span>
      </button>
    </div >
  )
}
export { TagJobs }