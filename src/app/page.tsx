import Image from "next/image";

export default function Home() {
  return (
    <div className="flex h-screen w-full items-center justify-center bg-white font-[family-name:var(--font-jakarta)]">
      <div className="flex w-full max-w-[340px] flex-col items-center gap-8">
        <div className="flex flex-col items-center gap-4 text-center text-[#101010]">
          <h1 className="text-xl font-semibold">Payment Successful</h1>
          <p className="text-base text-[#101010]">
            You are all set - now let the chai times roll!
          </p>
        </div>
        <button
          type="button"
          className="flex h-[54px] w-full items-center justify-center gap-2.5 rounded-full bg-[#229cff] p-2.5 transition-colors hover:bg-[#1a8ce6]"
        >
          <div className="relative size-6">
            <Image
              src="/printer.svg"
              alt="Printer icon"
              fill
              className="object-contain"
            />
          </div>
          <p className="text-base font-semibold text-white">Print receipt</p>
        </button>
      </div>
    </div>
  );
}
