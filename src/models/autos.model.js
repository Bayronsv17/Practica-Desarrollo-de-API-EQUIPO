import { randomUUID } from "node:crypto";

const autos = [
    {
        id: randomUUID(),
        make: "Toyota",
        model: "Corolla",
        year: 2022,
        type: "Sedan",
        engine: "1.8L Hybrid",
        price: 25000,
        description: "Reliable and fuel-efficient compact car.",
    },
    {
        id: randomUUID(),
        make: "Ford",
        model: "Mustang",
        year: 2023,
        type: "Coupe",
        engine: "5.0L V8",
        price: 55000,
        description: "American muscle car with powerful performance.",
    },
    {
        id: randomUUID(),
        make: "Tesla",
        model: "Model 3",
        year: 2024,
        type: "Sedan",
        engine: "Electric",
        price: 40000,
        description: "All-electric sedan with advanced technology.",
    },
];

export const findAll = () => autos;

export const findById = (id) => {
    return autos.find(a => a.id === id) || null;
};

// Optional: Helper to find by model if needed for search later
export const findByModel = (model) => {
    return autos.find(a => a.model.toLowerCase() === model.toLowerCase()) || null;
};

export const addAuto = (data) => {
    const newAuto = {
        id: randomUUID(),
        make: data.make,
        model: data.model,
        year: data.year,
        type: data.type,
        engine: data.engine,
        price: data.price,
        description: data.description
    };
    autos.push(newAuto);
    return newAuto;
};

export const updateAuto = (id, data) => {
    const index = autos.findIndex(a => a.id === id);
    if (index === -1) return null;

    autos[index] = {
        ...autos[index],
        make: typeof data.make === "undefined" ? autos[index].make : data.make,
        model: typeof data.model === "undefined" ? autos[index].model : data.model,
        year: typeof data.year === "undefined" ? autos[index].year : Number(data.year),
        type: typeof data.type === "undefined" ? autos[index].type : data.type,
        engine: typeof data.engine === "undefined" ? autos[index].engine : data.engine,
        price: typeof data.price === "undefined" ? autos[index].price : Number(data.price),
        description: typeof data.description === "undefined" ? autos[index].description : data.description,
    };

    return autos[index];
};

export const deleteAuto = (id) => {
    const index = autos.findIndex(a => a.id === id);
    if (index === -1) return false;

    autos.splice(index, 1);
    return true;
};
