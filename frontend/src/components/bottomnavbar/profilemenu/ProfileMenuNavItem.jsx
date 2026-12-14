import BottomNavBarPanel from "../BottomNavBarPanel";
import ProfileMenu from "./ProfileMenu";

const ProfileMenuNavItem = ({ item, onLogout }) => {
  return (
    <BottomNavBarPanel item={item} panelClassName="profile-menu">
      {(close) => <ProfileMenu onLogout={onLogout} onClose={close} />}
    </BottomNavBarPanel>
  );
};

export default ProfileMenuNavItem;
