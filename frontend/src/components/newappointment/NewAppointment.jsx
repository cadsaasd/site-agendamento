import BottomNavBarPanel from "../bottomnavbar/BottomNavBarPanel";
import AppointmentFlow from "../appointmentflow/AppointmentFlow";

import "./NewAppointment.css";

function NewAppointment({ item }) {
  return (
    <BottomNavBarPanel
      item={item}
      panelClassName="appointment-panel"
      unmountOnClose
    >
      {(close) => <AppointmentFlow onClose={close} />}
    </BottomNavBarPanel>
  );
}

export default NewAppointment;
