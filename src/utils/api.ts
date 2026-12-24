import { fixados } from "@/components/fixed-card-item";
import { projetoLinguagens } from "@/data/projetoslinguagens";
import { projetosFallback } from "@/data/projetosfallback";
import axios from "axios";

const request = axios.create({
    baseURL: "https://api.github.com/users/idhelsi"
})

const addLanguages = (repos: any[]) => repos.map((repo) => ({
    ...repo,
    languages: projetoLinguagens[repo.name.toLowerCase()]?.length
        ? projetoLinguagens[repo.name.toLowerCase()]
        : repo.language ? [repo.language] : [],
}));

export const api = {
    getProjetos: async () => {
        try {
            const req = await request('/repos?sort=created&direction=desc');
            return addLanguages(req.data.filter((repo: any) => 
                !fixados.includes(repo.name.toLowerCase())
            ));
        } catch {
            return addLanguages(projetosFallback.filter((repo: any) => 
                !fixados.includes(repo.name.toLowerCase())
            ));
        }
    },
    
    getProjetosFixados: async () => {
        const ordenar = (repos: any[]) => addLanguages(repos
            .filter((repo: any) => fixados.includes(repo.name.toLowerCase()))
            .sort((a: any, b: any) =>
                fixados.indexOf(a.name.toLowerCase()) - fixados.indexOf(b.name.toLowerCase())
            ));
        try {
            const res = await request.get("/repos?sort=created&direction=desc");
            return ordenar(res.data);
        } catch {
            return ordenar(projetosFallback);
        }
    },
}
