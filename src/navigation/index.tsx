/* eslint-disable import/order */
import ProtectedRoute from "components/ProtectedRoute/ProtectedRoute";
import useUserInfo from "hooks/useUserInfo";
import { Route, Routes } from "react-router-dom";
import * as AdminLoadable from "./ScreenContainer/AdminLoad";
import * as AuthLoadable from "./ScreenContainer/AuthLoad";
import * as BookLoadable from "./ScreenContainer/BookLoad";

import AppRoutes from "./appRoutes";

function Application() {
  const { isLoggedIn } = useUserInfo();

  return (
    <Routes>
      {isLoggedIn ? (
        <Route element={<ProtectedRoute />}>
          <Route
            element={<AdminLoadable.Dashboard />}
            path={AppRoutes.DASHBOARD}
          />
          <Route element={<BookLoadable.Chapters />} path={AppRoutes.CHAPTER} />
        </Route>
      ) : null}

      <Route element={<AuthLoadable.Login />} path={AppRoutes.LOGIN} />
    </Routes>
  );
}

export default Application;
