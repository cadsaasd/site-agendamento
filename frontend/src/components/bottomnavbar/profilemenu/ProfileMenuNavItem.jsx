import BottomNavBarPanel from "../BottomNavBarPanel";
import ProfileMenu from "./ProfileMenu";

const ProfileMenuNavItem = ({ item, onLogout }) => {
  return (
    <BottomNavBarPanel item={item} panelClassName="profile-menu">
      <ProfileMenu onLogout={onLogout} />
    </BottomNavBarPanel>
  );
};

export default ProfileMenuNavItem;
