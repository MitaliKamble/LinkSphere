import React, { useEffect } from "react"; // 1. Import useEffect
import styles from "./styles.module.css";
import { useRouter } from "next/router";
import { useSelector, useDispatch } from "react-redux"; // 2. Import useDispatch
import { getAboutUser } from "@/config/redux/action/authAction"; // 3. Import the action
import { reset } from "@/config/redux/reducer/authReducer";

export default function NavBarComponent() {
  const router = useRouter();
  const dispatch = useDispatch(); // 4. Initialize dispatch
  const authState = useSelector((state) => state.auth);

  

  return (
    <div className={styles.container}>
      <nav className={styles.navBar}>
        <h1
          style={{ cursor: "pointer" }}
          onClick={() => {
            router.push("/");
          }}
        >
          Link Spear
        </h1>

        <div className={styles.navBarOptionContainer}>
          {authState.profileFetched &&
            <div>
              <div style={{ display: "flex", gap: "1.2rem" }}>
                {/* Now the user data will successfully load here! */}
                {/* <p>Hey, {authState.user.userId.name}</p> */}

                <p onClick={()=> {
                  router.push("/profile")
                }} style={{ fontWeight: "bold", cursor: "pointer" }}>Profile</p>
                <p onClick={() => {
                  localStorage.removeItem("token")
                  dispatch(reset())
                  router.push("/login")
                }} style={{ fontWeight: "bold", cursor: "pointer" }}>Logout</p>
              </div>
            </div>
          }


          {!authState.profileFetched && (
            <div
              onClick={() => {
                router.push("/login");
              }}
              className={styles.buttonJoin}
            >
              <p>Be a part</p>
            </div>
          )}
        </div>
      </nav>
    </div>
  );
}