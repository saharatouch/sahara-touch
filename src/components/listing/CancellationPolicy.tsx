import {
  ShieldCheck,
  CalendarX2,
  CircleCheckBig,
} from "lucide-react";

export default function CancellationPolicy() {
  return (
    <section>

      <h2 className="mb-8 text-3xl font-bold">
        Cancellation Policy
      </h2>

      <div className="rounded-[32px] border border-[#ECE4D8] bg-white p-8 shadow-sm">

        <div className="mb-8 flex items-center gap-4">

          <div
            className="
              flex
              h-16
              w-16
              items-center
              justify-center
              rounded-2xl
              bg-[#F8F3ED]
            "
          >

            <ShieldCheck
              size={30}
              className="text-[#C9956B]"
            />

          </div>

          <div>

            <h3 className="text-2xl font-bold">
              Flexible cancellation
            </h3>

            <p className="text-gray-500">
              Book with confidence.
            </p>

          </div>

        </div>

        <div className="space-y-5">

          <div className="flex items-start gap-4">

            <CircleCheckBig
              className="mt-1 text-green-600"
              size={22}
            />

            <div>

              <h4 className="font-semibold">
                Free cancellation
              </h4>

              <p className="mt-1 text-gray-600">
                Cancel up to 48 hours before check-in and receive
                a full refund.
              </p>

            </div>

          </div>

          <div className="flex items-start gap-4">

            <CalendarX2
              className="mt-1 text-[#C9956B]"
              size={22}
            />

            <div>

              <h4 className="font-semibold">
                Late cancellation
              </h4>

              <p className="mt-1 text-gray-600">
                Cancellations made less than 48 hours before
                arrival may incur partial charges according to
                the host&apos;s policy.
              </p>

            </div>

          </div>

        </div>

        <div className="mt-8 rounded-2xl bg-[#FAF8F5] p-5">

          <p className="text-sm leading-7 text-gray-600">
            Some listings may have custom cancellation terms.
            Always review the booking conditions before
            confirming your reservation.
          </p>

        </div>

      </div>

    </section>
  );
}
