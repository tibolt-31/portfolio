// app/providers.tsx

import { HeroUIProvider } from "@heroui/system";
import { ToastProvider } from "@heroui/toast";


export function Providers({ children }) {
    return (
        <HeroUIProvider>
            <ToastProvider />
            {children}
        </HeroUIProvider>
    )
}