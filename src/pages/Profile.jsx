import React from "react";
import FoodAppProfile from "../layouts/FoodAppProfile";
import { MainLayout } from "../layouts/MainLayout";

const Profile = () => {
  return (
    <>
      <MainLayout
        content={<FoodAppProfile />}
        sidebar={true}
        header={true}
      />
    </>
  );
};

export default Profile;
