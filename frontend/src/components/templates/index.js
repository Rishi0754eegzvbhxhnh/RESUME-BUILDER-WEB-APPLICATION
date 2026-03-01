export const localTemplates = {
    modern: {
        id: "modern",
        name: "Modern Template",
        component: () => import("./ModernTemplate")
    },
    classic: {
        id: "classic",
        name: "Classic Template",
        component: () => import("./ClassicTemplate")
    }
};

// Remote templates fetched from web
export async function fetchRemoteTemplates(query) {
    try {
        const response = await fetch(`http://localhost:5000/api/resume/searchTemplates?q=${query}`);
        return await response.json(); // returns [{id, name, url, preview}]
    } catch (error) {
        console.error("Failed to fetch remote templates:", error);
        return [];
    }
}
