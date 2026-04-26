import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/home/page";
import AccommodationPage from "../pages/accomodation/page";
import CampingPage from "../pages/camping/page";
import RulesPage from "../pages/rules/page";
import EventsPage from "../pages/events/page";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/accommodation",
    element: <AccommodationPage />,
  },
  {
    path: "/camping",
    element: <CampingPage />,
  },
  {
    path: "/events",
    element: <EventsPage />,
  },
  {
    path: "/rules",
    element: <RulesPage />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;
