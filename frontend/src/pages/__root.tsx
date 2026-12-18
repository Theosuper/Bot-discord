import * as React from "react";
import { Outlet, createRootRoute } from "@tanstack/react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
const queryClient = new QueryClient();

export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  return (
    <React.Fragment>
      <QueryClientProvider client={queryClient}>
        <div className="bg-background text-foregrounds h-[100vh] w-[100vw]">
          <Outlet />
        </div>
      </QueryClientProvider>
    </React.Fragment>
  );
}
