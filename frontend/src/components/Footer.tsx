const year = new Date().getFullYear() // computed once when the page loads

export default function Footer() {
  return (
    <footer className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 pb-10 pt-8 text-sm text-dim sm:flex-row sm:justify-between">
      <div className="flex flex-col items-center gap-3 sm:flex-row">
        <img
          src="https://ajeeb.in/wp-content/uploads/2020/08/load-one.gif"
          alt=""
          width={500}
          height={172}
          loading="lazy"
          className="h-10 w-auto"
        />
        <p>
          © {year} Muhammad Rafay Bin Asif<span className="text-primary">.</span>
        </p>
      </div>

      <a href="#top" className="p-2 text-white/70 transition-colors hover:text-white">
        Back to top ↑
      </a>
    </footer>
  )
}
