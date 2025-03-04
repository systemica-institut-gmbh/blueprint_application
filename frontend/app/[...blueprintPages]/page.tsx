"use client";

import { Suspense } from "react";
import { notFound } from "next/navigation";
import dynamic from "next/dynamic";
import { blueprintRoutes } from "@blueprint/frontend/config/routes.config"

const DynamicPage = ({ params }: { params: { blueprintPages?: string[] } }) => {
    if (!params.blueprintPages || params.blueprintPages.length === 0) {
        return notFound();
    }

    const decodedSegments = params.blueprintPages.slice(1).map(decodeURIComponent);
    const originalPath = decodedSegments.join("/");

    const attemptImport = async (path: string) => {
        try {
            const mod = await import(`@blueprint/frontend/app/${path}/page`);
            if (!mod.default) throw new Error("No default export found!");
            return mod.default;
        } catch (err) {
            console.error(`Import failed for: ${path} -`, err);
            return null;
        }
    };

    const resolveDynamicRoute = async () => {
        if (blueprintRoutes?.length > 0) {
            for (const route of blueprintRoutes) {
                const routeSegments = route.path.split("/");
                if (routeSegments.length !== decodedSegments.length) continue;

                const dynamicParams: Record<string, string> = {};
                const tryPath = routeSegments
                    .map((segment, i) => {
                        if (segment.startsWith("[") && segment.endsWith("]")) {
                            const paramName = segment.slice(1, -1);
                            dynamicParams[paramName] = decodedSegments[i];
                            return segment;
                        }
                        return decodedSegments[i] === segment ? segment : null;
                    })
                    .join("/");

                const mod = await attemptImport(tryPath);
                if (mod) {
                    return (props: any) => {
                        const PageComponent = mod;  // Assign `mod` to a valid React component
                        return <PageComponent {...props} params={dynamicParams} />;
                    };
                }
            }
        }
    };

    const PageComponent = dynamic(async () => {
        return (await attemptImport(originalPath)) || (await resolveDynamicRoute()) || notFound;
    }, {});

    return (
        <Suspense fallback={<p>Loading {originalPath}...</p>}>
            <PageComponent />
        </Suspense>
    );
};

export default DynamicPage;
