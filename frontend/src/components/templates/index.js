export const localTemplates = {
    modern: {
        id: "modern",
        name: "Modern",
        component: () => import("./ModernTemplate")
    },
    classic: {
        id: "classic",
        name: "Classic",
        isAts: true,
        component: () => import("./ClassicTemplate")
    },
    minimal: {
        id: "minimal",
        name: "Minimal",
        isAts: true,
        component: () => import("./MinimalTemplate")
    },
    executive: {
        id: "executive",
        name: "Executive",
        isAts: true,
        component: () => import("./ExecutiveTemplate")
    },
    creative: {
        id: "creative",
        name: "Creative",
        isAts: false,
        component: () => import("./CreativeTemplate")
    }
};

// Remote templates fetched from web
export async function fetchRemoteTemplates(query) {
    try {
        const response = await fetch(`http://localhost:5000/api/resume/searchTemplates?q=${query}`);
        return await response.json();
    } catch (error) {
        console.error("Failed to fetch remote templates:", error);
        return [];
    }
}
