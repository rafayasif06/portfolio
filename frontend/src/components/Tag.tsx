/** One tag style for the whole site: tools, skills and tech stacks */
export default function Tag({ children }: { children: string }) {
  return (
    <li className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[13px] font-medium text-white/85 transition-colors duration-300 hover:border-primary/70 hover:bg-primary/15">
      {children}
    </li>
  )
}
