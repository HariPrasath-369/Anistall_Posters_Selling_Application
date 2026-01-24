export const isAuthenticated = () => {
  const auth = sessionStorage.getItem("isAuthenticated");
  const role = sessionStorage.getItem("role"); // user | guest

  return auth === "true" || role === "guest";
};

export const setUserSession = ({ isAuth = false, role = "user" }) => {
  sessionStorage.setItem("isAuthenticated", isAuth ? "true" : "false");
  sessionStorage.setItem("role", role);
};

export const logoutUser = () => {
  sessionStorage.clear();
};

export const getUserRole = () => {
  return sessionStorage.getItem("role"); // user | guest
};
