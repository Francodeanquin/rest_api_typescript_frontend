import type { PropsWithChildren } from "react";

const ErrorMessage = ({ children }: PropsWithChildren) => {
  return (
    <div className="text-center my-4 bg-red-600 text-white font-bold p-e uppercase">
      {children}
    </div>
  );
};

export default ErrorMessage;
