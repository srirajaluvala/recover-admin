import React, { ComponentProps, PropsWithChildren } from "react";
import { RenderOptions, render as renderComponent } from "@testing-library/react";
import { FieldValues } from "react-hook-form";
import { MemoryRouter, MemoryRouterProps } from "react-router-dom";
import Form from "../components/Form";
import userEvent from "@testing-library/user-event";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

interface RenderReturns extends ReturnType<typeof renderComponent> {
  user: ReturnType<(typeof userEvent)["setup"]>;
}

interface RenderWithProps extends PropsWithChildren, Omit<RenderOptions, "queries"> {}

interface RenderWithFormProps<T extends FieldValues = FieldValues>
  extends Omit<RenderWithProps, "children">,
    ComponentProps<typeof Form<T>> {}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false
    }
  }
});

export const render = (...args: Parameters<typeof renderComponent>): RenderReturns => {
  const [component, options] = args;

  return {
    user: userEvent.setup(),
    ...renderComponent(
      <QueryClientProvider client={queryClient}>{component}</QueryClientProvider>,
      options
    )
  };
};

export const renderWithFormProvider = <T extends FieldValues>({
  onSubmit,
  children,
  ...props
}: RenderWithFormProps<T>) =>
  render(
    <Form onSubmit={onSubmit} {...props}>
      {(methods) => (typeof children === "function" ? children(methods) : children)}
    </Form>
  );

export const renderWithRouterAndFormProvider = <T extends FieldValues>({
  onSubmit,
  initialEntries = ["/"],
  children,
  ...props
}: RenderWithFormProps<T> & {
  initialEntries?: MemoryRouterProps["initialEntries"];
}) =>
  render(
    <MemoryRouter initialEntries={initialEntries}>
      <Form onSubmit={onSubmit} {...props}>
        {(methods) => (typeof children === "function" ? children(methods) : children)}
      </Form>
    </MemoryRouter>
  );
