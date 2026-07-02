import React from "react";
import { withAuth } from "./utlis/withAuth"
const Dashboard = (props)  => {
    console.log(props)
   return <div>Your DashBoard...</div>
}

export default withAuth(Dashboard);

