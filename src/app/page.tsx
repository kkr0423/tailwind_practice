export default function Home() {
  return (
    <>
      <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black group">
        <button className="py-2 px-4 bg-blue-500 text-white rounded cursor-pointer text-lg group-hover:text-yellow-400">
          Click Me
        </button>
      </div>
      <div>
        <button className="transition ease-in-out delay-150 bg-blue-500 hover:-translate-y-1 hover:scale-110 hover:bg-indigo-500 duration-300 ...">
          Download
        </button>
      </div>
      <div className="bg-gray-500 hover:bg-blue-600 ...">Hover Me</div>
      <div className="animate-ping h-6 w-6 ...">Spin</div>
      <div className="animate-bounce h-6 w-6 ...">Bounce</div>

      <a href="#">
        <svg></svg>
        <span className="sr-only sm:not-sr-only">User Profile</span>
      </a>

      <div className="pl-16 mt-2 mb-4">
        <div className="pointer-events-auto">Clickable</div>
        <div className="pointer-events-none">Not Clickable</div>
      </div>

      <div className="my-4 flex flex-col">
        <label>
          <input type="checkbox" checked /> Browser default
        </label>
        <label>
          <input type="checkbox" className="accent-pink-500" checked />
          Customized
        </label>
      </div>
      <div className="flex gap-2 mb-4">
        <button className="cursor-pointer bg-blue-500 text-white p-4 rounded">
          Click me
        </button>
        <button className="cursor-wait bg-blue-500 text-white p-4 rounded">
          Please wait
        </button>
        <button className="cursor-not-allowed bg-blue-500 text-white p-4 rounded">
          No access
        </button>
      </div>

      <div className="flex">
        <div className="animate-pulse h-8 w-8 rounded-full ...">
          Animate Pulse
        </div>
      </div>

      <div className="mb-4">
        <p className="text-[min(10vw,70px)]">Something Nice</p>
      </div>

      <div className="mb-4">
        <div className="max-w-lg mx-auto p-8">
          <details
            className="open:bg-white dark:open:bg-slate-900 open:ring-1 open:ring-black/5 dark:open:ring-white/10 open:shadow-lg p-6 rounded-lg"
            open
          >
            <summary className="text-sm leading-6 text-slate-900 dark:text-white font-semibold select-none">
              Why do they call it Ovaltine?
            </summary>
            <div className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">
              <p>
                The mug is round. The jar is round. They should call it
                Roundtine.
              </p>
            </div>
          </details>
        </div>
      </div>

      <div className="mb-4">
        <label className="my-4 block">
          <input
            type="file"
            className="block w-full file:text-sm file:mr-4 file:rounded-full file:border-0 file:bg-violet-50 file:px-4 file:py-2 file:font-semibold file:text-violet-700 hover:file:bg-violet-100"
          />
        </label>
      </div>
    </>
  );
}
