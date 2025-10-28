// app/providers.tsx

import { HeroUIProvider } from "@heroui/system";
import { ToastProvider } from "@heroui/toast";
import { JSX, ReactNode } from "react";


interface ProvidersProps {
    children: ReactNode;
}

export function Providers({ children }: ProvidersProps): JSX.Element {
    return (
        <HeroUIProvider>
            <ToastProvider />
            {children}
        </HeroUIProvider>
    );
}