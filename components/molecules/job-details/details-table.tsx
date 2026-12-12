export const DetailsTable = () => {
  return (
    <table className="[&_th]:bg-brand-soft w-full border [&_td]:border [&_td]:p-2 [&_th]:border [&_th]:p-2 [&_th]:text-left">
      <tr>
        <th>Location</th>
        <td>Clients’ homes in [insert region] (travel between client homes required)</td>
      </tr>
      <tr>
        <th>Employment type</th>
        <td>[Confirm before posting: casual / part-time / full-time]</td>
      </tr>
      <tr>
        <th>Pay</th>
        <td>$20–$22 per hour</td>
      </tr>
      <tr>
        <th>Mileage</th>
        <td>Mileage will be reimbursed</td>
      </tr>
      <tr>
        <th>Schedule</th>
        <td>
          Days, evenings, weekends and overnight shifts as assigned, based on client needs and your
          availability
        </td>
      </tr>
      <tr>
        <th>Work setting</th>
        <td>In person, one-to-one care in private homes</td>
      </tr>
      <tr>
        <th>Reports to</th>
        <td>Care Coordinator / Supervisor</td>
      </tr>
      <tr>
        <th>Vacancy</th>
        <td>This posting is for an existing vacancy. [Confirm before posting if this changes.]</td>
      </tr>
      <tr>
        <th>Hiring process</th>
        <td>
          Jamie Home Health Care does not use artificial intelligence to screen, assess or select
          applicants for this position. [Confirm before posting.]
        </td>
      </tr>
    </table>
  );
};
