import { fixados } from "@/components/fixed-card-item";
import axios from "axios";

const request = axios.create({
    baseURL: "https://api.github.com/users/idhelsi"
})

const CACHE_KEY = "portfolio-github-projects-v1";
const CACHE_TTL = 1000 * 60 * 60 * 12;

let projectsPromise: Promise<any[]> | null = null;

const addLanguages = async (repos: any[]) => Promise.all(repos.map(async (repo) => {
    try {
        const res = await axios.get(repo.languages_url);
        return { ...repo, languages: Object.keys(res.data) };
    } catch {
        return { ...repo, languages: repo.language ? [repo.language] : [] };
    }
}));

const getAllProjects = async () => {
    if (projectsPromise) return projectsPromise;

    projectsPromise = (async () => {
        try {
            const cached = localStorage.getItem(CACHE_KEY);
            if (cached) {
                const parsed = JSON.parse(cached);
                if (Date.now() - parsed.savedAt < CACHE_TTL && Array.isArray(parsed.projects)) {
                    return parsed.projects;
                }
            }
        } catch {}

        try {
            const req = await request('/repos?sort=created&direction=desc&per_page=100');
            const projects = await addLanguages(req.data);
            try {
                localStorage.setItem(CACHE_KEY, JSON.stringify({ savedAt: Date.now(), projects }));
            } catch {}
            return projects;
        } catch (error) {
            try {
                const cached = localStorage.getItem(CACHE_KEY);
                if (cached) return JSON.parse(cached).projects || [];
            } catch {}
            throw error;
        }
    })();

    return projectsPromise;
};

export const api = {
    getProjetos: async () => {
        const projects = await getAllProjects();
        return projects.filter((repo: any) => !fixados.includes(repo.name.toLowerCase()));
    },
    
    getProjetosFixados: async () => {
        const projects = await getAllProjects();
        return projects.filter((repo: any) => fixados.includes(repo.name.toLowerCase()));
    },
}
