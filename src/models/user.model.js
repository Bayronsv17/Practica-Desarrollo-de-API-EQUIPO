import { randomUUID } from "node:crypto";

const users = [
    {
        id: randomUUID(),
        name: "Ana",
        email: "ana@techhub.com",
        active: true,
        age: 28,
        role: "developer",
        apiKey: "dev-key-001",
    },
    {
        id: randomUUID(),
        name: "Carlos",
        email: "carlos@techhub.com",
        active: true,
        age: 35,
        role: "user",
        apiKey: "user-key-001",
    },
];

export const filterUser = (filter = {}) => {
    let result = users;

    if (filter.name) {
        const q = String(filter.name).toLowerCase();
        result = result.filter((item) => item.name.toLowerCase().includes(q));
    }
    if (filter.age) {
        const q = Number(filter.age);
        result = result.filter((item) => item.age === q);
    }
    if (typeof filter.active !== 'undefined') {
        const q = Boolean(filter.active);
        result = result.filter(item => item.active === q);
    }

    return result;
};

export const findAll = () => users;

export const findById = (id) => users.find((u) => u.id === id) || null;

export const generateApiKey = () => randomUUID();

export const addUser = (item) => {
    const user = {
        id: randomUUID(),
        name: item.name,
        email: item.email,
        active: true,
        age: item.age,
        role: item.role,
        apiKey: generateApiKey(),
    };

    users.push(user);
    return user;
};

export const findByApiKey = (apiKey) => users.find((u) => u.apiKey === apiKey) || null;

export const updateUser = (id, data) => {
    const index = users.findIndex((u) => u.id === id);

    if (index === -1) return null;

    users[index] = {
        ...users[index],
        name: typeof data.name === "undefined" ? users[index].name : data.name,
        age: typeof data.age === "undefined" ? users[index].age : Number(data.age),
        email: typeof data.email === "undefined" ? users[index].email : data.email,
        active: typeof data.active === "undefined" ? users[index].active : Boolean(data.active)
    };

    return users[index];
};
