import Loadable from "react-loadable";

import { Spinner } from "components/Loader";

export const Chapters = Loadable({
  loader: () => import("pages/Books/Chapters"),
  loading: () => <Spinner />,
});
