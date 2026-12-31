"use client";
import React, { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function SmoothScroll({ children }) {
    const pathname = usePathname();

    useEffect(() => {
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('/sw-images.js').catch(() => {});
        }

        if ('scrollRestoration' in window.history) {
            window.history.scrollRestoration = 'manual';
        }

        const forceScrollTop = () => {
            if (window.location.hash) return;
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
            document.documentElement.scrollTop = 0;
            document.body.scrollTop = 0;
        };

        forceScrollTop();
        const rafResetId = requestAnimationFrame(forceScrollTop);

        const scrollToTarget = (targetId) => {
            const targetEl = document.getElementById(targetId);
            if (!targetEl) return false;
            targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
            return true;
        };

        const handleAnchorClick = (e) => {
            const anchor = e.target.closest('a');
            if (!anchor) return;

            const href = anchor.getAttribute('href');
            if (!href) return;

            let targetId = null;
            if (href.startsWith('#') && href.length > 1) {
                targetId = href.slice(1);
            } else if (href.startsWith('/#') && window.location.pathname === '/') {
                targetId = href.slice(2);
            }

            if (targetId) {
                if (scrollToTarget(targetId)) {
                    e.preventDefault();
                }
                return;
            }

            if (href.startsWith('/') && !href.startsWith('/#') && href === window.location.pathname) {
                e.preventDefault();
                window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
            }
        };

        const handleHashChange = () => {
            const hash = window.location.hash;
            if (hash && hash.length > 1) {
                scrollToTarget(hash.slice(1));
            }
        };

        const handlePopState = () => {
            requestAnimationFrame(forceScrollTop);
        };

        const handleBeforeUnload = () => {
            if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('/sw-images.js').catch(() => {});
        }

        if ('scrollRestoration' in window.history) {
                window.history.scrollRestoration = 'manual';
            }
            window.scrollTo(0, 0);
        };

        document.addEventListener('click', handleAnchorClick, true);
        window.addEventListener('hashchange', handleHashChange);
        window.addEventListener('popstate', handlePopState);
        window.addEventListener('pageshow', forceScrollTop);
        window.addEventListener('beforeunload', handleBeforeUnload);

        return () => {
            cancelAnimationFrame(rafResetId);
            document.removeEventListener('click', handleAnchorClick, true);
            window.removeEventListener('hashchange', handleHashChange);
            window.removeEventListener('popstate', handlePopState);
            window.removeEventListener('pageshow', forceScrollTop);
            window.removeEventListener('beforeunload', handleBeforeUnload);
        };
    }, []);

    // Scroll cleanly to top on every URL/pathname change (or to hash target after route DOM mounts)
    useEffect(() => {
        document.body.style.overflow = '';
        const hash = window.location.hash;

        if (hash && hash.length > 1) {
            const targetId = hash.slice(1);
            const timer = setTimeout(() => {
                const targetEl = document.getElementById(targetId);
                if (targetEl) {
                    targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }, 120);
            return () => clearTimeout(timer);
        }

        const resetRouteScroll = () => {
            if (window.location.hash) return;
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
            document.documentElement.scrollTop = 0;
            document.body.scrollTop = 0;
        };

        resetRouteScroll();
        const rafId = requestAnimationFrame(resetRouteScroll);
        const settleTimer = setTimeout(resetRouteScroll, 60);

        return () => {
            cancelAnimationFrame(rafId);
            clearTimeout(settleTimer);
        };
    }, [pathname]);

    return <>{children}</>;
}
