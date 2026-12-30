import {
  CatcherInTheRyeCover,
  ManufacturingConsentCover,
  NineteenEightyFourCover,
  TheStrangerCover,
} from '@/components/BookCovers';

const AuthBooks = () => {
  return (
    <div
      aria-hidden="true"
      className="mt-auto flex items-end justify-center gap-3 pt-10 pb-(--shelf) lg:mt-0 lg:block lg:p-0"
    >
      <div className="absolute inset-x-0 bottom-0 -z-10 h-(--shelf) border-t-12 border-[#d95f1c] bg-brand" />
      <div className="flex shrink-0 items-end gap-3 lg:absolute lg:right-[calc(50%+250px)] lg:bottom-(--shelf) lg:gap-6">
        <div className="w-22 shrink-0 md:w-35 lg:w-42">
          <ManufacturingConsentCover />
        </div>
        <div className="w-27 shrink-0 md:w-41 lg:w-50">
          <NineteenEightyFourCover />
        </div>
      </div>

      <div className="flex shrink-0 items-end gap-3 lg:absolute lg:bottom-(--shelf) lg:left-[calc(50%+250px)] lg:gap-6">
        <div className="w-33 shrink-0 text-[10px] font-extrabold md:w-51 md:text-sm lg:w-62 lg:text-base">
          <div className="ml-[15%] w-[58%]">
            <CatcherInTheRyeCover />
          </div>
          <div className="mx-1 flex h-5 items-center rounded bg-[#f8ecd6] px-2 text-[#1a1918] md:h-8 lg:mx-2 lg:h-9 lg:px-3">
            On Liberty
          </div>
          <div className="flex h-5 items-center rounded bg-[#a01c30] px-2 text-[#ffe8d8] md:h-8 lg:h-9 lg:px-3">
            Crime and Punishment
          </div>
          <div className="mx-1.5 flex h-5 items-center rounded bg-[#22355a] px-2 text-white md:h-8 lg:mx-3 lg:h-9 lg:px-3">
            The Trial
          </div>
        </div>
        <div className="ml-4 w-24 shrink-0 origin-bottom-left -rotate-8 md:ml-6 md:w-38 lg:ml-8 lg:w-46">
          <TheStrangerCover />
        </div>
      </div>
    </div>
  );
};

export default AuthBooks;
