import * as Lang from "../models/lang.model.js";

export const findAll = (req, res) => {
    const data = Lang.findAll();
    res.status(200).json(data);
};

export const findByName = (req, res) => {
    const lang = Lang.findByName(req.params.name);
    return lang
        ? res.status(200).json(lang)
        : res.status(404).json({ message: "Language not found" });
};

export const addLang = (req, res) => {
    const newLang = Lang.addLang(req.body);
    res.status(201).json({
        message: "Language added successfully",
        data: newLang
    });
};

export const updateLang = (req, res) => {
    const lang = Lang.findByName(req.params.name);

    if (!lang) {
        return res.status(404).json({ message: "Language not found for update" });
    }

    const result = Lang.updateLang(lang.id, req.body);
    return res.status(200).json(result);
};

export const deleteLang = (req, res) => {
    const lang = Lang.findByName(req.params.name);
    if (!lang) {
        return res.status(404).json({ message: "Language not found" });
    }

    const success = Lang.deleteLang(lang.id);
    return success
        ? res.status(200).json({ message: "Language deleted" })
        : res.status(400).json({ message: "Could not delete language" });
};
