import React from "react";
import { MainLayout } from "../layouts/MainLayout";
import UserProfile from "../layouts/UserProfile";

const Profile = () => {
  return (
    <>
      <MainLayout
        content={<UserProfile />}
        sidebar={true}
        header={true}
        headerheading={' '}
        headertitle={'Profile'}
      />
    </>
  );
};

export default Profile;
