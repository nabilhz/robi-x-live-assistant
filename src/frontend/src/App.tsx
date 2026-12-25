import SiteLayout from "@/components/site/SiteLayout";
import GetStartedPage from "@/pages/GetStartedPage";
import HomePage from "@/pages/HomePage";
import HowItWorksPage from "@/pages/HowItWorksPage";
import PlatformPage from "@/pages/PlatformPage";
import PrivacyPage from "@/pages/PrivacyPage";
import UseCasesPage from "@/pages/UseCasesPage";
import WhyRobiXPage from "@/pages/WhyRobiXPage";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";

const rootRoute = createRootRoute({
  component: () => (
    <SiteLayout>
      <Outlet />
    </SiteLayout>
  ),
});

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});

const useCasesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/use-cases",
  component: UseCasesPage,
});

const howItWorksRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/how-it-works",
  component: HowItWorksPage,
});

const whyRobiXRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/why-robi-x",
  component: WhyRobiXPage,
});

const platformRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/platform",
  component: PlatformPage,
});

const privacyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/privacy",
  component: PrivacyPage,
});

const getStartedRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/get-started",
  component: GetStartedPage,
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  useCasesRoute,
  howItWorksRoute,
  whyRobiXRoute,
  platformRoute,
  privacyRoute,
  getStartedRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
