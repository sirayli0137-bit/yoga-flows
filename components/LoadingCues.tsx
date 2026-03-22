export function LoadingCues() {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-6">
      {/* Ripple animation */}
      <div className="relative w-16 h-16 flex items-center justify-center">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="ripple-ring absolute inset-0 rounded-full border border-[#E8C4B8]"
            style={{ animationDelay: `${i * 0.5}s` }}
          />
        ))}
        {/* Center dot */}
        <span className="w-2 h-2 rounded-full bg-[#D4785A]" />
      </div>
      <p className="text-[14px] text-[#7A7068]">
        Generating your cues…
      </p>
    </div>
  );
}
