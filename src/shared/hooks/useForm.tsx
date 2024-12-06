import {
  useForm as useRHKForm,
  UseFormProps,
  FieldValues,
  UseFormReturn,
  Resolver
} from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";

export interface useFormProps<T extends FieldValues> extends UseFormProps<T> {
  validationSchema?: Yup.ObjectSchema<T>;
}

const useForm = <T extends FieldValues>({
  validationSchema,
  ...rest
}: useFormProps<T>): UseFormReturn<T> => {
  return useRHKForm<T>({
    mode: "onBlur",
    /**
     * This is an open issue in yup
     * https://github.com/react-hook-form/resolvers/issues/648
     */
    resolver: validationSchema
      ? (yupResolver<T>(validationSchema) as unknown as Resolver<T>)
      : undefined,
    ...rest
  });
};

export default useForm;
