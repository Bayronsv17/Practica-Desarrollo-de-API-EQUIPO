import { randomUUID } from "node:crypto";

const languages = [
    {
        id: randomUUID(),
        name: "typescript",
        creator: "Microsoft",
        year: 2012,
        mainUse: "Desarrollo web escalable",
        description: "Superset de JavaScript con tipado estático.",
    },
    {
        id: randomUUID(),
        name: "go",
        creator: "Google",
        year: 2009,
        mainUse: "Sistemas distribuidos y backend",
        description: "Lenguaje compilado, concurrente y eficiente.",
    },
    {
        id: randomUUID(),
        name: "rust",
        creator: "Graydon Hoare",
        year: 2010,
        mainUse: "Sistemas de alto rendimiento",
        description: "Enfocado en seguridad de memoria y concurrencia.",
    },
];

export const findAll = () => languages;

export const findByName = (name) => {
    return languages.find(l => l.name.toLowerCase() === name.toLowerCase()) || null;
};

export const addLang = (data) => {
    const newLang = {
        id: randomUUID(),
        name: data.name.toLowerCase(),
        creator: data.creator,
        year: data.year,
        mainUse: data.mainUse,
        description: data.description
    };
    languages.push(newLang);
    return newLang;
};

export const updateLang = (id, data) => {
    const index = languages.findIndex(l => l.id === id);
    if (index === -1) return null;

    languages[index] = {
        ...languages[index],
        name: typeof data.name === "undefined" ? languages[index].name : data.name.toLowerCase(),
        creator: typeof data.creator === "undefined" ? languages[index].creator : data.creator,
        year: typeof data.year === "undefined" ? languages[index].year : Number(data.year),
        mainUse: typeof data.mainUse === "undefined" ? languages[index].mainUse : data.mainUse,
        description: typeof data.description === "undefined" ? languages[index].description : data.description,
    };

    return languages[index];
};

export const deleteLang = (id) => {
    const index = languages.findIndex(l => l.id === id);
    if (index === -1) return false;

    languages.splice(index, 1);
    return true;
};
