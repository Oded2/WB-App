export default function Notice() {
  return (
    <div className="mx-auto flex max-w-lg flex-col gap-2">
      <h1 className="text-center text-3xl text-red-500">IMPORTANT NOTICE!</h1>
      <p>
        This website is an unofficial weight and balance planning tool. It is
        not approved or certified by any aviation authority or aircraft
        manufacturer, and it is not an official weight and balance.
        <br />
        <br />
        Aircraft data, limits and results may be incomplete, outdated or wrong.
        Before every flight, verify all data and calculations against the
        aircraft&apos;s approved POH/AFM, its current weight and balance report,
        and any operator or flight school procedures.
        <br />
        <br />
        &quot;Verified&quot; aircraft have had additional checks by the
        developer. This is not an official approval and does not guarantee that
        the data is accurate or current. Unverified aircraft have not had these
        additional checks.
        <br />
        <br />A &quot;within limits&quot; result does not mean the aircraft is
        safe or legal to fly. The pilot in command is solely responsible for
        ensuring the aircraft is properly loaded and safe for flight.
        <br />
        <br />
        This website is provided &quot;as is&quot;, without warranty of accuracy
        or availability. To the maximum extent permitted by law, the developer
        is not liable for any loss or damage arising from its use.
      </p>
    </div>
  );
}
