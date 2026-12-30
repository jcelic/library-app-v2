const SignupPage = () => {
  return (
    <>
      <h1 className="px-4 pt-4 pb-5 text-center text-[40px] leading-none font-black tracking-tight md:text-7xl lg:pb-12 lg:text-[min(9vw,16vh,144px)]">
        Start your library
      </h1>
      <form className="mx-auto mt-auto flex w-[calc(100%-32px)] max-w-110 flex-col gap-3 rounded-4xl bg-bg p-5 text-ink md:p-8 lg:mb-(--shelf) lg:rounded-b-none">
        <div className="relative">
          <label
            htmlFor="name"
            className="pointer-events-none absolute top-1.5 left-5 text-sm text-muted lg:top-2.5"
          >
            Full name
          </label>
          <input
            id="name"
            type="text"
            name="name"
            autoComplete="name"
            className="h-14 w-full rounded-2xl bg-field px-5 pt-6 pb-1 font-medium outline-ink focus:outline-2 lg:h-16"
          />
        </div>
        <div className="relative">
          <label
            htmlFor="email"
            className="pointer-events-none absolute top-1.5 left-5 text-sm text-muted lg:top-2.5"
          >
            Email
          </label>
          <input
            id="email"
            type="email"
            name="email"
            autoComplete="email"
            className="h-14 w-full rounded-2xl bg-field px-5 pt-6 pb-1 font-medium outline-ink focus:outline-2 lg:h-16"
          />
        </div>
        <div className="relative">
          <label
            htmlFor="password"
            className="pointer-events-none absolute top-1.5 left-5 text-sm text-muted lg:top-2.5"
          >
            Password
          </label>
          <input
            id="password"
            type="password"
            name="password"
            autoComplete="new-password"
            className="h-14 w-full rounded-2xl bg-field px-5 pt-6 pb-1 font-medium outline-ink focus:outline-2 lg:h-16"
          />
        </div>
        <div className="relative">
          <label
            htmlFor="confirmPassword"
            className="pointer-events-none absolute top-1.5 left-5 text-sm text-muted lg:top-2.5"
          >
            Confirm password
          </label>
          <input
            id="confirmPassword"
            type="password"
            name="confirmPassword"
            autoComplete="new-password"
            className="h-14 w-full rounded-2xl bg-field px-5 pt-6 pb-1 font-medium outline-ink focus:outline-2 lg:h-16"
          />
        </div>
        <button
          type="button"
          className="mt-1 h-15 cursor-pointer rounded-2xl bg-button text-lg font-bold text-on-button transition active:scale-97"
        >
          Create account
        </button>
      </form>
    </>
  );
};

export default SignupPage;
