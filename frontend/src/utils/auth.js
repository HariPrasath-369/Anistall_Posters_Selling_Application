export const isAuthenticated = () => {
  return sessionStorage.getItem("isAuthenticated") === "true";
};

export const logoutUser = () => {
  sessionStorage.clear();
};
